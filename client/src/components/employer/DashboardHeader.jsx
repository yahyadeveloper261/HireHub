export default function DashboardHeader({ onCreate }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Employer Dashboard</h1>
        <p className="mt-1 text-gray-500">Manage your jobs and applicants</p>
      </div>

      <button
        onClick={onCreate}
        className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
      >
        + Post New Job
      </button>
    </div>
  );
}
