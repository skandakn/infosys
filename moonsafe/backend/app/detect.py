from __future__ import annotations

from pathlib import Path

import cv2
import numpy as np

from . import store
from .imagery import read_gray
from .schemas import Detection, ImageMetadata, PipelineInfo, Position, Thresholds


YOLO_WEIGHTS = store.MODEL_DIR / "yolov8-boulders.pt"


def _bbox_size_m(bbox: list[float], meta: ImageMetadata) -> tuple[float | None, float | None]:
    if meta.gsd_x_m_per_px is None or meta.gsd_y_m_per_px is None:
        return None, None
    x1, y1, x2, y2 = bbox
    width_m = abs(x2 - x1) * meta.gsd_x_m_per_px
    height_m = abs(y2 - y1) * meta.gsd_y_m_per_px
    size = float(max(width_m, height_m))
    uncertainty = float(max(meta.gsd_x_m_per_px, meta.gsd_y_m_per_px))
    return size, uncertainty


def _position(bbox: list[float], meta: ImageMetadata) -> Position:
    x1, y1, x2, y2 = bbox
    cx = (x1 + x2) / 2.0
    cy = (y1 + y2) / 2.0
    if (
        meta.coordinate_frame == "lunar_local_m"
        and meta.image_to_lunar
        and len(meta.image_to_lunar) == 6
    ):
        a, b, c, d, e, f = meta.image_to_lunar
        lx = a * cx + b * cy + c
        ly = d * cx + e * cy + f
        uncertainty = None
        if meta.gsd_x_m_per_px is not None and meta.gsd_y_m_per_px is not None:
            uncertainty = float(max(meta.gsd_x_m_per_px, meta.gsd_y_m_per_px))
        return Position(x=float(lx), y=float(ly), frame="lunar_local_m", uncertainty_m=uncertainty)
    return Position(x=float(cx), y=float(cy), frame="image_px", uncertainty_m=None)


def _try_yolo(gray: np.ndarray, meta: ImageMetadata, min_confidence: float) -> list[Detection] | None:
    if not YOLO_WEIGHTS.exists():
        return None
    try:
        from ultralytics import YOLO
    except ImportError:
        return None

    bgr = cv2.cvtColor(gray, cv2.COLOR_GRAY2BGR)
    model = YOLO(str(YOLO_WEIGHTS))
    results = model.predict(bgr, verbose=False, conf=min_confidence)
    detections: list[Detection] = []
    version = f"yolo:{YOLO_WEIGHTS.name}:unmeasured"
    for result in results:
        if result.boxes is None:
            continue
        for index, box in enumerate(result.boxes):
            xyxy = box.xyxy[0].tolist()
            conf = float(box.conf[0])
            bbox = [float(xyxy[0]), float(xyxy[1]), float(xyxy[2]), float(xyxy[3])]
            size_m, size_u = _bbox_size_m(bbox, meta)
            detections.append(
                Detection(
                    detection_id=f"{meta.image_id}-yolo-{index}",
                    image_id=meta.image_id,
                    bbox_px=bbox,
                    confidence=conf,
                    model_version=version,
                    estimated_size_m=size_m,
                    size_uncertainty_m=size_u,
                    position=_position(bbox, meta),
                )
            )
    return detections


def _opencv_candidates(gray: np.ndarray, meta: ImageMetadata, min_confidence: float) -> list[Detection]:
    """Unvalidated blob candidates. Not a measured boulder detector."""
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)
    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
    enhanced = clahe.apply(blurred)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
    blackhat = cv2.morphologyEx(enhanced, cv2.MORPH_BLACKHAT, kernel)
    tophat = cv2.morphologyEx(enhanced, cv2.MORPH_TOPHAT, kernel)
    fused = cv2.max(blackhat, tophat)
    _, mask = cv2.threshold(fused, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel, iterations=1)

    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    height, width = gray.shape[:2]
    min_area = max(12.0, (width * height) * 2e-6)
    max_area = (width * height) * 0.01
    detections: list[Detection] = []
    version = "opencv-blob-unvalidated-v0"

    for index, contour in enumerate(contours):
        area = float(cv2.contourArea(contour))
        if area < min_area or area > max_area:
            continue
        x, y, w, h = cv2.boundingRect(contour)
        if w < 3 or h < 3:
            continue
        peri = cv2.arcLength(contour, True)
        circularity = 0.0 if peri == 0 else 4.0 * np.pi * area / (peri * peri)
        aspect = w / float(h)
        if circularity < 0.25 or aspect < 0.35 or aspect > 2.8:
            continue
        extent = area / float(w * h)
        score = float(np.clip(0.35 * circularity + 0.35 * extent + 0.30 * min(aspect, 1 / aspect), 0.05, 0.95))
        if score < min_confidence:
            continue
        bbox = [float(x), float(y), float(x + w), float(y + h)]
        size_m, size_u = _bbox_size_m(bbox, meta)
        detections.append(
            Detection(
                detection_id=f"{meta.image_id}-cv-{index}",
                image_id=meta.image_id,
                bbox_px=bbox,
                confidence=score,
                model_version=version,
                estimated_size_m=size_m,
                size_uncertainty_m=size_u,
                position=_position(bbox, meta),
            )
        )
    return detections


def run_detection(path: Path, meta: ImageMetadata, thresholds: Thresholds) -> tuple[list[Detection], PipelineInfo]:
    gray = read_gray(path)
    notes = [
        "detector_output_unvalidated",
        "not_a_safety_guarantee",
    ]
    yolo = _try_yolo(gray, meta, thresholds.min_confidence)
    if yolo is not None:
        notes.append("yolo_weights_present_accuracy_unmeasured")
        pipeline = PipelineInfo(
            detector="yolo",
            model_version=f"yolo:{YOLO_WEIGHTS.name}:unmeasured",
            measured=False,
            weights_present=True,
            notes=notes,
        )
        return yolo, pipeline

    notes.append("yolo_weights_absent")
    notes.append("opencv_heuristic_is_illustrative_only")
    detections = _opencv_candidates(gray, meta, thresholds.min_confidence)
    pipeline = PipelineInfo(
        detector="opencv_heuristic_unvalidated",
        model_version="opencv-blob-unvalidated-v0",
        measured=False,
        weights_present=False,
        notes=notes,
    )
    return detections, pipeline
