from __future__ import annotations

import uuid
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from . import store
from .catalog import seed_catalog
from .detect import run_detection
from .imagery import SUPPORTED_SUFFIXES, build_metadata, write_preview
from .risk import build_risk_grid
from .schemas import (
    ImageListItem,
    ImageUploadResponse,
    JobCreate,
    JobRecord,
    JobResults,
    ThresholdPatch,
)
from .thresholds import resolve_thresholds

executor = ThreadPoolExecutor(max_workers=2)

app = FastAPI(
    title="MoonSafe API",
    version="0.1.0",
    description="Boulder-risk screening aid. Not a safety guarantee. Unvalidated outputs are labeled as such.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup() -> None:
    seed_catalog()


def _preview_url(image_id: str) -> str:
    return f"/api/v1/images/{image_id}/preview"


def _run_job(job_id: str) -> None:
    row = store.get_job(job_id)
    if row is None:
        return
    record: JobRecord = row["record"]
    image = store.get_image(record.image_id)
    if image is None:
        failed = record.model_copy(update={"status": "failed", "error": "image_not_found"})
        store.update_job(job_id, record=failed)
        return
    running = record.model_copy(update={"status": "running"})
    store.update_job(job_id, record=running)
    try:
        detections, pipeline = run_detection(image["path"], image["metadata"], record.thresholds)
        grid = build_risk_grid(image["metadata"], detections, record.thresholds)
        completed = running.model_copy(update={"status": "completed", "pipeline": pipeline, "error": None})
        store.update_job(
            job_id,
            record=completed,
            detections=detections,
            risk_grid=grid,
            pipeline=pipeline,
        )
    except Exception as exc:
        failed = running.model_copy(update={"status": "failed", "error": f"{type(exc).__name__}: {exc}"})
        store.update_job(job_id, record=failed)


@app.get("/api/v1/health")
def health() -> dict[str, str]:
    return {"status": "ok", "product": "moonsafe", "role": "screening_aid"}


@app.get("/api/v1/images")
def list_images() -> list[ImageListItem]:
    return [
        ImageListItem(metadata=meta, preview_url=_preview_url(meta.image_id))
        for meta in store.list_images()
    ]


@app.post("/api/v1/images")
async def upload_image(file: UploadFile = File(...)) -> ImageUploadResponse:
    suffix = Path(file.filename or "upload.bin").suffix.lower()
    if suffix not in SUPPORTED_SUFFIXES:
        raise HTTPException(status_code=400, detail=f"unsupported_type:{suffix or 'unknown'}")
    image_id = uuid.uuid4().hex[:12]
    dest = store.UPLOAD_DIR / f"{image_id}{suffix}"
    payload = await file.read()
    dest.write_bytes(payload)
    meta = build_metadata(
        image_id,
        dest,
        source_image_id=Path(file.filename or image_id).stem,
        catalog_label=file.filename,
    )
    preview = store.PREVIEW_DIR / f"{image_id}.jpg"
    write_preview(dest, preview)
    store.put_image(image_id, dest, meta)
    return ImageUploadResponse(metadata=meta, preview_url=_preview_url(image_id))


@app.get("/api/v1/images/{image_id}/preview")
def image_preview(image_id: str) -> FileResponse:
    preview = store.PREVIEW_DIR / f"{image_id}.jpg"
    if not preview.exists():
        image = store.get_image(image_id)
        if image is None:
            raise HTTPException(status_code=404, detail="image_not_found")
        write_preview(image["path"], preview)
    return FileResponse(preview, media_type="image/jpeg")


@app.post("/api/v1/jobs")
def create_job(body: JobCreate) -> JobRecord:
    image = store.get_image(body.image_id)
    if image is None:
        raise HTTPException(status_code=404, detail="image_not_found")
    thresholds = resolve_thresholds(body.threshold_profile, body.thresholds)
    job_id = uuid.uuid4().hex[:12]
    record = JobRecord(
        job_id=job_id,
        image_id=body.image_id,
        status="queued",
        thresholds=thresholds,
    )
    store.put_job(record)
    executor.submit(_run_job, job_id)
    return record


@app.get("/api/v1/jobs/{job_id}")
def get_job(job_id: str) -> JobRecord:
    row = store.get_job(job_id)
    if row is None:
        raise HTTPException(status_code=404, detail="job_not_found")
    return row["record"]


@app.get("/api/v1/jobs/{job_id}/results")
def get_results(job_id: str) -> JobResults:
    row = store.get_job(job_id)
    if row is None:
        raise HTTPException(status_code=404, detail="job_not_found")
    record: JobRecord = row["record"]
    if record.status != "completed":
        raise HTTPException(status_code=409, detail=f"job_{record.status}")
    if row["risk_grid"] is None or record.pipeline is None:
        raise HTTPException(status_code=409, detail="results_unavailable")
    return JobResults(
        job_id=job_id,
        image_id=record.image_id,
        detections=row["detections"],
        risk_grid=row["risk_grid"],
        pipeline=record.pipeline,
        thresholds=record.thresholds,
        screening_only=True,
    )


@app.patch("/api/v1/jobs/{job_id}/thresholds")
def patch_thresholds(job_id: str, body: ThresholdPatch) -> JobResults:
    row = store.get_job(job_id)
    if row is None:
        raise HTTPException(status_code=404, detail="job_not_found")
    record: JobRecord = row["record"]
    if record.status != "completed":
        raise HTTPException(status_code=409, detail=f"job_{record.status}")
    profile = body.threshold_profile or record.thresholds.profile
    thresholds = resolve_thresholds(profile, body.thresholds)
    image = store.get_image(record.image_id)
    if image is None:
        raise HTTPException(status_code=404, detail="image_not_found")
    grid = build_risk_grid(image["metadata"], row["detections"], thresholds)
    updated = record.model_copy(update={"thresholds": thresholds})
    store.update_job(job_id, record=updated, risk_grid=grid, thresholds=thresholds)
    assert updated.pipeline is not None
    return JobResults(
        job_id=job_id,
        image_id=updated.image_id,
        detections=row["detections"],
        risk_grid=grid,
        pipeline=updated.pipeline,
        thresholds=thresholds,
        screening_only=True,
    )
