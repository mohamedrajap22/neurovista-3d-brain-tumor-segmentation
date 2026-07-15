import torch

from src.losses import DiceFocalTverskyLoss, deep_supervision_loss
from src.model import AttentionUNet3D, AttentionUNet3DConfig


def test_model_shape_and_backward():
    model = AttentionUNet3D(
        AttentionUNet3DConfig(in_channels=4, out_channels=1, base_channels=4, dropout=0.0)
    )
    model.train()
    image = torch.randn(1, 4, 16, 16, 16)
    target = (torch.rand(1, 1, 16, 16, 16) > 0.95).float()
    outputs = model(image)
    assert isinstance(outputs, list)
    assert all(output.shape == target.shape for output in outputs)
    loss = deep_supervision_loss(outputs, target, DiceFocalTverskyLoss())
    loss.backward()
    assert torch.isfinite(loss)

