import torch

from src.metrics import binary_metrics_from_tensors


def test_perfect_metrics():
    target = torch.tensor([0, 1, 1, 0], dtype=torch.uint8)
    metrics = binary_metrics_from_tensors(target, target)
    assert metrics.dice == 1.0
    assert metrics.iou == 1.0
    assert metrics.sensitivity == 1.0
    assert metrics.specificity == 1.0
