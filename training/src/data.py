"""Prepared-volume datasets and 3D patch sampling."""
from __future__ import annotations

from collections import OrderedDict
from dataclasses import dataclass
import json
from pathlib import Path
from typing import Any

import numpy as np
import pandas as pd
import torch
from torch.utils.data import Dataset, get_worker_info


@dataclass
class CachedCase:
    image: np.ndarray  # [C, D, H, W]
    mask: np.ndarray   # [1, D, H, W]
    positive_coordinates: np.ndarray
    brain_coordinates: np.ndarray
    metadata: dict[str, Any]


class CaseCache:
    def __init__(self, max_items: int = 4) -> None:
        self.max_items = max_items
        self._items: OrderedDict[str, CachedCase] = OrderedDict()

    def get(self, path: str) -> CachedCase:
        if path in self._items:
            self._items.move_to_end(path)
            return self._items[path]
        case = load_prepared_case(path)
        self._items[path] = case
        self._items.move_to_end(path)
        while len(self._items) > self.max_items:
            self._items.popitem(last=False)
        return case


def load_manifest(manifest_path: str | Path, split: str) -> list[dict[str, Any]]:
    dataframe = pd.read_csv(manifest_path)
    selected = dataframe.loc[dataframe["split"] == split].copy()
    if selected.empty:
        raise ValueError(f"No records found for split={split!r} in {manifest_path}")
    return selected.to_dict(orient="records")


def load_prepared_case(path: str | Path) -> CachedCase:
    with np.load(path, allow_pickle=False) as data:
        image = np.asarray(data["image"], dtype=np.float32)
        mask = np.asarray(data["mask"], dtype=np.uint8)
        meta_raw = data["metadata"].item() if data["metadata"].shape == () else str(data["metadata"])
    metadata = json.loads(str(meta_raw))
    if image.ndim != 4 or image.shape[0] != 4:
        raise ValueError(f"Expected image [4,D,H,W], got {image.shape} at {path}")
    if mask.ndim == 3:
        mask = mask[None]
    if mask.shape[0] != 1 or mask.shape[1:] != image.shape[1:]:
        raise ValueError(f"Mask/image mismatch at {path}: {mask.shape} vs {image.shape}")

    positive_coordinates = np.argwhere(mask[0] > 0)
    brain = np.any(np.abs(image) > 1e-6, axis=0)
    brain_coordinates = np.argwhere(brain)
    if brain_coordinates.size == 0:
        brain_coordinates = np.argwhere(np.ones_like(mask[0], dtype=bool))
    return CachedCase(image, mask, positive_coordinates, brain_coordinates, metadata)


def _pad_to_patch(
    image: np.ndarray,
    mask: np.ndarray,
    patch_size: tuple[int, int, int],
) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    spatial_shape = image.shape[1:]
    padding: list[tuple[int, int]] = [(0, 0)]
    before_offsets: list[int] = []
    for current, required in zip(spatial_shape, patch_size):
        total = max(required - current, 0)
        before = total // 2
        after = total - before
        padding.append((before, after))
        before_offsets.append(before)
    if any(before or after for before, after in padding[1:]):
        image = np.pad(image, padding, mode="constant")
        mask = np.pad(mask, padding, mode="constant")
    return image, mask, np.asarray(before_offsets, dtype=np.int64)


def _crop_around_center(
    image: np.ndarray,
    mask: np.ndarray,
    center: np.ndarray,
    patch_size: tuple[int, int, int],
) -> tuple[np.ndarray, np.ndarray]:
    image, mask, before_offsets = _pad_to_patch(image, mask, patch_size)
    shape = np.asarray(image.shape[1:], dtype=np.int64)
    patch = np.asarray(patch_size, dtype=np.int64)
    center = np.asarray(center, dtype=np.int64) + before_offsets
    center = np.minimum(np.maximum(center, 0), shape - 1)
    start = center - patch // 2
    start = np.minimum(np.maximum(start, 0), shape - patch)
    slices = tuple(slice(int(s), int(s + p)) for s, p in zip(start, patch))
    return image[(slice(None),) + slices], mask[(slice(None),) + slices]


def _augment(
    image: np.ndarray,
    mask: np.ndarray,
    rng: np.random.Generator,
    modality_dropout_probability: float,
) -> tuple[np.ndarray, np.ndarray]:
    for axis in (1, 2, 3):
        if rng.random() < 0.5:
            image = np.flip(image, axis=axis)
            mask = np.flip(mask, axis=axis)

    if rng.random() < 0.8:
        scale = rng.uniform(0.90, 1.10, size=(image.shape[0], 1, 1, 1)).astype(np.float32)
        shift = rng.uniform(-0.10, 0.10, size=(image.shape[0], 1, 1, 1)).astype(np.float32)
        image = image * scale + shift

    if rng.random() < 0.30:
        gamma = float(rng.uniform(0.80, 1.20))
        image = np.sign(image) * np.power(np.abs(image) + 1e-6, gamma)

    if rng.random() < 0.25:
        noise_std = float(rng.uniform(0.0, 0.05))
        image = image + rng.normal(0.0, noise_std, size=image.shape).astype(np.float32)

    if modality_dropout_probability > 0 and rng.random() < modality_dropout_probability:
        dropped = int(rng.integers(0, image.shape[0]))
        image[dropped] = 0.0

    return np.ascontiguousarray(image, dtype=np.float32), np.ascontiguousarray(mask, dtype=np.float32)


class RandomPatchDataset(Dataset[dict[str, torch.Tensor | str]]):
    """Samples a fixed number of random 3D patches from case-level prepared volumes."""

    def __init__(
        self,
        records: list[dict[str, Any]],
        patch_size: tuple[int, int, int],
        samples_per_epoch: int,
        positive_fraction: float = 0.80,
        modality_dropout_probability: float = 0.05,
        seed: int = 42,
        cache_items: int = 4,
    ) -> None:
        self.records = records
        self.patch_size = patch_size
        self.samples_per_epoch = samples_per_epoch
        self.positive_fraction = positive_fraction
        self.modality_dropout_probability = modality_dropout_probability
        self.seed = seed
        self.cache = CaseCache(max_items=cache_items)
        self._rngs: dict[int, np.random.Generator] = {}

    def __len__(self) -> int:
        return self.samples_per_epoch

    def _rng(self, index: int) -> np.random.Generator:
        del index
        worker = get_worker_info()
        worker_id = worker.id if worker else -1
        if worker_id not in self._rngs:
            worker_seed = int(worker.seed) if worker else self.seed
            self._rngs[worker_id] = np.random.default_rng(worker_seed + self.seed)
        return self._rngs[worker_id]

    def __getitem__(self, index: int) -> dict[str, torch.Tensor | str]:
        rng = self._rng(index)
        record = self.records[int(rng.integers(0, len(self.records)))]
        case = self.cache.get(str(record["path"]))

        use_positive = (
            case.positive_coordinates.size > 0 and rng.random() < self.positive_fraction
        )
        coordinates = case.positive_coordinates if use_positive else case.brain_coordinates
        center = coordinates[int(rng.integers(0, len(coordinates)))].copy()
        jitter = np.asarray(self.patch_size) // 6
        center += rng.integers(-jitter, jitter + 1, size=3)

        image, mask = _crop_around_center(case.image, case.mask, center, self.patch_size)
        image, mask = _augment(image, mask, rng, self.modality_dropout_probability)
        return {
            "image": torch.from_numpy(image),
            "mask": torch.from_numpy(mask),
            "case_id": str(record["case_id"]),
        }


class FullVolumeDataset(Dataset[dict[str, Any]]):
    def __init__(self, records: list[dict[str, Any]], cache_items: int = 2) -> None:
        self.records = records
        self.cache = CaseCache(max_items=cache_items)
        self._rngs: dict[int, np.random.Generator] = {}

    def __len__(self) -> int:
        return len(self.records)

    def __getitem__(self, index: int) -> dict[str, Any]:
        record = self.records[index]
        case = self.cache.get(str(record["path"]))
        return {
            "image": torch.from_numpy(np.ascontiguousarray(case.image, dtype=np.float32)),
            "mask": torch.from_numpy(np.ascontiguousarray(case.mask, dtype=np.float32)),
            "case_id": str(record["case_id"]),
            "source": str(record["source"]),
            "metadata": case.metadata,
        }
