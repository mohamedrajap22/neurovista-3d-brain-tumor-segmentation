from __future__ import annotations

import os
from pathlib import Path


class Settings:
    def __init__(self) -> None:
        self.project_root = Path(__file__).resolve().parents[2]
        self.backend_root = self.project_root / "backend"
        self.frontend_dist = self.project_root / "frontend" / "dist"
        self.data_dir = self.project_root / "data"
        self.cases_dir = self.data_dir / "cases"
        self.reports_dir = self.data_dir / "reports"
        self.database_path = self.data_dir / "neurovista.db"
        self.model_path = self.backend_root / "app" / "models" / "brain_tumor_attention_unet3d_brats2021.onnx"
        self.metadata_path = self.backend_root / "app" / "models" / "model_metadata.json"
        self.maximum_upload_bytes = int(os.getenv("NEUROVISTA_MAX_UPLOAD_BYTES", str(3 * 1024**3)))
        self.inference_threads = max(1, int(os.getenv("NEUROVISTA_INFERENCE_THREADS", "8")))

        # Authentication and session settings. Replace the development secret
        # before deploying beyond a local graduation-project demonstration.
        self.secret_key = os.getenv(
            "NEUROVISTA_SECRET_KEY",
            "neurovista-local-development-secret-change-before-deployment",
        )
        self.access_token_minutes = max(15, int(os.getenv("NEUROVISTA_TOKEN_MINUTES", "480")))
        self.secure_cookies = os.getenv("NEUROVISTA_SECURE_COOKIES", "0") == "1"

        # First-run accounts. Values can be overridden through environment
        # variables without editing source code.
        self.seed_accounts = [
            {
                "email": os.getenv("NEUROVISTA_ADMIN_EMAIL", "admin@neurovista.local"),
                "password": os.getenv("NEUROVISTA_ADMIN_PASSWORD", "Admin123!"),
                "full_name": "System Administrator",
                "role": "admin",
            },
            {
                "email": os.getenv("NEUROVISTA_RADIOLOGIST_EMAIL", "radiologist@neurovista.local"),
                "password": os.getenv("NEUROVISTA_RADIOLOGIST_PASSWORD", "Radio123!"),
                "full_name": "Demo Radiologist",
                "role": "radiologist",
            },
            {
                "email": os.getenv("NEUROVISTA_DOCTOR_EMAIL", "doctor@neurovista.local"),
                "password": os.getenv("NEUROVISTA_DOCTOR_PASSWORD", "Doctor123!"),
                "full_name": "Demo Doctor",
                "role": "doctor_surgeon",
            },
            {
                "email": os.getenv("NEUROVISTA_RESEARCHER_EMAIL", "researcher@neurovista.local"),
                "password": os.getenv("NEUROVISTA_RESEARCHER_PASSWORD", "Research123!"),
                "full_name": "Demo Researcher",
                "role": "researcher_student",
            },
        ]

        for directory in (self.data_dir, self.cases_dir, self.reports_dir):
            directory.mkdir(parents=True, exist_ok=True)


settings = Settings()
