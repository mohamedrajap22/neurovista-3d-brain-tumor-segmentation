# NeuroVista 3D Clinical Workstation

A local full-stack MRI segmentation workstation using FastAPI, React, Three.js and ONNX Runtime CPU.

## Main capabilities

- Role-based login for administrator, radiologist, doctor/surgeon and researcher/student.
- Upload T1, T1CE, T2 and FLAIR MRI volumes.
- Validate modality alignment, image shape and geometry.
- Run the included 3D Attention U-Net ONNX model on CPU.
- Review axial, coronal and sagittal slices side by side.
- Switch the displayed MRI sequence between T1, T1CE, T2 and FLAIR.
- Display MRI only, tumour overlay, probability heatmap or mask.
- Interactively render the real MRI volume and predicted tumour in 3D.
- Export NIfTI/NumPy masks, PNG preview, JSON, PDF and ZIP results.
- Save reviewer status, notes, case history and audit logs.

## Windows installation

1. Extract the ZIP file.
2. Open the extracted folder.
3. Run `setup_windows.bat` once.
4. Run `start_windows.bat` whenever you want to start the application.
5. Open `http://127.0.0.1:8000` if the browser does not open automatically.

The application uses ONNX Runtime CPU. An NVIDIA GPU is not required.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Radiologist | `radiologist@neurovista.local` | `Radio123!` |
| Doctor / Surgeon | `doctor@neurovista.local` | `Doctor123!` |
| Researcher / Student | `researcher@neurovista.local` | `Research123!` |
| Administrator | `admin@neurovista.local` | `Admin123!` |

Change these credentials before using the application outside a local demonstration.

## MRI input

The model requires four aligned modalities in this order:

1. T1
2. T1CE
3. T2
4. FLAIR

Supported workflows include four NIfTI files, DICOM ZIP input and ordered image-stack ZIP input. NIfTI or DICOM is recommended because physical spacing and geometry can be validated more reliably.

## Development

Backend:

```powershell
.\.venv\Scripts\python.exe .\run.py
```

Frontend development server:

```powershell
cd frontend
npm install
npm run dev
```

Production frontend build:

```powershell
cd frontend
npm run build
```

Backend tests:

```powershell
.\.venv\Scripts\python.exe -m pytest .\backend\tests -q
```
