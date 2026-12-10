from __future__ import annotations

from .schemas import Detection, ImageMetadata, RiskCell, RiskGrid, Thresholds


def build_risk_grid(
    meta: ImageMetadata,
    detections: list[Detection],
    thresholds: Thresholds,
) -> RiskGrid:
    gsd_x = meta.gsd_x_m_per_px
    gsd_y = meta.gsd_y_m_per_px
    has_gsd = gsd_x is not None and gsd_y is not None and gsd_x > 0 and gsd_y > 0
    mean_gsd = ((gsd_x + gsd_y) / 2.0) if has_gsd else None

    if has_gsd and mean_gsd:
        cell_px = max(8, int(round(thresholds.cell_size_m / mean_gsd)))
        cell_size_m = float(thresholds.cell_size_m)
    else:
        cell_px = max(8, int(thresholds.cell_size_px))
        cell_size_m = 0.0

    cols = max(1, (meta.width_px + cell_px - 1) // cell_px)
    rows = max(1, (meta.height_px + cell_px - 1) // cell_px)

    buckets: dict[tuple[int, int], list[Detection]] = {}
    for det in detections:
        if det.confidence < thresholds.min_confidence:
            continue
        x1, y1, x2, y2 = det.bbox_px
        cx = (x1 + x2) / 2.0
        cy = (y1 + y2) / 2.0
        col = min(cols - 1, max(0, int(cx // cell_px)))
        row = min(rows - 1, max(0, int(cy // cell_px)))
        buckets.setdefault((col, row), []).append(det)

    cells: list[RiskCell] = []
    for row in range(rows):
        for col in range(cols):
            group = buckets.get((col, row), [])
            max_size = None
            if has_gsd:
                sizes = [d.estimated_size_m for d in group if d.estimated_size_m is not None]
                max_size = max(sizes) if sizes else None

            reasons = ["screening_only", "thresholds_illustrative_unvalidated"]
            coverage = 1.0 if meta.coverage != "missing" else 0.0
            if not has_gsd:
                reasons.append("missing_gsd")
                coverage = 0.0
            if meta.coordinate_frame == "image_px":
                reasons.append("location_image_px_uncertain")
            if meta.coverage != "valid":
                reasons.append("coverage_not_valid")

            if not has_gsd:
                klass = "uncertain"
                reasons.append("size_not_estimated")
            elif not group:
                klass = "safe"
                reasons.append("no_candidates_in_cell")
            elif max_size is None:
                klass = "uncertain"
                reasons.append("candidate_size_unknown")
            elif max_size >= thresholds.unsafe_size_m:
                klass = "unsafe"
            elif max_size >= thresholds.caution_size_m:
                klass = "caution"
            else:
                klass = "safe"

            origin_x = float(col * cell_px)
            origin_y = float(row * cell_px)
            if meta.coordinate_frame == "lunar_local_m" and meta.image_to_lunar and len(meta.image_to_lunar) == 6:
                a, b, c, d, e, f = meta.image_to_lunar
                origin_x, origin_y = a * origin_x + b * origin_y + c, d * origin_x + e * origin_y + f

            cells.append(
                RiskCell(
                    cell_id=f"{meta.image_id}-r{row}-c{col}",
                    x=origin_x,
                    y=origin_y,
                    class_=klass,  # type: ignore[arg-type]
                    boulder_count=len(group),
                    max_size_m=max_size,
                    coverage=coverage,
                    reason_codes=reasons,
                )
            )

    return RiskGrid(
        image_id=meta.image_id,
        cell_size_m=cell_size_m,
        coordinate_frame=meta.coordinate_frame,
        threshold_profile=thresholds.profile,
        cells=cells,
        screening_only=True,
    )
