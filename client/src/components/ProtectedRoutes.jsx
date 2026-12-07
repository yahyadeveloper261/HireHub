import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, allowedRole }) {
  const { isLoggedIn } = useAuth();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // Login check
  if (!isLoggedIn || !token) {
    return <Navigate to="/login" replace />;
  }

  // Role check
  if (role !== allowedRole) {
    if (role === "admin") {
      return <Navigate to="/admin/dashboard" replace />;
    }

    if (role === "employer") {
      return <Navigate to="/employer/dashboard" replace />;
    }

    if (role === "candidate") {
      return <Navigate to="/candidate/dashboard" replace />;
    }

    return <Navigate to="/login" replace />;
  }

  return children;
}
