"""Export the best 3D Attention U-Net checkpoint to ONNX for backend inference."""
from __future__ import annotations

import argparse
import json
from pathlib import Path

import numpy as np
import torch
from torch import nn
import yaml

from .model import AttentionUNet3D, AttentionUNet3DConfig


class SegmentationOutput(nn.Module):
    """Guarantee a single logits tensor even if deep supervision is enabled."""

    def __init__(self, model: nn.Module) -> None:
        super().__init__()
        self.model = model

    def forward(self, image: torch.Tensor) -> torch.Tensor:
        output = self.model(image)
        if isinstance(output, (tuple, list)):
            return output[0]
        return output


def load_ema_model(checkpoint_path: Path, device: torch.device) -> tuple[nn.Module, dict]:
    checkpoint = torch.load(checkpoint_path, map_location=device, weights_only=False)
    config = AttentionUNet3DConfig(**checkpoint["model_config"])
    model = AttentionUNet3D(config).to(device)
    model.load_state_dict(checkpoint["model"])
    ema = checkpoint.get("ema", {}).get("shadow", {})
    if ema:
        state = model.state_dict()
        for name, value in ema.items():
            if name in state:
                state[name].copy_(value.to(device))
    model.eval()
    return SegmentationOutput(model).eval(), checkpoint


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", type=Path, required=True)
    parser.add_argument("--checkpoint", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--opset", type=int, default=18)
    parser.add_argument("--verify-runtime", action="store_true")
    args = parser.parse_args()

    runtime_config = yaml.safe_load(args.config.read_text())
    patch_size = tuple(int(value) for value in runtime_config["patch_size"])
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model, checkpoint = load_ema_model(args.checkpoint, device)

    args.output.parent.mkdir(parents=True, exist_ok=True)
    dummy = torch.zeros((1, 4, *patch_size), dtype=torch.float32, device=device)

    with torch.inference_mode():
        torch.onnx.export(
            model,
            dummy,
            str(args.output),
            input_names=["image"],
            output_names=["logits"],
            opset_version=args.opset,
            do_constant_folding=True,
            dynamic_axes={
                "image": {0: "batch"},
                "logits": {0: "batch"},
            },
            dynamo=False,
        )

    import onnx

    graph = onnx.load(str(args.output))
    onnx.checker.check_model(graph)

    threshold = float(checkpoint.get("best_threshold", 0.5))
    metadata = {
        "model_name": "Residual 3D Attention U-Net",
        "task": "binary_whole_tumour_segmentation",
        "input_name": "image",
        "output_name": "logits",
        "input_layout": "NCDHW",
        "input_shape": ["batch", 4, *patch_size],
        "input_dtype": "float32",
        "channel_order": ["t1", "t1ce", "t2", "flair"],
        "normalization": "per-modality z-score over non-zero brain voxels",
        "activation": "sigmoid",
        "segmentation_threshold": threshold,
        "minimum_component_voxels": int(runtime_config.get("minimum_component_voxels", 64)),
        "sliding_window_overlap": float(runtime_config.get("sliding_window_overlap", 0.5)),
        "checkpoint_epoch": int(checkpoint.get("epoch", 0)),
        "best_validation_dice": float(checkpoint.get("best_dice", 0.0)),
        "onnx_opset": args.opset,
        "warning": "Research prototype only; output requires qualified clinical review.",
    }
    metadata_path = args.output.with_name("model_metadata.json")
    metadata_path.write_text(json.dumps(metadata, indent=2))

    verification: dict[str, object] = {
        "onnx_checker_passed": True,
        "runtime_verified": False,
    }
    if args.verify_runtime:
        import onnxruntime as ort

        providers = ["CUDAExecutionProvider", "CPUExecutionProvider"]
        available = ort.get_available_providers()
        selected = [provider for provider in providers if provider in available]
        if not selected:
            selected = ["CPUExecutionProvider"]
        session = ort.InferenceSession(str(args.output), providers=selected)
        sample = np.zeros((1, 4, *patch_size), dtype=np.float32)
        outputs = session.run(["logits"], {"image": sample})[0]
        expected = (1, 1, *patch_size)
        if tuple(outputs.shape) != expected:
            raise RuntimeError(f"ONNX output shape {outputs.shape} does not match {expected}")
        verification.update(
            {
                "runtime_verified": True,
                "providers": session.get_providers(),
                "output_shape": list(outputs.shape),
                "all_values_finite": bool(np.isfinite(outputs).all()),
            }
        )

    verification_path = args.output.with_name("onnx_verification.json")
    verification_path.write_text(json.dumps(verification, indent=2))
    print(json.dumps({
        "onnx_path": str(args.output),
        "metadata_path": str(metadata_path),
        "verification_path": str(verification_path),
        "size_mb": round(args.output.stat().st_size / 1024**2, 2),
        **verification,
    }, indent=2))


if __name__ == "__main__":
    main()
