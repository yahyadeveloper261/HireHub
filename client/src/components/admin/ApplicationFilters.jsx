export default function ApplicationFilters({
  search,
  setSearch,
  status,
  setStatus,
}) {
  return (
    <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
      <input
        type="text"
        placeholder="Search candidate or job title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="rounded-lg border px-4 py-3 outline-none focus:border-purple-500"
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-lg border px-4 py-3 outline-none focus:border-purple-500"
      >
        <option value="">All Applications</option>
        <option value="pending">Pending</option>
        <option value="confirmed">Confirmed</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>
    </div>
  );
}
