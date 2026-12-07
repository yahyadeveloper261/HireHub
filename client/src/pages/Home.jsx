import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getJobs } from "../services/jobsApi";

const categories = [
  "React Developer",
  "Node.js",
  "Frontend",
  "Backend",
  "MERN Stack",
];

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalJobs, setTotalJobs] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getJobs(keyword, "", "", "", "", page, 6);

        setJobs(data.jobs || []);
        setTotalPages(data.totalPages || 1);
        setTotalJobs(data.totalJobs || 0);
      } catch (err) {
        setError(err.message || "Failed to load jobs.");
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [keyword, page]);
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setKeyword(searchInput.trim());
  };

  const handleCategory = (category) => {
    setSearchInput(category);
    setKeyword(category);
    setPage(1);
  };

  const clearSearch = () => {
    setSearchInput("");
    setKeyword("");
    setPage(1);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 px-4 py-10 sm:py-12 lg:py-14">
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-200 backdrop-blur sm:text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            Your Career Starts Here
          </span>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            Find Your Dream Job
            <span className="mt-2 block bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
              Build Your Future.
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-blue-100/80 sm:text-base">
            Discover exciting opportunities, connect with top employers, and
            find the perfect job that matches your skills and career goals.
          </p>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="mx-auto mt-5 flex max-w-3xl flex-col gap-2 rounded-2xl border border-white/30 bg-white p-2 shadow-2xl shadow-blue-950/30 sm:flex-row sm:items-center"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
              <svg
                className="h-5 w-5 shrink-0 text-slate-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="7" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m20 20-4-4"
                />
              </svg>

              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Job title, skills or keywords..."
                className="w-full min-w-0 border-0 bg-transparent py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:ring-0"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl"
            >
              Search Jobs →
            </button>
          </form>

          {/* Popular Categories */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-1 text-xs font-semibold text-blue-200">
              Popular:
            </span>

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategory(category)}
                className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur transition duration-200 hover:border-white hover:bg-white hover:text-blue-900 sm:text-sm"
              >
                {category}
              </button>
            ))}
          </div>

          {/* Hero Bottom Information */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-blue-100/70 sm:text-sm">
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

      {/* Latest Jobs Section */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1 w-8 rounded-full bg-blue-600" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                  Career Opportunities
                </p>
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {keyword ? "Search Results" : "Latest Jobs"}
              </h2>

              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                Explore opportunities that match your career goals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <p className="text-xs font-medium text-slate-500">
                  Total Available Jobs
                </p>
                <p className="mt-0.5 text-xl font-extrabold text-blue-600">
                  {totalJobs}
                </p>
              </div>

              {keyword && (
                <button
                  onClick={clearSearch}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  Clear Search ✕
                </button>
              )}
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="rounded-2xl border border-slate-200 bg-white py-20 text-center shadow-sm">
              <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
              <p className="text-sm font-semibold text-slate-600">
                Finding the best opportunities for you...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
              <div className="mb-3 text-4xl">⚠️</div>
              <h3 className="text-lg font-bold text-red-700">
                Something went wrong
              </h3>
              <p className="mt-2 text-sm text-red-600">{error}</p>
              <button
                onClick={() => setPage(1)}
                className="mt-5 rounded-xl bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Jobs Grid */}
          {!loading && !error && jobs.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => (
                <div
                  key={job._id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 sm:p-6"
                >
                  {/* Card Top */}
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 text-xl font-extrabold text-blue-700 transition duration-300 group-hover:scale-105">
                      {job.title?.charAt(0)?.toUpperCase() || "J"}
                    </div>

                    <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold capitalize text-blue-700">
                      {job.type}
                    </span>
                  </div>

                  {/* Job Title */}
                  <h3 className="min-h-14 break-words text-lg font-extrabold leading-7 text-slate-900 transition group-hover:text-blue-700">
                    {job.title}
                  </h3>

                  {/* Location */}
                  <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <svg
                      className="h-4 w-4 shrink-0 text-blue-500"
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
                    {job.location}
                  </p>

                  {/* Salary */}
                  <div className="mt-5 rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Salary Range
                    </p>

                    <p className="mt-1.5 break-words text-base font-extrabold text-blue-700">
                      Rs. {job.salaryMin.toLocaleString()} - Rs.{" "}
                      {job.salaryMax.toLocaleString()}
                    </p>
                  </div>

                  {/* Skills */}
                  <div className="mt-5">
                    <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Required Skills
                    </p>

                    <div className="flex min-h-12 flex-wrap content-start gap-2">
                      {job.skills?.slice(0, 4).map((skill, index) => (
                        <span
                          key={index}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-auto pt-6">
                    <div className="mb-4 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-xs font-medium text-slate-400">
                        Job Status
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-bold capitalize text-green-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                        {job.status}
                      </span>
                    </div>

                    <button
                      onClick={() => navigate(`/jobs/${job._id}`)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-md shadow-blue-600/10 transition duration-300 hover:bg-blue-700 hover:shadow-lg"
                    >
                      View Job Details
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        →
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* No Jobs */}
          {!loading && !error && jobs.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-4xl">
                🔍
              </div>

              <h3 className="text-xl font-extrabold text-slate-900">
                No Jobs Found
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
                We couldn't find any jobs matching your search. Try another
                keyword to discover more opportunities.
              </p>

              <button
                onClick={clearSearch}
                className="mt-6 rounded-xl bg-blue-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Explore All Jobs →
              </button>
            </div>
          )}

          {/* Pagination */}
          {!loading && !error && jobs.length > 0 && totalPages > 1 && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => setPage((prev) => prev - 1)}
                disabled={page === 1}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ← Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (pageNumber) => (
                  <button
                    key={pageNumber}
                    onClick={() => setPage(pageNumber)}
                    className={`h-10 w-10 rounded-xl text-sm font-bold transition duration-200 ${
                      page === pageNumber
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                    }`}
                  >
                    {pageNumber}
                  </button>
                ),
              )}

              <button
                onClick={() => setPage((prev) => prev + 1)}
                disabled={page === totalPages}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Call To Action */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 px-4 py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-100">
            Your Next Chapter Starts Now
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Find Your Next Opportunity?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
            Take the next step in your career. Explore available opportunities
            and find a job that brings out your potential.
          </p>

          <button
            onClick={() => navigate("/jobs")}
            className="mt-8 rounded-xl bg-white px-8 py-3.5 text-sm font-extrabold text-blue-700 shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-2xl"
          >
            Explore All Jobs →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-4 pb-6 pt-14 text-slate-300 sm:px-6 sm:pt-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white">
              Hire<span className="text-blue-400">Hub</span>
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-7 text-slate-400">
              Find your dream job and connect with the right opportunities.
              Build your future with HireHub.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-400">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Connecting talent with opportunities
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-white">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm">
              <button
                onClick={() => navigate("/")}
                className="text-left text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
              >
                Home
              </button>

              <button
                onClick={() => navigate("/jobs")}
                className="text-left text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
              >
                Browse Jobs
              </button>

              <button
                onClick={() => navigate("/register")}
                className="text-left text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
              >
                Create Account
              </button>

              <button
                onClick={() => navigate("/login")}
                className="text-left text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
              >
                Login
              </button>
            </div>
          </div>

          {/* Job Seekers */}
          <div>
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-white">
              For Job Seekers
            </h3>

            <div className="flex flex-col gap-3 text-sm">
              <button
                onClick={() => navigate("/jobs")}
                className="text-left text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
              >
                Find Jobs
              </button>

              <button
                onClick={() => navigate("/candidate/dashboard")}
                className="text-left text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
              >
                My Applications
              </button>

              <button
                onClick={() => navigate("/saved-jobs")}
                className="text-left text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
              >
                Saved Jobs
              </button>
            </div>
          </div>

          {/* Employers */}
          <div>
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-white">
              For Employers
            </h3>

            <div className="flex flex-col gap-3 text-sm">
              <button
                onClick={() => navigate("/employer/dashboard")}
                className="text-left text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
              >
                Employer Dashboard
              </button>

              <button
                onClick={() => navigate("/register")}
                className="text-left text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
              >
                Post a Job
              </button>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mx-auto mt-12 max-w-7xl border-t border-slate-800 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-slate-500 sm:text-sm">
              © {new Date().getFullYear()} HireHub. All rights reserved.
            </p>

            <p className="text-xs font-medium text-slate-500 sm:text-sm">
              Built to connect talent with opportunity.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
