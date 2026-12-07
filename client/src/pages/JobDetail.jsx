import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getJob } from "../services/jobsApi";

export default function JobDetail() {
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const jobdetail = await getJob(id);
        setJob(jobdetail.job);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600"></div>
          <p className="font-medium text-slate-600">Loading job details...</p>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
          <div className="mb-4 text-5xl">🔍</div>
          <h2 className="mb-2 text-2xl font-bold text-slate-800">
            Job Not Found
          </h2>
          <p className="mb-6 text-slate-500">
            Sorry, this job may have been removed or is no longer available.
          </p>
          <button
            onClick={() => navigate("/jobs")}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Browse Jobs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        {/* Back Button */}
        <button
          onClick={() => navigate("/jobs")}
          className="mb-6 flex items-center gap-2 font-medium text-slate-600 transition hover:text-blue-600"
        >
          <span className="text-xl">←</span>
          Back to Jobs
        </button>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Header */}
          <div className="border-b border-slate-100 p-5 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                {job.type}
              </span>

              <span
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  job.status === "open"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {job.status}
              </span>
            </div>

            <h1 className="mb-3 break-words text-2xl font-bold leading-tight text-slate-800 sm:text-3xl md:text-4xl">
              {job.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 sm:text-base">
              <p className="flex items-center gap-2">
                <span>📍</span>
                {job.location}
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-3">
            {/* Left Section */}
            <div className="space-y-8 lg:col-span-2">
              {/* Description */}
              <section>
                <h2 className="mb-4 text-xl font-bold text-slate-800">
                  Job Description
                </h2>

                <p className="whitespace-pre-line break-words text-sm leading-8 text-slate-600 sm:text-base">
                  {job.description}
                </p>
              </section>

              {/* Skills */}
              <section>
                <h2 className="mb-4 text-xl font-bold text-slate-800">
                  Required Skills
                </h2>

                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Section */}
            <div className="space-y-5">
              {/* Salary Card */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h2 className="mb-3 font-semibold text-slate-700">
                  Salary Range
                </h2>

                <p className="break-words text-xl font-bold text-blue-600 sm:text-2xl">
                  Rs. {job.salaryMin.toLocaleString()} - Rs.{" "}
                  {job.salaryMax.toLocaleString()}
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  Expected salary for this position
                </p>
              </div>

              {/* Apply Card */}
              <div className="rounded-xl border border-slate-200 p-5">
                <h2 className="mb-2 text-lg font-bold text-slate-800">
                  Interested in this job?
                </h2>

                <p className="mb-5 text-sm leading-6 text-slate-500">
                  Submit your application with your resume and cover letter.
                </p>

                <button
                  onClick={() => navigate(`/jobs/${job._id}/apply`)}
                  disabled={job.status !== "open"}
                  className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                >
                  {job.status === "open"
                    ? "Apply Now →"
                    : "Applications Closed"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
