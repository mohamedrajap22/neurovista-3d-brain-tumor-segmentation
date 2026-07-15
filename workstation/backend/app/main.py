from __future__ import annotations

import logging
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from .api.routes import create_router
from .auth import hash_password
from .db import Database
from .settings import settings
from .services.inference import ModelRuntime
from .services.processor import CaseProcessor


logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)

app = FastAPI(
    title="NeuroVista 3D Brain Tumour Segmentation API",
    version="1.0.0",
    description="Research-only 3D Attention U-Net MRI segmentation prototype.",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

database = Database(settings.database_path)
for account in settings.seed_accounts:
    if database.get_user_by_email(account["email"]) is None:
        database.seed_user(
            email=account["email"],
            full_name=account["full_name"],
            role=account["role"],
            password_hash=hash_password(account["password"]),
        )
runtime = ModelRuntime(
    settings.model_path,
    settings.metadata_path,
    settings.inference_threads,
)
processor = CaseProcessor(settings, database, runtime)
app.include_router(create_router(settings, database, processor))


@app.exception_handler(Exception)
async def unhandled_exception(_: Request, exc: Exception) -> JSONResponse:
    logging.getLogger(__name__).exception("Unhandled API error")
    return JSONResponse(status_code=500, content={"detail": str(exc) or "Unexpected server error."})


if settings.frontend_dist.exists():
    assets_dir = settings.frontend_dist / "assets"
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=assets_dir), name="frontend-assets")

    @app.get("/{path:path}", include_in_schema=False)
    def frontend(path: str) -> FileResponse:
        requested = (settings.frontend_dist / path).resolve()
        try:
            requested.relative_to(settings.frontend_dist.resolve())
        except ValueError:
            requested = settings.frontend_dist / "index.html"
        if path and requested.is_file():
            return FileResponse(requested)
        return FileResponse(settings.frontend_dist / "index.html")
else:
    @app.get("/", include_in_schema=False)
    def no_frontend() -> JSONResponse:
        return JSONResponse(
            {
                "message": "Frontend build not found. Run npm install and npm run build inside frontend/.",
                "api_docs": "/docs",
            }
        )
