import { useEffect, useState } from "react";

import {
  getAllApplications,
  updateAdminApplicationStatus,
} from "../services/adminApi";

import ApplicationFilters from "../components/admin/ApplicationFilters";
import ApplicationTable from "../components/admin/ApplicationTable";

export default function ManageApplications() {
  const [applications, setApplications] = useState([]);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllApplications(page, search, status);

      setApplications(data.applications);
      setTotalPages(data.totalPages);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [page, search, status]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      setError("");

      await updateAdminApplicationStatus(id, newStatus);

      fetchApplications();
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="m-6 text-2xl font-bold text-gray-800">
        Manage Applications
      </h1>

      <ApplicationFilters
        search={search}
        setSearch={(value) => {
          setSearch(value);
          setPage(1);
        }}
        status={status}
        setStatus={(value) => {
          setStatus(value);
          setPage(1);
        }}
      />

      {loading ? (
        <p className="py-8 text-center">Loading Applications...</p>
      ) : error ? (
        <p className="py-8 text-center text-red-600">{error}</p>
      ) : (
        <>
          <ApplicationTable
            applications={applications}
            onStatusChange={handleStatusChange}
          />

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className="rounded-lg bg-gray-700 px-4 py-2 text-white disabled:opacity-40"
            >
              Previous
            </button>

            <span className="font-medium">
              Page {page} of {totalPages}
            </span>

            <button
              onClick={() => setPage(page + 1)}
              disabled={page === totalPages || totalPages === 0}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
