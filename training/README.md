# 3D Attention U-Net: MSD Task01 + BraTS 2021

A Colab-first, research-grade training package for **binary 3D whole-tumour segmentation** from multimodal brain MRI.

## What changed from the previous package

- BraTS 2020 HDF5 is replaced by **BraTS 2021 Task 1 NIfTI**.
- The experiment starts from epoch 1; old BraTS 2020 weights are not reused.
- BraTS 2021 and MSD are canonicalized to the same orientation and modality order.
- Hidden macOS `._*` files are ignored.
- Strict and coarse perceptual hashes are used before splitting to reduce cross-source duplicate leakage.
- `last.pt` is saved every epoch and rotating checkpoints are saved every five epochs to Google Drive.
- An ONNX export utility and deployment metadata are included.

## Model contract

- Architecture: residual 3D Attention U-Net with deep supervision.
- Input tensor: `[N, 4, D, H, W]`.
- Channel order: `T1, T1CE, T2, FLAIR`.
- Training patch: `[96, 128, 128]` in `D,H,W` order.
- Output: one logits channel for binary whole tumour.
- Activation: sigmoid.
- Target: every non-zero tumour label becomes `1`.
- Primary metric: mean case-wise 3D Dice on an untouched test split.

The target is Dice `>= 0.92`, but the software reports the actual measured result and does not guarantee it.

## Recommended files

1. Open `Brain_Tumor_3D_Attention_UNet_BraTS2021_A100.ipynb` in Google Colab.
2. Upload `brain_tumor_3d_attention_unet_brats2021.zip` when the notebook requests it.
3. Use the hidden token prompt for Kaggle authentication; do not paste tokens into chat or notebook source.

## Data flow

```text
BraTS 2021 NIfTI cases                    MSD Task01 4D NIfTI cases
T1/T1CE/T2/FLAIR + segmentation           FLAIR/T1/T1CE/T2 + label
              \                               /
               canonical NIfTI orientation
               canonical modality ordering
               non-zero z-score normalization
               binary whole-tumour mask
               brain crop + divisible padding
               duplicate fingerprint removal
               patient-level train/val/test split
                              |
                    3D Attention U-Net
                              |
              best.pt / test report / ONNX
```

BraTS 2021 volumes are already 3D. A website upload made of ordered 2D slices must stack each modality into a 3D volume before applying the same preprocessing contract.

## Main commands

Prepare both datasets:

```bash
python -m src.prepare_data \
  --msd-root /content/data/msd/Task01_BrainTumour \
  --brats2021-root /content/data/brats2021 \
  --output-root /content/brain_tumor_workspace_brats2021/prepared \
  --overwrite
```

Train from scratch:

```bash
python -m src.train --config configs/a100_brats2021.yaml
```

Resume:

```bash
python -m src.train \
  --config configs/a100_brats2021.yaml \
  --resume /content/drive/MyDrive/brain_tumor_3d_attention_unet/runs/msd_brats2021_a100/last.pt
```

Evaluate:

```bash
python -m src.evaluate \
  --config configs/a100_brats2021.yaml \
  --checkpoint /content/drive/MyDrive/brain_tumor_3d_attention_unet/runs/msd_brats2021_a100/best.pt
```

Export ONNX:

```bash
pip install -r requirements-onnx.txt
python -m src.export_onnx \
  --config configs/a100_brats2021.yaml \
  --checkpoint /content/drive/MyDrive/brain_tumor_3d_attention_unet/runs/msd_brats2021_a100/best.pt \
  --output /content/drive/MyDrive/brain_tumor_3d_attention_unet/deployment/msd_brats2021_a100/brain_tumor_attention_unet3d_brats2021.onnx \
  --verify-runtime
```

## Checkpoint safety

Drive output:

```text
MyDrive/brain_tumor_3d_attention_unet/runs/msd_brats2021_a100/
├── best.pt
├── last.pt
├── history.csv
├── training.log
├── resolved_config.yaml
├── validation_epoch_*.json
├── checkpoints/
│   ├── epoch_....pt
│   └── ...
├── test_report.json
└── test_case_metrics.csv
```

A Colab UI disconnect does not necessarily stop the backend. If the runtime actually stops, reconnect and use `last.pt`. If Colab performs a full factory reset, the temporary `/content` datasets must be downloaded/prepared again, but the Drive checkpoint remains available.

## ONNX website integration

The ONNX model belongs in the backend, not directly in browser JavaScript. The backend must:

1. Validate and order the four modality inputs.
2. Reconstruct aligned 3D volumes from ordered slices when required.
3. Apply non-zero per-modality z-score normalization.
4. Crop/pad using the same preprocessing contract.
5. Run overlapping `[96,128,128]` windows.
6. Blend logits, apply sigmoid and the saved threshold.
7. Remove components smaller than the metadata limit.
8. Restore the mask to original geometry.
9. Return overlays, the 3D mask, volume measurements and a warning.

`model_metadata.json` records the channel order, patch size, threshold and postprocessing settings.

## Tests

```bash
PYTHONPATH=. python -m pytest -q
```

Expected package test result: `7 passed`.

## Medical-use limitation

This is an educational and research prototype. It is not a diagnostic device and its outputs require review by qualified clinicians.
