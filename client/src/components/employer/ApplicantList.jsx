export default function ApplicantList({ applicants, loading, onStatusChange }) {
  if (loading) {
    return <p>Loading applicants...</p>;
  }

  if (applicants.length === 0) {
    return <p className="text-gray-500">No candidates have applied yet.</p>;
  }

  return (
    <div className="grid gap-4">
      {applicants.map((application) => (
        <div key={application._id} className="rounded-lg border p-4">
          <h5 className="font-semibold">
            {application.candidateId?.name || "Candidate"}
          </h5>

          <p className="text-sm text-gray-500">
            {application.candidateId?.email}
          </p>

          <p className="mt-3 font-medium">Cover Letter</p>
          <p className="mt-1 text-gray-600">{application.coverLetter}</p>

          <a
            href={application.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-blue-600 underline"
          >
            View Resume PDF
          </a>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label className="text-sm">Application Status:</label>

            <select
              value={application.status}
              onChange={(e) => onStatusChange(application._id, e.target.value)}
              className="rounded-lg border p-2"
            >
              <option value="applied" disabled>
                Applied
              </option>
              <option value="shortlisted">Shortlisted</option>
              <option value="rejected">Rejected</option>
              <option value="hired">Hired</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}
