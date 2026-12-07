import { useEffect, useState } from "react";

import { getAllJobs, deleteJob, updateJobStatus } from "../services/adminApi";

import JobFilters from "../components/admin/JobFilters";
import JobTable from "../components/admin/JobTable";

export default function ManageJobs() {
  const [jobs, setJobs] = useState([]);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllJobs(page, search, status);

      setJobs(data.jobs);
      setTotalPages(data.totalPages);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [page, search, status]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) {
      return;
    }

    try {
      await deleteJob(id);
      fetchJobs();
    } catch (error) {
      setError(error.message);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateJobStatus(id, newStatus);
      fetchJobs();
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="m-6 text-2xl font-bold text-gray-800">Manage Jobs</h1>

      <JobFilters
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
        <p className="py-8 text-center">Loading Jobs...</p>
      ) : error ? (
        <p className="py-8 text-center text-red-600">{error}</p>
      ) : (
        <>
          <JobTable
            jobs={jobs}
            onDelete={handleDelete}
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
