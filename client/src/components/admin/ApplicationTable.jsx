export default function ApplicationTable({ applications, onStatusChange }) {
  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
      <table className="w-full text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4">Candidate</th>
            <th className="p-4">Email</th>
            <th className="p-4">Job Title</th>
            <th className="p-4">Location</th>
            <th className="p-4">Status</th>
            <th className="p-4">Change Status</th>
          </tr>
        </thead>

        <tbody>
          {applications.length === 0 ? (
            <tr>
              <td colSpan="6" className="p-6 text-center text-gray-500">
                No applications found
              </td>
            </tr>
          ) : (
            applications.map((application) => (
              <tr key={application._id} className="border-t">
                <td className="p-4">
                  {application.candidateId?.name || "N/A"}
                </td>

                <td className="p-4">
                  {application.candidateId?.email || "N/A"}
                </td>

                <td className="p-4">{application.jobId?.title || "N/A"}</td>

                <td className="p-4">{application.jobId?.location || "N/A"}</td>

                <td className="p-4">
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-blue-700">
                    {application.status}
                  </span>
                </td>

                <td className="p-4">
                  <select
                    value={application.status}
                    onChange={(e) =>
                      onStatusChange(application._id, e.target.value)
                    }
                    className="rounded-lg border border-gray-300 p-2"
                  >
                    <option value="applied">Applied</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="rejected">Rejected</option>
                    <option value="hired">Hired</option>
                  </select>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
