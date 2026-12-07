export default function ApplicationCard({ app }) {
  const getStatusStyle = (value) => {
    const styles = {
      applied: "bg-blue-50 text-blue-700 ring-blue-600/20",
      shortlisted: "bg-amber-50 text-amber-700 ring-amber-600/20",
      rejected: "bg-red-50 text-red-700 ring-red-600/20",
      hired: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    };

    return styles[value] || "bg-gray-100 text-gray-700 ring-gray-500/20";
  };

  return (
    <div className="p-5 sm:p-7 hover:bg-slate-50/70 transition">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex gap-4">
          <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center text-lg font-bold">
            {app.jobId?.title?.charAt(0)?.toUpperCase() || "J"}
          </div>

          <div>
            <h3 className="font-bold text-slate-900 text-lg">
              {app.jobId?.title || "Job title unavailable"}
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              {app.jobId?.location || "Location unavailable"}
            </p>
          </div>
        </div>

        <span
          className={`px-3 py-1.5 rounded-full text-xs font-semibold ring-1 capitalize w-fit ${getStatusStyle(app.status)}`}
        >
          {app.status}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Applied Date
          </p>

          <p className="text-sm font-medium text-slate-700 mt-2">
            {new Date(app.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Resume
          </p>

          <div className="mt-2 flex flex-wrap gap-4">
            {app.resumeUrl ? (
              <>
                <a
                  href={app.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                  View Resume PDF ↗
                </a>

                <a
                  href={app.resumeUrl}
                  download
                  className="text-sm font-semibold text-emerald-600 hover:text-emerald-800"
                >
                  Download PDF ↓
                </a>
              </>
            ) : (
              <p className="text-sm text-slate-400">No resume uploaded</p>
            )}
          </div>
        </div>
      </div>

      {app.coverLetter && (
        <div className="mt-6 bg-slate-50 border border-slate-100 rounded-xl p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Cover Letter
          </p>

          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            {app.coverLetter}
          </p>
        </div>
      )}
    </div>
  );
}
