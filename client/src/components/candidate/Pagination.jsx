export default function Pagination({
  page,
  totalPages,
  applicationsLength,
  totalApplications,
  onPageChange,
}) {
  return (
    <div className="px-5 sm:px-7 py-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-sm text-slate-500">
        Showing{" "}
        <span className="font-semibold text-slate-800">
          {applicationsLength}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-slate-800">
          {totalApplications}
        </span>{" "}
        applications
      </p>

      <div className="flex items-center gap-4">
        <button
          onClick={() => onPageChange((prev) => prev - 1)}
          disabled={page === 1}
          className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          ← Previous
        </button>

        <span className="text-sm text-slate-600 whitespace-nowrap">
          Page <strong className="text-slate-900">{page}</strong> of{" "}
          <strong className="text-slate-900">{totalPages}</strong>
        </span>

        <button
          onClick={() => onPageChange((prev) => prev + 1)}
          disabled={page >= totalPages}
          className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
