from __future__ import annotations

import json
import sqlite3
import threading
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


class Database:
    def __init__(self, path: Path) -> None:
        self.path = path
        self._lock = threading.RLock()
        self._initialize()

    def _connect(self) -> sqlite3.Connection:
        connection = sqlite3.connect(self.path, timeout=30)
        connection.row_factory = sqlite3.Row
        connection.execute("PRAGMA journal_mode=WAL")
        connection.execute("PRAGMA foreign_keys=ON")
        return connection

    def _initialize(self) -> None:
        with self._lock, self._connect() as connection:
            connection.executescript(
                """
                CREATE TABLE IF NOT EXISTS users (
                    id TEXT PRIMARY KEY,
                    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
                    full_name TEXT NOT NULL,
                    password_hash TEXT NOT NULL,
                    role TEXT NOT NULL,
                    is_active INTEGER NOT NULL DEFAULT 1,
                    created_at TEXT NOT NULL,
                    updated_at TEXT NOT NULL,
                    last_login_at TEXT
                );

                CREATE TABLE IF NOT EXISTS cases (
                    id TEXT PRIMARY KEY,
                    label TEXT NOT NULL,
                    input_type TEXT NOT NULL,
                    inference_profile TEXT NOT NULL,
                    status TEXT NOT NULL,
                    stage TEXT NOT NULL,
                    progress INTEGER NOT NULL DEFAULT 0,
                    created_at TEXT NOT NULL,
                    updated_at TEXT NOT NULL,
                    model_version TEXT NOT NULL,
                    error TEXT,
                    result_json TEXT,
                    review_status TEXT NOT NULL DEFAULT 'pending',
                    reviewer TEXT,
                    review_note TEXT,
                    created_by_id TEXT
                );

                CREATE TABLE IF NOT EXISTS events (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    case_id TEXT NOT NULL,
                    timestamp TEXT NOT NULL,
                    level TEXT NOT NULL,
                    stage TEXT NOT NULL,
                    message TEXT NOT NULL,
                    FOREIGN KEY(case_id) REFERENCES cases(id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS audit_logs (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id TEXT,
                    user_email TEXT,
                    action TEXT NOT NULL,
                    detail TEXT,
                    timestamp TEXT NOT NULL
                );

                CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
                CREATE INDEX IF NOT EXISTS idx_cases_created_at ON cases(created_at DESC);
                CREATE INDEX IF NOT EXISTS idx_cases_created_by ON cases(created_by_id, created_at DESC);
                CREATE INDEX IF NOT EXISTS idx_events_case_id ON events(case_id, id DESC);
                CREATE INDEX IF NOT EXISTS idx_audit_timestamp ON audit_logs(timestamp DESC);
                """
            )

            # Migration for databases produced by earlier NeuroVista builds.
            columns = {row["name"] for row in connection.execute("PRAGMA table_info(cases)").fetchall()}
            if "created_by_id" not in columns:
                connection.execute("ALTER TABLE cases ADD COLUMN created_by_id TEXT")
                connection.execute(
                    "CREATE INDEX IF NOT EXISTS idx_cases_created_by ON cases(created_by_id, created_at DESC)"
                )

            connection.execute(
                """
                UPDATE cases
                SET status='failed', stage='interrupted', progress=0,
                    error='Processing was interrupted because the application stopped.',
                    updated_at=?
                WHERE status IN ('queued', 'processing')
                """,
                (utc_now(),),
            )

    # ------------------------------------------------------------------ Users
    @staticmethod
    def _user_dict(row: sqlite3.Row, *, include_hash: bool = False) -> dict[str, Any]:
        item = dict(row)
        item["is_active"] = bool(item["is_active"])
        if not include_hash:
            item.pop("password_hash", None)
        return item

    def seed_user(self, *, email: str, full_name: str, role: str, password_hash: str) -> dict[str, Any]:
        normalized = email.strip().lower()
        with self._lock, self._connect() as connection:
            row = connection.execute("SELECT * FROM users WHERE email=?", (normalized,)).fetchone()
            if row is None:
                now = utc_now()
                user_id = uuid.uuid4().hex
                connection.execute(
                    """
                    INSERT INTO users(id, email, full_name, password_hash, role, is_active, created_at, updated_at)
                    VALUES (?, ?, ?, ?, ?, 1, ?, ?)
                    """,
                    (user_id, normalized, full_name, password_hash, role, now, now),
                )
                row = connection.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone()
        assert row is not None
        return self._user_dict(row)

    def create_user(
        self,
        *,
        email: str,
        full_name: str,
        role: str,
        password_hash: str,
    ) -> dict[str, Any]:
        normalized = email.strip().lower()
        now = utc_now()
        user_id = uuid.uuid4().hex
        try:
            with self._lock, self._connect() as connection:
                connection.execute(
                    """
                    INSERT INTO users(id, email, full_name, password_hash, role, is_active, created_at, updated_at)
                    VALUES (?, ?, ?, ?, ?, 1, ?, ?)
                    """,
                    (user_id, normalized, full_name.strip(), password_hash, role, now, now),
                )
        except sqlite3.IntegrityError as exc:
            raise ValueError("An account with this email already exists.") from exc
        return self.get_user(user_id)

    def get_user(self, user_id: str, *, include_hash: bool = False) -> dict[str, Any]:
        with self._lock, self._connect() as connection:
            row = connection.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone()
        if row is None:
            raise KeyError(user_id)
        return self._user_dict(row, include_hash=include_hash)

    def get_user_by_email(self, email: str, *, include_hash: bool = False) -> dict[str, Any] | None:
        with self._lock, self._connect() as connection:
            row = connection.execute(
                "SELECT * FROM users WHERE email=?", (email.strip().lower(),)
            ).fetchone()
        return self._user_dict(row, include_hash=include_hash) if row is not None else None

    def list_users(self) -> list[dict[str, Any]]:
        with self._lock, self._connect() as connection:
            rows = connection.execute(
                "SELECT * FROM users ORDER BY created_at ASC"
            ).fetchall()
        return [self._user_dict(row) for row in rows]

    def update_user(self, user_id: str, **fields: Any) -> dict[str, Any]:
        allowed = {"full_name", "role", "is_active", "password_hash", "last_login_at"}
        unknown = set(fields) - allowed
        if unknown:
            raise ValueError(f"Unsupported user fields: {sorted(unknown)}")
        if not fields:
            return self.get_user(user_id)
        if "is_active" in fields:
            fields["is_active"] = 1 if fields["is_active"] else 0
        fields["updated_at"] = utc_now()
        assignments = ", ".join(f"{name}=?" for name in fields)
        values = list(fields.values()) + [user_id]
        with self._lock, self._connect() as connection:
            cursor = connection.execute(f"UPDATE users SET {assignments} WHERE id=?", values)
            if cursor.rowcount == 0:
                raise KeyError(user_id)
        return self.get_user(user_id)

    def active_admin_count(self) -> int:
        with self._lock, self._connect() as connection:
            row = connection.execute(
                "SELECT COUNT(*) AS count FROM users WHERE role='admin' AND is_active=1"
            ).fetchone()
        return int(row["count"])

    # --------------------------------------------------------------- Audit log
    def add_audit(
        self,
        *,
        action: str,
        user_id: str | None = None,
        user_email: str | None = None,
        detail: str | None = None,
    ) -> None:
        with self._lock, self._connect() as connection:
            connection.execute(
                """
                INSERT INTO audit_logs(user_id, user_email, action, detail, timestamp)
                VALUES (?, ?, ?, ?, ?)
                """,
                (user_id, user_email, action, detail, utc_now()),
            )

    def list_audit(self, limit: int = 300) -> list[dict[str, Any]]:
        with self._lock, self._connect() as connection:
            rows = connection.execute(
                "SELECT * FROM audit_logs ORDER BY id DESC LIMIT ?",
                (max(1, min(limit, 1000)),),
            ).fetchall()
        return [dict(row) for row in rows]

    # ------------------------------------------------------------------ Cases
    @staticmethod
    def _row_to_case(row: sqlite3.Row) -> dict[str, Any]:
        item = dict(row)
        raw_result = item.pop("result_json", None)
        item["result"] = json.loads(raw_result) if raw_result else None
        return item

    def create_case(
        self,
        *,
        case_id: str,
        label: str,
        input_type: str,
        inference_profile: str,
        model_version: str,
        created_by_id: str,
    ) -> dict[str, Any]:
        timestamp = utc_now()
        with self._lock, self._connect() as connection:
            connection.execute(
                """
                INSERT INTO cases (
                    id, label, input_type, inference_profile, status, stage,
                    progress, created_at, updated_at, model_version, created_by_id
                ) VALUES (?, ?, ?, ?, 'queued', 'upload_complete', 5, ?, ?, ?, ?)
                """,
                (
                    case_id,
                    label,
                    input_type,
                    inference_profile,
                    timestamp,
                    timestamp,
                    model_version,
                    created_by_id,
                ),
            )
        self.add_event(case_id, "info", "upload_complete", "Input files were stored successfully.")
        return self.get_case(case_id)

    def update_case(self, case_id: str, **fields: Any) -> None:
        if not fields:
            return
        allowed = {
            "label",
            "status",
            "stage",
            "progress",
            "error",
            "result_json",
            "review_status",
            "reviewer",
            "review_note",
        }
        unknown = set(fields) - allowed
        if unknown:
            raise ValueError(f"Unsupported case fields: {sorted(unknown)}")
        if "result_json" in fields and not isinstance(fields["result_json"], str):
            fields["result_json"] = json.dumps(fields["result_json"], separators=(",", ":"))
        fields["updated_at"] = utc_now()
        assignments = ", ".join(f"{name}=?" for name in fields)
        values = list(fields.values()) + [case_id]
        with self._lock, self._connect() as connection:
            cursor = connection.execute(f"UPDATE cases SET {assignments} WHERE id=?", values)
            if cursor.rowcount == 0:
                raise KeyError(case_id)

    def add_event(self, case_id: str, level: str, stage: str, message: str) -> None:
        with self._lock, self._connect() as connection:
            connection.execute(
                "INSERT INTO events(case_id, timestamp, level, stage, message) VALUES (?, ?, ?, ?, ?)",
                (case_id, utc_now(), level, stage, message),
            )

    def get_case(self, case_id: str) -> dict[str, Any]:
        with self._lock, self._connect() as connection:
            row = connection.execute("SELECT * FROM cases WHERE id=?", (case_id,)).fetchone()
        if row is None:
            raise KeyError(case_id)
        return self._row_to_case(row)

    def list_cases(self, limit: int = 100) -> list[dict[str, Any]]:
        with self._lock, self._connect() as connection:
            rows = connection.execute(
                "SELECT * FROM cases ORDER BY created_at DESC LIMIT ?", (max(1, min(limit, 500)),)
            ).fetchall()
        return [self._row_to_case(row) for row in rows]

    def list_events(self, case_id: str | None = None, limit: int = 200) -> list[dict[str, Any]]:
        with self._lock, self._connect() as connection:
            if case_id:
                rows = connection.execute(
                    "SELECT * FROM events WHERE case_id=? ORDER BY id DESC LIMIT ?",
                    (case_id, max(1, min(limit, 1000))),
                ).fetchall()
            else:
                rows = connection.execute(
                    "SELECT * FROM events ORDER BY id DESC LIMIT ?",
                    (max(1, min(limit, 1000)),),
                ).fetchall()
        return [dict(row) for row in rows]

    def delete_case(self, case_id: str) -> None:
        with self._lock, self._connect() as connection:
            cursor = connection.execute("DELETE FROM cases WHERE id=?", (case_id,))
            if cursor.rowcount == 0:
                raise KeyError(case_id)
