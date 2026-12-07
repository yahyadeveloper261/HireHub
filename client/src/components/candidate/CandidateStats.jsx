export default function CandidateStats({
  totalApplications,
  currentPageApplications,
  totalPages,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-500">
            Total Applications
          </p>

          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
            <span>▤</span>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-slate-900 mt-5">
          {totalApplications}
        </h2>

        <p className="text-xs text-slate-400 mt-2">All matching applications</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-500">Current Page</p>

          <div className="w-11 h-11 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center text-xl">
            <span>▣</span>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-slate-900 mt-5">
          {currentPageApplications}
        </h2>

        <p className="text-xs text-slate-400 mt-2">Applications on this page</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-500">Total Pages</p>

          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl">
            <span>▦</span>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-slate-900 mt-5">{totalPages}</h2>

        <p className="text-xs text-slate-400 mt-2">Pages available</p>
      </div>
    </div>
  );
}
