# NeuroVista

**3D brain tumour segmentation and interactive MRI visualization**

Graduation research project · Residual 3D Attention U-Net · CPU-based deployment

[![Release](https://img.shields.io/badge/release-v1.0-blue)](https://github.com/mohamedrajap22/neurovista-3d-brain-tumor-segmentation/releases/tag/v1.0)
[![Python](https://img.shields.io/badge/Python-3.11%2B-3776AB)](workstation/backend/requirements.txt)
[![Frontend](https://img.shields.io/badge/frontend-React%20%2B%20TypeScript-3178C6)](workstation/frontend/)
[![Inference](https://img.shields.io/badge/inference-ONNX%20Runtime-5865F2)](workstation/MODEL_CARD.md)
[![Research](https://img.shields.io/badge/use-educational%20research-lightgrey)](#scope-and-limitations)

[Download software](#download) · [Features](#features) · [Architecture](#architecture) · [Results](#reported-results) · [Getting started](#getting-started) · [Documentation](#documentation)

NeuroVista combines a deep learning research pipeline with a local MRI review workstation. It segments the whole tumour from four aligned MRI modalities, then presents predictions through orthogonal slice views, interactive 3D rendering and case reports.

> **Research prototype only.** NeuroVista is not an approved medical device and does not provide a diagnosis. Predictions require qualified review.

## Download

| Package | Contents |
| --- | --- |
| **[Complete graduation software (v1.0)](https://github.com/mohamedrajap22/neurovista-3d-brain-tumor-segmentation/releases/tag/v1.0)** | Original website, training package, experiment notebook, ONNX model and PyTorch checkpoint |
| [Browse source on main](https://github.com/mohamedrajap22/neurovista-3d-brain-tumor-segmentation/tree/main) | Synchronized source, configuration, tests and deployment model |

**[Download complete ZIP directly](https://github.com/mohamedrajap22/neurovista-3d-brain-tumor-segmentation/releases/download/v1.0/Graduation_project_Source_Code.zip)** · 401,542,080 bytes (~383 MiB)

Choose `Graduation_project_Source_Code.zip` under Release assets, not GitHub's automatically generated source ZIP. The graduation report is submitted separately.

The source synchronization verified 101 selected files against the original archive. Dependencies, local databases, generated frontend builds and the large training checkpoint are excluded from the main source tree. The original full archive remains unchanged.

<details>
<summary>Archive integrity (SHA-256)</summary>

```text
5a4292fb8b484b60a4d25e4c2fda5423d557bf07db0dafbac2aee44f446bd4a4
```

</details>

## Features

| Research pipeline | Local review workstation |
| --- | --- |
| Multimodal MRI preprocessing | Professional V5 interface with light/dark themes |
| Residual 3D Attention U-Net | Role-based authentication |
| Attention-gated skips and deep supervision | Axial, coronal and sagittal review |
| Patient-level evaluation and ONNX export | MRI, probability, mask and overlay modes |
| Sliding-window inference and mask cleanup | Interactive 3D visualization, case history and reports |

## Architecture

```mermaid
flowchart LR
    subgraph Research
        A["BraTS 2021 + MSD Task01"] --> B["Data preparation"]
        B --> C["3D Attention U-Net"]
        C --> D["Held-out evaluation"]
        C --> E["ONNX export"]
    end
    subgraph Workstation
        F["Four aligned MRI volumes"] --> G["Preprocessing"]
        G --> H["CPU inference"]
        E --> H
        H --> I["Mask postprocessing"]
        I --> J["2D / 3D review"]
        J --> K["Case history / reports"]
    end
```

| Model specification | Value |
| --- | --- |
| Architecture | Residual 3D Attention U-Net |
| Trainable parameters | 10,545,967 |
| Input modalities | T1, T1CE, T2, FLAIR |
| Patch shape (D, H, W) | 96 × 128 × 128 |
| Output | One whole-tumour logit channel |
| Activation / threshold | Sigmoid / 0.65 |
| Sliding-window overlap | 50% |
| Deployment | ONNX opset 18, CPU inference |

## Reported results

Results recorded in the supplied experiment notebook and model metadata on **155 held-out test cases**:

| Metric | Value |
| --- | ---: |
| **Dice similarity coefficient** | **93.48%** |
| Dice 95% confidence interval | 92.50–94.37% |
| Intersection over Union | 88.23% |
| Sensitivity | 94.27% |
| Specificity | 99.88% |
| Best validation Dice | 91.54% |

These are segmentation performance metrics, not diagnostic accuracy. They have not been independently recomputed during the repository update. See the [model card](workstation/MODEL_CARD.md) and [reproducibility guide](docs/REPRODUCIBILITY.md).

## Getting started

### Run the workstation (Windows)

Requirements: Python 3.11 or newer, Node.js 22 LTS, and a modern browser. No NVIDIA GPU is required for inference.

```powershell
git clone https://github.com/mohamedrajap22/neurovista-3d-brain-tumor-segmentation.git
cd neurovista-3d-brain-tumor-segmentation/workstation
.\setup_windows.bat
.\start_windows.bat
```

Run setup until the Professional V5 frontend build completes. Open **http://127.0.0.1:8000**. Use the login page's local demonstration access. See the [workstation guide](workstation/README.md) and [V5 change notes](workstation/PROFESSIONAL_V5_CHANGES.md).

### Train or evaluate the model

1. Open the [training notebook](training/notebooks/Brain_Tumor_3D_Attention_UNet_BraTS2021_A100.ipynb) in Google Colab.
2. Select an A100 runtime and obtain authorized access to BraTS 2021 and MSD Task01.
3. Follow the notebook setup and supply any credentials through its hidden prompt.
4. Use persistent storage for checkpoints and follow the [training guide](training/README.md).

The [original experiment notebook](notebooks/G_project.ipynb) preserves the working experiment record, including recovery and troubleshooting cells.

### Run automated checks

From the repository root, with the relevant dependencies installed:

```powershell
cd training
python -m pytest -q
cd ../workstation/backend
python -m pytest tests -q
cd ../frontend
npm ci
npm run build
```

The checks above are reproduction instructions; the software has not been retested as part of this documentation update.

## Repository structure

```text
NeuroVista/
├── training/       # Data pipeline, model, evaluation, configs and tests
├── notebooks/      # Original experiment record
├── workstation/
│   ├── backend/    # FastAPI, ONNX inference, SQLite and tests
│   ├── frontend/   # React, TypeScript and Three.js
│   └── *.bat       # Windows setup and launch scripts
└── docs/           # Dataset and reproducibility guidance
```

## Documentation

| Guide | Purpose |
| --- | --- |
| [Workstation README](workstation/README.md) | Local installation and operation |
| [V5 change notes](workstation/PROFESSIONAL_V5_CHANGES.md) | Final interface changes |
| [Training README](training/README.md) | Research pipeline and training |
| [Model card](workstation/MODEL_CARD.md) | Model specification and evaluation |
| [API reference](workstation/API.md) | Backend endpoints |
| [Datasets](docs/DATASETS.md) | Dataset access and preparation |
| [Reproducibility](docs/REPRODUCIBILITY.md) | Evaluation and export guidance |

## Scope and limitations

- Whole-tumour binary segmentation only; no tumour subtype classification.
- MRI modalities must already be aligned; registration is not performed by the workstation.
- External clinical validation is not established. No patient-specific accuracy can be reported without a reference mask.
- Use only authorized, de-identified research data. Do not expose the local demonstration server publicly; change default credentials and secret keys for any non-demo use.
- Dataset redistribution and reuse are subject to the original providers' terms. No new software license is asserted here.

## Graduation submission

Version **v1.0** is the complete software submission. The report is submitted independently.

**NeuroVista** · Educational and research use only.
