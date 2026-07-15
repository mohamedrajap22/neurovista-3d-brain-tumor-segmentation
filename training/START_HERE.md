# Start Here

Use only these two files:

1. `Brain_Tumor_3D_Attention_UNet_BraTS2021_A100.ipynb`
2. `brain_tumor_3d_attention_unet_brats2021.zip`

## Order

1. Upload the `.ipynb` file to Google Colab.
2. Select an **A100 40 GB** runtime.
3. Run notebook cells from top to bottom.
4. When the notebook asks for the project package, upload the `.zip` file.
5. Enter a newly generated Kaggle API token in the hidden prompt.
6. Wait for BraTS 2021 and MSD downloads/extraction.
7. Wait for data preparation.
8. Run tests.
9. Keep `FRESH_RUN=True` for the first training run.
10. Start training from epoch 1.
11. If training stops, use the resume cell with Drive `last.pt`.
12. After training, run evaluation and ONNX export.

## New model output

```text
MyDrive/brain_tumor_3d_attention_unet/runs/msd_brats2021_a100/
```

Do not resume an old BraTS 2020 checkpoint into this experiment.
