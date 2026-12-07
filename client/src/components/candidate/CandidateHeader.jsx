export default function CandidateHeader({ totalApplications }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-9">
      <div>
        <p className="text-sm font-semibold text-blue-600 mb-2">
          CANDIDATE PORTAL
        </p>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome back! Track your job applications here.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-sm">
        <p className="text-xs text-slate-400">YOUR APPLICATIONS</p>

        <p className="text-xl font-bold text-slate-800 mt-1">
          {totalApplications}{" "}
          <span className="text-sm font-normal text-slate-400">Total</span>
        </p>
      </div>
    </div>
  );
}
