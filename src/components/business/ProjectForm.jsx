import { useState } from "react";

function createInitialForm(project) {
  return {
    name: project?.name ?? "",
    customerId: project?.customerId ? String(project.customerId) : "",
    status: project?.status ?? "active",
    progress: project?.progress ?? 0,
    budget: project?.budget ?? "",
  };
}

export function ProjectForm({ customers, project, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => createInitialForm(project));

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.customerId || form.budget === "") {
      return;
    }

    onSubmit({
      ...(project ?? {}),
      name: form.name.trim(),
      customerId: Number(form.customerId),
      status: form.status,
      progress: Number(form.progress),
      budget: Number(form.budget),
    });
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div className="project-form__fields">
        <div className="project-form__field">
          <label htmlFor="project-name">Project name</label>

          <input
            id="project-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Website Redesign"
            required
          />
        </div>

        <div className="project-form__field">
          <label htmlFor="project-customer">Customer</label>

          <select
            id="project-customer"
            name="customerId"
            value={form.customerId}
            onChange={handleChange}
            required
          >
            <option value="">Select customer</option>

            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </div>

        <div className="project-form__field">
          <label htmlFor="project-status">Status</label>

          <select
            id="project-status"
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="review">Review</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="project-form__field">
          <label htmlFor="project-progress">Progress (%)</label>

          <input
            id="project-progress"
            name="progress"
            type="number"
            min="0"
            max="100"
            value={form.progress}
            onChange={handleChange}
          />
        </div>

        <div className="project-form__field">
          <label htmlFor="project-budget">Budget ($)</label>

          <input
            id="project-budget"
            name="budget"
            type="number"
            min="0"
            step="0.01"
            value={form.budget}
            onChange={handleChange}
            placeholder="12500"
            required
          />
        </div>
      </div>

      <div className="project-form__actions">
        <button
          type="button"
          className="project-form__cancel"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button type="submit" className="project-form__submit">
          {project ? "Save Changes" : "Add Project"}
        </button>
      </div>
    </form>
  );
}
