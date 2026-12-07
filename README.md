# NeuroVista 3D Brain Tumor Segmentation

An end-to-end graduation project for **binary whole-tumour segmentation from multimodal 3D brain MRI**. The repository combines the research pipeline used to prepare data, train and evaluate a residual 3D Attention U-Net with a local clinical workstation that serves the exported model through ONNX Runtime on CPU.

> **Research use only:** NeuroVista is an educational prototype. It is not a medical device, does not provide a diagnosis, and must not be used for autonomous clinical decisions.

## Final graduation software — v1.0

**[Download the complete NeuroVista software release](https://github.com/mohamedrajap22/neurovista-3d-brain-tumor-segmentation/releases/tag/v1.0)**

Under **Assets**, select `Graduation_project_Source_Code.zip` (approximately 383 MB). This is the submitted full software archive, including the website, training source code, original experiment notebook, trained ONNX model and PyTorch checkpoint. The automatically generated GitHub source archives are repository snapshots, not the full submission package.

For assessment and reproduction, use the attached software ZIP as the authoritative final package. The training, workstation and original notebook files have been synchronized with the final archive and verified byte-for-byte (101 files). Installed dependencies, local databases, generated frontend builds and the large PyTorch checkpoint are excluded from the source tree. The complete archive remains available as a Release asset. Extract the archive, then follow the installation instructions in the website and training packages. The graduation report is submitted separately and is not included here.

## Project components

| Component | Purpose | Main technologies |
|---|---|---|
| [`training/`](training/) | Data preparation, duplicate control, training, evaluation, reconstruction, inference and ONNX export | Python, PyTorch, MONAI, NiBabel |
| [`notebooks/`](notebooks/) | Complete experiment record, including setup, dataset download, training recovery, evaluation and ONNX verification | Google Colab, Kaggle API, Google Drive |
| [`workstation/`](workstation/) | Role-based MRI upload, CPU inference, 2D/3D review, reports, history and audit logs | FastAPI, React, TypeScript, Three.js, SQLite, ONNX Runtime |
| [`docs/`](docs/) | Dataset, reproducibility and repository guidance | Markdown |

## End-to-end workflow

```mermaid
flowchart TD
    A["BraTS 2021 + MSD Task01"] --> B["Canonical preprocessing"]
    B --> C["3D Attention U-Net training"]
    C --> D["Held-out evaluation"]
    D --> E["ONNX export"]
    E --> F["FastAPI CPU inference"]
    F --> G["2D/3D clinical review"]
```

The locked model contract is:

- Input tensor: `[N, 4, D, H, W]`
- Channel order: `T1, T1CE, T2, FLAIR`
- Deployment patch: `[96, 128, 128]` in `D,H,W` order
- Output: one binary whole-tumour logit channel
- Activation: sigmoid
- Segmentation threshold: `0.65`
- Export: ONNX opset 18

## Reported experiment results

The supplied experiment notebook and model metadata record the following held-out results:

| Metric | Reported value |
|---|---:|
| Best validation Dice | 0.915385 |
| Test Dice | 0.9348 |
| Test Dice 95% CI | 0.9250–0.9437 |
| Test IoU | 0.8823 |
| Test sensitivity | 0.9427 |
| Test specificity | 0.9988 |
| Test cases | 155 |

These values are preserved from the submitted experiment artifacts. They have not been independently recomputed while assembling this repository; follow [`docs/REPRODUCIBILITY.md`](docs/REPRODUCIBILITY.md) to reproduce or audit them.

## Quick start: clinical workstation on Windows

Requirements: Python 3.11 or newer, Node.js 22 LTS, and a modern web browser. The setup script installs dependencies and builds the frontend. An NVIDIA GPU is not required.

```powershell
cd workstation
.\setup_windows.bat
.\start_windows.bat
```

Open `http://127.0.0.1:8000` if the browser does not open automatically.

Demo accounts are intended only for a local presentation:

| Role | Email | Password |
|---|---|---|
| Radiologist | `radiologist@neurovista.local` | `Radio123!` |
| Doctor / Surgeon | `doctor@neurovista.local` | `Doctor123!` |
| Researcher / Student | `researcher@neurovista.local` | `Research123!` |
| Administrator | `admin@neurovista.local` | `Admin123!` |

Change the seed credentials and `NEUROVISTA_SECRET_KEY` before using the application outside a local demonstration. Do not upload identifiable patient data.

## Quick start: training in Google Colab

1. Open [`training/notebooks/Brain_Tumor_3D_Attention_UNet_BraTS2021_A100.ipynb`](training/notebooks/Brain_Tumor_3D_Attention_UNet_BraTS2021_A100.ipynb) in Colab.
2. Select an A100 runtime for the supplied training configuration.
3. Provide the Kaggle API token only through the notebook's hidden prompt.
4. Mount Google Drive so checkpoints survive runtime interruptions.
5. Run the cells in order.

The longer [`notebooks/G_project.ipynb`](notebooks/G_project.ipynb) is retained as the complete working experiment record. It includes recovery and troubleshooting cells and is therefore less suitable as a first-run tutorial.

## Repository policy

- Source code, documentation, the deployment metadata and the 40 MB ONNX model are included.
- BraTS/MSD datasets, NIfTI/DICOM inputs, SQLite data, checkpoints and exported case results are excluded.
- No Kaggle token or other private credential is stored in the repository.
- Uploaded MRI modalities must already be aligned; the workstation validates geometry but does not perform registration.
- The current model segments whole tumour only and does not separately classify enhancing tumour, tumour core or oedema.

## Testing

Training package:

```bash
cd training
PYTHONPATH=. python -m pytest -q
```

Workstation backend:

```bash
cd workstation
python -m pytest backend/tests -q
```

Frontend:

```bash
cd workstation/frontend
npm ci
npm run build
```

See the component READMEs for detailed commands:

- [`training/README.md`](training/README.md)
- [`workstation/README.md`](workstation/README.md)
- [`workstation/MODEL_CARD.md`](workstation/MODEL_CARD.md)
- [`workstation/API.md`](workstation/API.md)
