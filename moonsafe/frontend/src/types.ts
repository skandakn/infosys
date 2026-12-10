export type Coverage = "valid" | "partial" | "missing";
export type CoordinateFrame = "image_px" | "lunar_local_m";
export type ThresholdProfile = "lander" | "rover" | "custom";
export type RiskClass = "safe" | "caution" | "unsafe" | "uncertain";
export type JobStatus = "queued" | "running" | "completed" | "failed";

export interface ImageMetadata {
  image_id: string;
  source_image_id: string;
  width_px: number;
  height_px: number;
  gsd_x_m_per_px: number | null;
  gsd_y_m_per_px: number | null;
  coverage: Coverage;
  coordinate_frame: CoordinateFrame;
  image_to_lunar: number[] | null;
  filename?: string | null;
  catalog_label?: string | null;
  notes: string[];
  has_elevation: boolean;
}

export interface Detection {
  detection_id: string;
  image_id: string;
  bbox_px: [number, number, number, number] | number[];
  confidence: number;
  model_version: string;
  estimated_size_m: number | null;
  size_uncertainty_m: number | null;
  position: {
    x: number;
    y: number;
    frame: CoordinateFrame;
    uncertainty_m: number | null;
  };
}

export interface RiskCell {
  cell_id: string;
  x: number;
  y: number;
  class: RiskClass;
  boulder_count: number;
  max_size_m: number | null;
  coverage: number;
  reason_codes: string[];
}

export interface RiskGrid {
  image_id: string;
  cell_size_m: number;
  coordinate_frame: CoordinateFrame;
  threshold_profile: ThresholdProfile;
  cells: RiskCell[];
  screening_only: true;
}

export interface Thresholds {
  profile: ThresholdProfile;
  caution_size_m: number;
  unsafe_size_m: number;
  min_confidence: number;
  cell_size_m: number;
  cell_size_px: number;
  illustrative: boolean;
}

export interface PipelineInfo {
  detector: "yolo" | "opencv_heuristic_unvalidated" | "unavailable";
  model_version: string;
  measured: boolean;
  weights_present: boolean;
  notes: string[];
}

export interface JobRecord {
  job_id: string;
  image_id: string;
  status: JobStatus;
  error: string | null;
  thresholds: Thresholds;
  pipeline: PipelineInfo | null;
}

export interface JobResults {
  job_id: string;
  image_id: string;
  detections: Detection[];
  risk_grid: RiskGrid;
  pipeline: PipelineInfo;
  thresholds: Thresholds;
  screening_only: boolean;
}

export interface ImageListItem {
  metadata: ImageMetadata;
  preview_url: string;
}
