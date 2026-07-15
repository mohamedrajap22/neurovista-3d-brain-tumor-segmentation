"""Loss functions for highly imbalanced 3D tumour segmentation."""
from __future__ import annotations

import torch
from torch import nn
import torch.nn.functional as F


class DiceFocalTverskyLoss(nn.Module):
    """Weighted Dice + focal BCE + Tversky loss for binary logits."""

    def __init__(
        self,
        dice_weight: float = 0.50,
        focal_weight: float = 0.25,
        tversky_weight: float = 0.25,
        alpha: float = 0.30,
        beta: float = 0.70,
        gamma: float = 2.0,
        smooth: float = 1e-5,
    ) -> None:
        super().__init__()
        total = dice_weight + focal_weight + tversky_weight
        if abs(total - 1.0) > 1e-6:
            raise ValueError("Loss weights must sum to 1.0")
        self.dice_weight = dice_weight
        self.focal_weight = focal_weight
        self.tversky_weight = tversky_weight
        self.alpha = alpha
        self.beta = beta
        self.gamma = gamma
        self.smooth = smooth

    def forward(self, logits: torch.Tensor, targets: torch.Tensor) -> torch.Tensor:
        targets = targets.float()
        probabilities = torch.sigmoid(logits)
        reduce_dims = tuple(range(1, logits.ndim))

        intersection = (probabilities * targets).sum(dim=reduce_dims)
        denominator = probabilities.sum(dim=reduce_dims) + targets.sum(dim=reduce_dims)
        dice_loss = 1.0 - ((2.0 * intersection + self.smooth) / (denominator + self.smooth)).mean()

        false_positive = (probabilities * (1.0 - targets)).sum(dim=reduce_dims)
        false_negative = ((1.0 - probabilities) * targets).sum(dim=reduce_dims)
        tversky = (intersection + self.smooth) / (
            intersection
            + self.alpha * false_positive
            + self.beta * false_negative
            + self.smooth
        )
        tversky_loss = (1.0 - tversky).mean()

        bce = F.binary_cross_entropy_with_logits(logits, targets, reduction="none")
        pt = torch.exp(-bce)
        focal_loss = (((1.0 - pt) ** self.gamma) * bce).mean()

        return (
            self.dice_weight * dice_loss
            + self.focal_weight * focal_loss
            + self.tversky_weight * tversky_loss
        )


def deep_supervision_loss(
    outputs: torch.Tensor | list[torch.Tensor],
    targets: torch.Tensor,
    criterion: nn.Module,
    weights: tuple[float, ...] = (1.0, 0.5, 0.25),
) -> torch.Tensor:
    if isinstance(outputs, torch.Tensor):
        return criterion(outputs, targets)
    if len(outputs) != len(weights):
        raise ValueError(f"Expected {len(weights)} outputs, received {len(outputs)}")
    weighted = [weight * criterion(output, targets) for output, weight in zip(outputs, weights)]
    return sum(weighted) / sum(weights)
