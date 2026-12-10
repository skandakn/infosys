from __future__ import annotations

from typing import Any, Literal, Optional

from pydantic import BaseModel, ConfigDict, Field

Coverage = Literal["valid", "partial", "missing"]
CoordinateFrame = Literal["image_px", "lunar_local_m"]
ThresholdProfile = Literal["lander", "rover", "custom"]
RiskClass = Literal["safe", "caution", "unsafe", "uncertain"]
JobStatus = Literal["queued", "running", "completed", "failed"]


class ImageMetadata(BaseModel):
    image_id: str
    source_image_id: str
    width_px: int
    height_px: int
    gsd_x_m_per_px: Optional[float] = None
    gsd_y_m_per_px: Optional[float] = None
    coverage: Coverage
    coordinate_frame: CoordinateFrame
    image_to_lunar: Optional[list[float]] = None
    filename: Optional[str] = None
    catalog_label: Optional[str] = None
    notes: list[str] = Field(default_factory=list)
    has_elevation: bool = False


class Position(BaseModel):
    x: float
    y: float
    frame: CoordinateFrame
    uncertainty_m: Optional[float] = None


class Detection(BaseModel):
    detection_id: str
    image_id: str
    bbox_px: list[float] = Field(min_length=4, max_length=4)
    confidence: float
    model_version: str
    estimated_size_m: Optional[float] = None
    size_uncertainty_m: Optional[float] = None
    position: Position


class RiskCell(BaseModel):
    cell_id: str
    x: float
    y: float
    class_: RiskClass = Field(validation_alias="class", serialization_alias="class")
    boulder_count: int
    max_size_m: Optional[float] = None
    coverage: float
    reason_codes: list[str] = Field(default_factory=list)

    model_config = ConfigDict(populate_by_name=True, ser_json_by_alias=True)


class RiskGrid(BaseModel):
    image_id: str
    cell_size_m: float
    coordinate_frame: CoordinateFrame
    threshold_profile: ThresholdProfile
    cells: list[RiskCell]
    screening_only: bool = True


class Thresholds(BaseModel):
    profile: ThresholdProfile = "lander"
    caution_size_m: float = 0.30
    unsafe_size_m: float = 0.50
    min_confidence: float = 0.25
    cell_size_m: float = 8.0
    cell_size_px: int = 64
    illustrative: bool = True


class JobCreate(BaseModel):
    image_id: str
    threshold_profile: ThresholdProfile = "lander"
    thresholds: Optional[Thresholds] = None


class ThresholdPatch(BaseModel):
    threshold_profile: Optional[ThresholdProfile] = None
    thresholds: Optional[Thresholds] = None


class PipelineInfo(BaseModel):
    detector: Literal["yolo", "opencv_heuristic_unvalidated", "unavailable"]
    model_version: str
    measured: bool = False
    weights_present: bool = False
    notes: list[str] = Field(default_factory=list)


class JobRecord(BaseModel):
    job_id: str
    image_id: str
    status: JobStatus
    error: Optional[str] = None
    thresholds: Thresholds
    pipeline: Optional[PipelineInfo] = None


class JobResults(BaseModel):
    job_id: str
    image_id: str
    detections: list[Detection]
    risk_grid: RiskGrid
    pipeline: PipelineInfo
    thresholds: Thresholds
    screening_only: bool = True


class ImageListItem(BaseModel):
    metadata: ImageMetadata
    preview_url: str


class ImageUploadResponse(BaseModel):
    metadata: ImageMetadata
    preview_url: str
