"""Conservative 3D connected-component post-processing."""
from __future__ import annotations

import numpy as np
from scipy import ndimage


def remove_small_components(mask: np.ndarray, minimum_voxels: int = 64) -> np.ndarray:
    mask = np.asarray(mask, dtype=bool)
    if minimum_voxels <= 0 or not mask.any():
        return mask.astype(np.uint8)
    labels, count = ndimage.label(mask)
    if count == 0:
        return mask.astype(np.uint8)
    sizes = np.bincount(labels.ravel())
    keep = sizes >= minimum_voxels
    keep[0] = False
    return keep[labels].astype(np.uint8)


def fill_small_holes(mask: np.ndarray, maximum_hole_voxels: int = 64) -> np.ndarray:
    mask = np.asarray(mask, dtype=bool)
    filled = ndimage.binary_fill_holes(mask)
    holes = np.logical_and(filled, ~mask)
    labels, count = ndimage.label(holes)
    if count == 0:
        return mask.astype(np.uint8)
    sizes = np.bincount(labels.ravel())
    add = sizes <= maximum_hole_voxels
    add[0] = False
    return np.logical_or(mask, add[labels]).astype(np.uint8)


def postprocess_binary_mask(
    mask: np.ndarray,
    minimum_component_voxels: int = 64,
    maximum_hole_voxels: int = 64,
) -> np.ndarray:
    mask = remove_small_components(mask, minimum_component_voxels)
    return fill_small_holes(mask, maximum_hole_voxels)
