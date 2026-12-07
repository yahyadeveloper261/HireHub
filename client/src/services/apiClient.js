import { refreshAccessToken } from "./authApi";

let refreshPromise = null;

export const apiFetch = async (url, options = {}) => {
  let token = localStorage.getItem("token");

  // Step 1: Request send karna
  const sendRequest = (token) => {
    const headers = new Headers(options.headers || {});

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    } else {
      headers.delete("Authorization");
    }

    return fetch(url, {
      ...options,
      headers,
      credentials: "include",
    });
  };

  // Step 2: First request
  let res = await sendRequest(token);

  // Step 3: Agar 401 nahi aya to response return
  if (res.status !== 401) {
    return res;
  }

  // Step 4: Refresh request (multiple requests ke liye single refresh)
  if (!refreshPromise) {
    refreshPromise = refreshAccessToken()
      .then((newToken) => {
        localStorage.setItem("token", newToken);
        return newToken;
      })
      .catch((error) => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        throw error;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  // Step 5: New token ka wait
  try {
    const newToken = await refreshPromise;

    // Step 6: Original request dobara send
    res = await sendRequest(newToken);

    return res;
  } catch (error) {
    throw error;
  }
};
