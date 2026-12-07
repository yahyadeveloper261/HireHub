import { createContext, useContext, useState } from "react";
import { logoutUser } from "../services/authApi";

// Step 1: Create authentication context
const AuthContext = createContext();

// Step 2: Create AuthProvider
export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));

  // Login function
  const login = (userToken) => {
    localStorage.setItem("token", userToken);
    setToken(userToken);
  };

  // Logout function
  const logout = async () => {
    try {
      // Call backend logout API
      await logoutUser();
    } catch (error) {
      console.error("Logout API Error:", error.message);
    } finally {
      // Clear frontend authentication data
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      setToken(null);
    }
  };

  // Check login status
  const isLoggedIn = !!token;

  return (
    <AuthContext.Provider value={{ token, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Step 3: Custom hook
export function useAuth() {
  return useContext(AuthContext);
}
