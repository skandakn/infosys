from __future__ import annotations

import threading
from pathlib import Path
from typing import Any

from .schemas import Detection, ImageMetadata, JobRecord, PipelineInfo, RiskGrid, Thresholds

ROOT = Path(__file__).resolve().parents[1]
DATA_DIR = ROOT / "data"
UPLOAD_DIR = DATA_DIR / "uploads"
SAMPLE_DIR = DATA_DIR / "samples"
MODEL_DIR = ROOT / "models"
PREVIEW_DIR = DATA_DIR / "previews"

for _path in (UPLOAD_DIR, SAMPLE_DIR, MODEL_DIR, PREVIEW_DIR):
    _path.mkdir(parents=True, exist_ok=True)

_lock = threading.Lock()
images: dict[str, dict[str, Any]] = {}
jobs: dict[str, dict[str, Any]] = {}


def put_image(image_id: str, path: Path, metadata: ImageMetadata) -> None:
    with _lock:
        images[image_id] = {"path": path, "metadata": metadata}


def get_image(image_id: str) -> dict[str, Any] | None:
    with _lock:
        record = images.get(image_id)
        return None if record is None else dict(record)


def list_images() -> list[ImageMetadata]:
    with _lock:
        return [row["metadata"] for row in images.values()]


def put_job(job: JobRecord) -> None:
    with _lock:
        jobs[job.job_id] = {
            "record": job,
            "detections": [],
            "risk_grid": None,
        }


def update_job(
    job_id: str,
    *,
    record: JobRecord | None = None,
    detections: list[Detection] | None = None,
    risk_grid: RiskGrid | None = None,
    pipeline: PipelineInfo | None = None,
    thresholds: Thresholds | None = None,
) -> None:
    with _lock:
        row = jobs[job_id]
        if record is not None:
            row["record"] = record
        if detections is not None:
            row["detections"] = detections
        if risk_grid is not None:
            row["risk_grid"] = risk_grid
        if pipeline is not None:
            current: JobRecord = row["record"]
            row["record"] = current.model_copy(update={"pipeline": pipeline})
        if thresholds is not None:
            current = row["record"]
            row["record"] = current.model_copy(update={"thresholds": thresholds})


def get_job(job_id: str) -> dict[str, Any] | None:
    with _lock:
        row = jobs.get(job_id)
        return None if row is None else {
            "record": row["record"],
            "detections": list(row["detections"]),
            "risk_grid": row["risk_grid"],
        }
