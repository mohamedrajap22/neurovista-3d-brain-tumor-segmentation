from __future__ import annotations

import json
from pathlib import Path
from typing import Literal

import numpy as np
from PIL import Image
from scipy import ndimage
from skimage import measure


Plane = Literal["axial", "coronal", "sagittal"]
Mode = Literal["mri", "overlay", "mask", "heatmap"]
Modality = Literal["T1", "T1CE", "T2", "FLAIR"]
MODALITY_KEYS: dict[str, str] = {
    "T1": "t1",
    "T1CE": "t1ce",
    "T2": "t2",
    "FLAIR": "flair",
}


def normalize_for_display(volume: np.ndarray) -> np.ndarray:
    """Convert one MRI modality to a stable uint8 display texture.

    The inference pipeline remains untouched. This function only prepares medical
    images for browser rendering by clipping the non-zero distribution to robust
    percentiles and mapping it to 0..255.
    """
    finite = np.isfinite(volume)
    nonzero = finite & (volume != 0)
    if not np.any(nonzero):
        return np.zeros(volume.shape, dtype=np.uint8)
    values = volume[nonzero]
    lower = float(np.percentile(values, 1.0))
    upper = float(np.percentile(values, 99.0))
    if upper <= lower:
        upper = lower + 1.0
    normalized = np.clip((volume - lower) / (upper - lower), 0.0, 1.0)
    normalized[~finite] = 0.0
    normalized[~nonzero] = 0.0
    return np.rint(normalized * 255.0).astype(np.uint8)


# Kept for compatibility with earlier imports/tests.
def normalize_flair_for_display(flair: np.ndarray) -> np.ndarray:
    return normalize_for_display(flair)


def save_display_data(
    output_path: Path,
    image_cdhw: np.ndarray,
    mask: np.ndarray,
    probability: np.ndarray,
) -> dict[str, object]:
    if image_cdhw.ndim != 4 or image_cdhw.shape[0] != 4:
        raise ValueError("Display data requires four MRI channels in T1, T1CE, T2, FLAIR order.")

    modalities = {
        "t1": normalize_for_display(image_cdhw[0]),
        "t1ce": normalize_for_display(image_cdhw[1]),
        "t2": normalize_for_display(image_cdhw[2]),
        "flair": normalize_for_display(image_cdhw[3]),
    }
    np.savez_compressed(
        output_path,
        **modalities,
        mask=mask.astype(np.uint8),
        probability=probability.astype(np.float16),
    )

    tumour_per_axial = mask.reshape(mask.shape[0], -1).sum(axis=1)
    tumour_per_coronal = mask.transpose(1, 0, 2).reshape(mask.shape[1], -1).sum(axis=1)
    tumour_per_sagittal = mask.transpose(2, 0, 1).reshape(mask.shape[2], -1).sum(axis=1)

    def recommended(values: np.ndarray, fallback: int) -> int:
        return int(np.argmax(values)) if values.max(initial=0) > 0 else fallback

    return {
        "available_modalities": list(MODALITY_KEYS),
        "slice_counts": {
            "axial": int(mask.shape[0]),
            "coronal": int(mask.shape[1]),
            "sagittal": int(mask.shape[2]),
        },
        "recommended_slice": {
            "axial": recommended(tumour_per_axial, mask.shape[0] // 2),
            "coronal": recommended(tumour_per_coronal, mask.shape[1] // 2),
            "sagittal": recommended(tumour_per_sagittal, mask.shape[2] // 2),
        },
    }


def _read_display_modalities(display_data_path: Path) -> tuple[dict[str, np.ndarray], np.ndarray]:
    with np.load(display_data_path) as data:
        mask = np.asarray(data["mask"], dtype=np.uint8)
        modalities: dict[str, np.ndarray] = {}
        for label, key in MODALITY_KEYS.items():
            # Backward compatibility for old cases that stored only FLAIR.
            if key in data.files:
                modalities[label] = np.asarray(data[key], dtype=np.uint8)
            elif "flair" in data.files:
                modalities[label] = np.asarray(data["flair"], dtype=np.uint8)
            else:
                raise ValueError("Display data does not contain MRI modality textures.")
    return modalities, mask


def build_volume_render_data(
    display_data_path: Path,
    destination_dir: Path,
    spacing_dhw: tuple[float, float, float] | None,
    max_dimension: int = 160,
) -> dict[str, object]:
    """Create browser-friendly raw textures for realistic 3D MRI rendering.

    Every modality uses the same crop, shape and spacing, allowing the frontend to
    switch T1/T1CE/T2/FLAIR without changing the predicted mask or camera geometry.
    """
    destination_dir.mkdir(parents=True, exist_ok=True)
    metadata_path = destination_dir / "volume_render.json"
    mask_path = destination_dir / "volume_render_mask.raw"
    modality_paths = {
        label: destination_dir / f"volume_render_{key}.raw"
        for label, key in MODALITY_KEYS.items()
    }

    if metadata_path.exists() and mask_path.exists() and all(path.exists() for path in modality_paths.values()):
        try:
            cached = json.loads(metadata_path.read_text(encoding="utf-8"))
            expected = int(np.prod(cached["shape_dhw"]))
            filenames = cached.get("mri_filenames", {})
            valid = mask_path.stat().st_size == expected
            valid = valid and all(
                label in filenames and (destination_dir / str(filenames[label])).stat().st_size == expected
                for label in MODALITY_KEYS
            )
            if valid:
                return cached
        except (OSError, ValueError, KeyError, TypeError, json.JSONDecodeError):
            pass

    modalities, mask = _read_display_modalities(display_data_path)
    reference = modalities["FLAIR"]
    if reference.shape != mask.shape:
        raise ValueError("MRI display volume and tumour mask have different shapes.")
    if any(volume.shape != reference.shape for volume in modalities.values()):
        raise ValueError("MRI modality display volumes are not aligned.")

    # Use the union across all modalities to avoid cutting anatomy visible in one sequence.
    foreground = np.zeros(reference.shape, dtype=bool)
    for volume in modalities.values():
        foreground |= volume > 0

    if np.any(foreground):
        coordinates = np.argwhere(foreground)
        lower = coordinates.min(axis=0)
        upper = coordinates.max(axis=0) + 1
        margin = np.array([3, 5, 5], dtype=np.int64)
        lower = np.maximum(lower - margin, 0)
        upper = np.minimum(upper + margin, np.array(reference.shape))
    else:
        lower = np.zeros(3, dtype=np.int64)
        upper = np.array(reference.shape, dtype=np.int64)

    crop = tuple(slice(int(start), int(stop)) for start, stop in zip(lower, upper))
    cropped_modalities = {label: np.ascontiguousarray(volume[crop]) for label, volume in modalities.items()}
    cropped_mask = np.ascontiguousarray(mask[crop])

    largest = max(cropped_mask.shape)
    scale = min(1.0, float(max_dimension) / float(max(largest, 1)))
    if scale < 0.999:
        zoom = (scale, scale, scale)
        cropped_modalities = {
            label: ndimage.zoom(volume, zoom=zoom, order=1, prefilter=False)
            for label, volume in cropped_modalities.items()
        }
        cropped_mask = ndimage.zoom(cropped_mask, zoom=zoom, order=0, prefilter=False)

    normalized_modalities: dict[str, np.ndarray] = {}
    for label, volume in cropped_modalities.items():
        normalized = np.ascontiguousarray(np.clip(volume, 0, 255).astype(np.uint8))
        normalized_modalities[label] = normalized
        modality_paths[label].write_bytes(normalized.tobytes(order="C"))

    cropped_mask = np.ascontiguousarray((cropped_mask > 0).astype(np.uint8) * 255)
    mask_path.write_bytes(cropped_mask.tobytes(order="C"))

    effective_spacing = None
    if spacing_dhw is not None:
        effective_spacing = [round(float(value) / max(scale, 1e-6), 6) for value in spacing_dhw]

    metadata: dict[str, object] = {
        "format_version": 2,
        "dtype": "uint8",
        "layout": "DHW_C_ORDER",
        "modality": "FLAIR",
        "available_modalities": list(MODALITY_KEYS),
        "shape_dhw": [int(value) for value in cropped_mask.shape],
        "source_shape_dhw": [int(value) for value in reference.shape],
        "crop_start_dhw": [int(value) for value in lower],
        "crop_end_dhw": [int(value) for value in upper],
        "downsample_scale": round(scale, 6),
        "spacing_dhw_mm": effective_spacing,
        "mri_filenames": {label: path.name for label, path in modality_paths.items()},
        # Default filename retained for older frontend clients.
        "mri_filename": modality_paths["FLAIR"].name,
        "mask_filename": mask_path.name,
        "mri_bytes": {label: int(volume.nbytes) for label, volume in normalized_modalities.items()},
        "mask_bytes": int(cropped_mask.nbytes),
        "description": "Display-only multimodal MRI textures with predicted tumour overlay.",
    }
    metadata_path.write_text(json.dumps(metadata, indent=2), encoding="utf-8")
    return metadata


def _extract(array: np.ndarray, plane: Plane, index: int) -> np.ndarray:
    if plane == "axial":
        selected = array[index, :, :]
    elif plane == "coronal":
        selected = array[:, index, :]
    elif plane == "sagittal":
        selected = array[:, :, index]
    else:
        raise ValueError(f"Unsupported plane: {plane}")
    return np.rot90(selected)


def _heat_color(probability: np.ndarray) -> np.ndarray:
    p = np.clip(probability.astype(np.float32), 0.0, 1.0)
    red = np.clip(4.0 * p - 1.5, 0.0, 1.0)
    green = np.clip(4.0 * p * (1.0 - p), 0.0, 1.0)
    blue = np.clip(1.5 - 4.0 * p, 0.0, 1.0)
    return np.rint(np.stack([red, green, blue], axis=-1) * 255.0).astype(np.uint8)


def render_slice(
    display_data_path: Path,
    plane: Plane,
    index: int,
    mode: Mode,
    modality: str = "FLAIR",
    overlay_opacity: float = 0.48,
) -> Image.Image:
    normalized_modality = modality.upper()
    if normalized_modality not in MODALITY_KEYS:
        raise ValueError(f"Unsupported modality: {modality}")

    with np.load(display_data_path) as data:
        key = MODALITY_KEYS[normalized_modality]
        if key not in data.files:
            key = "flair"  # backward compatibility for previously processed cases
        mri_volume = np.asarray(data[key], dtype=np.uint8)
        mask_volume = np.asarray(data["mask"], dtype=np.uint8)
        probability_volume = np.asarray(data["probability"], dtype=np.float32)

    maximum = {
        "axial": mri_volume.shape[0],
        "coronal": mri_volume.shape[1],
        "sagittal": mri_volume.shape[2],
    }[plane]
    if not 0 <= index < maximum:
        raise IndexError(f"Slice index {index} is outside 0..{maximum - 1}.")

    mri = _extract(mri_volume, plane, index)
    mask = _extract(mask_volume, plane, index).astype(bool)
    probability = _extract(probability_volume, plane, index)
    base = np.repeat(mri[..., None], 3, axis=-1).astype(np.float32)

    if mode == "mri":
        rgb = base
    elif mode == "mask":
        rgb = np.where(mask[..., None], np.array([239, 68, 68], dtype=np.float32), base * 0.22)
    elif mode == "heatmap":
        heat = _heat_color(probability).astype(np.float32)
        alpha = np.clip(probability[..., None] * 0.78, 0.0, 0.78)
        rgb = base * (1.0 - alpha) + heat * alpha
    else:
        overlay = np.zeros_like(base)
        overlay[..., 0] = 239
        overlay[..., 1] = 68
        overlay[..., 2] = 68
        alpha_value = float(np.clip(overlay_opacity, 0.0, 1.0))
        alpha = mask[..., None].astype(np.float32) * alpha_value
        rgb = base * (1.0 - alpha) + overlay * alpha
        edge = np.logical_xor(mask, ndimage.binary_erosion(mask))
        rgb[edge] = np.array([255, 235, 235], dtype=np.float32)

    image = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8))
    max_dimension = 900
    if max(image.size) > max_dimension:
        image.thumbnail((max_dimension, max_dimension), Image.Resampling.LANCZOS)
    return image


def save_preview(display_data_path: Path, destination: Path, axial_index: int) -> None:
    image = render_slice(display_data_path, "axial", axial_index, "overlay", "FLAIR")
    image.save(destination, format="PNG", optimize=True)


def _mesh_payload(
    mask: np.ndarray,
    spacing_dhw: tuple[float, float, float],
    step_size: int,
    max_faces: int,
    sigma: float = 0.7,
) -> dict[str, object] | None:
    """Build a *visual-only* smooth isosurface from real patient voxels.

    Never discard every Nth face: doing so leaves open holes in anatomy.
    Instead reduce the sampling resolution progressively, preserving a closed
    surface and physical dimensions. The original predicted NIfTI mask is
    untouched, so this step does not change tumour measurements or metrics.
    """
    if not np.any(mask):
        return None

    spacing = np.asarray(spacing_dhw, dtype=np.float64)
    data = mask.astype(np.float32, copy=False)
    # A slight blur removes cubical voxel stair-stepping without inventing anatomy.
    data = ndimage.gaussian_filter(data, sigma=sigma)
    if data.max() <= 0.5:
        return None

    for resolution in (1.0, 0.82, 0.68, 0.55, 0.44):
        if resolution < 1.0:
            sampled = ndimage.zoom(data, resolution, order=1, prefilter=False)
            effective_spacing = spacing * (np.array(data.shape) - 1) / np.maximum(np.array(sampled.shape) - 1, 1)
        else:
            sampled = data
            effective_spacing = spacing

        # Give marching cubes a zero boundary so surfaces are always enclosed.
        padded = np.pad(sampled, 1, mode='constant', constant_values=0.0)
        vertices, faces, _, _ = measure.marching_cubes(
            padded,
            level=0.5,
            spacing=tuple(float(v) for v in effective_spacing),
            step_size=max(1, step_size),
            allow_degenerate=False,
        )
        # Undo the padding in physical millimetres.
        vertices -= effective_spacing
        if len(faces) <= max_faces or resolution == 0.44:
            xyz = np.stack([vertices[:, 2], vertices[:, 1], vertices[:, 0]], axis=1)
            return {
                'vertices': np.round(xyz, 3).tolist(),
                'faces': faces.astype(np.int32).tolist(),
            }

    return None


def build_mesh_json(
    image_cdhw: np.ndarray,
    tumour_mask: np.ndarray,
    spacing_dhw: tuple[float, float, float] | None,
    destination: Path,
) -> dict[str, object]:
    spacing = spacing_dhw or (1.0, 1.0, 1.0)
    brain_mask = np.any(np.isfinite(image_cdhw) & (image_cdhw != 0), axis=0)
    brain_mask = ndimage.binary_closing(brain_mask, iterations=1)
    brain_mask = ndimage.binary_fill_holes(brain_mask)
    # Remove isolated MRI non-zero speckles before rendering the outer surface.
    labels, count = ndimage.label(brain_mask)
    if count > 1:
        sizes = np.bincount(labels.ravel())
        sizes[0] = 0
        brain_mask = labels == int(np.argmax(sizes))
    payload = {
        "units": "mm" if spacing_dhw else "voxel",
        "brain": _mesh_payload(brain_mask, spacing, step_size=1, max_faces=95000, sigma=0.68),
        "tumour": _mesh_payload(tumour_mask, spacing, step_size=1, max_faces=60000, sigma=0.65),
    }
    destination.write_text(json.dumps(payload, separators=(",", ":")), encoding="utf-8")
    return {
        "brain_available": payload["brain"] is not None,
        "tumour_available": payload["tumour"] is not None,
        "units": payload["units"],
    }
