import numpy as np

from src.data import _crop_around_center


def test_crop_padding_keeps_requested_center_location():
    image = np.zeros((4, 4, 5, 6), dtype=np.float32)
    mask = np.zeros((1, 4, 5, 6), dtype=np.uint8)
    image[:, 1, 2, 3] = 1.0
    mask[:, 1, 2, 3] = 1

    patch_image, patch_mask = _crop_around_center(
        image=image,
        mask=mask,
        center=np.asarray([1, 2, 3]),
        patch_size=(8, 8, 8),
    )

    assert patch_image.shape == (4, 8, 8, 8)
    assert patch_mask.shape == (1, 8, 8, 8)
    assert patch_mask.sum() == 1
    assert patch_image.sum() == 4
