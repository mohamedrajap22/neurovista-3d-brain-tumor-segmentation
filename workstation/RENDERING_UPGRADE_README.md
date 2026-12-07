# NeuroVista — anatomical workstation upgrade

This edition retains the existing **React + FastAPI + SQLite + ONNX** architecture and the original trained model (`backend/app/models/brain_tumor_attention_unet3d_brats2021.onnx`). The inference contract is unchanged: T1, T1CE, T2, FLAIR, patch 96×128×128, sigmoid + threshold 0.65.

## Changes in this build

- Retained all four clinical MRI modalities and the axial/coronal/sagittal viewer.
- Default 3D view now shows the **patient-derived anatomical brain surface and predicted lesion surface**, rather than a very small grey volume in a large black viewport.
- Brain and tumour surfaces use adaptive marching cubes over the actual uploaded volume and predicted mask. Very slight smoothing affects the **visualization only**, never the saved predicted mask, measurements, or model inference.
- Fixed a prior mesh defect: selecting every Nth triangle created holes in dense surfaces. Adaptive resolution is used instead to keep the surface coherent.
- Added selectable visibility, brain opacity, manual / automatic rotation, camera reset, a patient-derived-geometry label and a small understated radiology-style control dock.
- Improved camera framing and initial zoom in the raw MRI volume modes.
- Refined the interface toward a more restrained clinical workstation: flat panels, muted colours, consistent data-rich typography and less decorative effects.
- Included the original ONNX file from the supplied workstation archive; **no sample/prefabricated brain model or generated tumour geometry** was added.

## Run on Windows

1. Extract this ZIP to a new folder.
2. Install Python 3.11+ and Node.js 22 LTS (if not installed).
3. Run `setup_windows.bat` once. This now installs backend and frontend dependencies **and rebuilds the website**.
4. Run `start_windows.bat`.
5. Visit <http://127.0.0.1:8000>.

> The frontend must be rebuilt once. This ZIP intentionally does **not** include an old/stale `frontend/dist` build, so the old design cannot be mistaken for the updated site.

## Scientific limitations

The visual rendering is derived from the data, but an image's realism is bounded by the MRI resolution, acquisition, segmentation quality and skull-stripping. It does not reconstruct anatomy absent from the source. The red surface indicates the model-predicted **whole-tumour mask**; it is not a confirmed pathology classification. Use for educational/research evaluation only, not clinical diagnosis.
