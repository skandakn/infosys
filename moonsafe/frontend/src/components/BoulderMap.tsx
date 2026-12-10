import { Fragment, useEffect } from "react";
import { ImageOverlay, MapContainer, Rectangle, Tooltip, useMap } from "react-leaflet";
import L from "leaflet";
import type { Detection, ImageMetadata, RiskGrid } from "../types";
import { previewUrl } from "../api";

const CLASS_COLOR: Record<string, string> = {
  safe: "#22c55e",
  caution: "#eab308",
  unsafe: "#ef4444",
  uncertain: "#64748b",
};

function FitBounds({ bounds }: { bounds: L.LatLngBoundsExpression }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(bounds, { padding: [8, 8] });
  }, [map, bounds]);
  return null;
}

function cellSizePx(meta: ImageMetadata, grid: RiskGrid): number {
  if (grid.coordinate_frame === "image_px") {
    if (grid.cells.length === 0) return 64;
    const xs = [...new Set(grid.cells.map((c) => c.x))].sort((a, b) => a - b);
    if (xs.length >= 2) return Math.max(8, xs[1] - xs[0]);
    return Math.max(8, Math.round(meta.width_px / Math.sqrt(grid.cells.length)));
  }
  return 64;
}

export function BoulderMap({
  meta,
  detections,
  grid,
  selectedId,
  onSelect,
}: {
  meta: ImageMetadata;
  detections: Detection[];
  grid: RiskGrid | null;
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const bounds: L.LatLngBoundsExpression = [
    [0, 0],
    [meta.height_px, meta.width_px],
  ];
  const crs = L.CRS.Simple;
  const sizePx = grid ? cellSizePx(meta, grid) : 64;

  return (
    <div className="h-[520px] overflow-hidden rounded-xl border border-white/10">
      <MapContainer
        crs={crs}
        center={[meta.height_px / 2, meta.width_px / 2]}
        zoom={-1}
        minZoom={-3}
        maxZoom={4}
        className="h-full w-full"
        attributionControl={false}
      >
        <FitBounds bounds={bounds} />
        <ImageOverlay url={previewUrl(meta.image_id)} bounds={bounds} />
        {grid?.coordinate_frame === "image_px" &&
          grid.cells.map((cell) => {
            const color = CLASS_COLOR[cell.class];
            return (
              <Rectangle
                key={cell.cell_id}
                bounds={[
                  [cell.y, cell.x],
                  [cell.y + sizePx, cell.x + sizePx],
                ]}
                pathOptions={{
                  color,
                  weight: 1,
                  fillColor: color,
                  fillOpacity: cell.class === "uncertain" ? 0.12 : 0.18,
                }}
              >
                <Tooltip>
                  <div className="text-xs">
                    <div>{cell.class} · screening only</div>
                    <div>candidates: {cell.boulder_count}</div>
                    <div>max size: {cell.max_size_m == null ? "unknown" : `${cell.max_size_m.toFixed(2)} m (unvalidated)`}</div>
                  </div>
                </Tooltip>
              </Rectangle>
            );
          })}
        {detections.map((det) => {
          const [x1, y1, x2, y2] = det.bbox_px;
          const active = det.detection_id === selectedId;
          return (
            <Fragment key={det.detection_id}>
              <Rectangle
                bounds={[
                  [y1, x1],
                  [y2, x2],
                ]}
                eventHandlers={{ click: () => onSelect(det.detection_id) }}
                pathOptions={{
                  color: active ? "#38bdf8" : "#f8fafc",
                  weight: active ? 3 : 1,
                  fillOpacity: 0,
                }}
              >
                <Tooltip>
                  <div className="text-xs">
                    <div>conf {det.confidence.toFixed(2)} (unvalidated)</div>
                    <div>
                      size{" "}
                      {det.estimated_size_m == null
                        ? "unknown (no GSD)"
                        : `${det.estimated_size_m.toFixed(2)} ± ${det.size_uncertainty_m ?? "?"} m`}
                    </div>
                    <div>
                      {det.position.frame === "image_px"
                        ? `px ${det.position.x.toFixed(0)}, ${det.position.y.toFixed(0)} (location uncertain)`
                        : `local m ${det.position.x.toFixed(2)}, ${det.position.y.toFixed(2)} (unvalidated)`}
                    </div>
                  </div>
                </Tooltip>
              </Rectangle>
            </Fragment>
          );
        })}
      </MapContainer>
    </div>
  );
}
