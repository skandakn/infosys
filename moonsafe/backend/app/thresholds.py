from __future__ import annotations

from .schemas import ThresholdProfile, Thresholds

# Default numeric cutoffs are illustrative and unvalidated.
ILLUSTRATIVE_PROFILES: dict[ThresholdProfile, Thresholds] = {
    "lander": Thresholds(
        profile="lander",
        caution_size_m=0.30,
        unsafe_size_m=0.50,
        min_confidence=0.25,
        cell_size_m=8.0,
        cell_size_px=64,
        illustrative=True,
    ),
    "rover": Thresholds(
        profile="rover",
        caution_size_m=0.15,
        unsafe_size_m=0.30,
        min_confidence=0.25,
        cell_size_m=4.0,
        cell_size_px=48,
        illustrative=True,
    ),
    "custom": Thresholds(
        profile="custom",
        caution_size_m=0.25,
        unsafe_size_m=0.40,
        min_confidence=0.25,
        cell_size_m=8.0,
        cell_size_px=64,
        illustrative=True,
    ),
}


def resolve_thresholds(
    profile: ThresholdProfile,
    override: Thresholds | None = None,
) -> Thresholds:
    base = ILLUSTRATIVE_PROFILES[profile].model_copy()
    if override is None:
        return base
    merged = base.model_copy(update=override.model_dump(exclude_unset=True))
    merged.profile = profile if profile != "custom" and override.profile is None else override.profile
    if profile == "custom" or override.profile == "custom":
        merged.profile = "custom"
    merged.illustrative = True
    return merged
