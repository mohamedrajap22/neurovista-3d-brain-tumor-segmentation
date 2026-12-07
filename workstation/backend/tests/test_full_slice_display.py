"""The API generates a full plane PNG; the frontend uses CSS object-fit: contain."""
from pathlib import Path

import numpy as np

from app.services.visualization import render_slice


def test_all_planes_keep_original_extent(tmp_path: Path):
    shape = (17, 26, 34)
    mri = np.arange(np.prod(shape), dtype=np.float32).reshape(shape)
    mri = ((mri / mri.max()) * 255).astype(np.uint8)
    mask = np.zeros(shape, dtype=np.uint8)
    mask[4:12, 7:20, 8:26] = 1
    file_path = tmp_path / 'display.npz'
    np.savez_compressed(file_path, flair=mri, mask=mask, probability=mask.astype(np.float16))
    assert render_slice(file_path, 'axial', 8, 'overlay', 'FLAIR').size == (26, 34)
    assert render_slice(file_path, 'coronal', 10, 'overlay', 'FLAIR').size == (17, 34)
    assert render_slice(file_path, 'sagittal', 14, 'overlay', 'FLAIR').size == (17, 26)
