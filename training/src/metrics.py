"""Case-wise 3D segmentation metrics."""
from __future__ import annotations

from dataclasses import dataclass

import numpy as np
import torch


@dataclass(frozen=True)
class BinaryMetrics:
    dice: float
    iou: float
    sensitivity: float
    specificity: float
    precision: float


def binary_metrics_from_tensors(
    prediction: torch.Tensor,
    target: torch.Tensor,
    threshold: float = 0.5,
    eps: float = 1e-7,
) -> BinaryMetrics:
    if prediction.dtype.is_floating_point:
        prediction = prediction >= threshold
    else:
        prediction = prediction.bool()
    target = target.bool()

    prediction = prediction.reshape(-1)
    target = target.reshape(-1)
    tp = torch.logical_and(prediction, target).sum().item()
    fp = torch.logical_and(prediction, ~target).sum().item()
    fn = torch.logical_and(~prediction, target).sum().item()
    tn = torch.logical_and(~prediction, ~target).sum().item()

    dice = (2.0 * tp + eps) / (2.0 * tp + fp + fn + eps)
    iou = (tp + eps) / (tp + fp + fn + eps)
    sensitivity = (tp + eps) / (tp + fn + eps)
    specificity = (tn + eps) / (tn + fp + eps)
    precision = (tp + eps) / (tp + fp + eps)
    return BinaryMetrics(dice, iou, sensitivity, specificity, precision)


def aggregate_metrics(metrics: list[BinaryMetrics]) -> dict[str, float]:
    if not metrics:
        raise ValueError("No metrics to aggregate")
    fields = BinaryMetrics.__dataclass_fields__.keys()
    return {name: float(np.mean([getattr(item, name) for item in metrics])) for name in fields}
