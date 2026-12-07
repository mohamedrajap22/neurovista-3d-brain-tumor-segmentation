"""Compare a NeuroVista v1.0 ZIP with the committed source tree without extracting it."""

import argparse
import hashlib
import subprocess
import sys
from contextlib import contextmanager
from pathlib import Path
from shutil import copyfileobj
from tempfile import TemporaryFile
from zipfile import BadZipFile, ZipFile

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE_SHA256 = "5a4292fb8b484b60a4d25e4c2fda5423d557bf07db0dafbac2aee44f446bd4a4"
PREFIX = "NeuroVista_Complete_Project_Source_Code.zip/"
MODEL = "brain_tumor_attention_unet3d_brats2021.onnx"
TRAINING = "brain_tumor_3d_attention_unet_brats2021"
WORKSTATION = (
    "NeuroVista_Professional_Login_Dark_Mode_CPU/"
    "NeuroVista_Professional_Login_Theme_CPU/NeuroVista_3D_Clinical_Workstation/"
)
EXCLUDED = {".venv", "venv", "node_modules", "dist", "__pycache__", ".pytest_cache", "data", ".git"}


def blob_id(data: bytes) -> str:
    """Compute a Git blob ID from unmodified archive bytes, including line endings."""
    digest = hashlib.sha1(f"blob {len(data)}\0".encode("ascii"))
    digest.update(data)
    return digest.hexdigest()


@contextmanager
def nested_zip(archive: ZipFile, name: str):
    # Use a seekable temporary file to avoid loading the entire website into RAM.
    with archive.open(PREFIX + name) as source, TemporaryFile() as buffer:
        copyfileobj(source, buffer)
        with ZipFile(buffer) as nested:
            yield nested


def expected_files(path: Path) -> dict[str, str]:
    with path.open("rb") as stream:
        if hashlib.file_digest(stream, "sha256").hexdigest() != ARCHIVE_SHA256:
            raise ValueError("ZIP checksum mismatch. Use the complete v1.0 release asset.")
        with ZipFile(stream) as archive:
            expected = {"notebooks/G_project.ipynb": blob_id(archive.read(PREFIX + "G_project.ipynb"))}
            for name, prefix, dest in (
                ("website.zip", WORKSTATION, "workstation"),
                (TRAINING + ".zip", TRAINING + "/", "training"),
            ):
                with nested_zip(archive, name) as nested:
                    for item in nested.infolist():
                        if item.is_dir() or not item.filename.startswith(prefix):
                            continue
                        relative = item.filename.removeprefix(prefix)
                        if EXCLUDED.intersection(relative.split("/")):
                            continue
                        expected[f"{dest}/{relative}"] = blob_id(nested.read(item))
            if expected.get("workstation/backend/app/models/" + MODEL) != blob_id(archive.read(PREFIX + MODEL)):
                raise ValueError("The standalone and workstation ONNX files differ.")
    if len(expected) != 101:
        raise ValueError(f"Unexpected number of mapped files: {len(expected)}")
    return expected


def committed_files() -> dict[str, str]:
    # Compare Git objects so Windows checkout settings cannot change the result.
    entries = subprocess.check_output(
        ["git", "ls-tree", "-r", "-z", "HEAD", "--", "workstation", "training", "notebooks"],
        cwd=ROOT,
    )
    result = {}
    for entry in entries.split(b"\0"):
        if entry:
            info, path = entry.split(b"\t", 1)
            result[path.decode()] = info.split()[-1].decode()
    return result


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path, help="Path to Graduation_project_Source_Code.zip")
    args = parser.parse_args()
    try:
        expected = expected_files(args.archive)
        actual = committed_files()
    except (OSError, BadZipFile, ValueError, KeyError, subprocess.CalledProcessError) as error:
        print(f"Verification failed: {error}", file=sys.stderr)
        return 1
    differences = sorted(path for path in expected.keys() | actual.keys() if expected.get(path) != actual.get(path))
    for path in differences:
        status = "missing" if path not in actual else "extra" if path not in expected else "changed"
        print(f"{status}: {path}", file=sys.stderr)
    if differences:
        return 1
    print(f"Verified v1.0 archive SHA-256, both ONNX copies and {len(actual)} committed files at HEAD.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
