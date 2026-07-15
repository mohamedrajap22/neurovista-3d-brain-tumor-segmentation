"""3D inference from NIfTI, DICOM, image stacks, or BraTS H5 slices."""
from __future__ import annotations

import argparse
import json
from pathlib import Path

import matplotlib.pyplot as plt
import nibabel as nib
import numpy as np
import plotly.graph_objects as go
from skimage import measure
import torch
from monai.inferers import sliding_window_inference
import yaml

from .model import AttentionUNet3D, AttentionUNet3DConfig
from .postprocess import postprocess_binary_mask
from .reconstruct import (
    ReconstructedVolume,
    load_dicom_modalities,
    load_h5_volume,
    load_image_stack_modalities,
    load_nifti_modalities,
    preprocess_reconstructed_volume,
    restore_mask_to_original,
)
from .train import autocast_context


def load_model(checkpoint_path: Path, device: torch.device) -> tuple[AttentionUNet3D, dict]:
    checkpoint = torch.load(checkpoint_path, map_location=device, weights_only=False)
    model = AttentionUNet3D(AttentionUNet3DConfig(**checkpoint["model_config"])).to(device)
    model.load_state_dict(checkpoint["model"])
    if "ema" in checkpoint:
        state = model.state_dict()
        for name, value in checkpoint["ema"]["shadow"].items():
            if name in state:
                state[name].copy_(value.to(device))
    model.eval()
    return model, checkpoint


def save_mask(mask_dhw: np.ndarray, volume: ReconstructedVolume, output_path: Path) -> Path:
    if volume.source_type == "nifti" and volume.affine is not None:
        xyz = mask_dhw.transpose(2, 1, 0).astype(np.uint8)
        path = output_path.with_suffix(".nii.gz")
        nib.save(nib.Nifti1Image(xyz, volume.affine), str(path))
        return path
    if volume.source_type == "dicom" and volume.reference is not None:
        try:
            import SimpleITK as sitk
        except ImportError as exc:
            raise RuntimeError("SimpleITK required to save DICOM-derived geometry") from exc
        image = sitk.GetImageFromArray(mask_dhw.astype(np.uint8))
        image.CopyInformation(volume.reference)
        path = output_path.with_suffix(".nii.gz")
        sitk.WriteImage(image, str(path))
        return path
    path = output_path.with_suffix(".npy")
    np.save(path, mask_dhw.astype(np.uint8))
    return path


def save_overlay(image: np.ndarray, mask: np.ndarray, destination: Path) -> None:
    tumour_per_slice = mask.reshape(mask.shape[0], -1).sum(axis=1)
    index = int(np.argmax(tumour_per_slice)) if tumour_per_slice.max() > 0 else mask.shape[0] // 2
    flair = image[3, index]
    plt.figure(figsize=(8, 8))
    plt.imshow(flair, cmap="gray")
    plt.contour(mask[index], levels=[0.5], linewidths=1.5)
    plt.title(f"FLAIR with predicted tumour boundary — axial slice {index}")
    plt.axis("off")
    plt.tight_layout()
    plt.savefig(destination, dpi=180, bbox_inches="tight")
    plt.close()


def save_3d_mesh(mask: np.ndarray, destination: Path, spacing_dhw: tuple[float, float, float] | None) -> None:
    if mask.sum() == 0:
        destination.write_text("<html><body><h2>No tumour voxels exceeded the threshold.</h2></body></html>")
        return
    spacing = spacing_dhw or (1.0, 1.0, 1.0)
    vertices, faces, _, _ = measure.marching_cubes(mask.astype(np.float32), level=0.5, spacing=spacing)
    figure = go.Figure(
        data=[
            go.Mesh3d(
                x=vertices[:, 2],
                y=vertices[:, 1],
                z=vertices[:, 0],
                i=faces[:, 0],
                j=faces[:, 1],
                k=faces[:, 2],
                opacity=0.65,
            )
        ]
    )
    figure.update_layout(
        title="Predicted 3D whole-tumour surface",
        scene_aspectmode="data",
        margin=dict(l=0, r=0, t=40, b=0),
    )
    figure.write_html(str(destination), include_plotlyjs="cdn")


def parse_volume(args: argparse.Namespace) -> ReconstructedVolume:
    if args.input_type in {"nifti", "dicom", "image-stack"}:
        paths = [args.t1, args.t1ce, args.t2, args.flair]
        if any(path is None for path in paths):
            raise ValueError(
                f"{args.input_type} input requires --t1, --t1ce, --t2, and --flair"
            )
        if args.input_type == "nifti":
            return load_nifti_modalities(paths)
        if args.input_type == "dicom":
            return load_dicom_modalities(paths)
        return load_image_stack_modalities(paths)
    if args.input_type == "h5":
        if args.h5_root is None or args.volume_id is None:
            raise ValueError("h5 input requires --h5-root and --volume-id")
        return load_h5_volume(
            args.h5_root,
            args.volume_id,
            tuple(item.strip() for item in args.h5_channel_order.split(",")),
        )
    raise ValueError(f"Unsupported input type: {args.input_type}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", type=Path, required=True)
    parser.add_argument("--checkpoint", type=Path, required=True)
    parser.add_argument("--input-type", choices=["nifti", "dicom", "image-stack", "h5"], required=True)
    parser.add_argument("--t1", type=Path)
    parser.add_argument("--t1ce", type=Path)
    parser.add_argument("--t2", type=Path)
    parser.add_argument("--flair", type=Path)
    parser.add_argument("--h5-root", type=Path)
    parser.add_argument("--volume-id", type=int)
    parser.add_argument("--h5-channel-order", default="t1,t1ce,t2,flair")
    parser.add_argument("--output-dir", type=Path, required=True)
    parser.add_argument("--threshold", type=float, default=None)
    args = parser.parse_args()

    config = yaml.safe_load(args.config.read_text())
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model, checkpoint = load_model(args.checkpoint, device)
    volume = parse_volume(args)
    prepared, metadata = preprocess_reconstructed_volume(volume)
    tensor = torch.from_numpy(prepared).unsqueeze(0).to(device)

    with torch.inference_mode(), autocast_context(device, str(config.get("precision", "bf16"))):
        logits = sliding_window_inference(
            tensor,
            roi_size=tuple(config["patch_size"]),
            sw_batch_size=int(config.get("sliding_window_batch_size", 2)),
            predictor=model,
            overlap=float(config.get("sliding_window_overlap", 0.5)),
            mode="gaussian",
        )
    probability = torch.sigmoid(logits).squeeze().float().cpu().numpy()
    threshold = float(args.threshold if args.threshold is not None else checkpoint.get("best_threshold", 0.5))
    prepared_mask = postprocess_binary_mask(
        probability >= threshold,
        minimum_component_voxels=int(config.get("minimum_component_voxels", 64)),
    )
    mask = restore_mask_to_original(prepared_mask, metadata)

    args.output_dir.mkdir(parents=True, exist_ok=True)
    mask_path = save_mask(mask, volume, args.output_dir / "predicted_whole_tumour_mask")
    normalised_full = np.zeros((4,) + tuple(metadata["original_shape"]), dtype=np.float32)
    # Recreate a display volume from the unprocessed input using per-volume z-score.
    from .prepare_data import zscore_nonzero
    normalised_full = zscore_nonzero(volume.image)
    save_overlay(normalised_full, mask, args.output_dir / "prediction_overlay.png")
    save_3d_mesh(mask, args.output_dir / "tumour_3d_mesh.html", volume.spacing_dhw)

    voxel_volume = float(np.prod(volume.spacing_dhw)) if volume.spacing_dhw else None
    report = {
        "model_checkpoint": str(args.checkpoint),
        "threshold": threshold,
        "tumour_detected_by_threshold": bool(mask.any()),
        "predicted_tumour_voxels": int(mask.sum()),
        "predicted_tumour_volume_mm3": float(mask.sum() * voxel_volume) if voxel_volume else None,
        "mask_path": str(mask_path),
        "overlay_path": str(args.output_dir / "prediction_overlay.png"),
        "mesh_path": str(args.output_dir / "tumour_3d_mesh.html"),
        "warning": "Research prototype only. The output is not a medical diagnosis and requires qualified clinical review.",
    }
    (args.output_dir / "inference_report.json").write_text(json.dumps(report, indent=2))
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
