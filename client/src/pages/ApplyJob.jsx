import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { applyJob } from "../services/jobsApi";

export default function ApplyJob() {
  const [resume, setResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { id } = useParams();
  const navigate = useNavigate();

  const createApply = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Resume validation
    if (!resume) {
      setError("Please upload your resume.");
      return;
    }

    // PDF validation
    if (resume.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return;
    }

    // File size validation (5MB)
    if (resume.size > 5 * 1024 * 1024) {
      setError("Resume size must be less than 5MB.");
      return;
    }

    // Cover letter validation
    if (!coverLetter.trim()) {
      setError("Please write your cover letter.");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append("resume", resume);
      data.append("coverLetter", coverLetter.trim());

      const result = await applyJob(id, data);

      setSuccess(result.message || "Application submitted successfully!");

      setResume(null);
      setCoverLetter("");

      e.target.reset();

      setTimeout(() => {
        navigate("/candidate/dashboard");
      }, 1500);
    } catch (error) {
      setError(error.message || "Failed to submit application.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-6 shadow-lg sm:p-8">
        <h1 className="mb-2 text-2xl font-bold text-gray-800">Apply for Job</h1>

        <p className="mb-6 text-sm text-gray-500">
          Upload your resume and write a cover letter to apply for this job.
        </p>

        {/* Error Message */}
        {error && (
          <div className="mb-4 rounded-lg bg-red-100 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-4 rounded-lg bg-green-100 p-3 text-sm text-green-700">
            {success}
          </div>
        )}

        <form onSubmit={createApply} className="space-y-5">
          {/* Resume */}
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Upload Resume (PDF)
            </label>

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={(e) => {
                setResume(e.target.files[0] || null);
                setError("");
              }}
              className="w-full rounded-lg border border-gray-300 p-3"
              disabled={loading}
            />

            <p className="mt-1 text-xs text-gray-500">
              PDF only, maximum size 5MB.
            </p>

            {resume && (
              <p className="mt-2 text-sm text-blue-600">
                Selected: {resume.name}
              </p>
            )}
          </div>

          {/* Cover Letter */}
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Cover Letter
            </label>

            <textarea
              value={coverLetter}
              onChange={(e) => {
                setCoverLetter(e.target.value);
                setError("");
              }}
              placeholder="Explain why you are suitable for this job..."
              rows="6"
              maxLength={2000}
              disabled={loading}
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
            />

            <p className="mt-1 text-right text-xs text-gray-500">
              {coverLetter.length}/2000 characters
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}
