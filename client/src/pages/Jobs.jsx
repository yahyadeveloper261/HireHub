import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getJobs } from "../services/jobsApi";
import {
  getSavedJobs,
  saveJob,
  removeSavedJob,
} from "../services/savedJobsApi";

export default function Jobs() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial filters from URL
  const getUrlFilters = () => ({
    keyword: searchParams.get("keyword") || "",
    location: searchParams.get("location") || "",
    type: searchParams.get("type") || "",
    salaryMin: searchParams.get("salaryMin") || "",
    salaryMax: searchParams.get("salaryMax") || "",
  });

  const [jobs, setJobs] = useState([]);
  const [savedJobIds, setSavedJobIds] = useState([]);
  const [savingJobId, setSavingJobId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Input states
  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [type, setType] = useState(searchParams.get("type") || "");
  const [salaryMin, setSalaryMin] = useState(
    searchParams.get("salaryMin") || "",
  );
  const [salaryMax, setSalaryMax] = useState(
    searchParams.get("salaryMax") || "",
  );

  // Applied filters
  const [filters, setFilters] = useState(getUrlFilters);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(
    Math.max(1, Number(searchParams.get("page")) || 1),
  );
  const [totalPages, setTotalPages] = useState(0);
  const [totalJobs, setTotalJobs] = useState(0);

  const limit = 6;

  const isCandidate = localStorage.getItem("role") === "candidate";

  // Fetch candidate's saved jobs
  useEffect(() => {
    const fetchSavedJobs = async () => {
      if (!isCandidate) return;

      try {
        const data = await getSavedJobs();
        const ids = (data.savedJobs || [])
          .map((item) => item.jobId?._id)
          .filter(Boolean);

        setSavedJobIds(ids);
      } catch (error) {
        console.log("Saved jobs error:", error.message);
      }
    };

    fetchSavedJobs();
  }, [isCandidate]);

  // Save or remove a job from bookmarks
  const handleSaveJob = async (jobId) => {
    try {
      setSavingJobId(jobId);

      const isSaved = savedJobIds.includes(jobId);

      if (isSaved) {
        await removeSavedJob(jobId);
        setSavedJobIds((prev) => prev.filter((id) => id !== jobId));
      } else {
        await saveJob(jobId);
        setSavedJobIds((prev) => [...prev, jobId]);
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setSavingJobId("");
    }
  };

  // Sync input states and applied filters when URL changes
  useEffect(() => {
    const urlFilters = getUrlFilters();
    const urlPage = Math.max(1, Number(searchParams.get("page")) || 1);

    setKeyword(urlFilters.keyword);
    setLocation(urlFilters.location);
    setType(urlFilters.type);
    setSalaryMin(urlFilters.salaryMin);
    setSalaryMax(urlFilters.salaryMax);

    setFilters(urlFilters);
    setCurrentPage(urlPage);
  }, [searchParams]);

  // Fetch jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getJobs(
          filters.keyword,
          filters.location,
          filters.type,
          filters.salaryMin,
          filters.salaryMax,
          currentPage,
          limit,
        );

        setJobs(data.jobs || []);
        setTotalPages(data.totalPages || 0);
        setTotalJobs(data.totalJobs || 0);
      } catch (error) {
        setError(error.message);
        setJobs([]);
        setTotalPages(0);
        setTotalJobs(0);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [filters, currentPage]);

  // Search jobs and update URL
  const handleSearch = () => {
    const params = {};

    if (keyword.trim()) params.keyword = keyword.trim();
    if (location.trim()) params.location = location.trim();
    if (type) params.type = type;
    if (salaryMin) params.salaryMin = salaryMin;
    if (salaryMax) params.salaryMax = salaryMax;

    params.page = "1";

    setSearchParams(params);
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchParams({});
  };

  // Change page and preserve existing filters in URL
  const changePage = (page) => {
    const params = Object.fromEntries(searchParams.entries());

    params.page = String(page);

    setSearchParams(params);
  };

  // Input styling
  const inputStyle =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-4 pb-24 pt-12 text-white sm:pb-28 sm:pt-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-white/10 px-4 py-2 text-xs font-bold tracking-wider text-blue-200 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            YOUR NEXT OPPORTUNITY STARTS HERE
          </span>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Find a Job That
            <span className="block text-blue-300">Matches Your Skills</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100/80 sm:text-base">
            Explore exciting opportunities, connect with great companies and
            take the next step in your professional journey.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-xs font-medium text-blue-100/80 sm:text-sm">
            <span className="flex items-center gap-2">
              <span className="text-green-400">✓</span>
              Easy Job Search
            </span>
            <span className="flex items-center gap-2">
              <span className="text-green-400">✓</span>
              Multiple Opportunities
            </span>
            <span className="flex items-center gap-2">
              <span className="text-green-400">✓</span>
              Career Growth
            </span>
          </div>
        </div>
      </section>

      <main className="mx-auto -mt-14 max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        {/* Search & Filter Panel */}
        <section className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/10 sm:p-7 lg:p-8">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-1 w-7 rounded-full bg-blue-600" />
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  Find Your Match
                </span>
              </div>

              <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Search Opportunities
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Customize your search to find the right job.
              </p>
            </div>

            <button
              onClick={clearFilters}
              className="w-fit rounded-lg px-3 py-2 text-sm font-bold text-blue-600 transition hover:bg-blue-50 hover:text-blue-800"
            >
              Reset All Filters ↺
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {/* Keyword */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Job Title / Keyword
              </label>

              <div className="relative">
                <svg
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="m20 20-4-4" />
                </svg>

                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  placeholder="e.g. React Developer"
                  className={`${inputStyle} pl-11`}
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Location
              </label>

              <div className="relative">
                <svg
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 21s7-5.5 7-12a7 7 0 1 0-14 0c0 6.5 7 12 7 12Z"
                  />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>

                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  placeholder="e.g. Lahore"
                  className={`${inputStyle} pl-11`}
                />
              </div>
            </div>

            {/* Job Type */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Job Type
              </label>

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className={inputStyle}
              >
                <option value="">All Job Types</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="remote">Remote</option>
                <option value="internship">Internship</option>
              </select>
            </div>

            {/* Minimum Salary */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Minimum Salary
              </label>

              <input
                type="number"
                min="0"
                value={salaryMin}
                onChange={(e) => setSalaryMin(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="e.g. 30000"
                className={inputStyle}
              />
            </div>

            {/* Maximum Salary */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Maximum Salary
              </label>

              <input
                type="number"
                min="0"
                value={salaryMax}
                onChange={(e) => setSalaryMax(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="e.g. 100000"
                className={inputStyle}
              />
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <button
                onClick={handleSearch}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="m20 20-4-4" />
                </svg>
                Search Jobs
              </button>
            </div>
          </div>
        </section>

        {/* Jobs Heading */}
        <section className="mb-7 mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-1 w-8 rounded-full bg-blue-600" />
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Explore Careers
              </p>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Latest Job Opportunities
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Explore available positions and find your next role.
            </p>
          </div>

          {!loading && !error && (
            <div className="w-fit rounded-xl border border-blue-100 bg-white px-5 py-3 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">
                Available Jobs
              </p>
              <p className="mt-0.5 text-2xl font-extrabold text-blue-600">
                {totalJobs}
              </p>
            </div>
          )}
        </section>

        {/* Loading */}
        {loading && (
          <div className="rounded-2xl border border-slate-200 bg-white py-20 text-center shadow-sm">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
            <p className="mt-4 text-sm font-semibold text-slate-600">
              Finding the best jobs for you...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 px-5 py-12 text-center">
            <div className="mb-3 text-4xl">⚠️</div>
            <h3 className="text-lg font-extrabold text-red-700">
              Something went wrong
            </h3>
            <p className="mt-2 text-sm text-red-600">{error}</p>

            <button
              onClick={handleSearch}
              className="mt-5 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* No Jobs */}
        {!loading && !error && jobs.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-4xl">
              🔍
            </div>

            <h3 className="mt-5 text-xl font-extrabold text-slate-900">
              No Jobs Found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
              Try changing your search keywords or filters to discover more
              opportunities.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Clear Filters →
            </button>
          </div>
        )}

        {/* Job Cards */}
        {!loading && !error && jobs.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <article
                key={job._id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 sm:p-6"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 text-xl font-extrabold text-blue-700 transition group-hover:scale-105">
                    {(
                      job.company ||
                      job.employer?.companyName ||
                      job.title ||
                      "J"
                    )
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold capitalize text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {job.status || "Open"}
                    </span>

                    {isCandidate && (
                      <button
                        type="button"
                        disabled={savingJobId === job._id}
                        onClick={() => handleSaveJob(job._id)}
                        className={`rounded-xl px-3 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                          savedJobIds.includes(job._id)
                            ? "bg-blue-100 text-blue-700 hover:bg-blue-200"
                            : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                        }`}
                      >
                        {savingJobId === job._id
                          ? "Saving..."
                          : savedJobIds.includes(job._id)
                            ? "♥ Saved"
                            : "♡ Save"}
                      </button>
                    )}
                  </div>
                </div>

                {/* Job Title */}
                <h3 className="mt-5 break-words text-lg font-extrabold leading-7 text-slate-900 transition group-hover:text-blue-700 sm:text-xl">
                  {job.title}
                </h3>

                <p className="mt-2 text-sm font-bold text-blue-600">
                  {job.company || job.employer?.companyName || "Company"}
                </p>

                {/* Job Information */}
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold capitalize text-slate-600">
                    {job.type || "Not specified"}
                  </span>

                  <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
                    {job.location || "Location not specified"}
                  </span>
                </div>

                {/* Salary */}
                <div className="mt-5 rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Salary Range
                  </p>

                  <p className="mt-1.5 break-words text-lg font-extrabold text-blue-700">
                    {job.salaryMin ?? "N/A"} - {job.salaryMax ?? "N/A"}
                  </p>
                </div>

                {/* Description */}
                <p className="mt-5 line-clamp-3 text-sm leading-6 text-slate-500">
                  {job.description || "No description available."}
                </p>

                {/* Skills */}
                {job.skills?.length > 0 && (
                  <div className="mt-5">
                    <h4 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      Required Skills
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:border-blue-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Card Footer */}
                <button
                  onClick={() => navigate(`/jobs/${job._id}`)}
                  type="button"
                  className="mt-auto pt-7"
                >
                  <span className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-extrabold text-white shadow-md shadow-blue-600/10 transition duration-300 hover:bg-blue-700 hover:shadow-lg">
                    View Job Details
                    <svg
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </button>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && totalPages > 0 && (
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white px-4 py-6 shadow-sm sm:px-6">
            <p className="mb-5 text-center text-sm text-slate-500">
              Showing page{" "}
              <span className="font-extrabold text-slate-900">
                {currentPage}
              </span>{" "}
              of{" "}
              <span className="font-extrabold text-slate-900">
                {totalPages}
              </span>{" "}
              · {totalJobs} jobs total
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => changePage(currentPage - 1)}
                disabled={currentPage === 1}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ← Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => changePage(page)}
                    className={`h-10 min-w-10 rounded-xl px-3 text-sm font-extrabold transition ${
                      currentPage === page
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}

              <button
                onClick={() => changePage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
