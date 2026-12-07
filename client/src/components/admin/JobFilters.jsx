export default function JobFilters({ search, setSearch, status, setStatus }) {
  return (
    <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
      <input
        type="text"
        placeholder="Search job title or location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="rounded-lg border px-4 py-3 outline-none focus:border-purple-500"
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-lg border px-4 py-3 outline-none focus:border-purple-500"
      >
        <option value="">All Jobs</option>
        <option value="open">Open</option>
        <option value="closed">Closed</option>
      </select>
    </div>
  );
}
