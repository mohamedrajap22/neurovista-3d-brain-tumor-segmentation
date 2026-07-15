from __future__ import annotations

import json
import logging
import shutil
import traceback
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Any

import numpy as np

from ..db import Database
from ..settings import Settings
from .inference import ModelRuntime
from .loaders import (
    VolumeData,
    load_dicom_modalities,
    load_ground_truth_nifti,
    load_image_stack_modalities,
    load_nifti_modalities,
    save_mask,
)
from .preprocessing import (
    binary_metrics,
    postprocess_mask,
    preprocess_volume,
    restore_to_original,
    zscore_nonzero,
)
from .reporting import WARNING_TEXT, build_artifact_zip, generate_pdf_report, write_json_report
from .visualization import build_mesh_json, build_volume_render_data, save_display_data, save_preview


LOGGER = logging.getLogger(__name__)


class CaseProcessor:
    def __init__(self, settings: Settings, database: Database, runtime: ModelRuntime) -> None:
        self.settings = settings
        self.database = database
        self.runtime = runtime
        self.executor = ThreadPoolExecutor(max_workers=1, thread_name_prefix="neurovista-inference")

    def submit(self, case_id: str) -> None:
        self.executor.submit(self.process, case_id)

    def _stage(self, case_id: str, stage: str, progress: int, message: str) -> None:
        self.database.update_case(
            case_id,
            status="processing",
            stage=stage,
            progress=max(0, min(progress, 99)),
            error=None,
        )
        self.database.add_event(case_id, "info", stage, message)

    def _load_volume(self, case_dir: Path, manifest: dict[str, Any]) -> VolumeData:
        input_type = manifest["input_type"]
        modality_paths = [case_dir / manifest["modalities"][name] for name in ("t1", "t1ce", "t2", "flair")]
        if input_type == "nifti":
            return load_nifti_modalities(modality_paths)
        if input_type == "image-stack":
            return load_image_stack_modalities(modality_paths)
        if input_type == "dicom":
            return load_dicom_modalities(modality_paths)
        raise ValueError(f"Unsupported input type: {input_type}")

    def process(self, case_id: str) -> None:
        case_dir = self.settings.cases_dir / case_id
        try:
            case_record = self.database.get_case(case_id)
            manifest_path = case_dir / "upload_manifest.json"
            if not manifest_path.exists():
                raise FileNotFoundError("Upload manifest is missing.")
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

            self._stage(case_id, "validating", 12, "Validating modality files and geometry.")
            volume = self._load_volume(case_dir, manifest)
            original_shape = tuple(int(value) for value in volume.image.shape[1:])
            if max(original_shape) > 1024:
                raise ValueError(f"Volume dimensions {original_shape} are too large for this prototype.")

            ground_truth: np.ndarray | None = None
            ground_truth_relative = manifest.get("ground_truth")
            if ground_truth_relative:
                if volume.source_type != "nifti":
                    raise ValueError("Optional ground truth is currently supported only for NIfTI input.")
                ground_truth = load_ground_truth_nifti(case_dir / ground_truth_relative, volume)

            self._stage(case_id, "reconstructing", 22, "The four MRI modalities form one aligned 3D volume.")
            self._stage(case_id, "preprocessing", 30, "Applying non-zero z-score normalization, brain crop and padding.")
            prepared, preprocess_metadata = preprocess_volume(volume.image, margin=8)

            profile = case_record["inference_profile"]
            configured_overlap = float(self.runtime.metadata["sliding_window_overlap"])
            overlap = configured_overlap if profile == "standard" else 0.0
            self._stage(case_id, "segmenting", 38, "Running the ONNX 3D Attention U-Net on overlapping 3D windows.")

            last_reported = -1

            def inference_progress(done: int, total: int) -> None:
                nonlocal last_reported
                percentage = 38 + int(45 * done / max(total, 1))
                if percentage != last_reported:
                    last_reported = percentage
                    self.database.update_case(
                        case_id,
                        status="processing",
                        stage="segmenting",
                        progress=min(83, percentage),
                    )

            inference = self.runtime.predict(prepared, overlap=overlap, progress_callback=inference_progress)
            threshold = float(self.runtime.metadata["segmentation_threshold"])
            prepared_mask = postprocess_mask(
                inference.probability >= threshold,
                minimum_component_voxels=int(self.runtime.metadata["minimum_component_voxels"]),
                maximum_hole_voxels=int(self.runtime.metadata["maximum_hole_voxels"]),
            )
            mask = restore_to_original(prepared_mask, preprocess_metadata).astype(np.uint8)
            probability = restore_to_original(inference.probability, preprocess_metadata).astype(np.float32)

            self._stage(case_id, "visualizing", 86, "Generating 2D overlays, the 3D mesh and downloadable output files.")
            outputs_dir = case_dir / "outputs"
            outputs_dir.mkdir(parents=True, exist_ok=True)
            mask_paths = save_mask(mask, volume, outputs_dir / "predicted_whole_tumour_mask")
            normalized_full = zscore_nonzero(volume.image)
            display_data_path = outputs_dir / "display_data.npz"
            visualization_info = save_display_data(display_data_path, normalized_full, mask, probability)
            preview_path = outputs_dir / "prediction_overlay.png"
            save_preview(
                display_data_path,
                preview_path,
                int(visualization_info["recommended_slice"]["axial"]),
            )
            volume_render_info = build_volume_render_data(
                display_data_path,
                outputs_dir,
                volume.spacing_dhw,
                max_dimension=160,
            )
            mesh_path = outputs_dir / "mesh.json"
            mesh_info = build_mesh_json(normalized_full, mask, volume.spacing_dhw, mesh_path)

            tumour_voxels = int(mask.sum())
            voxel_volume_mm3 = float(np.prod(volume.spacing_dhw)) if volume.spacing_dhw else None
            volume_mm3 = float(tumour_voxels * voxel_volume_mm3) if voxel_volume_mm3 else None
            inside_probability = probability[mask.astype(bool)]
            mean_probability = float(inside_probability.mean()) if inside_probability.size else None
            max_probability = float(probability.max(initial=0.0))
            if tumour_voxels == 0:
                confidence_level = "manual_review"
                confidence_message = "No connected region remained above the locked threshold. Review all MRI planes manually."
            elif mean_probability is not None and mean_probability < 0.75:
                confidence_level = "low"
                confidence_message = "The probability inside the predicted region is relatively low; manual review is required."
            else:
                confidence_level = "review_required"
                confidence_message = "A region exceeded the threshold, but this probability is not calibrated clinical certainty."

            case_metrics = binary_metrics(mask, ground_truth) if ground_truth is not None else None
            artifacts: list[dict[str, str]] = []
            for path in mask_paths:
                artifacts.append(
                    {
                        "id": "mask_nifti" if path.name.endswith(".nii.gz") else "mask_numpy",
                        "label": "Predicted mask (NIfTI)" if path.name.endswith(".nii.gz") else "Predicted mask (NumPy)",
                        "filename": path.name,
                    }
                )
            artifacts.extend(
                [
                    {"id": "overlay", "label": "Representative overlay (PNG)", "filename": preview_path.name},
                    {"id": "mesh", "label": "3D mesh data (JSON)", "filename": mesh_path.name},
                    {"id": "report_json", "label": "Structured report (JSON)", "filename": "inference_report.json"},
                    {"id": "report_pdf", "label": "Clinical review report (PDF)", "filename": "inference_report.pdf"},
                    {"id": "package", "label": "Complete result package (ZIP)", "filename": "case_result_package.zip"},
                ]
            )

            result: dict[str, Any] = {
                "case": {
                    "id": case_id,
                    "label": case_record["label"],
                    "input_type": case_record["input_type"],
                    "created_at": case_record["created_at"],
                },
                "input": {
                    "channel_order": self.runtime.metadata["channel_order"],
                    "original_shape_dhw": list(original_shape),
                    "prepared_shape_dhw": list(prepared.shape[1:]),
                    "spacing_dhw_mm": list(volume.spacing_dhw) if volume.spacing_dhw else None,
                    "physical_volume_available": volume.spacing_dhw is not None,
                    "ground_truth_uploaded": ground_truth is not None,
                },
                "model": {
                    "model_id": self.runtime.metadata["model_id"],
                    "model_name": self.runtime.metadata["model_name"],
                    "architecture": self.runtime.metadata["architecture"],
                    "input_shape": self.runtime.metadata["input_shape"],
                    "test_metrics": self.runtime.metadata["test_metrics"],
                },
                "processing": {
                    "profile": profile,
                    "overlap": overlap,
                    "patch_size_dhw": list(self.runtime.patch_size),
                    "patch_count": inference.patch_count,
                    "inference_seconds": round(inference.inference_seconds, 3),
                    "normalization": self.runtime.metadata["normalization"],
                    "postprocessing": {
                        "minimum_component_voxels": self.runtime.metadata["minimum_component_voxels"],
                        "maximum_hole_voxels": self.runtime.metadata["maximum_hole_voxels"],
                    },
                },
                "segmentation": {
                    "tumour_detected_by_threshold": bool(tumour_voxels > 0),
                    "predicted_tumour_voxels": tumour_voxels,
                    "predicted_tumour_volume_mm3": volume_mm3,
                    "predicted_tumour_volume_ml": (volume_mm3 / 1000.0) if volume_mm3 is not None else None,
                    "threshold": threshold,
                    "mean_probability_inside_mask": mean_probability,
                    "maximum_probability": max_probability,
                    "confidence_proxy": {
                        "level": confidence_level,
                        "message": confidence_message,
                        "disclaimer": "This is an engineering review flag, not calibrated diagnostic confidence.",
                    },
                },
                "metrics": {
                    "case": case_metrics,
                    "model_test": self.runtime.metadata["test_metrics"],
                    "note": (
                        "Case metrics are calculated only when an independent ground-truth mask is uploaded. "
                        "Model test metrics do not describe the accuracy of an individual case."
                    ),
                },
                "visualization": {
                    **visualization_info,
                    "volume_rendering": volume_render_info,
                    "mesh": mesh_info,
                },
                "artifacts": artifacts,
                "review": {
                    "status": "pending",
                    "reviewer": None,
                    "note": "",
                },
                "warning": WARNING_TEXT,
            }

            json_report_path = outputs_dir / "inference_report.json"
            pdf_report_path = outputs_dir / "inference_report.pdf"
            write_json_report(result, json_report_path)
            generate_pdf_report(result, pdf_report_path, preview_path, result["review"])
            package_path = outputs_dir / "case_result_package.zip"
            build_artifact_zip(outputs_dir, package_path)

            self.database.update_case(
                case_id,
                status="completed",
                stage="completed",
                progress=100,
                result_json=result,
                error=None,
            )
            self.database.add_event(
                case_id,
                "info",
                "completed",
                f"Segmentation completed using {inference.patch_count} inference windows.",
            )
        except Exception as exc:
            LOGGER.exception("Case processing failed: %s", case_id)
            case_dir.mkdir(parents=True, exist_ok=True)
            (case_dir / "processing_error.log").write_text(traceback.format_exc(), encoding="utf-8")
            message = str(exc).strip() or exc.__class__.__name__
            try:
                self.database.update_case(
                    case_id,
                    status="failed",
                    stage="failed",
                    progress=0,
                    error=message[:2000],
                )
                self.database.add_event(case_id, "error", "failed", message[:2000])
            except Exception:
                LOGGER.exception("Could not persist failure state for case %s", case_id)

    def delete_case_files(self, case_id: str) -> None:
        case_dir = self.settings.cases_dir / case_id
        if case_dir.exists():
            shutil.rmtree(case_dir)
