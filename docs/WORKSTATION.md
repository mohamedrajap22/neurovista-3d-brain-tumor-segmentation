# NeuroVista V5 workstation

[Setup commands](../README.md#run-the-workstation) · [Release contents](RELEASE.md) · [API reference](../workstation/API.md) · [V5 interface notes](../workstation/PROFESSIONAL_V5_CHANGES.md)

The graduation release uses the V5 sign-in page and light and dark themes. The original [workstation README](../workstation/README.md) still describes the older V2 interface. It is preserved as part of the submitted source.

## Start from the right folder

For a clone, open `workstation/`. For the full release, extract the outer archive and then `website.zip`. Open the following inner directory.

```text
NeuroVista_Professional_Login_Dark_Mode_CPU/
  NeuroVista_Professional_Login_Theme_CPU/
    NeuroVista_3D_Clinical_Workstation/
```

You should see `backend/`, `frontend/` and `run.py` together. Use a fresh clone for an empty case database. If you work from the complete archive, keep the original intact and use a clean working copy without its bundled local database, virtual environment or installed npm packages.

Follow the [Windows or Linux setup steps](../README.md#run-the-workstation). Windows setup builds the frontend. The Linux setup installs Python dependencies, so you need the separate npm step. The workstation listens on [127.0.0.1:8000](http://127.0.0.1:8000).

## Explore without a scan

1. Open **Use a demo account**, choose **Researcher / Student** and select **Continue to workstation**.
2. Review **Research results**. The benchmark comes from the saved model metadata. A fresh installation has no completed local studies.
3. Open **About the model** to see the channel order, patch dimensions, deployment settings and reported test metrics.

Demo accounts and the default signing key are for local demonstrations. Keep the workstation off public networks. Do not enter patient names or identifiable data. The [authentication guide](../workstation/AUTHENTICATION_GUIDE.md) covers local roles and settings.

## Review a study

Sign in as **Radiologist**, select **New study** and enter a de-identified case label. Supply aligned T1, T1CE, T2 and FLAIR volumes from the same study. The workstation does not register scans.

| Input | Files to select | Checks and limitations |
| --- | --- | --- |
| NIfTI | One 3D `.nii` or `.nii.gz` per modality | Shapes and spatial transforms must match. Add an aligned reference mask to compute case metrics. |
| DICOM | One ZIP per modality | Each archive must contain one series. Size, spacing, origin and direction must agree across modalities. |
| 2D slices | One ZIP per modality | Use consistent filenames in slice order and at least eight equally sized slices per stack. Physical spacing is unavailable. |

Choose **Standard** for the model’s 50% sliding-window overlap. **Quick preview** requests zero overlap and may change the prediction. Select **Start analysis** and wait for processing to complete. Compare the overlay with the source slices before inspecting the 3D view. The result page provides mask downloads and PDF and JSON reports.

## Check the installation

Open [the health endpoint](http://127.0.0.1:8000/api/health). Expect `status` to be `ok` and both `model_available` and `frontend_available` to be `true`. These flags check for files. To exercise the model, sign in as Radiologist or Administrator, open [the local API docs](http://127.0.0.1:8000/docs) in the same browser and run `POST /api/model/warmup`. A successful CPU check returns `finite: true` and an output shape of `[1, 1, 96, 128, 128]`.

| Symptom | What to check |
| --- | --- |
| The root page shows “Frontend build not found” | Stop the server. From `frontend/`, run `npm ci` and `npm run build`. Check for `dist/index.html`, then restart. |
| The model is unavailable | Check [the model directory](../workstation/backend/app/models/). Restore the matching ONNX file from the [complete release](RELEASE.md) if necessary. |
| No **New study** option | Use a Radiologist or Administrator demo account. |
| A case has no Dice score | Case Dice requires an aligned NIfTI reference mask. The saved benchmark describes the held-out cohort. |

For backend tests, activate the workstation’s Python environment, switch to `backend/` and run `python -m pytest tests -q`. Use a disposable working copy because the API tests initialise local demo accounts.
