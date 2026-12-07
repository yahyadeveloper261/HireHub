
import { BASE_URL } from "./api";
import { apiFetch } from "./apiClient";

// 1. Get Saved Jobs
export const getSavedJobs = async (page = 1, limit = 6) => {
  const res = await apiFetch(
    `${BASE_URL}/saved-jobs?page=${page}&limit=${limit}`
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch saved jobs");
  }

  return data;
};


// 2. Save Job
export const saveJob = async (jobId) => {
  const res = await apiFetch(`${BASE_URL}/saved-jobs/${jobId}`, {
    method: "POST",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to save job");
  }

  return data;
};

// 3. Remove Saved Job
export const removeSavedJob = async (jobId) => {
  const res = await apiFetch(`${BASE_URL}/saved-jobs/${jobId}`, {
    method: "DELETE",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to remove saved job");
  }

  return data;
};
