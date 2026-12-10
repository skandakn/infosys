import type {
  ImageListItem,
  ImageMetadata,
  JobRecord,
  JobResults,
  ThresholdProfile,
  Thresholds,
} from "./types";

async function parse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `${response.status}`);
  }
  return response.json() as Promise<T>;
}

export async function listImages(): Promise<ImageListItem[]> {
  return parse(await fetch("/api/v1/images"));
}

export async function uploadImage(file: File): Promise<{ metadata: ImageMetadata; preview_url: string }> {
  const body = new FormData();
  body.append("file", file);
  return parse(
    await fetch("/api/v1/images", {
      method: "POST",
      body,
    }),
  );
}

export async function startJob(
  imageId: string,
  profile: ThresholdProfile,
  thresholds?: Thresholds,
): Promise<JobRecord> {
  return parse(
    await fetch("/api/v1/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        image_id: imageId,
        threshold_profile: profile,
        thresholds,
      }),
    }),
  );
}

export async function getJob(jobId: string): Promise<JobRecord> {
  return parse(await fetch(`/api/v1/jobs/${jobId}`));
}

export async function getResults(jobId: string): Promise<JobResults> {
  return parse(await fetch(`/api/v1/jobs/${jobId}/results`));
}

export async function patchThresholds(
  jobId: string,
  profile: ThresholdProfile,
  thresholds: Thresholds,
): Promise<JobResults> {
  return parse(
    await fetch(`/api/v1/jobs/${jobId}/thresholds`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        threshold_profile: profile,
        thresholds,
      }),
    }),
  );
}

export function previewUrl(imageId: string): string {
  return `/api/v1/images/${imageId}/preview`;
}
