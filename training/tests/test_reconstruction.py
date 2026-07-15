import numpy as np

from src.reconstruct import restore_mask_to_original


def test_restore_mask_removes_padding_and_reinserts_crop():
    metadata = {
        "original_shape": [10, 12, 14],
        "crop_minimum": [2, 3, 4],
        "crop_maximum": [8, 10, 12],
        "padding": [[1, 1], [2, 1], [0, 2]],
    }
    crop_shape = [6, 7, 8]
    padded = np.ones(
        [crop_shape[i] + sum(metadata["padding"][i]) for i in range(3)], dtype=np.uint8
    )
    restored = restore_mask_to_original(padded, metadata)
    assert restored.shape == (10, 12, 14)
    assert restored[2:8, 3:10, 4:12].all()
    assert restored.sum() == np.prod(crop_shape)
