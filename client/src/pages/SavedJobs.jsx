import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSavedJobs, removeSavedJob } from "../services/savedJobsApi";

export default function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState("");

  const limit = 6;

  // Fetch saved jobs
  const fetchSavedJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getSavedJobs(page, limit);

      setSavedJobs(data.savedJobs || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 0);
    } catch (err) {
      setError(err.message || "Failed to fetch saved jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSavedJobs();
  }, [page]);

  // Remove saved job
  const handleRemove = async (jobId) => {
    try {
      setRemovingId(jobId);
      setError("");

      await removeSavedJob(jobId);

      // Update total count
      setTotal((prev) => Math.max(prev - 1, 0));

      // If last item on current page, go to previous page
      if (savedJobs.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        fetchSavedJobs();
      }
    } catch (err) {
      setError(err.message || "Failed to remove saved job");
    } finally {
      setRemovingId("");
    }
  };

  if (loading && savedJobs.length === 0) {
    return (
      <div className="py-20 text-center text-slate-600">
        Loading saved jobs...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header and Count */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Saved Jobs</h1>

            <p className="mt-2 text-slate-600">All jobs you have bookmarked.</p>
          </div>

          <div className="rounded-xl border bg-white px-6 py-4 shadow-sm">
            <p className="text-sm text-slate-500">Total Saved Jobs</p>

            <p className="mt-1 text-2xl font-bold text-blue-600">{total}</p>
          </div>
        </div>

        {error && (
          <p className="mb-5 rounded-lg bg-red-50 p-3 text-red-600">{error}</p>
        )}

        {savedJobs.length === 0 ? (
          <div className="rounded-xl border bg-white p-10 text-center">
            <h2 className="text-xl font-semibold text-slate-800">
              No Saved Jobs Yet
            </h2>

            <p className="mt-2 text-slate-500">
              Save jobs from the Find Jobs page to see them here.
            </p>

            <Link
              to="/jobs"
              className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
            >
              Explore Jobs
            </Link>
          </div>
        ) : (
          <>
            {/* Saved Jobs List */}
            <div className="grid gap-5 md:grid-cols-2">
              {savedJobs.map((item) => {
                const job = item.jobId;

                if (!job) return null;

                return (
                  <div
                    key={item._id}
                    className="rounded-xl border bg-white p-5 shadow-sm"
                  >
                    <h2 className="text-xl font-bold text-slate-900">
                      {job.title}
                    </h2>

                    <p className="mt-2 text-slate-600">{job.location}</p>

                    <p className="mt-2 text-sm text-slate-500">{job.type}</p>

                    <p className="mt-3 font-semibold text-blue-600">
                      {job.salaryMin || job.salaryMax
                        ? `Rs. ${job.salaryMin || 0} - ${job.salaryMax || 0}`
                        : "Salary not specified"}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link
                        to={`/jobs/${job._id}`}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                      >
                        View Details
                      </Link>

                      <button
                        onClick={() => handleRemove(job._id)}
                        disabled={removingId === job._id}
                        className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
                      >
                        {removingId === job._id ? "Removing..." : "Remove"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => setPage((prev) => prev - 1)}
                  disabled={page === 1 || loading}
                  className="rounded-lg border bg-white px-5 py-2 font-semibold text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-sm font-medium text-slate-600">
                  Page {page} of {totalPages}
                </span>

                <button
                  onClick={() => setPage((prev) => prev + 1)}
                  disabled={page === totalPages || loading}
                  className="rounded-lg border bg-white px-5 py-2 font-semibold text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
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
