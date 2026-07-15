import numpy as np

from app.services.preprocessing import postprocess_mask, preprocess_volume, restore_to_original


def test_preprocess_and_restore_shape() -> None:
    image = np.zeros((4, 40, 48, 56), dtype=np.float32)
    image[:, 5:34, 7:40, 9:50] = 1.0
    prepared, metadata = preprocess_volume(image)
    assert prepared.shape[0] == 4
    assert all(size % 16 == 0 for size in prepared.shape[1:])
    restored = restore_to_original(np.ones(prepared.shape[1:], dtype=np.uint8), metadata)
    assert restored.shape == (40, 48, 56)


def test_postprocess_removes_tiny_component() -> None:
    mask = np.zeros((20, 20, 20), dtype=np.uint8)
    mask[1, 1, 1] = 1
    mask[5:10, 5:10, 5:10] = 1
    result = postprocess_mask(mask, minimum_component_voxels=10)
    assert result[1, 1, 1] == 0
    assert result[7, 7, 7] == 1
