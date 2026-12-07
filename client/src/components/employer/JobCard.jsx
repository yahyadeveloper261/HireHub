import ApplicantList from "./ApplicantList";

export default function JobCard({
  job,
  selectedJob,
  applicants,
  applicantLoading,
  onEdit,
  onDelete,
  onToggleStatus,
  onViewApplicants,
  onStatusChange,
}) {
  return (
    <div className="rounded-xl border bg-white p-5">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold">{job.title}</h3>

          <p className="mt-1 text-gray-500">
            {job.location} · {job.type}
          </p>

          <p className="mt-2">
            Salary: {job.salaryMin} - {job.salaryMax}
          </p>
        </div>

        <span
          className={`h-fit rounded-full px-3 py-1 text-sm ${
            job.status === "open"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {job.status}
        </span>
      </div>

      <p className="mt-4 text-gray-600">{job.description}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {job.skills?.map((skill, index) => (
          <span
            key={index}
            className="rounded-md bg-blue-50 px-3 py-1 text-sm text-blue-700"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-t pt-4">
        <button
          onClick={() => onEdit(job)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(job._id)}
          className="rounded-lg bg-red-600 px-4 py-2 text-white"
        >
          Delete
        </button>

        <button
          onClick={() => onToggleStatus(job)}
          className="rounded-lg border px-4 py-2"
        >
          {job.status === "open" ? "Close Job" : "Reopen Job"}
        </button>

        <button
          onClick={() => onViewApplicants(job._id)}
          className="rounded-lg bg-purple-600 px-4 py-2 text-white"
        >
          {selectedJob === job._id ? "Hide Applicants" : "View Applicants"}
        </button>
      </div>

      {selectedJob === job._id && (
        <div className="mt-5 border-t pt-5">
          <h4 className="mb-4 text-lg font-bold">Applicants</h4>

          <ApplicantList
            applicants={applicants}
            loading={applicantLoading}
            onStatusChange={onStatusChange}
          />
        </div>
      )}
    </div>
  );
}
