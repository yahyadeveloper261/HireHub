export default function UserFilters({
  search,
  setSearch,
  role,
  setRole,
  status,
  setStatus,
}) {
  return (
    <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
      <input
        type="text"
        placeholder="Search name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="rounded-lg border px-4 py-3 outline-none focus:border-purple-500"
      />

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="rounded-lg border px-4 py-3 outline-none focus:border-purple-500"
      >
        <option value="">All Roles</option>
        <option value="candidate">Candidate</option>
        <option value="employer">Employer</option>
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-lg border px-4 py-3 outline-none focus:border-purple-500"
      >
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="blocked">Blocked</option>
      </select>
    </div>
  );
}
