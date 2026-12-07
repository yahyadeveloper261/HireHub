import { useEffect, useState, useRef } from "react";

import {
  getMyJobs,
  createJob,
  updateJob,
  deleteJob,
} from "../services/jobsApi";

import {
  getEmployerApplications,
  updateApplicationStatus,
} from "../services/applicatonApi";

import DashboardHeader from "../components/employer/DashboardHeader";
import DashboardStats from "../components/employer/DashboardStats";
import JobForm from "../components/employer/JobForm";
import JobCard from "../components/employer/JobCard";

const initialForm = {
  title: "",
  description: "",
  location: "",
  salaryMin: "",
  salaryMax: "",
  type: "remote",
  skills: "",
};

export default function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);

  // Jobs pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalJobs, setTotalJobs] = useState(0);
  const limit = 6;

  // Overall job statistics
  const [openJobs, setOpenJobs] = useState(0);
  const [closedJobs, setClosedJobs] = useState(0);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState(initialForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [applicantLoading, setApplicantLoading] = useState(false);
  const [totalApplications, setTotalApplications] = useState(0);
  const formRef = useRef(null);

  useEffect(() => {
    if (showForm) {
      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [showForm]);
  // Fetch employer jobs with pagination and overall statistics
  const fetchJobs = async (currentPage = page) => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyJobs(currentPage, limit);

      setJobs(data.jobs || []);
      setTotalPages(data.totalPages || 1);
      setTotalJobs(data.totalJobs || 0);

      // Overall counts from backend, not just current page
      setOpenJobs(data.openJobs || 0);
      setClosedJobs(data.closedJobs || 0);
    } catch (err) {
      console.log("JOBS ERROR:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch total applications
  const fetchApplications = async () => {
    try {
      const data = await getEmployerApplications(1, 10, "", "");

      setTotalApplications(data.totalApplications || 0);
    } catch (err) {
      console.log("APPLICATIONS ERROR:", err);
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchJobs();
    fetchApplications();
  }, []);

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setError("");
  };

  // Open create form
  const handleCreate = () => {
    setForm(initialForm);
    setEditingId(null);
    setErrors({});
    setError("");
    setMessage("");
    setShowForm(true);
  };

  // Open edit form
  const handleEdit = (job) => {
    setForm({
      title: job.title || "",
      description: job.description || "",
      location: job.location || "",
      salaryMin: job.salaryMin ?? "",
      salaryMax: job.salaryMax ?? "",
      type: job.type || "remote",
      skills: job.skills?.join(", ") || "",
    });

    setEditingId(job._id);
    setErrors({});
    setError("");
    setMessage("");
    setShowForm(true);

    setTimeout(() => {
      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // Create or update job
  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});
    setError("");
    setMessage("");
    setSubmitting(true);

    const payload = {
      ...form,
      salaryMin: Number(form.salaryMin),
      salaryMax: Number(form.salaryMax),
      skills: form.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        await updateJob(editingId, payload);
        setMessage("Job updated successfully");
      } else {
        await createJob(payload);
        setMessage("Job created successfully");
      }

      setForm(initialForm);
      setEditingId(null);
      setShowForm(false);
      setErrors({});

      if (!editingId) {
        setPage(1);
        await fetchJobs(1);
      } else {
        await fetchJobs(page);
      }
    } catch (err) {
      if (err.errors?.length > 0) {
        const fieldErrors = {};

        err.errors.forEach((item) => {
          fieldErrors[item.field] = item.message;
        });

        setErrors(fieldErrors);
      } else {
        setError(err.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Delete job
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) {
      return;
    }

    try {
      setError("");
      setMessage("");

      await deleteJob(id);

      setMessage("Job deleted successfully");

      if (selectedJob === id) {
        setSelectedJob(null);
        setApplicants([]);
      }

      const remainingJobs = jobs.length - 1;

      if (remainingJobs === 0 && page > 1) {
        const newPage = page - 1;
        setPage(newPage);
        await fetchJobs(newPage);
      } else {
        await fetchJobs(page);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  // Close or reopen job
  const handleToggleStatus = async (job) => {
    try {
      setError("");
      setMessage("");

      const payload = {
        title: job.title,
        description: job.description,
        location: job.location,
        salaryMin: job.salaryMin,
        salaryMax: job.salaryMax,
        type: job.type,
        skills: job.skills,
        status: job.status === "open" ? "closed" : "open",
      };

      await updateJob(job._id, payload);

      setMessage("Job status updated successfully");
      await fetchJobs(page);
    } catch (err) {
      setError(err.message);
    }
  };

  // Get applicants for selected job
  const handleViewApplicants = async (jobId) => {
    if (selectedJob === jobId) {
      setSelectedJob(null);
      setApplicants([]);
      return;
    }

    try {
      setSelectedJob(jobId);
      setApplicantLoading(true);
      setError("");

      const data = await getEmployerApplications(1, 50, "", "");

      const filtered = (data.applications || []).filter(
        (item) => item.jobId?._id === jobId,
      );

      setApplicants(filtered);
    } catch (err) {
      setError(err.message);
    } finally {
      setApplicantLoading(false);
    }
  };

  // Update applicant status
  const handleStatusChange = async (applicationId, status) => {
    try {
      setError("");
      setMessage("");

      await updateApplicationStatus(applicationId, status);

      setApplicants((prev) =>
        prev.map((item) =>
          item._id === applicationId ? { ...item, status } : item,
        ),
      );

      setMessage("Applicant status updated successfully");
    } catch (err) {
      setError(err.message);
    }
  };

  // Loading screen
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <DashboardHeader onCreate={handleCreate} />

        {error && (
          <div className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-4 rounded-lg bg-green-100 p-3 text-green-700">
            {message}
          </div>
        )}

        <DashboardStats
          totalJobs={totalJobs}
          openJobs={openJobs}
          closedJobs={closedJobs}
          totalApplications={totalApplications}
        />

        {showForm && (
          <div ref={formRef} className="scroll-mt-24 w-full">
            <JobForm
              form={form}
              errors={errors}
              editingId={editingId}
              submitting={submitting}
              onChange={handleChange}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false);
                setErrors({});
                setError("");
              }}
            />
          </div>
        )}

        <h2 className="mb-5 text-2xl font-bold">My Posted Jobs</h2>

        {jobs.length === 0 ? (
          <div className="rounded-xl border bg-white p-10 text-center">
            <p className="text-gray-500">You have not posted any jobs yet.</p>

            <button
              onClick={handleCreate}
              className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white"
            >
              Post Your First Job
            </button>
          </div>
        ) : (
          <>
            <div className="grid gap-5">
              {jobs.map((job) => (
                <JobCard
                  key={job._id}
                  job={job}
                  selectedJob={selectedJob}
                  applicants={applicants}
                  applicantLoading={applicantLoading}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onToggleStatus={handleToggleStatus}
                  onViewApplicants={handleViewApplicants}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>

            {/* Jobs Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => {
                    const newPage = page - 1;
                    setPage(newPage);
                    fetchJobs(newPage);

                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                  disabled={page === 1}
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
                    fetchJobs(newPage);

                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                  disabled={page === totalPages}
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
