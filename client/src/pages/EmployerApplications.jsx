import { useEffect, useState } from "react";

import {
  getEmployerApplications,
  updateApplicationStatus,
} from "../services/applicatonApi";

export default function EmployerApplications() {
  const [applications, setApplications] = useState([]);

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Pagination states
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalApplications, setTotalApplications] = useState(0);

  // Search and filter states
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const limit = 6;

  // Fetch applications with search, filter and pagination
  const fetchApplications = async (
    currentPage = page,
    currentSearch = search,
    currentStatus = status,
  ) => {
    try {
      setLoading(true);
      setError("");

      const data = await getEmployerApplications(
        currentPage,
        limit,
        currentStatus,
        currentSearch,
      );

      setApplications(data.applications || []);
      setTotalPages(data.totalPages || 1);
      setTotalApplications(data.totalApplications || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications(1);
  }, []);

  // Handle search
  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
    fetchApplications(1, value, status);
  };

  // Handle status filter
  const handleFilter = (value) => {
    setStatus(value);
    setPage(1);
    fetchApplications(1, search, value);
  };

  // Update application status
  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      setUpdatingId(applicationId);
      setError("");
      setMessage("");

      await updateApplicationStatus(applicationId, newStatus);

      setApplications((prev) =>
        prev.map((item) =>
          item._id === applicationId ? { ...item, status: newStatus } : item,
        ),
      );

      setMessage("Application status updated successfully");
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-2xl font-bold">
          All Applications ({totalApplications})
        </h1>

        {/* Search and Status Filter */}
        <div className="mb-6 grid gap-4 md:grid-cols-2">
          <input
            type="text"
            placeholder="Search candidate name or email..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="rounded-lg border bg-white px-4 py-3 outline-none focus:border-blue-500"
          />

          <select
            value={status}
            onChange={(e) => handleFilter(e.target.value)}
            className="rounded-alg border bg-white px-4 py-3 outline-none focus:border-blue-500"
          >
            <option value="">All Status</option>
            <option value="applied">Applied</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="rejected">Rejected</option>
            <option value="hired">Hired</option>
          </select>
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">{error}</p>
        )}

        {message && (
          <p className="mb-4 rounded-lg bg-green-100 p-3 text-green-700">
            {message}
          </p>
        )}

        {loading ? (
          <p className="p-8 text-center text-gray-600">
            Loading applications...
          </p>
        ) : applications.length === 0 ? (
          <p className="rounded-xl bg-white p-6">No applications found.</p>
        ) : (
          <>
            <div className="grid gap-4">
              {applications.map((item) => (
                <div key={item._id} className="rounded-xl border bg-white p-6">
                  <h2 className="text-xl font-bold">
                    {item.candidateId?.name || "Unknown Candidate"}
                  </h2>

                  <p className="text-gray-600">{item.candidateId?.email}</p>

                  <p className="mt-3">
                    <strong>Job:</strong> {item.jobId?.title}
                  </p>

                  <p className="mt-2">
                    <strong>Current Status:</strong>{" "}
                    <span className="capitalize">{item.status}</span>
                  </p>

                  {/* Update Status */}
                  <div className="mt-4">
                    <label className="mb-2 block font-medium">
                      Update Application Status
                    </label>

                    <select
                      value={item.status}
                      disabled={updatingId === item._id}
                      onChange={(e) =>
                        handleStatusChange(item._id, e.target.value)
                      }
                      className="rounded-lg border px-4 py-2 disabled:opacity-50"
                    >
                      <option value="applied" disabled>
                        Applied
                      </option>

                      <option value="shortlisted">Shortlisted</option>

                      <option value="rejected">Rejected</option>

                      <option value="hired">Hired</option>
                    </select>

                    {updatingId === item._id && (
                      <span className="ml-2 text-sm text-gray-500">
                        Updating...
                      </span>
                    )}
                  </div>

                  <p className="mt-4">
                    <strong>Cover Letter:</strong> {item.coverLetter}
                  </p>

                  <a
                    href={item.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-block text-blue-600 underline"
                  >
                    View Resume PDF
                  </a>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => {
                    const newPage = page - 1;
                    setPage(newPage);
                    fetchApplications(newPage);
                  }}
                  disabled={page === 1 || loading}
                  className="rounded-lg border bg-white px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="font-medium text-gray-700">
                  Page {page} of {totalPages}
                </span>

                <button
                  onClick={() => {
                    const newPage = page + 1;
                    setPage(newPage);
                    fetchApplications(newPage);
                  }}
                  disabled={page === totalPages || loading}
                  className="rounded-lg border bg-white px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
