import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import Navbar from "./components/Navbar";
import JobDetail from "./pages/JobDetail";
import CandidateDashboard from "./pages/CandidateDashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ManageUsers from "./pages/ManageUsers";
import ManageJobs from "./pages/ManageJobs";
import ManageApplications from "./pages/ManageApplications";
import ProtectedRoute from "./components/ProtectedRoutes";
import ApplyJob from "./pages/ApplyJob";
import EmployerApplications from "./pages/EmployerApplications";
import AdminSidebar from "./components/admin/AdminSidebar";
import About from "./pages/About";
import SavedJobs from "./pages/SavedJobs";
import ScrollToTop from "./components/ScrollToTop";
export default function App() {
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith("/admin");

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <>
      {!isAdminPage && <Navbar />}

      {isAdminPage && (
        <>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="fixed left-4 top-0 z-50 rounded-lg bg-gray-900 px-3 py-2 text-xl text-white shadow-lg hover:bg-blue-600"
          >
            ☰
          </button>

          <AdminSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        </>
      )}

      <div className="flex">
        <div className="min-w-0 flex-1">
          <ScrollToTop />
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/about" element={<About />} />
            <Route path="/jobs/:id" element={<JobDetail />} />
            <Route path="/jobs/:id/apply" element={<ApplyJob />} />

            <Route
              path="/employer/applications"
              element={<EmployerApplications />}
            />

            <Route
              path="/candidate/dashboard"
              element={
                <ProtectedRoute allowedRole="candidate">
                  <CandidateDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/employer/dashboard"
              element={
                <ProtectedRoute allowedRole="employer">
                  <EmployerDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/users"
              element={
                <ProtectedRoute allowedRole="admin">
                  <ManageUsers />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/jobs"
              element={
                <ProtectedRoute allowedRole="admin">
                  <ManageJobs />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/applications"
              element={
                <ProtectedRoute allowedRole="admin">
                  <ManageApplications />
                </ProtectedRoute>
              }
            />

            <Route
              path="/saved-jobs"
              element={
                <ProtectedRoute allowedRole="candidate">
                  <SavedJobs />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </div>
    </>
  );
}
