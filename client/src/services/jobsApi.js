import { BASE_URL } from "./api";
import { apiFetch } from "./apiClient";

// Get all public jobs
export const getJobs = async (
  keyword = "",
  location = "",
  type = "",
  salaryMin = "",
  salaryMax = "",
  page = 1,
  limit = 6,
) => {
  const res = await fetch(
    `${BASE_URL}/jobs?keyword=${encodeURIComponent(keyword)}&location=${encodeURIComponent(location)}&type=${encodeURIComponent(type)}&salaryMin=${salaryMin}&salaryMax=${salaryMax}&page=${page}&limit=${limit}`,
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch jobs");
  }

  return data;
};

// Get single public job
export const getJob = async (id) => {
  const res = await fetch(`${BASE_URL}/jobs/${id}`);

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch job");
  }

  return data;
};


// Get logged-in employer's jobs with pagination
export const getMyJobs = async (page = 1, limit = 6) => {
  const res = await apiFetch(
    `${BASE_URL}/jobs/my?page=${page}&limit=${limit}`,
    {
      method: "GET",
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch your jobs");
  }

  return data;
};

// Create job
export const createJob = async (formData) => {
  const res = await apiFetch(`${BASE_URL}/jobs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  const data = await res.json();

  if (!res.ok) {
    const error = new Error(data.message || "Failed to create job");
    error.errors = data.errors || [];
    throw error;
  }

  return data;
};

// Update job
export const updateJob = async (id, formData) => {
  const res = await apiFetch(`${BASE_URL}/jobs/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update job");
  }

  return data;
};

// Delete job
export const deleteJob = async (id) => {
  const res = await apiFetch(`${BASE_URL}/jobs/${id}`, {
    method: "DELETE",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to delete job");
  }

  return data;
};

// Apply for job
export const applyJob = async (id, formData) => {
  const res = await apiFetch(`${BASE_URL}/jobs/${id}/apply`, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to apply for job");
  }

  return data;
};
