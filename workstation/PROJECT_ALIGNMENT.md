# Graduation Project Alignment

## Project-to-model match

The graduation project requires an end-to-end workflow that converts MRI slices/volumes into a 3D brain representation, segments whole tumour with a 3D Attention U-Net, visualises the result and exports traceable outputs. The supplied model matches the central AI requirement because it:

- consumes a volumetric tensor `[N,4,D,H,W]`;
- uses the four expected MRI modalities in the fixed order `T1, T1CE, T2, FLAIR`;
- uses 3D convolutions to preserve inter-slice context;
- uses attention gates on encoder-to-decoder skip connections;
- predicts one binary whole-tumour logit channel;
- was exported to a fixed ONNX deployment patch of `[96,128,128]`;
- uses sigmoid, threshold `0.65`, connected-component filtering and hole filling.

The website does not place the model directly in browser JavaScript. The ONNX model remains in the backend so medical files, preprocessing, geometry validation and inference are controlled consistently.

## Functional requirements mapping

| Requirement | Implementation |
|---|---|
| FR1 Upload MRI slices in accepted format | NIfTI, zipped ordered 2D image stacks and zipped DICOM series are supported. |
| FR2 Validate slice order, spacing and completeness | Natural sorting, slice count/dimension validation, NIfTI affine checks and DICOM geometry checks are implemented. |
| FR3 Reconstruct a 3D brain volume | Image and DICOM stacks become `[4,D,H,W]`; NIfTI volumes are canonicalised and stacked. |
| FR4 Apply preprocessing and patch extraction | Per-modality non-zero z-score, brain bounding box, margin, padding and fixed 3D windows are implemented. |
| FR5 Run 3D Attention U-Net segmentation | The supplied 40.29 MB opset-18 ONNX model runs through ONNX Runtime CPU. |
| FR6 Display 2D overlays and 3D tumour view | Axial/coronal/sagittal MRI, mask, heatmap and overlay modes plus direct Three.js/WebGL 3D MRI volume rendering, tumour overlay, clipping controls and an optional surface mesh. |
| FR7 Export mask, metrics and short report | NIfTI/NumPy mask, PNG overlay, JSON, PDF and ZIP result package. |
| FR8 Save logs for review and debugging | SQLite cases/events tables, progress stages, failures, model version and review events. |

## Non-functional requirements mapping

- **Accuracy:** optional independent ground truth produces case Dice, IoU, sensitivity, specificity and precision. Model-level test metrics are kept separate.
- **Usability:** guided four-card upload, progress timeline, orthogonal viewer, 3D controls and structured downloads.
- **Performance:** patch-based CPU inference, ONNX graph optimisation, configurable CPU threads and optional fast-preview profile.
- **Security/privacy:** signed HTTP-only sessions, salted `scrypt` password hashes, backend-enforced RBAC, role-filtered cases, local-only default host `127.0.0.1`, anonymised case identifiers and safe ZIP extraction.
- **Reliability:** explicit validation errors, persistent case state, interrupted-job recovery and failure logs.
- **Auditability:** case ID, timestamps, model version, stage events, artifacts and clinician review decision are stored.

## Actors and use cases

- **Radiologist:** uploads MRI, runs segmentation, reviews all planes and 3D output, records approval/manual review and exports only cases owned by that account.
- **Doctor/Surgeon:** opens completed results and records a second authenticated clinical review without upload or deletion privileges.
- **Researcher/Student:** views anonymised aggregate measurements and model metrics without access to MRI viewers or downloadable case artifacts.
- **Administrator:** manages accounts and roles, sees all cases, reviews security/processing audit logs and performs maintenance actions.

The local prototype now includes signed-session authentication and backend-enforced role-based access control. A real hospital deployment would still require institutional identity integration, HTTPS, encryption at rest, retention rules, formal security review and clinical validation.

## Important limitations

1. The model performs binary whole-tumour segmentation; it does not separately label enhancing tumour, tumour core or oedema.
2. It assumes modalities are already registered. It validates geometry but does not perform multimodal registration.
3. Image-stack input has no reliable physical spacing unless additional metadata is supplied, so only voxel count is reported.
4. The result is not a diagnosis and cannot replace radiologist interpretation.
5. Test-set Dice does not guarantee the same performance for a new scanner, hospital or patient.
