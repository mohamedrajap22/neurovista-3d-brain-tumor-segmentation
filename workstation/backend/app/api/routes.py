from __future__ import annotations

import json
import re
import shutil
import uuid
from pathlib import Path
from typing import Annotated, Callable, Literal

import jwt
from fastapi import APIRouter, Depends, File, Form, HTTPException, Query, Response, UploadFile, status
from fastapi.responses import FileResponse

from ..auth import ROLES, create_access_token, decode_access_token, extract_session_token, hash_password, verify_password
from ..db import Database, utc_now
from ..schemas import LoginRequest, ReviewRequest, UserCreate, UserUpdate
from ..settings import Settings
from ..services.loaders import safe_extract_zip
from ..services.processor import CaseProcessor
from ..services.reporting import build_artifact_zip, generate_pdf_report, write_json_report
from ..services.visualization import build_volume_render_data, render_slice


InputType = Literal["nifti", "image-stack", "dicom"]
InferenceProfile = Literal["standard", "fast-preview"]
UserRecord = dict[str, object]


def create_router(settings: Settings, database: Database, processor: CaseProcessor) -> APIRouter:
    router = APIRouter(prefix="/api")

    def current_user(token: str = Depends(extract_session_token)) -> UserRecord:
        credentials_error = HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Your session is invalid or has expired. Sign in again.",
            headers={"WWW-Authenticate": "Bearer"},
        )
        try:
            payload = decode_access_token(token, settings.secret_key)
            user_id = str(payload.get("sub") or "")
            if not user_id:
                raise credentials_error
            user = database.get_user(user_id)
        except (jwt.PyJWTError, KeyError, ValueError) as exc:
            raise credentials_error from exc
        if not bool(user["is_active"]):
            raise HTTPException(status_code=403, detail="This account has been deactivated.")
        return user

    def require_roles(*allowed: str) -> Callable[..., UserRecord]:
        def checker(user: UserRecord = Depends(current_user)) -> UserRecord:
            if str(user["role"]) not in allowed:
                raise HTTPException(
                    status_code=403,
                    detail="Your role does not have permission to perform this action.",
                )
            return user

        return checker

    # ------------------------------------------------------------ Authentication
    @router.post("/auth/login")
    def login(request: LoginRequest, response: Response) -> dict[str, object]:
        user = database.get_user_by_email(request.email, include_hash=True)
        if user is None or not verify_password(request.password, str(user["password_hash"])):
            database.add_audit(action="auth.login_failed", user_email=request.email)
            raise HTTPException(status_code=401, detail="Incorrect email or password.")
        if not bool(user["is_active"]):
            database.add_audit(
                action="auth.login_blocked",
                user_id=str(user["id"]),
                user_email=str(user["email"]),
                detail="Account inactive",
            )
            raise HTTPException(status_code=403, detail="This account has been deactivated.")

        token = create_access_token(
            user_id=str(user["id"]),
            role=str(user["role"]),
            secret_key=settings.secret_key,
            expires_minutes=settings.access_token_minutes,
        )
        response.set_cookie(
            key="neurovista_session",
            value=token,
            max_age=settings.access_token_minutes * 60,
            httponly=True,
            secure=settings.secure_cookies,
            samesite="lax",
            path="/",
        )
        database.update_user(str(user["id"]), last_login_at=utc_now())
        database.add_audit(
            action="auth.login",
            user_id=str(user["id"]),
            user_email=str(user["email"]),
            detail=f"role={user['role']}",
        )
        public_user = database.get_user(str(user["id"]))
        return {"user": public_user, "expires_minutes": settings.access_token_minutes}

    @router.get("/auth/me")
    def me(user: UserRecord = Depends(current_user)) -> UserRecord:
        return user

    @router.post("/auth/logout", status_code=204)
    def logout(response: Response, user: UserRecord = Depends(current_user)) -> Response:
        database.add_audit(
            action="auth.logout",
            user_id=str(user["id"]),
            user_email=str(user["email"]),
        )
        response.delete_cookie("neurovista_session", path="/")
        response.status_code = 204
        return response

    # ------------------------------------------------------------- Administration
    @router.get("/admin/users")
    def list_users(_: UserRecord = Depends(require_roles("admin"))) -> list[dict[str, object]]:
        return database.list_users()

    @router.post("/admin/users", status_code=201)
    def create_user(
        payload: UserCreate,
        admin: UserRecord = Depends(require_roles("admin")),
    ) -> dict[str, object]:
        try:
            user = database.create_user(
                email=payload.email,
                full_name=payload.full_name,
                role=payload.role,
                password_hash=hash_password(payload.password),
            )
        except ValueError as exc:
            raise HTTPException(status_code=409, detail=str(exc)) from exc
        database.add_audit(
            action="admin.user_created",
            user_id=str(admin["id"]),
            user_email=str(admin["email"]),
            detail=f"target={user['email']}; role={user['role']}",
        )
        return user

    @router.patch("/admin/users/{user_id}")
    def update_user(
        user_id: str,
        payload: UserUpdate,
        admin: UserRecord = Depends(require_roles("admin")),
    ) -> dict[str, object]:
        try:
            target = database.get_user(user_id)
        except KeyError as exc:
            raise HTTPException(status_code=404, detail="User not found.") from exc

        fields = payload.model_dump(exclude_none=True)
        if not fields:
            return target
        if "password" in fields:
            fields["password_hash"] = hash_password(str(fields.pop("password")))
        if "full_name" in fields:
            fields["full_name"] = " ".join(str(fields["full_name"]).split())

        leaves_admin_role = target["role"] == "admin" and fields.get("role", "admin") != "admin"
        deactivates_admin = target["role"] == "admin" and fields.get("is_active") is False
        if (leaves_admin_role or deactivates_admin) and database.active_admin_count() <= 1:
            raise HTTPException(status_code=409, detail="At least one active administrator must remain.")

        try:
            updated = database.update_user(user_id, **fields)
        except KeyError as exc:
            raise HTTPException(status_code=404, detail="User not found.") from exc
        database.add_audit(
            action="admin.user_updated",
            user_id=str(admin["id"]),
            user_email=str(admin["email"]),
            detail=f"target={updated['email']}; fields={','.join(sorted(fields))}",
        )
        return updated

    @router.get("/admin/audit")
    def audit_logs(
        limit: int = Query(default=300, ge=1, le=1000),
        _: UserRecord = Depends(require_roles("admin")),
    ) -> list[dict[str, object]]:
        return database.list_audit(limit)

    # ----------------------------------------------------------------- Metadata
    @router.get("/health")
    def health() -> dict[str, object]:
        return {
            "status": "ok",
            "model_available": settings.model_path.exists(),
            "frontend_available": (settings.frontend_dist / "index.html").exists(),
            "model_version": processor.runtime.metadata["model_id"],
            "authentication": "enabled",
        }

    @router.get("/model")
    def model_info(_: UserRecord = Depends(current_user)) -> dict[str, object]:
        return processor.runtime.metadata

    @router.post("/model/warmup")
    def warmup_model(_: UserRecord = Depends(require_roles("admin", "radiologist"))) -> dict[str, object]:
        try:
            return processor.runtime.warmup()
        except Exception as exc:
            raise HTTPException(status_code=500, detail=str(exc)) from exc

    # -------------------------------------------------------------------- Cases
    @router.post("/cases", status_code=202)
    async def create_case(
        case_label: Annotated[str, Form()] = "Anonymous MRI case",
        input_type: Annotated[InputType, Form()] = "nifti",
        inference_profile: Annotated[InferenceProfile, Form()] = "standard",
        t1: UploadFile = File(...),
        t1ce: UploadFile = File(...),
        t2: UploadFile = File(...),
        flair: UploadFile = File(...),
        ground_truth: UploadFile | None = File(default=None),
        user: UserRecord = Depends(require_roles("admin", "radiologist")),
    ) -> dict[str, object]:
        label = _sanitize_label(case_label)
        case_id = uuid.uuid4().hex[:12]
        case_dir = settings.cases_dir / case_id
        uploads_dir = case_dir / "uploads"
        uploads_dir.mkdir(parents=True, exist_ok=False)

        try:
            modality_uploads = {"t1": t1, "t1ce": t1ce, "t2": t2, "flair": flair}
            modality_manifest: dict[str, str] = {}
            total_bytes = 0
            for name, upload in modality_uploads.items():
                if input_type == "nifti":
                    _validate_nifti_name(upload.filename or "")
                    suffix = ".nii.gz" if (upload.filename or "").lower().endswith(".nii.gz") else ".nii"
                    relative = Path("uploads") / f"{name}{suffix}"
                    total_bytes += await _save_upload(upload, case_dir / relative, settings.maximum_upload_bytes - total_bytes)
                    modality_manifest[name] = str(relative)
                else:
                    _validate_zip_name(upload.filename or "")
                    zip_relative = Path("uploads") / f"{name}.zip"
                    total_bytes += await _save_upload(upload, case_dir / zip_relative, settings.maximum_upload_bytes - total_bytes)
                    extracted_relative = Path("uploads") / name
                    safe_extract_zip(case_dir / zip_relative, case_dir / extracted_relative)
                    (case_dir / zip_relative).unlink(missing_ok=True)
                    modality_manifest[name] = str(extracted_relative)

            ground_truth_relative: str | None = None
            if ground_truth is not None and ground_truth.filename:
                if input_type != "nifti":
                    raise ValueError("Ground truth is supported only for NIfTI input.")
                _validate_nifti_name(ground_truth.filename)
                suffix = ".nii.gz" if ground_truth.filename.lower().endswith(".nii.gz") else ".nii"
                relative = Path("uploads") / f"ground_truth{suffix}"
                total_bytes += await _save_upload(
                    ground_truth,
                    case_dir / relative,
                    settings.maximum_upload_bytes - total_bytes,
                )
                ground_truth_relative = str(relative)

            manifest = {
                "case_id": case_id,
                "input_type": input_type,
                "inference_profile": inference_profile,
                "channel_order": ["t1", "t1ce", "t2", "flair"],
                "modalities": modality_manifest,
                "ground_truth": ground_truth_relative,
                "uploaded_bytes": total_bytes,
                "created_by_id": user["id"],
            }
            (case_dir / "upload_manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
            record = database.create_case(
                case_id=case_id,
                label=label,
                input_type=input_type,
                inference_profile=inference_profile,
                model_version=str(processor.runtime.metadata["model_id"]),
                created_by_id=str(user["id"]),
            )
            database.add_audit(
                action="case.created",
                user_id=str(user["id"]),
                user_email=str(user["email"]),
                detail=f"case={case_id}; profile={inference_profile}",
            )
            processor.submit(case_id)
            return record
        except HTTPException:
            shutil.rmtree(case_dir, ignore_errors=True)
            raise
        except Exception as exc:
            shutil.rmtree(case_dir, ignore_errors=True)
            raise HTTPException(status_code=400, detail=str(exc)) from exc

    @router.get("/cases")
    def list_cases(
        limit: int = Query(default=100, ge=1, le=500),
        user: UserRecord = Depends(current_user),
    ) -> list[dict[str, object]]:
        records = database.list_cases(limit=500)
        visible = [record for record in records if _case_visible(user, record)]
        return visible[:limit]

    @router.get("/cases/{case_id}")
    def get_case(case_id: str, user: UserRecord = Depends(current_user)) -> dict[str, object]:
        record = _get_visible_case(database, user, case_id)
        record["events"] = database.list_events(case_id, limit=100)
        return record

    @router.get("/cases/{case_id}/slice")
    def case_slice(
        case_id: str,
        plane: Literal["axial", "coronal", "sagittal"] = Query(default="axial"),
        index: int = Query(ge=0),
        mode: Literal["mri", "overlay", "mask", "heatmap"] = Query(default="overlay"),
        modality: Literal["T1", "T1CE", "T2", "FLAIR"] = Query(default="FLAIR"),
        opacity: float = Query(default=0.48, ge=0.0, le=1.0),
        user: UserRecord = Depends(current_user),
    ) -> Response:
        record = _get_visible_case(database, user, case_id)
        if record["status"] != "completed":
            raise HTTPException(status_code=409, detail="Case processing has not completed.")
        display_path = settings.cases_dir / case_id / "outputs" / "display_data.npz"
        if not display_path.exists():
            raise HTTPException(status_code=404, detail="Display data is missing.")
        try:
            image = render_slice(display_path, plane, index, mode, modality, opacity)
        except (IndexError, ValueError) as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        from io import BytesIO

        buffer = BytesIO()
        image.save(buffer, format="PNG", optimize=True)
        return Response(
            content=buffer.getvalue(),
            media_type="image/png",
            headers={"Cache-Control": "private, max-age=300"},
        )

    @router.get("/cases/{case_id}/mesh")
    def case_mesh(case_id: str, user: UserRecord = Depends(current_user)) -> FileResponse:
        record = _get_visible_case(database, user, case_id)
        if record["status"] != "completed":
            raise HTTPException(status_code=409, detail="Case processing has not completed.")
        path = settings.cases_dir / case_id / "outputs" / "mesh.json"
        if not path.exists():
            raise HTTPException(status_code=404, detail="3D mesh is missing.")
        return FileResponse(path, media_type="application/json", filename=f"{case_id}_mesh.json")

    @router.get("/cases/{case_id}/volume/meta")
    def case_volume_metadata(
        case_id: str,
        modality: Literal["T1", "T1CE", "T2", "FLAIR"] = Query(default="FLAIR"),
        user: UserRecord = Depends(current_user),
    ) -> dict[str, object]:
        record = _get_visible_case(database, user, case_id)
        metadata = _ensure_volume_render_data(settings, record, case_id)
        filenames = metadata.get("mri_filenames", {})
        selected_filename = filenames.get(modality, metadata.get("mri_filename")) if isinstance(filenames, dict) else metadata.get("mri_filename")
        return {
            **metadata,
            "modality": modality,
            "mri_filename": selected_filename,
            "mri_url": f"/api/cases/{case_id}/volume/data/mri?modality={modality}",
            "mask_url": f"/api/cases/{case_id}/volume/data/mask",
        }

    @router.get("/cases/{case_id}/volume/data/{kind}")
    def case_volume_data(
        case_id: str,
        kind: Literal["mri", "mask"],
        modality: Literal["T1", "T1CE", "T2", "FLAIR"] = Query(default="FLAIR"),
        user: UserRecord = Depends(current_user),
    ) -> FileResponse:
        record = _get_visible_case(database, user, case_id)
        metadata = _ensure_volume_render_data(settings, record, case_id)
        if kind == "mri":
            filenames = metadata.get("mri_filenames", {})
            filename = filenames.get(modality, metadata.get("mri_filename")) if isinstance(filenames, dict) else metadata.get("mri_filename")
        else:
            filename = metadata["mask_filename"]
        path = settings.cases_dir / case_id / "outputs" / str(filename)
        if not path.exists():
            raise HTTPException(status_code=404, detail=f"{kind.upper()} volume texture is missing.")
        return FileResponse(
            path,
            media_type="application/octet-stream",
            filename=f"{case_id}_{modality.lower() if kind == 'mri' else kind}.raw",
            headers={
                "Cache-Control": "private, max-age=3600",
                "X-Volume-Shape": ",".join(str(value) for value in metadata["shape_dhw"]),
                "X-Volume-Dtype": str(metadata["dtype"]),
            },
        )

    @router.get("/cases/{case_id}/artifacts/{artifact_id}")
    def download_artifact(
        case_id: str,
        artifact_id: str,
        user: UserRecord = Depends(current_user),
    ) -> FileResponse:
        record = _get_visible_case(database, user, case_id)
        if record["status"] != "completed" or not record.get("result"):
            raise HTTPException(status_code=409, detail="No completed artifacts are available.")
        artifact = next(
            (item for item in record["result"].get("artifacts", []) if item.get("id") == artifact_id),
            None,
        )
        if artifact is None:
            raise HTTPException(status_code=404, detail="Unknown artifact.")
        path = settings.cases_dir / case_id / "outputs" / artifact["filename"]
        if not path.exists():
            raise HTTPException(status_code=404, detail="Artifact file is missing.")
        return FileResponse(path, media_type=_media_type(path), filename=f"{case_id}_{path.name}")

    @router.post("/cases/{case_id}/review")
    def review_case(
        case_id: str,
        request: ReviewRequest,
        user: UserRecord = Depends(require_roles("admin", "radiologist", "doctor_surgeon")),
    ) -> dict[str, object]:
        record = _get_visible_case(database, user, case_id)
        if record["status"] != "completed" or not record.get("result"):
            raise HTTPException(status_code=409, detail="Only completed cases can be reviewed.")
        reviewer = str(user["full_name"])
        result = record["result"]
        result["review"] = {
            "status": request.status,
            "reviewer": reviewer,
            "note": request.note.strip(),
        }
        database.update_case(
            case_id,
            result_json=result,
            review_status=request.status,
            reviewer=reviewer,
            review_note=request.note.strip(),
        )
        database.add_event(
            case_id,
            "info",
            "clinical_review",
            f"Review status changed to {request.status} by {reviewer}.",
        )
        database.add_audit(
            action="case.reviewed",
            user_id=str(user["id"]),
            user_email=str(user["email"]),
            detail=f"case={case_id}; status={request.status}",
        )
        outputs_dir = settings.cases_dir / case_id / "outputs"
        preview_path = outputs_dir / "prediction_overlay.png"
        write_json_report(result, outputs_dir / "inference_report.json")
        generate_pdf_report(
            result,
            outputs_dir / "inference_report.pdf",
            preview_path if preview_path.exists() else None,
            result["review"],
        )
        build_artifact_zip(outputs_dir, outputs_dir / "case_result_package.zip")
        return database.get_case(case_id)

    @router.delete("/cases/{case_id}", status_code=204)
    def delete_case(
        case_id: str,
        user: UserRecord = Depends(require_roles("admin", "radiologist")),
    ) -> Response:
        record = _get_visible_case(database, user, case_id)
        if record["status"] == "processing":
            raise HTTPException(status_code=409, detail="A processing case cannot be deleted.")
        processor.delete_case_files(case_id)
        database.delete_case(case_id)
        database.add_audit(
            action="case.deleted",
            user_id=str(user["id"]),
            user_email=str(user["email"]),
            detail=f"case={case_id}",
        )
        return Response(status_code=204)

    @router.get("/logs")
    def logs(
        case_id: str | None = Query(default=None),
        limit: int = Query(default=200, ge=1, le=1000),
        _: UserRecord = Depends(require_roles("admin")),
    ) -> list[dict[str, object]]:
        if case_id:
            _get_case_or_404(database, case_id)
        return database.list_events(case_id, limit)

    return router


def _case_visible(user: UserRecord, record: dict[str, object], *, detail: bool = False) -> bool:
    role = str(user["role"])
    if role == "admin":
        return True
    if role == "radiologist":
        return record.get("created_by_id") == user["id"]
    if role == "doctor_surgeon":
        return record.get("status") == "completed"
    if role == "researcher_student":
        return not detail and record.get("status") == "completed"
    return False


def _get_visible_case(database: Database, user: UserRecord, case_id: str) -> dict[str, object]:
    record = _get_case_or_404(database, case_id)
    if not _case_visible(user, record, detail=True):
        raise HTTPException(status_code=404, detail="Case not found or not accessible to this role.")
    return record


def _ensure_volume_render_data(
    settings: Settings,
    record: dict[str, object],
    case_id: str,
) -> dict[str, object]:
    if record["status"] != "completed":
        raise HTTPException(status_code=409, detail="Case processing has not completed.")
    outputs_dir = settings.cases_dir / case_id / "outputs"
    display_path = outputs_dir / "display_data.npz"
    if not display_path.exists():
        raise HTTPException(status_code=404, detail="Display volume data is missing.")

    spacing: tuple[float, float, float] | None = None
    result = record.get("result")
    if isinstance(result, dict):
        input_data = result.get("input")
        if isinstance(input_data, dict):
            values = input_data.get("spacing_dhw_mm")
            if isinstance(values, list) and len(values) == 3:
                spacing = tuple(float(value) for value in values)

    try:
        return build_volume_render_data(display_path, outputs_dir, spacing, max_dimension=160)
    except (OSError, ValueError, KeyError) as exc:
        raise HTTPException(status_code=500, detail=f"Could not prepare volume rendering data: {exc}") from exc


def _get_case_or_404(database: Database, case_id: str) -> dict[str, object]:
    if not re.fullmatch(r"[0-9a-f]{12}", case_id):
        raise HTTPException(status_code=404, detail="Case not found.")
    try:
        return database.get_case(case_id)
    except KeyError as exc:
        raise HTTPException(status_code=404, detail="Case not found.") from exc


def _sanitize_label(value: str) -> str:
    cleaned = re.sub(r"[\x00-\x1f\x7f]", "", value).strip()
    return (cleaned or "Anonymous MRI case")[:100]


def _validate_nifti_name(filename: str) -> None:
    lower = filename.lower()
    if not (lower.endswith(".nii") or lower.endswith(".nii.gz")):
        raise ValueError(f"{filename or 'File'} must be .nii or .nii.gz.")


def _validate_zip_name(filename: str) -> None:
    if not filename.lower().endswith(".zip"):
        raise ValueError(f"{filename or 'File'} must be a ZIP archive.")


async def _save_upload(upload: UploadFile, destination: Path, remaining_limit: int) -> int:
    if remaining_limit <= 0:
        raise ValueError("The total upload exceeds the configured size limit.")
    destination.parent.mkdir(parents=True, exist_ok=True)
    size = 0
    try:
        with destination.open("wb") as output:
            while chunk := await upload.read(1024 * 1024):
                size += len(chunk)
                if size > remaining_limit:
                    raise ValueError("The total upload exceeds the configured size limit.")
                output.write(chunk)
    finally:
        await upload.close()
    if size == 0:
        raise ValueError(f"{upload.filename or 'Uploaded file'} is empty.")
    return size


def _media_type(path: Path) -> str:
    if path.name.endswith(".nii.gz"):
        return "application/gzip"
    return {
        ".npy": "application/octet-stream",
        ".png": "image/png",
        ".json": "application/json",
        ".pdf": "application/pdf",
        ".zip": "application/zip",
    }.get(path.suffix.lower(), "application/octet-stream")
