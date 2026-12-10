from __future__ import annotations

import uuid
from pathlib import Path

import cv2
import numpy as np

from . import store
from .imagery import build_metadata, write_preview


def _crater(field: np.ndarray, cx: int, cy: int, radius: int, depth: int) -> None:
    y, x = np.ogrid[: field.shape[0], : field.shape[1]]
    dist = np.sqrt((x - cx) ** 2 + (y - cy) ** 2)
    bowl = np.clip((radius - dist) / max(radius, 1), 0, 1)
    updated = field.astype(np.int16) - (bowl * depth).astype(np.int16)
    field[:] = np.clip(updated, 0, 255).astype(np.uint8)


def _rock_with_shadow(field: np.ndarray, cx: int, cy: int, radius: int, sun_dx: int, sun_dy: int) -> None:
    cv2.circle(field, (cx, cy), radius, int(min(255, 40 + radius * 8)), -1)
    sx = int(cx - sun_dx * radius * 1.4)
    sy = int(cy - sun_dy * radius * 1.2)
    cv2.ellipse(field, (sx, sy), (max(2, radius), max(1, radius // 2)), 25, 0, 360, 18, -1)


def synthesize_nac_like(path: Path, seed: int, rocks: int) -> None:
    rng = np.random.default_rng(seed)
    height, width = 768, 1024
    field = np.full((height, width), 92, dtype=np.uint8)
    noise = rng.normal(0, 10, (height, width))
    field = np.clip(field.astype(np.int16) + noise, 0, 255).astype(np.uint8)
    for _ in range(18):
        _crater(
            field,
            int(rng.integers(40, width - 40)),
            int(rng.integers(40, height - 40)),
            int(rng.integers(12, 70)),
            int(rng.integers(18, 55)),
        )
    for _ in range(rocks):
        _rock_with_shadow(
            field,
            int(rng.integers(30, width - 30)),
            int(rng.integers(30, height - 30)),
            int(rng.integers(3, 11)),
            1,
            1,
        )
    field = cv2.GaussianBlur(field, (3, 3), 0)
    path.parent.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(path), field)


def seed_catalog() -> None:
    samples = [
        ("synthetic-nac-a", "Synthetic NAC-like stand-in A (not a real LROC product)", 7, 42),
        ("synthetic-nac-b", "Synthetic NAC-like stand-in B (not a real LROC product)", 14, 99),
    ]
    for stem, label, rocks, seed in samples:
        path = store.SAMPLE_DIR / f"{stem}.png"
        if not path.exists():
            synthesize_nac_like(path, seed, rocks)
        if any(row.image_id == stem for row in store.list_images()):
            continue
        meta = build_metadata(stem, path, source_image_id=stem, catalog_label=label)
        meta.notes.append("synthetic_stand_in_not_lroc_product")
        preview = store.PREVIEW_DIR / f"{stem}.jpg"
        write_preview(path, preview)
        store.put_image(stem, path, meta)
