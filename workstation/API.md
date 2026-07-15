# API Summary

Interactive OpenAPI documentation is available at `http://127.0.0.1:8000/docs`.

Except for health and login, routes require the signed NeuroVista session cookie created by `POST /api/auth/login`.

## Authentication routes

- `POST /api/auth/login` — validate email/password and set the HTTP-only session cookie
- `GET /api/auth/me` — return the authenticated user and role
- `POST /api/auth/logout` — invalidate the browser session cookie

## Administrator routes

- `GET /api/admin/users` — list accounts
- `POST /api/admin/users` — create an account
- `PATCH /api/admin/users/{id}` — change role, status, name or password
- `GET /api/admin/audit` — security and account audit log

## Main routes

- `GET /api/health` — public service and model availability
- `GET /api/model` — authenticated deployment model card
- `POST /api/model/warmup` — Administrator/Radiologist one-patch CPU verification
- `POST /api/cases` — Administrator/Radiologist multipart upload and queued processing
- `GET /api/cases` — role-filtered case list
- `GET /api/cases/{id}` — role-filtered status, events and result
- `GET /api/cases/{id}/slice` — authorised rendered orthogonal slice
- `GET /api/cases/{id}/mesh` — authorised 3D brain/tumour mesh JSON
- `GET /api/cases/{id}/volume/meta` — browser volume dimensions, spacing and texture URLs
- `GET /api/cases/{id}/volume/data/mri` — cropped/downsampled uint8 FLAIR texture
- `GET /api/cases/{id}/volume/data/mask` — matching uint8 predicted-tumour texture
- `GET /api/cases/{id}/artifacts/{artifact_id}` — authorised result download
- `POST /api/cases/{id}/review` — Administrator/Radiologist/Doctor review
- `DELETE /api/cases/{id}` — Administrator or owning Radiologist deletion
- `GET /api/logs` — Administrator processing log

## Multipart upload fields

- `case_label`
- `input_type`: `nifti`, `image-stack`, or `dicom`
- `inference_profile`: `standard` or `fast-preview`
- `t1`
- `t1ce`
- `t2`
- `flair`
- `ground_truth` — optional NIfTI only
