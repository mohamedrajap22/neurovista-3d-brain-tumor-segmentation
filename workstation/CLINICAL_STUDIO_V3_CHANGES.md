# NeuroVista Clinical Studio V3 — visible changes

## What changed

- Replaced the Radiology Pro dark sidebar with a light, restrained clinical UI.
- Rebuilt the sidebar, page header, account area, and dashboard into a practical workspace.
- Restyled the login, upload, history, model information, report and review pages.
- Rebuilt the multiplanar viewer with fit-to-panel image presentation.
- Added **Expand** to each of the axial / coronal / sagittal cards.
- On slice changes, the **old image stays visible until the new PNG has loaded** (no blank panel flashes).
- Added a usable error/retry state for individual slices.
- Added responsive layouts for smaller screens.
- Kept the actual ONNX model, backend inference, segmentation output, masks, 3D volume renderer and all API routes unchanged.

## Verification

- TypeScript syntax checked for modified frontend files.
- CSS parsed without errors.
- Python backend compiled.
- `test_full_slice_display.py` passed and confirmed output dimensions for three planes.
- **Full Vite production build could not run in the inspection environment** because the npm registry was unreachable (`EAI_AGAIN`). `setup_windows.bat` does the production build on the user's PC.

## Recognize the new interface

- Browser tab: **NeuroVista | Clinical Studio**
- Sidebar marker: **CLINICAL STUDIO · V3**
- Three MRI slice cards each have an **Expand** button.

Educational / research prototype. Never a substitute for clinical diagnosis.
