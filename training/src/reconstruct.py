"""Reconstruct aligned 2D MRI slices into a canonical 3D four-modality volume."""
from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
import re
from typing import Sequence

import h5py
import nibabel as nib
import numpy as np
from PIL import Image

from .prepare_data import (
    brain_bbox,
    crop_and_pad_divisible,
    reorder_channels,
    zscore_nonzero,
)


@dataclass
class ReconstructedVolume:
    image: np.ndarray  # [4,D,H,W], canonical T1,T1CE,T2,FLAIR
    affine: np.ndarray | None
    spacing_dhw: tuple[float, float, float] | None
    reference: object | None
    source_type: str


def natural_key(path: Path) -> list[object]:
    return [int(part) if part.isdigit() else part.lower() for part in re.split(r"(\d+)", path.name)]


def _validate_modalities(volumes: Sequence[np.ndarray]) -> None:
    shapes = {tuple(volume.shape) for volume in volumes}
    if len(shapes) != 1:
        raise ValueError(f"All modalities must be co-registered and have identical shapes; got {sorted(shapes)}")


def load_nifti_modalities(paths: Sequence[Path]) -> ReconstructedVolume:
    if len(paths) != 4:
        raise ValueError("Provide exactly four NIfTI paths in T1,T1CE,T2,FLAIR order")
    images = [nib.as_closest_canonical(nib.load(str(path))) for path in paths]
    arrays = [np.asarray(image.dataobj, dtype=np.float32).transpose(2, 1, 0) for image in images]
    _validate_modalities(arrays)
    reference_affine = images[0].affine
    for current in images[1:]:
        if not np.allclose(current.affine, reference_affine, atol=1e-3):
            raise ValueError("NIfTI modalities have different affine matrices; register them before inference")
    spacing_xyz = nib.affines.voxel_sizes(reference_affine)
    spacing_dhw = (float(spacing_xyz[2]), float(spacing_xyz[1]), float(spacing_xyz[0]))
    return ReconstructedVolume(
        image=np.stack(arrays, axis=0),
        affine=reference_affine,
        spacing_dhw=spacing_dhw,
        reference=None,
        source_type="nifti",
    )


def load_h5_volume(root: Path, volume_id: int, channel_order: Sequence[str]) -> ReconstructedVolume:
    pattern = re.compile(rf"volume_{volume_id}_slice_(\d+)\.h5$", re.IGNORECASE)
    files: list[tuple[int, Path]] = []
    for path in root.rglob("*.h5"):
        match = pattern.search(path.name)
        if match:
            files.append((int(match.group(1)), path))
    if not files:
        raise FileNotFoundError(f"No H5 slices found for volume {volume_id} under {root}")
    files.sort(key=lambda item: item[0])
    images: list[np.ndarray] = []
    for _, path in files:
        with h5py.File(path, "r") as handle:
            image_slice = np.asarray(handle["image"], dtype=np.float32)
        if image_slice.shape[-1] != 4 and image_slice.shape[0] == 4:
            image_slice = np.moveaxis(image_slice, 0, -1)
        images.append(image_slice)
    image = np.stack(images, axis=0).transpose(3, 0, 1, 2)
    image = reorder_channels(image, channel_order)
    return ReconstructedVolume(image, None, None, None, "h5")


def _load_grayscale_stack(folder: Path) -> np.ndarray:
    extensions = {".png", ".jpg", ".jpeg", ".tif", ".tiff", ".bmp"}
    paths = sorted((path for path in folder.iterdir() if path.suffix.lower() in extensions), key=natural_key)
    if not paths:
        raise FileNotFoundError(f"No supported image slices found in {folder}")
    slices = [np.asarray(Image.open(path).convert("F"), dtype=np.float32) for path in paths]
    if len({item.shape for item in slices}) != 1:
        raise ValueError(f"All slices in {folder} must have the same dimensions")
    return np.stack(slices, axis=0)


def load_image_stack_modalities(folders: Sequence[Path]) -> ReconstructedVolume:
    if len(folders) != 4:
        raise ValueError("Provide four slice folders in T1,T1CE,T2,FLAIR order")
    volumes = [_load_grayscale_stack(folder) for folder in folders]
    _validate_modalities(volumes)
    return ReconstructedVolume(np.stack(volumes, axis=0), None, None, None, "image_stack")


def _read_dicom_series(folder: Path):
    try:
        import SimpleITK as sitk
    except ImportError as exc:
        raise RuntimeError("SimpleITK is required for DICOM reconstruction") from exc
    series_ids = sitk.ImageSeriesReader.GetGDCMSeriesIDs(str(folder))
    if not series_ids:
        raise FileNotFoundError(f"No DICOM series found in {folder}")
    if len(series_ids) > 1:
        raise ValueError(f"Multiple DICOM series found in {folder}; provide one series per modality folder")
    names = sitk.ImageSeriesReader.GetGDCMSeriesFileNames(str(folder), series_ids[0])
    reader = sitk.ImageSeriesReader()
    reader.SetFileNames(names)
    image = reader.Execute()
    array = sitk.GetArrayFromImage(image).astype(np.float32)  # [D,H,W]
    return image, array


def load_dicom_modalities(folders: Sequence[Path]) -> ReconstructedVolume:
    if len(folders) != 4:
        raise ValueError("Provide four DICOM folders in T1,T1CE,T2,FLAIR order")
    pairs = [_read_dicom_series(folder) for folder in folders]
    references = [pair[0] for pair in pairs]
    arrays = [pair[1] for pair in pairs]
    _validate_modalities(arrays)
    reference = references[0]
    for current in references[1:]:
        geometry_matches = (
            current.GetSize() == reference.GetSize()
            and np.allclose(current.GetSpacing(), reference.GetSpacing(), atol=1e-5)
            and np.allclose(current.GetOrigin(), reference.GetOrigin(), atol=1e-3)
            and np.allclose(current.GetDirection(), reference.GetDirection(), atol=1e-5)
        )
        if not geometry_matches:
            raise ValueError(
                "DICOM modalities differ in size, spacing, origin, or direction; "
                "co-register/resample them before inference"
            )
    spacing_xyz = reference.GetSpacing()
    spacing_dhw = (float(spacing_xyz[2]), float(spacing_xyz[1]), float(spacing_xyz[0]))
    return ReconstructedVolume(np.stack(arrays, axis=0), None, spacing_dhw, reference, "dicom")


def preprocess_reconstructed_volume(volume: ReconstructedVolume, margin: int = 8):
    original_shape = list(volume.image.shape[1:])
    image = zscore_nonzero(volume.image)
    minimum, maximum = brain_bbox(image, margin=margin)
    dummy_mask = np.zeros(image.shape[1:], dtype=np.uint8)
    image, _, padding = crop_and_pad_divisible(image, dummy_mask, minimum, maximum, divisor=16)
    metadata = {
        "original_shape": original_shape,
        "crop_minimum": minimum,
        "crop_maximum": maximum,
        "padding": padding,
    }
    return image.astype(np.float32), metadata


def restore_mask_to_original(mask: np.ndarray, metadata: dict) -> np.ndarray:
    slices = []
    for axis, pair in enumerate(metadata["padding"]):
        before, after = pair
        stop = mask.shape[axis] - after if after else mask.shape[axis]
        slices.append(slice(before, stop))
    unpadded = mask[tuple(slices)]
    restored = np.zeros(metadata["original_shape"], dtype=mask.dtype)
    crop_slices = tuple(
        slice(start, stop)
        for start, stop in zip(metadata["crop_minimum"], metadata["crop_maximum"])
    )
    restored[crop_slices] = unpadded
    return restored
