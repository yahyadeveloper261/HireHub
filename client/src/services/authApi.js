import { BASE_URL } from "./api";

export const registerUser = async (formData) => {
  const res = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(formData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(
      data.errors?.[0]?.message || data.message || "Registration failed",
    );
  }

  return data;
};

//login

export const loginUser = async (formData) => {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include", // Ye add kiya hai
    body: JSON.stringify(formData),
  });

  const data = await res.json();

  if (!res.ok) {
    const error = new Error(
      data.errors?.[0]?.message || data.message || "Login failed",
    );

    error.errors = data.errors || [];
    throw error;
  }

  return data;
};

export const refreshAccessToken = async () => {
  try {
    const res = await fetch(`${BASE_URL}/refresh`, {
      method: "POST",
      credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to refresh token");
    }

    return data.token;
  } catch (error) {
    console.log("Refresh Token Error:", error.message);
    throw error;
  }
};

// Logout
export const logoutUser = async () => {
  const res = await fetch(`${BASE_URL}/logout`, {
    method: "POST",
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Logout failed");
  }

  return data;
};