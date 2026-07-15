from __future__ import annotations

import re
import zipfile
from dataclasses import dataclass
from pathlib import Path
from typing import Sequence

import nibabel as nib
import numpy as np
from PIL import Image


SUPPORTED_IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".tif", ".tiff", ".bmp"}


@dataclass
class VolumeData:
    image: np.ndarray  # [4, D, H, W], channel order T1, T1CE, T2, FLAIR
    affine: np.ndarray | None
    spacing_dhw: tuple[float, float, float] | None
    reference: object | None
    source_type: str


def natural_key(path: Path) -> list[object]:
    return [int(part) if part.isdigit() else part.lower() for part in re.split(r"(\d+)", path.name)]


def is_nifti(path: Path) -> bool:
    lower = path.name.lower()
    return path.is_file() and (lower.endswith(".nii") or lower.endswith(".nii.gz"))


def safe_extract_zip(zip_path: Path, destination: Path) -> Path:
    destination.mkdir(parents=True, exist_ok=True)
    destination_resolved = destination.resolve()
    with zipfile.ZipFile(zip_path) as archive:
        if not archive.infolist():
            raise ValueError(f"Archive {zip_path.name} is empty.")
        for member in archive.infolist():
            member_path = (destination / member.filename).resolve()
            try:
                member_path.relative_to(destination_resolved)
            except ValueError as exc:
                raise ValueError(f"Unsafe path found inside {zip_path.name}.") from exc
            if member.file_size > 4 * 1024**3:
                raise ValueError(f"A file inside {zip_path.name} is too large.")
        archive.extractall(destination)
    return destination


def _validate_modalities(volumes: Sequence[np.ndarray]) -> None:
    shapes = {tuple(volume.shape) for volume in volumes}
    if len(shapes) != 1:
        raise ValueError(
            "All four MRI modalities must be co-registered and have identical shapes; "
            f"received {sorted(shapes)}."
        )
    shape = next(iter(shapes))
    if len(shape) != 3 or min(shape) < 8:
        raise ValueError(f"Each MRI modality must be a valid 3D volume; received shape {shape}.")
    if not any(np.any(np.isfinite(volume) & (volume != 0)) for volume in volumes):
        raise ValueError("The uploaded MRI volumes contain no finite non-zero voxels.")


def load_nifti_modalities(paths: Sequence[Path]) -> VolumeData:
    if len(paths) != 4 or not all(is_nifti(path) for path in paths):
        raise ValueError("NIfTI input requires exactly four .nii or .nii.gz files.")
    images = [nib.as_closest_canonical(nib.load(str(path))) for path in paths]
    for path, image in zip(paths, images):
        if len(image.shape) != 3:
            raise ValueError(f"{path.name} must be a single 3D NIfTI volume, not shape {image.shape}.")
    arrays = [np.asarray(image.dataobj, dtype=np.float32).transpose(2, 1, 0) for image in images]
    _validate_modalities(arrays)
    reference_affine = images[0].affine
    for current, path in zip(images[1:], paths[1:]):
        if not np.allclose(current.affine, reference_affine, atol=1e-3):
            raise ValueError(
                f"NIfTI geometry mismatch in {path.name}. Register/resample all modalities before inference."
            )
    spacing_xyz = nib.affines.voxel_sizes(reference_affine)
    spacing_dhw = (float(spacing_xyz[2]), float(spacing_xyz[1]), float(spacing_xyz[0]))
    return VolumeData(
        image=np.stack(arrays, axis=0),
        affine=reference_affine,
        spacing_dhw=spacing_dhw,
        reference=None,
        source_type="nifti",
    )


def load_ground_truth_nifti(path: Path, reference: VolumeData) -> np.ndarray:
    if not is_nifti(path):
        raise ValueError("Ground truth must be a .nii or .nii.gz file.")
    image = nib.as_closest_canonical(nib.load(str(path)))
    if len(image.shape) != 3:
        raise ValueError("Ground-truth segmentation must be a 3D NIfTI volume.")
    if reference.affine is not None and not np.allclose(image.affine, reference.affine, atol=1e-3):
        raise ValueError("Ground-truth affine does not match the MRI modalities.")
    mask = np.asarray(image.dataobj).transpose(2, 1, 0)
    if tuple(mask.shape) != tuple(reference.image.shape[1:]):
        raise ValueError(
            f"Ground-truth shape {mask.shape} does not match MRI shape {reference.image.shape[1:]}."
        )
    return (mask > 0).astype(np.uint8)


def _load_grayscale_stack(folder: Path) -> np.ndarray:
    paths = sorted(
        (path for path in folder.rglob("*") if path.is_file() and path.suffix.lower() in SUPPORTED_IMAGE_EXTENSIONS),
        key=natural_key,
    )
    if not paths:
        raise FileNotFoundError(f"No supported image slices were found in {folder.name}.")
    slices: list[np.ndarray] = []
    for path in paths:
        try:
            array = np.asarray(Image.open(path).convert("F"), dtype=np.float32)
        except Exception as exc:
            raise ValueError(f"Could not read image slice {path.name}.") from exc
        slices.append(array)
    shapes = {item.shape for item in slices}
    if len(shapes) != 1:
        raise ValueError(f"All 2D slices in {folder.name} must have the same dimensions.")
    if len(slices) < 8:
        raise ValueError(f"At least 8 ordered slices are required in {folder.name}; found {len(slices)}.")
    return np.stack(slices, axis=0)


def load_image_stack_modalities(folders: Sequence[Path]) -> VolumeData:
    if len(folders) != 4:
        raise ValueError("Image-stack input requires four modality folders.")
    volumes = [_load_grayscale_stack(folder) for folder in folders]
    _validate_modalities(volumes)
    return VolumeData(
        image=np.stack(volumes, axis=0),
        affine=None,
        spacing_dhw=None,
        reference=None,
        source_type="image_stack",
    )


def _read_dicom_series(folder: Path):
    try:
        import SimpleITK as sitk
    except ImportError as exc:
        raise RuntimeError("SimpleITK is required for DICOM reconstruction.") from exc
    series_ids = sitk.ImageSeriesReader.GetGDCMSeriesIDs(str(folder))
    if not series_ids:
        # A ZIP may contain one wrapper directory; search every directory for a series.
        candidates = [path for path in folder.rglob("*") if path.is_dir()]
        for candidate in candidates:
            current = sitk.ImageSeriesReader.GetGDCMSeriesIDs(str(candidate))
            if current:
                folder = candidate
                series_ids = current
                break
    if not series_ids:
        raise FileNotFoundError(f"No DICOM series was found in {folder.name}.")
    if len(series_ids) > 1:
        raise ValueError(f"Multiple DICOM series were found in {folder.name}; provide one series per modality.")
    names = sitk.ImageSeriesReader.GetGDCMSeriesFileNames(str(folder), series_ids[0])
    reader = sitk.ImageSeriesReader()
    reader.SetFileNames(names)
    image = reader.Execute()
    array = sitk.GetArrayFromImage(image).astype(np.float32)  # [D,H,W]
    return image, array


def load_dicom_modalities(folders: Sequence[Path]) -> VolumeData:
    if len(folders) != 4:
        raise ValueError("DICOM input requires four modality folders.")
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
                "DICOM modalities differ in size, spacing, origin, or direction. "
                "Co-register/resample them before inference."
            )
    spacing_xyz = reference.GetSpacing()
    return VolumeData(
        image=np.stack(arrays, axis=0),
        affine=None,
        spacing_dhw=(float(spacing_xyz[2]), float(spacing_xyz[1]), float(spacing_xyz[0])),
        reference=reference,
        source_type="dicom",
    )


def save_mask(mask_dhw: np.ndarray, volume: VolumeData, output_base: Path) -> list[Path]:
    paths: list[Path] = []
    npy_path = output_base.with_suffix(".npy")
    np.save(npy_path, mask_dhw.astype(np.uint8))
    paths.append(npy_path)

    if volume.source_type == "nifti" and volume.affine is not None:
        xyz = mask_dhw.transpose(2, 1, 0).astype(np.uint8)
        nifti_path = output_base.with_suffix(".nii.gz")
        nib.save(nib.Nifti1Image(xyz, volume.affine), str(nifti_path))
        paths.append(nifti_path)
    elif volume.source_type == "dicom" and volume.reference is not None:
        import SimpleITK as sitk

        image = sitk.GetImageFromArray(mask_dhw.astype(np.uint8))
        image.CopyInformation(volume.reference)
        nifti_path = output_base.with_suffix(".nii.gz")
        sitk.WriteImage(image, str(nifti_path))
        paths.append(nifti_path)
    return paths
