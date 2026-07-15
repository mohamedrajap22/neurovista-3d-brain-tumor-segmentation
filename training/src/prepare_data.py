"""Prepare MSD Task01 and BraTS 2021 NIfTI volumes for 3D segmentation.

The unified model input is four channels in canonical order
[T1, T1CE/T1Gd, T2, FLAIR]. The unified target is a binary whole-tumour
mask, where every non-zero BraTS label is treated as tumour.

The module keeps the legacy BraTS 2020 HDF5 reader because it is useful for
reconstruction tests and backward-compatible inference, but the main CLI in
this package is intended for BraTS 2021 NIfTI data.
"""
from __future__ import annotations

import argparse
from collections import defaultdict
import hashlib
import json
import logging
from pathlib import Path
import re
import shutil
from typing import Iterable, Iterator

import h5py
import nibabel as nib
import numpy as np
import pandas as pd
from scipy.ndimage import zoom
from tqdm import tqdm

LOGGER = logging.getLogger("prepare_data")
CANONICAL_MODALITIES = ("t1", "t1ce", "t2", "flair")
H5_PATTERN = re.compile(r"volume_(\d+)_slice_(\d+)\.h5$", re.IGNORECASE)
BRATS21_SEGMENTATION_SUFFIX = "_seg.nii.gz"


def normalise_modality_name(name: str) -> str:
    value = name.lower().replace("-", "").replace("_", "").replace(" ", "")
    mapping = {
        "t1": "t1",
        "t1w": "t1",
        "t1weighted": "t1",
        "t1ce": "t1ce",
        "t1c": "t1ce",
        "t1gd": "t1ce",
        "t1gad": "t1ce",
        "t1post": "t1ce",
        "t2": "t2",
        "t2w": "t2",
        "t2weighted": "t2",
        "flair": "flair",
        "t2flair": "flair",
    }
    if value not in mapping:
        raise ValueError(f"Unsupported modality name: {name!r}")
    return mapping[value]


def reorder_channels(image: np.ndarray, current_order: Iterable[str]) -> np.ndarray:
    current = [normalise_modality_name(item) for item in current_order]
    if len(current) != image.shape[0]:
        raise ValueError(f"Channel order {current} does not match image shape {image.shape}")
    if len(set(current)) != len(current):
        raise ValueError(f"Duplicate modality names in channel order: {current}")
    missing = [name for name in CANONICAL_MODALITIES if name not in current]
    if missing:
        raise ValueError(f"Missing modalities {missing}; received {current}")
    indices = [current.index(name) for name in CANONICAL_MODALITIES]
    return image[indices]


def zscore_nonzero(image: np.ndarray) -> np.ndarray:
    output = np.zeros_like(image, dtype=np.float32)
    for channel in range(image.shape[0]):
        values = image[channel].astype(np.float32, copy=False)
        mask = np.isfinite(values) & (values != 0)
        if not np.any(mask):
            continue
        selected = values[mask]
        mean = float(selected.mean())
        std = max(float(selected.std()), 1e-6)
        output[channel, mask] = (selected - mean) / std
    return output


def brain_bbox(image: np.ndarray, margin: int = 8) -> tuple[list[int], list[int]]:
    brain = np.any(np.abs(image) > 1e-6, axis=0)
    coordinates = np.argwhere(brain)
    if coordinates.size == 0:
        return [0, 0, 0], list(image.shape[1:])
    minimum = np.maximum(coordinates.min(axis=0) - margin, 0)
    maximum = np.minimum(coordinates.max(axis=0) + 1 + margin, image.shape[1:])
    return minimum.astype(int).tolist(), maximum.astype(int).tolist()


def crop_and_pad_divisible(
    image: np.ndarray,
    mask: np.ndarray,
    minimum: list[int],
    maximum: list[int],
    divisor: int = 16,
) -> tuple[np.ndarray, np.ndarray, list[list[int]]]:
    slices = tuple(slice(start, stop) for start, stop in zip(minimum, maximum))
    image = image[(slice(None),) + slices]
    mask = mask[slices]
    padding: list[list[int]] = []
    for size in image.shape[1:]:
        total = (divisor - size % divisor) % divisor
        padding.append([total // 2, total - total // 2])
    image_padding = [(0, 0)] + [tuple(pair) for pair in padding]
    mask_padding = [tuple(pair) for pair in padding]
    image = np.pad(image, image_padding, mode="constant")
    mask = np.pad(mask, mask_padding, mode="constant")
    return image, mask, padding


def _resample_small(array: np.ndarray, target: tuple[int, int, int], order: int) -> np.ndarray:
    current = np.asarray(array.shape[-3:], dtype=np.float64)
    factors = np.asarray(target, dtype=np.float64) / current
    if array.ndim == 4:
        return np.stack(
            [zoom(channel, factors, order=order, prefilter=False) for channel in array],
            axis=0,
        )
    return zoom(array, factors, order=order, prefilter=False)


def volume_fingerprints(image: np.ndarray, mask: np.ndarray) -> tuple[str, str]:
    """Return strict and coarse perceptual hashes for cross-source deduplication.

    Canonical orientation and non-zero z-scoring are applied before this function.
    The coarse hash is still based on tens of thousands of quantised voxels, so an
    exact collision between unrelated patients is highly unlikely, while it is more
    tolerant of small storage/rounding differences than the strict hash.
    """
    strict_image = _resample_small(image, (20, 40, 40), order=1)
    strict_mask = _resample_small(mask.astype(np.float32), (20, 40, 40), order=0)
    strict_quantised = np.rint(np.clip(strict_image, -5.0, 5.0) * 16.0).astype(np.int8)
    strict_payload = strict_quantised.tobytes() + (strict_mask > 0.5).astype(np.uint8).tobytes()

    coarse_image = _resample_small(image, (12, 24, 24), order=1)
    coarse_mask = _resample_small(mask.astype(np.float32), (12, 24, 24), order=0)
    coarse_quantised = np.rint(np.clip(coarse_image, -4.0, 4.0) * 4.0).astype(np.int8)
    coarse_payload = coarse_quantised.tobytes() + (coarse_mask > 0.5).astype(np.uint8).tobytes()

    return (
        hashlib.sha256(strict_payload).hexdigest(),
        hashlib.sha256(coarse_payload).hexdigest(),
    )


def save_case(output_path: Path, image: np.ndarray, mask: np.ndarray, metadata: dict) -> None:
    output_path.parent.mkdir(parents=True, exist_ok=True)
    np.savez_compressed(
        output_path,
        image=image.astype(np.float16),
        mask=mask[None].astype(np.uint8),
        metadata=np.asarray(json.dumps(metadata, sort_keys=True)),
    )


def _is_real_nifti(path: Path) -> bool:
    return (
        path.is_file()
        and not path.name.startswith(".")
        and path.name.endswith((".nii", ".nii.gz"))
        and path.stat().st_size > 0
    )


def _canonical_nifti(path: Path) -> nib.Nifti1Image:
    return nib.as_closest_canonical(nib.load(str(path)))


def _assert_same_geometry(images: list[nib.Nifti1Image], paths: list[Path]) -> None:
    shapes = {tuple(image.shape[:3]) for image in images}
    if len(shapes) != 1:
        raise ValueError(f"Modalities have different shapes: {dict(zip(map(str, paths), shapes))}")
    reference = images[0].affine
    for image, path in zip(images[1:], paths[1:]):
        if not np.allclose(image.affine, reference, atol=1e-3):
            raise ValueError(f"Modality geometry differs from reference: {path}")


def find_msd_root(root: Path) -> Path:
    candidates = [root]
    candidates.extend(path for path in root.rglob("Task01_BrainTumour") if path.is_dir())
    for candidate in candidates:
        if (candidate / "imagesTr").is_dir() and (candidate / "labelsTr").is_dir():
            return candidate
    raise FileNotFoundError(f"Could not find imagesTr and labelsTr under {root}")


def msd_modality_order(msd_root: Path) -> tuple[str, ...]:
    dataset_json = msd_root / "dataset.json"
    if not dataset_json.exists():
        LOGGER.warning("dataset.json not found; using MSD documented order FLAIR,T1,T1CE,T2")
        return ("flair", "t1", "t1ce", "t2")
    content = json.loads(dataset_json.read_text())
    modality_map = content.get("modality") or content.get("channel_names")
    if not modality_map:
        return ("flair", "t1", "t1ce", "t2")
    ordered = [modality_map[str(index)] for index in range(len(modality_map))]
    return tuple(normalise_modality_name(item) for item in ordered)


def iter_msd_cases(root: Path, limit: int | None = None) -> Iterator[dict]:
    msd_root = find_msd_root(root)
    order = msd_modality_order(msd_root)
    images = sorted(path for path in (msd_root / "imagesTr").iterdir() if _is_real_nifti(path))
    if limit is not None:
        images = images[:limit]

    for image_path in images:
        label_path = msd_root / "labelsTr" / image_path.name
        if not _is_real_nifti(label_path):
            LOGGER.warning("Skipping MSD image without a real matching label: %s", image_path)
            continue

        image_nii = _canonical_nifti(image_path)
        label_nii = _canonical_nifti(label_path)
        if not np.allclose(image_nii.affine, label_nii.affine, atol=1e-3):
            raise ValueError(f"MSD image/label affine mismatch for {image_path.name}")

        image_xyz = np.asarray(image_nii.dataobj, dtype=np.float32)
        label_xyz = np.asarray(label_nii.dataobj)
        if image_xyz.ndim != 4:
            raise ValueError(f"Expected 4D MSD image, got {image_xyz.shape} at {image_path}")
        if image_xyz.shape[-1] == 4:
            image_cxyz = np.moveaxis(image_xyz, -1, 0)
        elif image_xyz.shape[0] == 4:
            image_cxyz = image_xyz
        else:
            raise ValueError(f"Cannot identify MSD channel axis: {image_xyz.shape}")
        if label_xyz.ndim != 3:
            raise ValueError(f"Expected 3D MSD label, got {label_xyz.shape} at {label_path}")

        image = image_cxyz.transpose(0, 3, 2, 1)  # [C,Z,Y,X]
        label = label_xyz.transpose(2, 1, 0)       # [Z,Y,X]
        image = reorder_channels(image, order)
        case_name = image_path.name.removesuffix(".nii.gz").removesuffix(".nii")
        spacing_xyz = nib.affines.voxel_sizes(image_nii.affine)

        yield {
            "source": "msd_task01",
            "case_id": f"MSD_{case_name}",
            "image": image,
            "mask": label > 0,
            "affine": image_nii.affine.tolist(),
            "spacing_dhw": [float(spacing_xyz[2]), float(spacing_xyz[1]), float(spacing_xyz[0])],
            "source_path": str(image_path),
            "original_shape": list(image.shape[1:]),
        }


def discover_brats2021_cases(root: Path) -> list[dict[str, Path]]:
    cases: list[dict[str, Path]] = []
    for segmentation in sorted(root.rglob(f"*{BRATS21_SEGMENTATION_SUFFIX}")):
        if segmentation.name.startswith(".") or not _is_real_nifti(segmentation):
            continue
        prefix = segmentation.name.removesuffix(BRATS21_SEGMENTATION_SUFFIX)
        parent = segmentation.parent
        paths = {
            "case_id": Path(prefix),
            "seg": segmentation,
            "t1": parent / f"{prefix}_t1.nii.gz",
            "t1ce": parent / f"{prefix}_t1ce.nii.gz",
            "t2": parent / f"{prefix}_t2.nii.gz",
            "flair": parent / f"{prefix}_flair.nii.gz",
        }
        missing = [name for name in CANONICAL_MODALITIES if not _is_real_nifti(paths[name])]
        if missing:
            LOGGER.warning("Skipping %s; missing modalities: %s", prefix, missing)
            continue
        cases.append(paths)
    if not cases:
        raise FileNotFoundError(
            f"No complete BraTS 2021 cases found under {root}. Expected *_seg.nii.gz plus "
            "matching _t1, _t1ce, _t2 and _flair files."
        )
    return cases


def iter_brats2021_cases(root: Path, limit: int | None = None) -> Iterator[dict]:
    cases = discover_brats2021_cases(root)
    if limit is not None:
        cases = cases[:limit]

    for case in cases:
        modality_paths = [case[name] for name in CANONICAL_MODALITIES]
        modality_images = [_canonical_nifti(path) for path in modality_paths]
        segmentation_image = _canonical_nifti(case["seg"])
        _assert_same_geometry(modality_images + [segmentation_image], modality_paths + [case["seg"]])

        arrays_xyz = [np.asarray(image.dataobj, dtype=np.float32) for image in modality_images]
        if any(array.ndim != 3 for array in arrays_xyz):
            raise ValueError(f"BraTS 2021 modalities must be 3D for {case['case_id']}")
        segmentation_xyz = np.asarray(segmentation_image.dataobj)
        if segmentation_xyz.ndim != 3:
            raise ValueError(f"BraTS 2021 segmentation must be 3D for {case['case_id']}")

        image_cxyz = np.stack(arrays_xyz, axis=0)
        image = image_cxyz.transpose(0, 3, 2, 1)       # [C,Z,Y,X]
        mask = (segmentation_xyz > 0).transpose(2, 1, 0)
        reference = modality_images[0]
        spacing_xyz = nib.affines.voxel_sizes(reference.affine)
        original_id = str(case["case_id"])

        yield {
            "source": "brats2021",
            "case_id": f"BRATS21_{original_id}",
            "image": image,
            "mask": mask,
            "affine": reference.affine.tolist(),
            "spacing_dhw": [float(spacing_xyz[2]), float(spacing_xyz[1]), float(spacing_xyz[0])],
            "source_path": str(case["seg"].parent),
            "original_shape": list(image.shape[1:]),
            "original_case_id": original_id,
        }


# Legacy reader retained for backward-compatible tests and HDF5 inference.
def group_h5_files(root: Path) -> dict[int, list[tuple[int, Path]]]:
    groups: dict[int, list[tuple[int, Path]]] = defaultdict(list)
    for path in root.rglob("*.h5"):
        match = H5_PATTERN.search(path.name)
        if match:
            groups[int(match.group(1))].append((int(match.group(2)), path))
    if not groups:
        raise FileNotFoundError(f"No volume_<id>_slice_<id>.h5 files found under {root}")
    return groups


def iter_brats_h5_cases(
    root: Path,
    h5_order: tuple[str, ...],
    limit: int | None = None,
) -> Iterator[dict]:
    groups = group_h5_files(root)
    volume_ids = sorted(groups)
    if limit is not None:
        volume_ids = volume_ids[:limit]
    for volume_id in volume_ids:
        files = sorted(groups[volume_id], key=lambda item: item[0])
        slice_numbers = [item[0] for item in files]
        if len(files) < 32:
            LOGGER.warning("Skipping volume %s: only %s slices", volume_id, len(files))
            continue
        images: list[np.ndarray] = []
        masks: list[np.ndarray] = []
        for _, path in files:
            with h5py.File(path, "r") as handle:
                if "image" not in handle or "mask" not in handle:
                    raise KeyError(f"H5 file requires image and mask keys: {path}")
                image_slice = np.asarray(handle["image"], dtype=np.float32)
                mask_slice = np.asarray(handle["mask"])
            if image_slice.ndim != 3:
                raise ValueError(f"Expected H5 image [H,W,C], got {image_slice.shape} at {path}")
            if image_slice.shape[-1] != 4 and image_slice.shape[0] == 4:
                image_slice = np.moveaxis(image_slice, 0, -1)
            if image_slice.shape[-1] != 4:
                raise ValueError(f"Expected four H5 modalities, got {image_slice.shape} at {path}")
            if mask_slice.ndim == 3:
                if mask_slice.shape[-1] in {1, 3, 4}:
                    mask_slice = np.any(mask_slice > 0, axis=-1)
                elif mask_slice.shape[0] in {1, 3, 4}:
                    mask_slice = np.any(mask_slice > 0, axis=0)
                else:
                    raise ValueError(f"Cannot identify H5 mask channel axis: {mask_slice.shape}")
            elif mask_slice.ndim == 2:
                mask_slice = mask_slice > 0
            else:
                raise ValueError(f"Unsupported H5 mask shape {mask_slice.shape}")
            images.append(image_slice)
            masks.append(mask_slice)

        image = np.stack(images, axis=0).transpose(3, 0, 1, 2)
        image = reorder_channels(image, h5_order)
        mask = np.stack(masks, axis=0).astype(bool)
        yield {
            "source": "brats2020_h5",
            "case_id": f"BRATS20_{volume_id:03d}",
            "image": image,
            "mask": mask,
            "affine": None,
            "spacing_dhw": None,
            "source_path": str(files[0][1].parent),
            "original_shape": list(image.shape[1:]),
            "slice_start": int(slice_numbers[0]),
            "slice_end": int(slice_numbers[-1]),
        }


def prepare_case(raw: dict, output_root: Path, margin: int) -> dict:
    image = zscore_nonzero(raw["image"])
    mask = raw["mask"].astype(np.uint8)
    if image.shape[1:] != mask.shape:
        raise ValueError(f"Image/mask mismatch for {raw['case_id']}: {image.shape} vs {mask.shape}")
    strict_fingerprint, coarse_fingerprint = volume_fingerprints(image, mask)
    minimum, maximum = brain_bbox(image, margin=margin)
    image, mask, padding = crop_and_pad_divisible(image, mask, minimum, maximum, divisor=16)
    tumour_voxels = int(mask.sum())
    brain_voxels = int(np.any(np.abs(image) > 1e-6, axis=0).sum())
    tumour_fraction = tumour_voxels / max(brain_voxels, 1)
    path = output_root / raw["source"] / f"{raw['case_id']}.npz"
    metadata = {key: value for key, value in raw.items() if key not in {"image", "mask"}}
    metadata.update(
        {
            "canonical_modalities": list(CANONICAL_MODALITIES),
            "crop_minimum": minimum,
            "crop_maximum": maximum,
            "padding": padding,
            "prepared_shape": list(image.shape[1:]),
            "tumour_voxels": tumour_voxels,
            "brain_voxels": brain_voxels,
            "tumour_fraction": tumour_fraction,
            "fingerprint": strict_fingerprint,
            "coarse_fingerprint": coarse_fingerprint,
        }
    )
    save_case(path, image, mask, metadata)
    return {
        "case_id": raw["case_id"],
        "source": raw["source"],
        "path": str(path),
        "fingerprint": strict_fingerprint,
        "coarse_fingerprint": coarse_fingerprint,
        "tumour_voxels": tumour_voxels,
        "brain_voxels": brain_voxels,
        "tumour_fraction": tumour_fraction,
        "prepared_d": image.shape[1],
        "prepared_h": image.shape[2],
        "prepared_w": image.shape[3],
    }


def assign_splits(
    records: pd.DataFrame,
    seed: int,
    val_fraction: float,
    test_fraction: float,
) -> pd.DataFrame:
    if val_fraction <= 0 or test_fraction <= 0 or val_fraction + test_fraction >= 0.5:
        raise ValueError("Use positive val/test fractions with sum below 0.5")
    dataframe = records.copy()
    dataframe["split"] = "train"
    rng = np.random.default_rng(seed)

    for _, source_frame in dataframe.groupby("source"):
        ranked = source_frame["tumour_fraction"].rank(method="first", pct=True)
        bins = np.minimum((ranked * 5).astype(int), 4)
        for bin_id in sorted(bins.unique()):
            indices = source_frame.index[bins == bin_id].to_numpy()
            rng.shuffle(indices)
            n = len(indices)
            n_test = max(1, int(round(n * test_fraction))) if n >= 5 else 0
            n_val = max(1, int(round(n * val_fraction))) if n >= 5 else 0
            if n_test + n_val >= n:
                n_test = 1 if n >= 3 else 0
                n_val = 1 if n >= 3 else 0
            dataframe.loc[indices[:n_test], "split"] = "test"
            dataframe.loc[indices[n_test:n_test + n_val], "split"] = "val"

    for required_split in ("val", "test"):
        if not (dataframe["split"] == required_split).any() and len(dataframe) >= 3:
            candidate = dataframe.index[dataframe["split"] == "train"][0]
            dataframe.loc[candidate, "split"] = required_split
    return dataframe


def _reset_output(output_root: Path, overwrite: bool) -> None:
    manifest = output_root / "manifest.csv"
    if manifest.exists() and not overwrite:
        raise FileExistsError(f"{manifest} exists. Pass --overwrite to rebuild.")
    if overwrite:
        shutil.rmtree(output_root / "cases", ignore_errors=True)
        for filename in ("manifest.csv", "duplicates_removed.csv", "preparation_summary.json"):
            (output_root / filename).unlink(missing_ok=True)
    output_root.mkdir(parents=True, exist_ok=True)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--msd-root", type=Path, required=True)
    source_group = parser.add_mutually_exclusive_group(required=True)
    source_group.add_argument("--brats2021-root", type=Path)
    source_group.add_argument("--brats-h5-root", type=Path)
    parser.add_argument("--output-root", type=Path, required=True)
    parser.add_argument("--h5-channel-order", default="t1,t1ce,t2,flair")
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--val-fraction", type=float, default=0.10)
    parser.add_argument("--test-fraction", type=float, default=0.10)
    parser.add_argument("--margin", type=int, default=8)
    parser.add_argument("--limit-per-source", type=int, default=None)
    parser.add_argument("--overwrite", action="store_true")
    args = parser.parse_args()

    logging.basicConfig(level=logging.INFO, format="%(asctime)s | %(levelname)s | %(message)s")
    _reset_output(args.output_root, args.overwrite)

    iterators: list[Iterator[dict]] = [iter_msd_cases(args.msd_root, limit=args.limit_per_source)]
    if args.brats2021_root is not None:
        iterators.append(iter_brats2021_cases(args.brats2021_root, limit=args.limit_per_source))
        second_source = "brats2021"
    else:
        h5_order = tuple(item.strip() for item in args.h5_channel_order.split(","))
        iterators.append(iter_brats_h5_cases(args.brats_h5_root, h5_order, limit=args.limit_per_source))
        second_source = "brats2020_h5"

    prepared: list[dict] = []
    duplicates: list[dict] = []
    seen_strict: dict[str, str] = {}
    seen_coarse: dict[str, str] = {}

    for iterator in iterators:
        for raw in tqdm(iterator, desc="Preparing 3D cases"):
            record = prepare_case(raw, args.output_root / "cases", margin=args.margin)
            strict = record["fingerprint"]
            coarse = record["coarse_fingerprint"]
            duplicate_of = seen_strict.get(strict) or seen_coarse.get(coarse)
            if duplicate_of is not None:
                record["duplicate_of"] = duplicate_of
                duplicates.append(record)
                Path(record["path"]).unlink(missing_ok=True)
                LOGGER.warning("Removed probable cross-source duplicate %s (same as %s)", record["case_id"], duplicate_of)
                continue
            seen_strict[strict] = record["case_id"]
            seen_coarse[coarse] = record["case_id"]
            prepared.append(record)

    dataframe = pd.DataFrame(prepared)
    if dataframe.empty:
        raise RuntimeError("No cases were prepared")
    dataframe = assign_splits(dataframe, args.seed, args.val_fraction, args.test_fraction)
    dataframe.to_csv(args.output_root / "manifest.csv", index=False)
    pd.DataFrame(duplicates).to_csv(args.output_root / "duplicates_removed.csv", index=False)

    summary = {
        "dataset_version": "msd_task01_plus_" + second_source,
        "total_kept": int(len(dataframe)),
        "duplicates_removed": int(len(duplicates)),
        "by_source": {str(key): int(value) for key, value in dataframe.groupby("source").size().to_dict().items()},
        "by_split": {str(key): int(value) for key, value in dataframe.groupby("split").size().to_dict().items()},
        "canonical_modalities": list(CANONICAL_MODALITIES),
        "target": "binary_whole_tumour",
        "split_level": "patient_case",
    }
    (args.output_root / "preparation_summary.json").write_text(json.dumps(summary, indent=2))
    LOGGER.info("Preparation complete: %s", json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
