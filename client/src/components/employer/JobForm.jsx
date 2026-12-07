export default function JobForm({
  form,
  errors,
  editingId,
  submitting,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <div className="mb-8 rounded-xl border bg-white p-6">
      <h2 className="mb-5 text-xl font-bold">
        {editingId ? "Edit Job" : "Create New Job"}
      </h2>

      <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block font-medium">Job Title</label>
          <input
            name="title"
            value={form.title}
            onChange={onChange}
            placeholder="MERN Stack Developer"
            className="w-full rounded-lg border p-3"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-500">{errors.title}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block font-medium">Location</label>
          <input
            name="location"
            value={form.location}
            onChange={onChange}
            placeholder="Lahore"
            className="w-full rounded-lg border p-3"
          />
          {errors.location && (
            <p className="mt-1 text-sm text-red-500">{errors.location}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block font-medium">Minimum Salary</label>
          <input
            name="salaryMin"
            type="number"
            min="0"
            value={form.salaryMin}
            onChange={onChange}
            placeholder="50000"
            className="w-full rounded-lg border p-3"
          />
          {errors.salaryMin && (
            <p className="mt-1 text-sm text-red-500">{errors.salaryMin}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block font-medium">Maximum Salary</label>
          <input
            name="salaryMax"
            type="number"
            min="0"
            value={form.salaryMax}
            onChange={onChange}
            placeholder="100000"
            className="w-full rounded-lg border p-3"
          />
          {errors.salaryMax && (
            <p className="mt-1 text-sm text-red-500">{errors.salaryMax}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block font-medium">Job Type</label>
          <select
            name="type"
            value={form.type}
            onChange={onChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="remote">Remote</option>
            <option value="full-time">Full Time</option>
            <option value="part-time">Part Time</option>
            <option value="internship">Internship</option>
          </select>
          {errors.type && (
            <p className="mt-1 text-sm text-red-500">{errors.type}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block font-medium">Skills</label>
          <input
            name="skills"
            value={form.skills}
            onChange={onChange}
            placeholder="React, Node.js, MongoDB"
            className="w-full rounded-lg border p-3"
          />
          {errors.skills && (
            <p className="mt-1 text-sm text-red-500">{errors.skills}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="mb-1 block font-medium">Job Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={onChange}
            placeholder="Describe the job responsibilities and requirements..."
            rows="5"
            className="w-full rounded-lg border p-3"
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-500">{errors.description}</p>
          )}
        </div>

        <div className="flex flex-wrap gap-3 md:col-span-2">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting
              ? "Please wait..."
              : editingId
                ? "Update Job"
                : "Create Job"}
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border px-5 py-3"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
