# NeuroVista Radiology Pro v2 — Windows CPU

A local, full-stack MRI segmentation workstation with React, Three.js, FastAPI, SQLite, and the **original trained 3D Attention U-Net ONNX model**. The current release substantially redesigns the interface with a **left radiology-style sidebar**, a **real case-oriented dashboard**, and more legible 3D anatomy.

See **RADIOLOGY_PRO_V2_CHANGES.md** for the exact differences.

## Start in VS Code (Windows PowerShell)

Extract this ZIP to a new location, then open the inner folder `NeuroVista_3D_Clinical_Workstation` using **File > Open Folder**.

Run the following in the VS Code terminal:

```powershell
.\setup_windows.bat
```

**Do not start until it says `Setup and frontend build completed.`** The setup installs Python dependencies, installs React dependencies, and builds the NEW frontend.

Then:

```powershell
.\start_windows.bat
```

Open **http://127.0.0.1:8000**. You should see a left navigation sidebar with **RADIOLOGY PRO · v2** on the Overview screen. If you see the previous horizontal navigation, shut down old servers and make sure you're running this extracted directory. Press Ctrl+F5 once to refresh cached assets.

## Capabilities

- Four aligned MRI modalities: T1, T1CE, T2, FLAIR.
- Real ONNX inference on **CPUExecutionProvider**.
- Role-based local demonstration login and case history.
- Axial, coronal, and sagittal overlays, probability maps, and masks.
- Interactive patient-derived MRI volume rendering and anatomical surface rendering with tumour mask from the same case.
- Research metrics, exportable reports, cases, and audit trail.

## Research warning

This is educational research software. The tumour is an **automated prediction**, not a diagnosis. No patient-specific accuracy metric is reported without ground-truth comparison. Some files depict estimated surface anatomy computed from skull-stripped image foreground; true MRI detail is limited by source volume resolution and preprocessing.

## Default demonstration accounts

| Role | Email | Password |
|---|---|---|
| Radiologist | radiologist@neurovista.local | Radio123! |
| Doctor/Surgeon | doctor@neurovista.local | Doctor123! |
| Researcher/Student | researcher@neurovista.local | Research123! |
| Administrator | admin@neurovista.local | Admin123! |

These credentials are for local demonstration only. Do not expose the application to the internet or enter identifiable patient information without an appropriate privacy/security review.
