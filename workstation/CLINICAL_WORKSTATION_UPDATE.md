# Clinical Workstation Update

This revision keeps the existing authentication, roles, model and processing pipeline while simplifying the interface.

## Interface changes

- Replaced the left sidebar with a compact clinical top navigation.
- Simplified the login page and retained all four role accounts.
- Rebuilt the result page around three simultaneous MRI planes.
- Added a global T1/T1CE/T2/FLAIR selector.
- Added MRI-only, overlay, probability and mask display modes.
- Added adjustable tumour overlay opacity.
- Synchronized the selected sequence with the 3D volume renderer.
- Preserved the realistic Three.js MRI volume rendering and tumour overlay.
- Reduced promotional and implementation-focused wording.

## Backend changes

- Stores browser display textures for all four MRI modalities.
- Serves modality-aware 2D slice images.
- Generates modality-aware 3D raw textures using identical crop and geometry.
- Preserves the same prediction mask when the displayed MRI sequence changes.
- Remains compatible with older FLAIR-only processed cases.

## Verification

- Frontend production build completed successfully.
- Backend automated tests completed successfully: 6 passed.
- ONNX Runtime remains CPU-only by default on Windows.
