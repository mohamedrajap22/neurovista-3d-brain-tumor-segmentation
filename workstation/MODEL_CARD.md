# Model Card

## Identity

- **Model ID:** `msd-brats2021-a100-epoch75`
- **Architecture:** residual 3D Attention U-Net
- **Task:** binary whole-tumour segmentation
- **Training sources:** BraTS 2021 Task 1 and MSD Task01 BrainTumour
- **Trainable parameters:** 10,545,967
- **Export:** ONNX opset 18

## Tensor contract

- Input name: `image`
- Input shape: `[batch,4,96,128,128]`
- Input dtype: float32
- Channel order: T1, T1CE, T2, FLAIR
- Output name: `logits`
- Output shape: `[batch,1,96,128,128]`
- Activation: sigmoid
- Threshold: 0.65

## Preprocessing

1. Load/canonicalise the four aligned modalities.
2. Convert to `[4,D,H,W]`.
3. Z-score each modality using finite non-zero voxels only.
4. Crop around the non-zero brain bounding box with margin 8.
5. Pad each spatial dimension to a multiple of 16.
6. Run fixed ONNX patches and blend overlapping logits.

## Post-processing

- Remove connected components below 64 voxels.
- Fill holes up to 64 voxels.
- Restore the result to the original geometry.

## Measured results from the supplied notebook

- Best validation Dice: 0.915385
- Held-out test Dice: 0.9348
- Dice 95% bootstrap CI: 0.9250–0.9437
- Test IoU: 0.8823
- Test sensitivity: 0.9427
- Test specificity: 0.9988
- Held-out test cases: 155

## Intended use

Educational and research demonstration of volumetric MRI segmentation, full-stack model deployment, visualisation, reporting and human review.

## Out-of-scope use

Diagnosis, autonomous treatment decisions, surgical planning without validation, production hospital use, or claims of regulatory approval.
