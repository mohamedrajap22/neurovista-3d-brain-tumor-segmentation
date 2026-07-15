# Reproducibility Guide

## Two notebooks, two purposes

- `training/notebooks/Brain_Tumor_3D_Attention_UNet_BraTS2021_A100.ipynb` is the clean, output-free execution guide.
- `notebooks/G_project.ipynb` is the supplied complete experiment record. It contains saved outputs, runtime-recovery steps and repeated troubleshooting cells.

Use the clean notebook for a new run. Keep the experiment record unchanged when it is needed as graduation-project evidence.

## Training environment

The committed A100 profile expects:

- an NVIDIA A100 with at least 35 GB VRAM for training;
- Python with PyTorch/CUDA already available, as in a Colab GPU runtime;
- dependencies from `training/requirements.txt`;
- persistent Google Drive storage for checkpoints;
- BraTS 2021 and MSD Task01 prepared through `src.prepare_data`.

The configuration uses seed `42`, bfloat16 precision, a residual 3D Attention U-Net, patch size `[96,128,128]`, validation every five epochs and full-volume sliding-window evaluation.

## Reproduce the reported metrics

```bash
cd training
python -m src.evaluate \
  --config configs/a100_brats2021.yaml \
  --checkpoint /path/to/best.pt
```

Preserve the generated test report, per-case metrics and resolved configuration alongside the checkpoint. A trustworthy result should be derived from the evaluation output rather than manually entered into a summary cell.

## Export and verify ONNX

```bash
pip install -r requirements-onnx.txt
python -m src.export_onnx \
  --config configs/a100_brats2021.yaml \
  --checkpoint /path/to/best.pt \
  --output /path/to/brain_tumor_attention_unet3d_brats2021.onnx \
  --verify-runtime
```

Copy the verified model and its matching metadata to:

```text
workstation/backend/app/models/
├── brain_tumor_attention_unet3d_brats2021.onnx
└── model_metadata.json
```

The model and metadata are a pair. If preprocessing, channel order, patch size, threshold, post-processing or model weights change, update both and rerun workstation tests.

## Evidence boundaries

The repository preserves reported metrics from the supplied notebook and metadata, but it does not contain the original training checkpoint, prepared dataset manifest, raw evaluation report or per-case metric table. Consequently, the figures can be presented as the results recorded by the project, but complete independent verification requires those additional artifacts and authorized access to the datasets.
