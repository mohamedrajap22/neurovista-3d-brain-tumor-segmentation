from pathlib import Path

import h5py
import numpy as np

from src.prepare_data import iter_brats_h5_cases


def test_h5_slices_are_sorted_and_stacked_into_3d(tmp_path: Path):
    # Write in reverse order to verify sorting by the slice number in the filename.
    for slice_index in reversed(range(32)):
        path = tmp_path / f"volume_7_slice_{slice_index}.h5"
        image = np.zeros((4, 5, 4), dtype=np.float32)
        image[..., 0] = slice_index       # T1
        image[..., 1] = slice_index + 10  # T1CE
        image[..., 2] = slice_index + 20  # T2
        image[..., 3] = slice_index + 30  # FLAIR
        mask = np.zeros((4, 5, 3), dtype=np.uint8)
        if slice_index == 9:
            mask[1, 2, 0] = 1
        with h5py.File(path, "w") as handle:
            handle.create_dataset("image", data=image)
            handle.create_dataset("mask", data=mask)

    cases = list(iter_brats_h5_cases(tmp_path, ("t1", "t1ce", "t2", "flair")))
    assert len(cases) == 1
    case = cases[0]
    assert case["image"].shape == (4, 32, 4, 5)
    assert case["mask"].shape == (32, 4, 5)
    assert case["image"][0, 9, 0, 0] == 9
    assert case["image"][3, 9, 0, 0] == 39
    assert case["mask"][9, 1, 2]
