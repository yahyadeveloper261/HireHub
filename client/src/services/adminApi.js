import { BASE_URL } from "./api";
import { apiFetch } from "./apiClient";

// 1. Get Dashboard Statistics
export const getAdminStats = async () => {
  const res = await apiFetch(`${BASE_URL}/admin/stats`);

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch stats");
  }

  return data;
};

// 2. Get All Users (Search + Filter + Pagination)
export const getAllUsers = async (
  page = 1,
  search = "",
  role = "",
  status = "",
) => {
  const params = new URLSearchParams({
    page,
    limit: 10,
    search,
    role,
    status,
  });

  const res = await apiFetch(`${BASE_URL}/admin/users?${params}`);

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch users");
  }

  return data;
};

// 3. Block / Unblock User
export const updateUserStatus = async (id, isBlocked) => {
  const res = await apiFetch(`${BASE_URL}/admin/users/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ isBlocked }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update user");
  }

  return data;
};

// 4. Delete User
export const deleteUser = async (id) => {
  const res = await apiFetch(`${BASE_URL}/admin/users/${id}`, {
    method: "DELETE",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to delete user");
  }

  return data;
};

// 5. Get All Jobs (Search + Filter + Pagination)
export const getAllJobs = async (page = 1, search = "", status = "") => {
  const params = new URLSearchParams({
    page,
    limit: 10,
    search,
    status,
  });

  const res = await apiFetch(`${BASE_URL}/admin/jobs?${params}`);

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch jobs");
  }

  return data;
};

// 6. Delete Job
export const deleteJob = async (id) => {
  const res = await apiFetch(`${BASE_URL}/admin/jobs/${id}`, {
    method: "DELETE",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to delete job");
  }

  return data;
};

// 7. Update Job Status
export const updateJobStatus = async (id, status) => {
  const res = await apiFetch(`${BASE_URL}/admin/jobs/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update job status");
  }

  return data;
};

// 8. Get All Applications (Search + Filter + Pagination)
export const getAllApplications = async (
  page = 1,
  search = "",
  status = "",
) => {
  const params = new URLSearchParams({
    page,
    limit: 10,
    search,
    status,
  });

  const res = await apiFetch(`${BASE_URL}/admin/applications?${params}`);

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch applications");
  }

  return data;
};

// 9. Update Application Status
export const updateAdminApplicationStatus = async (id, status) => {
  const res = await apiFetch(`${BASE_URL}/admin/applications/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update application status");
  }

  return data;
};
