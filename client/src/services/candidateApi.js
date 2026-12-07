import { BASE_URL } from "./api";
import { apiFetch } from "./apiClient";

export const getApplications = async (
  page = 1,
  limit = 10,
  status = "applied",
) => {
  const res = await apiFetch(
    `${BASE_URL}/jobs/my/applications?page=${page}&limit=${limit}&status=${encodeURIComponent(status)}`,
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch applications");
  }

  return data;
};
