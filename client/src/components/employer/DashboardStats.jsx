import { useNavigate } from "react-router-dom";

export default function DashboardStats({
  totalJobs,
  openJobs,
  closedJobs,
  totalApplications,
}) {
  const navigate = useNavigate();

  return (
    <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-xl border bg-white p-6">
        <p className="text-gray-500">Total Jobs</p>
        <h2 className="mt-2 text-3xl font-bold">{totalJobs}</h2>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <p className="text-gray-500">Open Jobs</p>
        <h2 className="mt-2 text-3xl font-bold text-green-600">{openJobs}</h2>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <p className="text-gray-500">Closed Jobs</p>
        <h2 className="mt-2 text-3xl font-bold text-red-600">{closedJobs}</h2>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <p className="text-gray-500">Total Applications</p>

        <h2 className="mt-2 text-3xl font-bold text-purple-600">
          {totalApplications}
        </h2>

        <button
          onClick={() => navigate("/employer/applications")}
          className="mt-4 rounded-lg bg-purple-600 px-4 py-2 text-sm text-white hover:bg-purple-700"
        >
          View All Applications
        </button>
      </div>
    </div>
  );
}
