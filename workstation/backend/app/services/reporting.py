from __future__ import annotations

import json
import zipfile
from pathlib import Path
from typing import Any

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import Image, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


WARNING_TEXT = (
    "Educational and research prototype only. This output is not a medical diagnosis and "
    "must be reviewed by a qualified radiologist or physician before any clinical use."
)


def write_json_report(result: dict[str, Any], destination: Path) -> None:
    destination.write_text(json.dumps(result, indent=2), encoding="utf-8")


def _metric(value: Any, digits: int = 4) -> str:
    if value is None:
        return "Not available"
    if isinstance(value, bool):
        return "Yes" if value else "No"
    if isinstance(value, (int, float)):
        return f"{value:.{digits}f}" if isinstance(value, float) else str(value)
    return str(value)


def generate_pdf_report(
    result: dict[str, Any],
    destination: Path,
    preview_path: Path | None,
    review: dict[str, Any] | None = None,
) -> None:
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        "TitleCustom",
        parent=styles["Title"],
        fontName="Helvetica-Bold",
        fontSize=19,
        leading=23,
        textColor=colors.HexColor("#0f3354"),
        spaceAfter=12,
    )
    heading = ParagraphStyle(
        "HeadingCustom",
        parent=styles["Heading2"],
        fontName="Helvetica-Bold",
        fontSize=11,
        leading=14,
        textColor=colors.HexColor("#0f766e"),
        spaceBefore=8,
        spaceAfter=5,
    )
    body = ParagraphStyle(
        "BodyCustom",
        parent=styles["BodyText"],
        fontName="Helvetica",
        fontSize=9,
        leading=13,
        alignment=TA_LEFT,
    )
    warning_style = ParagraphStyle(
        "WarningCustom",
        parent=body,
        textColor=colors.HexColor("#991b1b"),
        backColor=colors.HexColor("#fef2f2"),
        borderColor=colors.HexColor("#fecaca"),
        borderWidth=0.6,
        borderPadding=8,
        leading=13,
    )

    document = SimpleDocTemplate(
        str(destination),
        pagesize=A4,
        rightMargin=18 * mm,
        leftMargin=18 * mm,
        topMargin=16 * mm,
        bottomMargin=16 * mm,
        title="NeuroVista 3D Brain Tumour Segmentation Report",
        author="NeuroVista Research Prototype",
    )
    story: list[Any] = [
        Paragraph("NeuroVista 3D Segmentation Report", title_style),
        Paragraph(WARNING_TEXT, warning_style),
        Spacer(1, 7 * mm),
    ]

    case = result.get("case", {})
    story.append(Paragraph("Case and processing information", heading))
    case_rows = [
        ["Anonymous case ID", case.get("id", "")],
        ["Case label", case.get("label", "")],
        ["Input type", case.get("input_type", "")],
        ["Created", case.get("created_at", "")],
        ["Model version", result.get("model", {}).get("model_id", "")],
        ["Inference profile", result.get("processing", {}).get("profile", "")],
        ["Inference time", f"{result.get('processing', {}).get('inference_seconds', 0):.1f} seconds"],
        ["Inference patches", str(result.get("processing", {}).get("patch_count", ""))],
    ]
    story.append(_table(case_rows))

    segmentation = result.get("segmentation", {})
    story.append(Paragraph("Predicted segmentation summary", heading))
    volume_ml = segmentation.get("predicted_tumour_volume_ml")
    summary_rows = [
        ["Tumour voxels above threshold", _metric(segmentation.get("predicted_tumour_voxels"), 0)],
        ["Physical volume", f"{volume_ml:.3f} mL" if volume_ml is not None else "Unavailable: voxel spacing was not supplied"],
        ["Segmentation threshold", _metric(segmentation.get("threshold"))],
        ["Mean probability inside mask", _metric(segmentation.get("mean_probability_inside_mask"))],
        ["Confidence proxy flag", segmentation.get("confidence_proxy", {}).get("level", "")],
        ["Automated finding", "Region exceeded the model threshold" if segmentation.get("tumour_detected_by_threshold") else "No region exceeded the model threshold"],
    ]
    story.append(_table(summary_rows))

    if preview_path and preview_path.exists():
        story.append(Spacer(1, 4 * mm))
        story.append(Paragraph("Representative axial FLAIR overlay", heading))
        story.append(Image(str(preview_path), width=105 * mm, height=105 * mm, kind="proportional"))

    case_metrics = result.get("metrics", {}).get("case")
    story.append(Paragraph("Evaluation metrics", heading))
    if case_metrics:
        metric_rows = [[name.replace("_", " ").title(), _metric(value)] for name, value in case_metrics.items()]
        story.append(Paragraph("Calculated against the optional uploaded ground-truth mask:", body))
        story.append(_table(metric_rows))
    else:
        story.append(
            Paragraph(
                "Per-case Dice, IoU, sensitivity and specificity cannot be calculated without an independent ground-truth mask. "
                "The values below describe the held-out model test set and must not be interpreted as this case's accuracy.",
                body,
            )
        )
        test_metrics = result.get("metrics", {}).get("model_test", {})
        test_rows = [
            ["Test Dice", _metric(test_metrics.get("dice"))],
            ["Dice 95% CI", str(test_metrics.get("dice_95_ci", ""))],
            ["Test IoU", _metric(test_metrics.get("iou"))],
            ["Test sensitivity", _metric(test_metrics.get("sensitivity"))],
            ["Test specificity", _metric(test_metrics.get("specificity"))],
            ["Held-out test cases", _metric(test_metrics.get("test_cases"), 0)],
        ]
        story.append(_table(test_rows))

    story.append(Paragraph("Clinical review", heading))
    review = review or {}
    review_rows = [
        ["Review status", review.get("status", "pending")],
        ["Reviewer", review.get("reviewer") or "Not recorded"],
        ["Review note", review.get("note") or "No note recorded"],
    ]
    story.append(_table(review_rows))
    story.append(Spacer(1, 5 * mm))
    story.append(Paragraph(WARNING_TEXT, warning_style))
    document.build(story)


def _table(rows: list[list[str]]) -> Table:
    table = Table(rows, colWidths=[62 * mm, 105 * mm], hAlign="LEFT")
    table.setStyle(
        TableStyle(
            [
                ("FONTNAME", (0, 0), (0, -1), "Helvetica-Bold"),
                ("FONTNAME", (1, 0), (1, -1), "Helvetica"),
                ("FONTSIZE", (0, 0), (-1, -1), 8.5),
                ("TEXTCOLOR", (0, 0), (0, -1), colors.HexColor("#334155")),
                ("GRID", (0, 0), (-1, -1), 0.35, colors.HexColor("#cbd5e1")),
                ("BACKGROUND", (0, 0), (0, -1), colors.HexColor("#f1f5f9")),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
            ]
        )
    )
    return table


def build_artifact_zip(case_dir: Path, destination: Path) -> None:
    allowed_suffixes = {".json", ".pdf", ".png", ".npy", ".gz", ".npz"}
    with zipfile.ZipFile(destination, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as archive:
        for path in sorted(case_dir.rglob("*")):
            if not path.is_file() or path == destination:
                continue
            if "uploads" in path.parts or path.name == "display_data.npz":
                continue
            if path.suffix.lower() not in allowed_suffixes and not path.name.endswith(".nii.gz"):
                continue
            archive.write(path, path.relative_to(case_dir))
