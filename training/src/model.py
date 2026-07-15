"""3D Residual Attention U-Net for binary whole-tumour segmentation."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Sequence

import torch
from torch import nn
import torch.nn.functional as F


def _groups(channels: int, preferred: int = 8) -> int:
    for groups in (preferred, 4, 2, 1):
        if channels % groups == 0:
            return groups
    return 1


class ResidualConvBlock(nn.Module):
    def __init__(self, in_channels: int, out_channels: int, dropout: float = 0.0) -> None:
        super().__init__()
        self.conv1 = nn.Conv3d(in_channels, out_channels, kernel_size=3, padding=1, bias=False)
        self.norm1 = nn.GroupNorm(_groups(out_channels), out_channels)
        self.act1 = nn.PReLU(out_channels)
        self.conv2 = nn.Conv3d(out_channels, out_channels, kernel_size=3, padding=1, bias=False)
        self.norm2 = nn.GroupNorm(_groups(out_channels), out_channels)
        self.dropout = nn.Dropout3d(dropout) if dropout > 0 else nn.Identity()
        self.act2 = nn.PReLU(out_channels)
        self.skip = (
            nn.Identity()
            if in_channels == out_channels
            else nn.Conv3d(in_channels, out_channels, kernel_size=1, bias=False)
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        residual = self.skip(x)
        x = self.act1(self.norm1(self.conv1(x)))
        x = self.dropout(x)
        x = self.norm2(self.conv2(x))
        return self.act2(x + residual)


class AttentionGate(nn.Module):
    """Attention gate that filters an encoder skip using decoder context."""

    def __init__(self, skip_channels: int, gate_channels: int, inter_channels: int) -> None:
        super().__init__()
        self.theta = nn.Sequential(
            nn.Conv3d(skip_channels, inter_channels, kernel_size=1, bias=False),
            nn.GroupNorm(_groups(inter_channels), inter_channels),
        )
        self.phi = nn.Sequential(
            nn.Conv3d(gate_channels, inter_channels, kernel_size=1, bias=False),
            nn.GroupNorm(_groups(inter_channels), inter_channels),
        )
        self.psi = nn.Sequential(
            nn.PReLU(inter_channels),
            nn.Conv3d(inter_channels, 1, kernel_size=1),
            nn.Sigmoid(),
        )

    def forward(self, skip: torch.Tensor, gate: torch.Tensor) -> torch.Tensor:
        if gate.shape[2:] != skip.shape[2:]:
            gate = F.interpolate(gate, size=skip.shape[2:], mode="trilinear", align_corners=False)
        alpha = self.psi(self.theta(skip) + self.phi(gate))
        return skip * alpha


class UpAttentionBlock(nn.Module):
    def __init__(
        self,
        in_channels: int,
        skip_channels: int,
        out_channels: int,
        dropout: float = 0.0,
    ) -> None:
        super().__init__()
        self.up = nn.ConvTranspose3d(in_channels, out_channels, kernel_size=2, stride=2)
        self.attention = AttentionGate(
            skip_channels=skip_channels,
            gate_channels=out_channels,
            inter_channels=max(out_channels // 2, 8),
        )
        self.fuse = ResidualConvBlock(out_channels + skip_channels, out_channels, dropout=dropout)

    def forward(self, x: torch.Tensor, skip: torch.Tensor) -> torch.Tensor:
        x = self.up(x)
        if x.shape[2:] != skip.shape[2:]:
            x = F.interpolate(x, size=skip.shape[2:], mode="trilinear", align_corners=False)
        skip = self.attention(skip, x)
        return self.fuse(torch.cat((x, skip), dim=1))


@dataclass(frozen=True)
class AttentionUNet3DConfig:
    in_channels: int = 4
    out_channels: int = 1
    base_channels: int = 24
    dropout: float = 0.10
    deep_supervision: bool = True


class AttentionUNet3D(nn.Module):
    """Residual 3D Attention U-Net with optional deep supervision.

    Input shape:  [B, C, D, H, W]
    Output shape: [B, 1, D, H, W]
    During training with deep supervision, returns [main, aux_half, aux_quarter].
    """

    def __init__(self, config: AttentionUNet3DConfig | None = None) -> None:
        super().__init__()
        cfg = config or AttentionUNet3DConfig()
        self.config = cfg
        b = cfg.base_channels
        widths: Sequence[int] = (b, b * 2, b * 4, b * 8, b * 12)

        self.enc1 = ResidualConvBlock(cfg.in_channels, widths[0], dropout=0.0)
        self.enc2 = ResidualConvBlock(widths[0], widths[1], dropout=0.0)
        self.enc3 = ResidualConvBlock(widths[1], widths[2], dropout=cfg.dropout * 0.5)
        self.enc4 = ResidualConvBlock(widths[2], widths[3], dropout=cfg.dropout)
        self.bottleneck = ResidualConvBlock(widths[3], widths[4], dropout=cfg.dropout)
        self.pool = nn.MaxPool3d(kernel_size=2, stride=2)

        self.dec4 = UpAttentionBlock(widths[4], widths[3], widths[3], dropout=cfg.dropout)
        self.dec3 = UpAttentionBlock(widths[3], widths[2], widths[2], dropout=cfg.dropout * 0.5)
        self.dec2 = UpAttentionBlock(widths[2], widths[1], widths[1], dropout=0.0)
        self.dec1 = UpAttentionBlock(widths[1], widths[0], widths[0], dropout=0.0)

        self.head = nn.Conv3d(widths[0], cfg.out_channels, kernel_size=1)
        self.aux_half = nn.Conv3d(widths[1], cfg.out_channels, kernel_size=1)
        self.aux_quarter = nn.Conv3d(widths[2], cfg.out_channels, kernel_size=1)

        self.apply(self._init_weights)

    @staticmethod
    def _init_weights(module: nn.Module) -> None:
        if isinstance(module, (nn.Conv3d, nn.ConvTranspose3d)):
            nn.init.kaiming_normal_(module.weight, mode="fan_out", nonlinearity="relu")
            if module.bias is not None:
                nn.init.zeros_(module.bias)

    def forward(self, x: torch.Tensor) -> torch.Tensor | list[torch.Tensor]:
        input_size = x.shape[2:]
        e1 = self.enc1(x)
        e2 = self.enc2(self.pool(e1))
        e3 = self.enc3(self.pool(e2))
        e4 = self.enc4(self.pool(e3))
        center = self.bottleneck(self.pool(e4))

        d4 = self.dec4(center, e4)
        d3 = self.dec3(d4, e3)
        d2 = self.dec2(d3, e2)
        d1 = self.dec1(d2, e1)
        main = self.head(d1)

        if self.training and self.config.deep_supervision:
            aux_half = F.interpolate(
                self.aux_half(d2), size=input_size, mode="trilinear", align_corners=False
            )
            aux_quarter = F.interpolate(
                self.aux_quarter(d3), size=input_size, mode="trilinear", align_corners=False
            )
            return [main, aux_half, aux_quarter]
        return main


def count_trainable_parameters(model: nn.Module) -> int:
    return sum(parameter.numel() for parameter in model.parameters() if parameter.requires_grad)
