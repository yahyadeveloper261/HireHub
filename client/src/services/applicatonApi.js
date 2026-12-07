import { BASE_URL } from "./api";
import { apiFetch } from "./apiClient";

// Get applications received by employer
export const getEmployerApplications = async (
  page = 1,
  limit = 10,
  status = "",
  search = "",
) => {
  const res = await apiFetch(
    `${BASE_URL}/jobs/applications?page=${page}&limit=${limit}&status=${encodeURIComponent(status)}&search=${encodeURIComponent(search)}`,
    {
      method: "GET",
    },
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch applicants");
  }

  return data;
};

// Update application status
export const updateApplicationStatus = async (applicationId, status) => {
  const res = await apiFetch(
    `${BASE_URL}/jobs/applications/${applicationId}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    },
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update status");
  }

  return data;
};
