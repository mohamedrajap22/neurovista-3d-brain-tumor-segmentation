from __future__ import annotations

from pathlib import Path

import numpy as np

from app.services.visualization import build_volume_render_data, render_slice, save_display_data


def test_build_volume_render_data_creates_matching_uint8_textures(tmp_path: Path) -> None:
    shape = (24, 40, 36)
    modalities = np.zeros((4, *shape), dtype=np.float32)
    for channel in range(4):
        modalities[channel, 3:21, 5:35, 4:32] = np.linspace(
            1 + channel,
            150 + channel * 30,
            18 * 30 * 28,
            dtype=np.float32,
        ).reshape(18, 30, 28)
    mask = np.zeros(shape, dtype=np.uint8)
    mask[9:15, 17:24, 14:21] = 1
    probability = mask.astype(np.float32) * 0.91
    display_path = tmp_path / "display_data.npz"
    save_display_data(display_path, modalities, mask, probability)

    metadata = build_volume_render_data(display_path, tmp_path, (1.5, 1.0, 1.0), max_dimension=20)

    expected_bytes = int(np.prod(metadata["shape_dhw"]))
    assert metadata["dtype"] == "uint8"
    assert metadata["available_modalities"] == ["T1", "T1CE", "T2", "FLAIR"]
    assert max(metadata["shape_dhw"]) <= 20
    for filename in metadata["mri_filenames"].values():
        assert (tmp_path / filename).stat().st_size == expected_bytes
    assert (tmp_path / metadata["mask_filename"]).stat().st_size == expected_bytes
    assert metadata["spacing_dhw_mm"] is not None


def test_slice_renderer_switches_between_modalities(tmp_path: Path) -> None:
    shape = (10, 12, 14)
    modalities = np.zeros((4, *shape), dtype=np.float32)
    modalities[0, 2:8, 2:10, 2:12] = 20
    modalities[1, 2:8, 2:10, 2:12] = np.linspace(1, 100, 6 * 8 * 10).reshape(6, 8, 10)
    modalities[2, 2:8, 2:10, 2:12] = np.indices((6, 8, 10))[1]
    modalities[3, 2:8, 2:10, 2:12] = np.indices((6, 8, 10))[2]
    mask = np.zeros(shape, dtype=np.uint8)
    mask[4:7, 5:8, 6:10] = 1
    display_path = tmp_path / "display_data.npz"
    save_display_data(display_path, modalities, mask, mask.astype(np.float32) * 0.9)

    t1 = np.asarray(render_slice(display_path, "axial", 5, "mri", "T1"))
    flair = np.asarray(render_slice(display_path, "axial", 5, "mri", "FLAIR"))
    overlay = np.asarray(render_slice(display_path, "axial", 5, "overlay", "T2", 0.6))

    assert not np.array_equal(t1, flair)
    assert np.any(overlay[..., 0].astype(np.int16) > overlay[..., 1].astype(np.int16) + 25)
