from __future__ import annotations

from dataclasses import dataclass

import numpy as np
from scipy import ndimage


@dataclass(frozen=True)
class PreprocessMetadata:
    original_shape: tuple[int, int, int]
    crop_minimum: tuple[int, int, int]
    crop_maximum: tuple[int, int, int]
    padding: tuple[tuple[int, int], tuple[int, int], tuple[int, int]]


def zscore_nonzero(image: np.ndarray) -> np.ndarray:
    if image.ndim != 4 or image.shape[0] != 4:
        raise ValueError(f"Expected MRI image shape [4,D,H,W], received {image.shape}.")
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


def brain_bbox(image: np.ndarray, margin: int = 8) -> tuple[tuple[int, int, int], tuple[int, int, int]]:
    brain = np.any(np.abs(image) > 1e-6, axis=0)
    coordinates = np.argwhere(brain)
    if coordinates.size == 0:
        return (0, 0, 0), tuple(int(value) for value in image.shape[1:])
    minimum = np.maximum(coordinates.min(axis=0) - margin, 0)
    maximum = np.minimum(coordinates.max(axis=0) + 1 + margin, image.shape[1:])
    return tuple(int(value) for value in minimum), tuple(int(value) for value in maximum)


def crop_and_pad_divisible(
    image: np.ndarray,
    minimum: tuple[int, int, int],
    maximum: tuple[int, int, int],
    divisor: int = 16,
) -> tuple[np.ndarray, tuple[tuple[int, int], tuple[int, int], tuple[int, int]]]:
    slices = tuple(slice(start, stop) for start, stop in zip(minimum, maximum))
    cropped = image[(slice(None),) + slices]
    padding: list[tuple[int, int]] = []
    for size in cropped.shape[1:]:
        total = (divisor - size % divisor) % divisor
        padding.append((total // 2, total - total // 2))
    padded = np.pad(cropped, [(0, 0), *padding], mode="constant")
    return padded.astype(np.float32), tuple(padding)  # type: ignore[return-value]


def preprocess_volume(image: np.ndarray, margin: int = 8) -> tuple[np.ndarray, PreprocessMetadata]:
    original_shape = tuple(int(value) for value in image.shape[1:])
    normalized = zscore_nonzero(image)
    minimum, maximum = brain_bbox(normalized, margin=margin)
    prepared, padding = crop_and_pad_divisible(normalized, minimum, maximum, divisor=16)
    metadata = PreprocessMetadata(
        original_shape=original_shape,
        crop_minimum=minimum,
        crop_maximum=maximum,
        padding=padding,
    )
    return prepared, metadata


def _unpad(array: np.ndarray, padding: tuple[tuple[int, int], tuple[int, int], tuple[int, int]]) -> np.ndarray:
    slices = []
    for axis, (before, after) in enumerate(padding):
        stop = array.shape[axis] - after if after else array.shape[axis]
        slices.append(slice(before, stop))
    return array[tuple(slices)]


def restore_to_original(array: np.ndarray, metadata: PreprocessMetadata) -> np.ndarray:
    unpadded = _unpad(array, metadata.padding)
    restored = np.zeros(metadata.original_shape, dtype=array.dtype)
    crop_slices = tuple(
        slice(start, stop) for start, stop in zip(metadata.crop_minimum, metadata.crop_maximum)
    )
    expected_shape = tuple(stop - start for start, stop in zip(metadata.crop_minimum, metadata.crop_maximum))
    if tuple(unpadded.shape) != expected_shape:
        raise ValueError(f"Restoration shape mismatch: {unpadded.shape} versus {expected_shape}.")
    restored[crop_slices] = unpadded
    return restored


def remove_small_components(mask: np.ndarray, minimum_voxels: int = 64) -> np.ndarray:
    binary = np.asarray(mask, dtype=bool)
    if minimum_voxels <= 0 or not binary.any():
        return binary.astype(np.uint8)
    labels, count = ndimage.label(binary)
    if count == 0:
        return binary.astype(np.uint8)
    sizes = np.bincount(labels.ravel())
    keep = sizes >= minimum_voxels
    keep[0] = False
    return keep[labels].astype(np.uint8)


def fill_small_holes(mask: np.ndarray, maximum_hole_voxels: int = 64) -> np.ndarray:
    binary = np.asarray(mask, dtype=bool)
    filled = ndimage.binary_fill_holes(binary)
    holes = np.logical_and(filled, ~binary)
    labels, count = ndimage.label(holes)
    if count == 0:
        return binary.astype(np.uint8)
    sizes = np.bincount(labels.ravel())
    add = sizes <= maximum_hole_voxels
    add[0] = False
    return np.logical_or(binary, add[labels]).astype(np.uint8)


def postprocess_mask(mask: np.ndarray, minimum_component_voxels: int = 64, maximum_hole_voxels: int = 64) -> np.ndarray:
    result = remove_small_components(mask, minimum_component_voxels)
    return fill_small_holes(result, maximum_hole_voxels)


def binary_metrics(prediction: np.ndarray, target: np.ndarray, eps: float = 1e-7) -> dict[str, float]:
    predicted = np.asarray(prediction, dtype=bool).reshape(-1)
    truth = np.asarray(target, dtype=bool).reshape(-1)
    if predicted.shape != truth.shape:
        raise ValueError("Prediction and target shapes differ.")
    tp = int(np.logical_and(predicted, truth).sum())
    fp = int(np.logical_and(predicted, ~truth).sum())
    fn = int(np.logical_and(~predicted, truth).sum())
    tn = int(np.logical_and(~predicted, ~truth).sum())
    return {
        "dice": float((2 * tp + eps) / (2 * tp + fp + fn + eps)),
        "iou": float((tp + eps) / (tp + fp + fn + eps)),
        "sensitivity": float((tp + eps) / (tp + fn + eps)),
        "specificity": float((tn + eps) / (tn + fp + eps)),
        "precision": float((tp + eps) / (tp + fp + eps)),
    }
