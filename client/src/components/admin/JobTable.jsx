export default function JobTable({ jobs, onDelete, onStatusChange }) {
  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
      <table className="w-full text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4">Job Title</th>
            <th className="p-4">Employer</th>
            <th className="p-4">Location</th>
            <th className="p-4">Status</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {jobs.length === 0 ? (
            <tr>
              <td colSpan="5" className="p-6 text-center text-gray-500">
                No jobs found
              </td>
            </tr>
          ) : (
            jobs.map((job) => (
              <tr key={job._id} className="border-t">
                <td className="p-4">{job.title}</td>

                <td className="p-4">{job.employerId?.name || "Unknown"}</td>

                <td className="p-4">{job.location}</td>

                <td className="p-4 capitalize">{job.status}</td>

                <td className="flex gap-2 p-4">
                  <button
                    onClick={() =>
                      onStatusChange(
                        job._id,
                        job.status === "open" ? "closed" : "open",
                      )
                    }
                    className="rounded-lg bg-yellow-500 px-3 py-2 text-white"
                  >
                    {job.status === "open" ? "Close" : "Open"}
                  </button>

                  <button
                    onClick={() => onDelete(job._id)}
                    className="rounded-lg bg-red-600 px-3 py-2 text-white"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
