import { useCallback, useEffect, useMemo, useState } from "react";
import { BoulderMap } from "./components/BoulderMap";
import {
  getJob,
  getResults,
  listImages,
  patchThresholds,
  startJob,
  uploadImage,
  previewUrl,
} from "./api";
import type {
  ImageListItem,
  ImageMetadata,
  JobResults,
  ThresholdProfile,
  Thresholds,
} from "./types";

const DEFAULT_THRESHOLDS: Record<ThresholdProfile, Thresholds> = {
  lander: {
    profile: "lander",
    caution_size_m: 0.3,
    unsafe_size_m: 0.5,
    min_confidence: 0.25,
    cell_size_m: 8,
    cell_size_px: 64,
    illustrative: true,
  },
  rover: {
    profile: "rover",
    caution_size_m: 0.15,
    unsafe_size_m: 0.3,
    min_confidence: 0.25,
    cell_size_m: 4,
    cell_size_px: 48,
    illustrative: true,
  },
  custom: {
    profile: "custom",
    caution_size_m: 0.25,
    unsafe_size_m: 0.4,
    min_confidence: 0.25,
    cell_size_m: 8,
    cell_size_px: 64,
    illustrative: true,
  },
};

function formatMaybeMeters(value: number | null | undefined): string {
  if (value == null) return "unknown";
  return `${value.toFixed(2)} m`;
}

export default function App() {
  const [catalog, setCatalog] = useState<ImageListItem[]>([]);
  const [selected, setSelected] = useState<ImageMetadata | null>(null);
  const [profile, setProfile] = useState<ThresholdProfile>("lander");
  const [thresholds, setThresholds] = useState<Thresholds>(DEFAULT_THRESHOLDS.lander);
  const [jobId, setJobId] = useState<string | null>(null);
  const [jobStatus, setJobStatus] = useState<string>("idle");
  const [results, setResults] = useState<JobResults | null>(null);
  const [selectedDet, setSelectedDet] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const refreshCatalog = useCallback(async () => {
    const items = await listImages();
    setCatalog(items);
    setSelected((current) => current ?? items[0]?.metadata ?? null);
  }, []);

  useEffect(() => {
    refreshCatalog().catch((err: Error) => setError(err.message));
  }, [refreshCatalog]);

  useEffect(() => {
    if (!jobId) return;
    let cancelled = false;
    const poll = async () => {
      const job = await getJob(jobId);
      if (cancelled) return;
      setJobStatus(job.status);
      if (job.status === "completed") {
        const payload = await getResults(jobId);
        if (!cancelled) {
          setResults(payload);
          setThresholds(payload.thresholds);
          setBusy(false);
        }
      } else if (job.status === "failed") {
        setError(job.error ?? "job_failed");
        setBusy(false);
      } else {
        window.setTimeout(poll, 400);
      }
    };
    poll().catch((err: Error) => {
      setError(err.message);
      setBusy(false);
    });
    return () => {
      cancelled = true;
    };
  }, [jobId]);

  async function onUpload(file: File) {
    setError(null);
    const uploaded = await uploadImage(file);
    await refreshCatalog();
    setSelected(uploaded.metadata);
    setResults(null);
    setJobId(null);
    setJobStatus("idle");
  }

  async function onDetect() {
    if (!selected) return;
    setBusy(true);
    setError(null);
    setResults(null);
    const job = await startJob(selected.image_id, profile, { ...thresholds, profile });
    setJobId(job.job_id);
    setJobStatus(job.status);
  }

  async function onApplyThresholds() {
    if (!jobId || !results) return;
    setBusy(true);
    try {
      const payload = await patchThresholds(jobId, profile, { ...thresholds, profile });
      setResults(payload);
    } catch (err) {
      setError(err instanceof Error ? err.message : "threshold_update_failed");
    } finally {
      setBusy(false);
    }
  }

  const selectedDetection = useMemo(
    () => results?.detections.find((item) => item.detection_id === selectedDet) ?? null,
    [results, selectedDet],
  );

  const counts = useMemo(() => {
    const tally = { safe: 0, caution: 0, unsafe: 0, uncertain: 0 };
    results?.risk_grid.cells.forEach((cell) => {
      tally[cell.class] += 1;
    });
    return tally;
  }, [results]);

  return (
    <div className="min-h-screen bg-lunar-950">
      <header className="border-b border-white/10 px-6 py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">LRO LROC NAC screening</p>
            <h1 className="text-2xl font-semibold">MoonSafe</h1>
          </div>
          <p className="max-w-xl text-sm text-slate-400">
            Screening aid only. Detection, size, location, and risk classes are unvalidated until a measured model exists.
            This is not a landing or traverse safety guarantee.
          </p>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-6 py-6 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-4">
          <section className="rounded-xl border border-white/10 bg-lunar-900 p-4">
            <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-slate-400">Image</h2>
            <label className="mb-3 block cursor-pointer rounded-lg border border-dashed border-cyan-700/60 bg-lunar-800 px-3 py-4 text-sm">
              Upload NAC / NAC-like image
              <input
                type="file"
                accept=".png,.jpg,.jpeg,.tif,.tiff,.jp2"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) onUpload(file).catch((err: Error) => setError(err.message));
                }}
              />
            </label>
            <ul className="space-y-2">
              {catalog.map((item) => (
                <li key={item.metadata.image_id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(item.metadata);
                      setResults(null);
                      setJobId(null);
                      setJobStatus("idle");
                    }}
                    className={`w-full rounded-lg border px-3 py-2 text-left text-sm ${
                      selected?.image_id === item.metadata.image_id
                        ? "border-cyan-400 bg-cyan-950/60"
                        : "border-white/10 bg-lunar-800"
                    }`}
                  >
                    <div className="font-medium">{item.metadata.catalog_label || item.metadata.source_image_id}</div>
                    <div className="font-mono text-xs text-slate-400">
                      {item.metadata.width_px}×{item.metadata.height_px} · {item.metadata.coverage} coverage ·{" "}
                      {item.metadata.coordinate_frame}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-white/10 bg-lunar-900 p-4">
            <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-slate-400">
              Risk settings <span className="text-amber-300">(illustrative)</span>
            </h2>
            <div className="mb-3 flex gap-2">
              {(["lander", "rover", "custom"] as ThresholdProfile[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`rounded-full px-3 py-1 text-xs capitalize ${
                    profile === item ? "bg-cyan-400 text-slate-950" : "bg-lunar-800 text-slate-300"
                  }`}
                  onClick={() => {
                    setProfile(item);
                    setThresholds(DEFAULT_THRESHOLDS[item]);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
            <label className="mb-2 block text-xs text-slate-400">
              Caution size (m)
              <input
                type="number"
                step="0.05"
                min="0"
                className="mt-1 w-full rounded bg-lunar-800 px-2 py-1 text-sm"
                value={thresholds.caution_size_m}
                onChange={(event) =>
                  setThresholds((current) => ({
                    ...current,
                    profile: "custom",
                    caution_size_m: Number(event.target.value),
                  }))
                }
              />
            </label>
            <label className="mb-2 block text-xs text-slate-400">
              Unsafe size (m)
              <input
                type="number"
                step="0.05"
                min="0"
                className="mt-1 w-full rounded bg-lunar-800 px-2 py-1 text-sm"
                value={thresholds.unsafe_size_m}
                onChange={(event) =>
                  setThresholds((current) => ({
                    ...current,
                    profile: "custom",
                    unsafe_size_m: Number(event.target.value),
                  }))
                }
              />
            </label>
            <label className="mb-3 block text-xs text-slate-400">
              Min detector score
              <input
                type="number"
                step="0.05"
                min="0"
                max="1"
                className="mt-1 w-full rounded bg-lunar-800 px-2 py-1 text-sm"
                value={thresholds.min_confidence}
                onChange={(event) =>
                  setThresholds((current) => ({
                    ...current,
                    min_confidence: Number(event.target.value),
                  }))
                }
              />
            </label>
            <button
              type="button"
              disabled={!selected || busy}
              onClick={() => onDetect().catch((err: Error) => { setError(err.message); setBusy(false); })}
              className="mb-2 w-full rounded-lg bg-cyan-400 px-3 py-2 text-sm font-semibold text-slate-950 disabled:opacity-40"
            >
              {busy && jobStatus !== "completed" ? `Running (${jobStatus})` : "Run boulder detection"}
            </button>
            <button
              type="button"
              disabled={!results || busy}
              onClick={() => onApplyThresholds()}
              className="w-full rounded-lg border border-white/20 px-3 py-2 text-sm"
            >
              Recalculate risk (keep detections)
            </button>
            <p className="mt-3 text-xs text-slate-500">
              Changing thresholds does not rerun detection. Meter cutoffs are unused when GSD is missing; cells stay uncertain.
            </p>
          </section>
        </aside>

        <section className="space-y-4">
          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-100">{error}</div>
          )}

          {selected && (
            <div className="grid gap-3 rounded-xl border border-white/10 bg-lunar-900 p-4 text-sm md:grid-cols-4">
              <div>
                <div className="text-xs text-slate-400">Source</div>
                {selected.source_image_id}
              </div>
              <div>
                <div className="text-xs text-slate-400">GSD</div>
                {selected.gsd_x_m_per_px && selected.gsd_y_m_per_px
                  ? `${selected.gsd_x_m_per_px} × ${selected.gsd_y_m_per_px} m/px`
                  : "missing → sizes unknown"}
              </div>
              <div>
                <div className="text-xs text-slate-400">Frame</div>
                {selected.coordinate_frame}
                {selected.coordinate_frame === "image_px" ? " (location uncertain)" : ""}
              </div>
              <div>
                <div className="text-xs text-slate-400">3D terrain</div>
                {selected.has_elevation ? "elevation present" : "unavailable (no elevation raster)"}
              </div>
            </div>
          )}

          {selected ? (
            <BoulderMap
              meta={selected}
              detections={results?.detections ?? []}
              grid={results?.risk_grid ?? null}
              selectedId={selectedDet}
              onSelect={setSelectedDet}
            />
          ) : (
            <div className="flex h-[520px] items-center justify-center rounded-xl border border-white/10 text-slate-500">
              Select or upload an image.
            </div>
          )}

          {results && (
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-lunar-900 p-4">
                <h2 className="mb-2 text-sm font-medium uppercase tracking-wide text-slate-400">Pipeline</h2>
                <p className="text-sm">
                  Detector: <span className="font-mono">{results.pipeline.detector}</span>
                </p>
                <p className="text-sm">
                  Version: <span className="font-mono">{results.pipeline.model_version}</span>
                </p>
                <p className="text-sm">Measured accuracy: {results.pipeline.measured ? "yes" : "not measured"}</p>
                <p className="text-sm">YOLO weights present: {results.pipeline.weights_present ? "yes" : "no"}</p>
                <p className="mt-2 text-xs text-slate-500">{results.pipeline.notes.join(" · ")}</p>
                <div className="mt-3 grid grid-cols-4 gap-2 text-center text-xs">
                  {Object.entries(counts).map(([key, value]) => (
                    <div key={key} className="rounded bg-lunar-800 px-2 py-2">
                      <div className="capitalize text-slate-400">{key}</div>
                      <div className="text-lg">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-lunar-900 p-4">
                <h2 className="mb-2 text-sm font-medium uppercase tracking-wide text-slate-400">Selected candidate</h2>
                {selectedDetection ? (
                  <dl className="grid grid-cols-2 gap-2 text-sm">
                    <dt className="text-slate-400">Confidence</dt>
                    <dd>{selectedDetection.confidence.toFixed(3)} (unvalidated)</dd>
                    <dt className="text-slate-400">Estimated size</dt>
                    <dd>
                      {formatMaybeMeters(selectedDetection.estimated_size_m)}
                      {selectedDetection.size_uncertainty_m != null
                        ? ` ± ${selectedDetection.size_uncertainty_m.toFixed(2)} m`
                        : ""}
                    </dd>
                    <dt className="text-slate-400">Position</dt>
                    <dd>
                      {selectedDetection.position.frame} {selectedDetection.position.x.toFixed(1)},{" "}
                      {selectedDetection.position.y.toFixed(1)}
                      {selectedDetection.position.frame === "image_px" ? " · uncertain" : ""}
                    </dd>
                    <dt className="text-slate-400">BBox px</dt>
                    <dd className="font-mono text-xs">{selectedDetection.bbox_px.map((v) => v.toFixed(0)).join(", ")}</dd>
                  </dl>
                ) : (
                  <p className="text-sm text-slate-500">Click a box on the map.</p>
                )}
              </div>
            </div>
          )}

          {results && (
            <div className="overflow-hidden rounded-xl border border-white/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-lunar-800 text-xs uppercase text-slate-400">
                  <tr>
                    <th className="px-3 py-2">ID</th>
                    <th className="px-3 py-2">Confidence</th>
                    <th className="px-3 py-2">Size</th>
                    <th className="px-3 py-2">Position</th>
                    <th className="px-3 py-2">Model</th>
                  </tr>
                </thead>
                <tbody>
                  {results.detections.map((det) => (
                    <tr
                      key={det.detection_id}
                      className={`cursor-pointer border-t border-white/5 ${
                        selectedDet === det.detection_id ? "bg-cyan-950/40" : "bg-lunar-900"
                      }`}
                      onClick={() => setSelectedDet(det.detection_id)}
                    >
                      <td className="px-3 py-2 font-mono text-xs">{det.detection_id}</td>
                      <td className="px-3 py-2">{det.confidence.toFixed(3)}</td>
                      <td className="px-3 py-2">{formatMaybeMeters(det.estimated_size_m)}</td>
                      <td className="px-3 py-2">
                        {det.position.frame} {det.position.x.toFixed(0)}, {det.position.y.toFixed(0)}
                      </td>
                      <td className="px-3 py-2 font-mono text-xs">{det.model_version}</td>
                    </tr>
                  ))}
                  {results.detections.length === 0 && (
                    <tr>
                      <td className="px-3 py-4 text-slate-500" colSpan={5}>
                        No candidates from the current unvalidated detector.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {selected && !selected.has_elevation && (
            <p className="text-xs text-slate-500">
              Optional 3D (React Three Fiber) is disabled because this image has no attached terrain elevation data.
            </p>
          )}

        </section>
      </main>
    </div>
  );
}
