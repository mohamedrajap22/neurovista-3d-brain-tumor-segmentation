from pathlib import Path

import nibabel as nib
import numpy as np

from src.prepare_data import iter_msd_cases


def test_msd_reader_ignores_dot_underscore_files(tmp_path: Path):
    root = tmp_path / "Task01_BrainTumour"
    images = root / "imagesTr"
    labels = root / "labelsTr"
    images.mkdir(parents=True)
    labels.mkdir(parents=True)

    image = np.zeros((8, 10, 12, 4), dtype=np.float32)
    image[2:6, 3:8, 4:10, :] = 1
    label = np.zeros((8, 10, 12), dtype=np.uint8)
    label[3:5, 4:7, 5:9] = 1
    nib.save(nib.Nifti1Image(image, np.eye(4)), str(images / "BRATS_001.nii.gz"))
    nib.save(nib.Nifti1Image(label, np.eye(4)), str(labels / "BRATS_001.nii.gz"))

    # Simulate macOS resource-fork metadata that should never be treated as MRI.
    (images / "._BRATS_001.nii.gz").write_bytes(b"metadata")

    cases = list(iter_msd_cases(root))
    assert len(cases) == 1
    assert cases[0]["case_id"] == "MSD_BRATS_001"
