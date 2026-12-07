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

Extract `best.pt` from the [complete v1.0 release](RELEASE.md). The [training configuration](../training/configs/a100_brats2021.yaml) expects a prepared manifest and at least 12 GB of GPU memory for evaluation. Confirm that the manifest points to the intended cases and that the checkpoint comes from the verified archive before loading it. The current evaluation script calibrates the threshold on the full validation set, then applies the selected threshold to the held-out test split.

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

The [experiment record](../notebooks/G_project.ipynb) contains training and validation logs, the resumption from epoch 134 and the held-out evaluation summary. The [validation chart](assets/validation-dice.svg) plots every logged five-epoch measurement from epoch 5 through 190. The first epoch is annotated separately so later changes remain legible. The best validation score of 0.9154 occurred at epoch 75.

The [deployed metadata](../workstation/backend/app/models/model_metadata.json) gives the test count and summary scores. The [evaluation code](../training/src/evaluate.py) estimates a 95% confidence interval for mean Dice using 2,000 bootstrap samples of case scores. The original split manifest, raw test report and per-case table are absent from the release. Verifying the ZIP alone cannot reproduce those measurements. Independent replication requires authorised dataset access and confirmation of the original split.
