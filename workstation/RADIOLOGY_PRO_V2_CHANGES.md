# NeuroVista Radiology Pro v2 — changes you can see

This release **replaces the workspace shell and dashboard**. It is not a recolouring of the previous header.

## What is different

- **Persistent left sidebar** with Overview, New MRI analysis, Case repository, Research metrics, model, and role-restricted administration.
- **White compact top toolbar** with the current page, ONNX model availability, research-use reminder, and user initials.
- **New dashboard** with real case counts, model status, actual recent cases, and case repository navigation. No synthetic patient data is shown.
- **Restructured visual hierarchy** with restrained professional styling, a dark radiology image canvas, and clearer control grouping.
- **Larger default 3D volume framing**, plus improved zoom reset and mouse interaction.
- **More detailed MRI-derived anatomical surfaces** using higher resolution marching cubes and milder smoothing. The prediction mask and model outputs are unchanged.
- The UI version marker **RADIOLOGY PRO / Local research installation · v2** is visible in the sidebar.

## What has NOT changed

- The trained ONNX model (exact same SHA256).
- Four-channel input order: T1 / T1CE / T2 / FLAIR.
- Model inference or confidence calculations.
- User roles, case APIs, and stored mask values.
- Original data are never replaced with pre-rendered/demo brains.

## IMPORTANT: build the frontend once

The archive intentionally does not contain an old prebuilt website. A fresh React build is required, because otherwise the browser might display the previous design.

From the extracted inner `NeuroVista_3D_Clinical_Workstation` folder in VS Code PowerShell:

```powershell
.\setup_windows.bat
.\start_windows.bat
```

Start only after setup reports `Setup and frontend build completed.`. Visit http://127.0.0.1:8000 and press **Ctrl+F5** once if Firefox still shows cached assets.

If you do not see a **left vertical sidebar labelled RADIOLOGY PRO**, you are still running the old folder/build.

## Notes on verification

- Python source compiled successfully.
- Surface/volume tests: 3 passing tests.
- TSX syntax parsed successfully with TypeScript.
- Full npm build was **not verified in this environment** because outbound npm downloads failed with DNS/network errors. The batch setup builds on your Windows machine.
- The original model file is included and was hash-checked against the original project.

Educational/research software only. No diagnostic claims.
