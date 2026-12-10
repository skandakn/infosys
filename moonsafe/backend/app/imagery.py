from __future__ import annotations

import json
from pathlib import Path
from typing import Any

import cv2
import numpy as np
from PIL import Image

from .schemas import ImageMetadata

SUPPORTED_SUFFIXES = {".png", ".jpg", ".jpeg", ".tif", ".tiff", ".jp2"}


def _try_rasterio_meta(path: Path) -> dict[str, Any]:
    try:
        import rasterio
        from rasterio.errors import RasterioIOError
    except ImportError:
        return {"notes": ["rasterio_not_installed"]}

    try:
        with rasterio.open(path) as dataset:
            transform = dataset.transform
            crs = dataset.crs
            width = dataset.width
            height = dataset.height
            notes: list[str] = []
            gsd_x = abs(float(transform.a)) if transform else None
            gsd_y = abs(float(transform.e)) if transform else None

            earth_like = False
            if crs is not None:
                crs_text = crs.to_string().upper()
                if "EPSG:4326" in crs_text or "WGS84" in crs_text:
                    earth_like = True
                    notes.append("ignored_earth_geographic_crs")

            image_to_lunar = None
            coordinate_frame = "image_px"
            coverage = "missing"
            if transform and not transform.is_identity and not earth_like:
                image_to_lunar = [
                    float(transform.a),
                    float(transform.b),
                    float(transform.c),
                    float(transform.d),
                    float(transform.e),
                    float(transform.f),
                ]
                # Affine units are unknown unless a lunar local frame is declared.
                if crs is None:
                    coverage = "partial"
                    notes.append("affine_present_crs_unspecified")
                    coordinate_frame = "image_px"
                    gsd_x = None
                    gsd_y = None
                    image_to_lunar = None
                else:
                    coverage = "partial"
                    notes.append("crs_present_lunar_frame_unvalidated")
                    coordinate_frame = "image_px"

            return {
                "width": width,
                "height": height,
                "gsd_x": gsd_x if coverage == "valid" else None,
                "gsd_y": gsd_y if coverage == "valid" else None,
                "coverage": coverage,
                "coordinate_frame": coordinate_frame,
                "image_to_lunar": image_to_lunar,
                "notes": notes,
            }
    except Exception as exc:  # RasterioIOError and format errors
        return {"notes": [f"rasterio_unreadable:{type(exc).__name__}"]}


def _sidecar_meta(path: Path) -> dict[str, Any]:
    sidecar = path.with_suffix(path.suffix + ".json")
    if not sidecar.exists():
        sidecar = path.with_suffix(".json")
    if not sidecar.exists():
        return {}
    try:
        payload = json.loads(sidecar.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return {"notes": ["sidecar_json_invalid"]}
    allowed = {
        "gsd_x_m_per_px",
        "gsd_y_m_per_px",
        "coverage",
        "coordinate_frame",
        "image_to_lunar",
        "has_elevation",
        "source_image_id",
        "notes",
    }
    return {key: payload[key] for key in allowed if key in payload}


def read_gray(path: Path) -> np.ndarray:
    data = np.fromfile(str(path), dtype=np.uint8)
    image = cv2.imdecode(data, cv2.IMREAD_GRAYSCALE)
    if image is None:
        with Image.open(path) as pil:
            image = np.array(pil.convert("L"))
    return image


def write_preview(source: Path, dest: Path, max_edge: int = 1600) -> None:
    with Image.open(source) as pil:
        rgb = pil.convert("RGB")
        rgb.thumbnail((max_edge, max_edge))
        dest.parent.mkdir(parents=True, exist_ok=True)
        rgb.save(dest, format="JPEG", quality=85)


def build_metadata(
    image_id: str,
    path: Path,
    *,
    source_image_id: str | None = None,
    catalog_label: str | None = None,
) -> ImageMetadata:
    with Image.open(path) as pil:
        width, height = pil.size

    notes = [
        "lunar_transform_not_assumed",
        "coordinates_default_image_px",
    ]
    gsd_x = None
    gsd_y = None
    coverage: str = "missing"
    coordinate_frame = "image_px"
    image_to_lunar = None
    has_elevation = False

    rio = _try_rasterio_meta(path)
    notes.extend(rio.get("notes") or [])
    if "width" in rio:
        width = int(rio["width"])
        height = int(rio["height"])

    sidecar = _sidecar_meta(path)
    if sidecar.get("notes"):
        notes.extend(sidecar["notes"] if isinstance(sidecar["notes"], list) else [str(sidecar["notes"])])
    if sidecar.get("gsd_x_m_per_px") and sidecar.get("gsd_y_m_per_px"):
        gsd_x = float(sidecar["gsd_x_m_per_px"])
        gsd_y = float(sidecar["gsd_y_m_per_px"])
        coverage = sidecar.get("coverage", "partial")
        notes.append("gsd_from_sidecar_unvalidated")
    if sidecar.get("coordinate_frame") == "lunar_local_m" and sidecar.get("image_to_lunar"):
        coordinate_frame = "lunar_local_m"
        image_to_lunar = sidecar["image_to_lunar"]
        coverage = sidecar.get("coverage", "partial")
        notes.append("lunar_transform_from_sidecar_unvalidated")
    if sidecar.get("has_elevation"):
        has_elevation = bool(sidecar["has_elevation"])
    source = sidecar.get("source_image_id") or source_image_id or path.stem

    if coverage != "valid":
        coordinate_frame = "image_px"
        if not sidecar.get("image_to_lunar"):
            image_to_lunar = None

    if not has_elevation:
        notes.append("elevation_absent_3d_disabled")

    return ImageMetadata(
        image_id=image_id,
        source_image_id=str(source),
        width_px=width,
        height_px=height,
        gsd_x_m_per_px=gsd_x,
        gsd_y_m_per_px=gsd_y,
        coverage=coverage,  # type: ignore[arg-type]
        coordinate_frame=coordinate_frame,  # type: ignore[arg-type]
        image_to_lunar=image_to_lunar,
        filename=path.name,
        catalog_label=catalog_label,
        notes=notes,
        has_elevation=has_elevation,
    )
