"""Locked held-out test evaluation. The validation-tuned threshold is not changed here."""
from __future__ import annotations

import argparse
import json
import logging
from pathlib import Path

import numpy as np
import pandas as pd
import torch
import yaml

from .data import FullVolumeDataset, load_manifest
from .model import AttentionUNet3D, AttentionUNet3DConfig
from .train import validate, verify_device

LOGGER = logging.getLogger("evaluate")


def bootstrap_ci(values: list[float], seed: int = 42, samples: int = 2000) -> tuple[float, float]:
    array = np.asarray(values, dtype=np.float64)
    rng = np.random.default_rng(seed)
    means = np.empty(samples, dtype=np.float64)
    for index in range(samples):
        means[index] = rng.choice(array, size=len(array), replace=True).mean()
    return float(np.percentile(means, 2.5)), float(np.percentile(means, 97.5))


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", type=Path, required=True)
    parser.add_argument("--checkpoint", type=Path, required=True)
    parser.add_argument("--output", type=Path, default=None)
    args = parser.parse_args()

    logging.basicConfig(level=logging.INFO, format="%(asctime)s | %(levelname)s | %(message)s")
    config = yaml.safe_load(args.config.read_text())
    device = verify_device(
        require_a100=False,
        minimum_vram_gb=float(config.get("evaluation_minimum_vram_gb", 12.0)),
    )
    checkpoint = torch.load(args.checkpoint, map_location=device, weights_only=False)
    model_cfg = AttentionUNet3DConfig(**checkpoint["model_config"])
    model = AttentionUNet3D(model_cfg).to(device)
    model.load_state_dict(checkpoint["model"])
    if "ema" in checkpoint:
        state = model.state_dict()
        for name, value in checkpoint["ema"]["shadow"].items():
            if name in state:
                state[name].copy_(value.to(device))
    model.eval()

    common_validation_args = {
        "model": model,
        "device": device,
        "precision": str(config.get("precision", "bf16")),
        "patch_size": tuple(config["patch_size"]),
        "overlap": float(config.get("sliding_window_overlap", 0.5)),
        "sw_batch_size": int(config.get("sliding_window_batch_size", 2)),
        "minimum_component_voxels": int(config.get("minimum_component_voxels", 64)),
        "maximum_cases": None,
    }

    # Calibrate once on the entire validation split. The test set is never used
    # to select a threshold or any other hyperparameter.
    if bool(config.get("calibrate_on_full_validation", True)):
        val_records = load_manifest(config["manifest_path"], "val")
        val_dataset = FullVolumeDataset(val_records, cache_items=1)
        calibration = validate(
            dataset=val_dataset,
            thresholds=config.get(
                "validation_thresholds", [0.35, 0.40, 0.45, 0.50, 0.55, 0.60, 0.65]
            ),
            **common_validation_args,
        )
        threshold = float(calibration["best_threshold"])
    else:
        calibration = None
        threshold = float(checkpoint.get("best_threshold", 0.5))

    test_records = load_manifest(config["manifest_path"], "test")
    test_dataset = FullVolumeDataset(test_records, cache_items=1)
    result = validate(
        dataset=test_dataset,
        thresholds=[threshold],
        **common_validation_args,
    )
    dice_column = f"dice_t{threshold:.2f}"
    dice_values = [float(row[dice_column]) for row in result["cases"]]
    lower, upper = bootstrap_ci(dice_values, seed=int(config.get("seed", 42)))
    result["dice_95_percent_ci"] = [lower, upper]
    result["checkpoint"] = str(args.checkpoint)
    result["checkpoint_validation_threshold"] = float(checkpoint.get("best_threshold", 0.5))
    result["locked_threshold"] = threshold
    result["validation_calibration"] = calibration
    result["target_dice"] = float(config.get("target_dice", 0.92))
    result["target_reached"] = bool(result["metrics"]["dice"] >= result["target_dice"])

    output_dir = args.output or args.checkpoint.parent
    output_dir.mkdir(parents=True, exist_ok=True)
    (output_dir / "test_report.json").write_text(json.dumps(result, indent=2))
    pd.DataFrame(result["cases"]).to_csv(output_dir / "test_case_metrics.csv", index=False)
    LOGGER.info(
        "TEST Dice %.4f (95%% bootstrap CI %.4f-%.4f), IoU %.4f, sensitivity %.4f, specificity %.4f",
        result["metrics"]["dice"],
        lower,
        upper,
        result["metrics"]["iou"],
        result["metrics"]["sensitivity"],
        result["metrics"]["specificity"],
    )
    if result["target_reached"]:
        LOGGER.info("Acceptance target reached: Dice >= %.3f", result["target_dice"])
    else:
        LOGGER.warning(
            "Acceptance target not reached. Do not report >92%%; actual held-out Dice is %.2f%%.",
            result["metrics"]["dice"] * 100,
        )


if __name__ == "__main__":
    main()
