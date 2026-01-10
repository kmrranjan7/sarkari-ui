import { apiFetch } from "./apiClient";

export const getAllJobs = () => apiFetch("/jobs");

export const getJobBySlug = (slug: string) =>
  apiFetch(`/jobs/${slug}`);

export const createJob = (data: any, token: string) =>
  apiFetch("/admin/jobs", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });