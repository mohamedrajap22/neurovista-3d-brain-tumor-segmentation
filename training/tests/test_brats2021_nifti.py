from pathlib import Path

import nibabel as nib
import numpy as np

from src.prepare_data import discover_brats2021_cases, iter_brats2021_cases


def _save(path: Path, array: np.ndarray) -> None:
    nib.save(nib.Nifti1Image(array, np.eye(4)), str(path))


def test_brats2021_case_is_discovered_and_loaded(tmp_path: Path):
    case_dir = tmp_path / "BraTS2021_00001"
    case_dir.mkdir()
    prefix = "BraTS2021_00001"
    shape = (8, 10, 12)

    for index, modality in enumerate(("t1", "t1ce", "t2", "flair"), start=1):
        volume = np.zeros(shape, dtype=np.float32)
        volume[2:6, 3:8, 4:10] = float(index)
        _save(case_dir / f"{prefix}_{modality}.nii.gz", volume)

    segmentation = np.zeros(shape, dtype=np.uint8)
    segmentation[3:5, 4:7, 5:9] = 4
    _save(case_dir / f"{prefix}_seg.nii.gz", segmentation)

    discovered = discover_brats2021_cases(tmp_path)
    assert len(discovered) == 1

    cases = list(iter_brats2021_cases(tmp_path))
    assert len(cases) == 1
    case = cases[0]
    assert case["source"] == "brats2021"
    assert case["image"].shape == (4, 12, 10, 8)
    assert case["mask"].shape == (12, 10, 8)
    assert case["mask"].sum() == 2 * 3 * 4
    assert case["case_id"] == "BRATS21_BraTS2021_00001"
