# NeuroVista

![Four aligned MRI modalities feed a residual 3D Attention U-Net to produce a whole-tumour mask. Schematic illustration.](docs/assets/neurovista.svg)

**[Download the complete project · 383 MiB](https://github.com/mohamedrajap22/neurovista-3d-brain-tumor-segmentation/releases/download/v1.0/Graduation_project_Source_Code.zip)**  ·  [Run the workstation](#run-the-workstation)  ·  [View results](#reported-results)  ·  [Verify the release](docs/RELEASE.md)  ·  [Explore the code](#explore-the-code)

NeuroVista combines four MRI volumes into a single 3D prediction of the whole tumour. The local workstation lets you inspect the mask slice by slice, explore a 3D rendering, record a review and export the results. The training code and experiment notebook show how the model was built and evaluated.

> **Research and education only.** NeuroVista is a graduation project. It is not approved for diagnosis or treatment decisions. Use only authorised, de-identified data and keep the demo server local.

## Choose a download

| Goal | What to use |
| --- | --- |
| Run the workstation on a CPU | Clone this repository. The [ONNX model and metadata](workstation/backend/app/models/) are included. |
| Get the complete graduation submission | Select **Graduation_project_Source_Code.zip** under [v1.0 release assets](https://github.com/mohamedrajap22/neurovista-3d-brain-tumor-segmentation/releases/tag/v1.0). It includes the original website, training package, experiment notebook, ONNX model and PyTorch checkpoint. |
| Train or evaluate | Start with the [Colab notebook](training/notebooks/Brain_Tumor_3D_Attention_UNet_BraTS2021_A100.ipynb) and [dataset guide](docs/DATASETS.md). The training ZIP and `best.pt` are in the complete download. |

GitHub’s automatic **Source code (zip)** omits the PyTorch checkpoint. The [release guide](docs/RELEASE.md) maps each archive item to its location in the repository and includes a verification command.

## Run the workstation

Install **Python 3.11**, **Node.js 22** with npm and Git. Inference runs locally using ONNX Runtime. Training requires a separate GPU environment.

```sh
git clone https://github.com/mohamedrajap22/neurovista-3d-brain-tumor-segmentation.git
cd neurovista-3d-brain-tumor-segmentation/workstation
```

**Windows · PowerShell**

```powershell
.\setup_windows.bat
.\start_windows.bat
```

**Linux · Bash**

```bash
bash setup_linux.sh
(cd frontend && npm ci && npm run build)
bash start_linux.sh
```

Open [127.0.0.1:8000](http://127.0.0.1:8000). Choose **Use a demo account → Researcher / Student → Continue to workstation** to explore the benchmark without uploading a scan. For a new study, choose **Radiologist**. See the [V5 walkthrough](docs/WORKSTATION.md) for input formats, setup checks and troubleshooting.

## How a study is processed

1. **Load four aligned volumes.** The [loader](workstation/backend/app/services/loaders.py) reads T1, contrast-enhanced T1, T2 and FLAIR in that order. Registration must be completed before upload.
2. **Prepare the volume.** [Preprocessing](workstation/backend/app/services/preprocessing.py) normalises each modality using finite, non-zero voxels, crops the foreground and pads the result.
3. **Predict the mask.** The [CPU inference engine](workstation/backend/app/services/inference.py) processes 96 × 128 × 128 patches with 50% overlap in Standard mode. It blends logits before applying sigmoid.
4. **Review the result.** The [case processor](workstation/backend/app/services/processor.py) applies the 0.65 threshold, cleans the mask and restores the original dimensions. Review axial, coronal and sagittal slices, inspect the 3D view and export a mask or PDF and JSON reports.

## Reported results

The [experiment notebook](notebooks/G_project.ipynb) and [model metadata](workstation/backend/app/models/model_metadata.json) report a mean Dice score of **0.9348 across 155 held-out cases**. Dice measures overlap between predicted and reference masks. It does not measure diagnostic accuracy.

| Test metric | Reported value |
| --- | ---: |
| Mean Dice | **0.9348** |
| 95% bootstrap confidence interval for Dice | 0.9250–0.9437 |
| Intersection over union | 0.8823 |
| Sensitivity | 0.9427 |
| Specificity | 0.9988 |

![Validation Dice rose from 0.8174 at epoch 5 to a peak of 0.9154 at epoch 75. The last recorded score was 0.9128 at epoch 190.](docs/assets/validation-dice.svg)

The chart follows the notebook’s validation log. The best checkpoint came from **epoch 75**. The table reports a separate held-out evaluation. These figures have not been independently reproduced. See the [evaluation procedure and evidence limits](docs/REPRODUCIBILITY.md).

## Explore the code

The [repository guide](docs/REPOSITORY_STRUCTURE.md) traces the exported model from training to the result viewer.

| Area | Entry points |
| --- | --- |
| Model architecture | [Residual 3D Attention U-Net](training/src/model.py) · [Loss functions](training/src/losses.py) · [Model card](workstation/MODEL_CARD.md) |
| Research pipeline | [Training guide](training/README.md) · [A100 configuration](training/configs/a100_brats2021.yaml) · [Evaluation](training/src/evaluate.py) · [ONNX export](training/src/export_onnx.py) |
| Web application | [React and Three.js](workstation/frontend/src/) · [FastAPI](workstation/backend/app/) · [API reference](workstation/API.md) · [Authentication](workstation/AUTHENTICATION_GUIDE.md) |
| Verification | [Archive comparison](tools/verify_release.py) · [Training tests](training/tests/) · [Workstation tests](workstation/backend/tests/) |

The model predicts one binary whole-tumour mask. It does not classify tumour subtypes or establish performance for an individual study without a reference mask. External clinical validation has not been established. Dataset access and reuse remain subject to the [providers’ terms](docs/DATASETS.md).
