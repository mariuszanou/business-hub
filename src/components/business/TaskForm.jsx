import { useState } from "react";

function createInitialForm() {
  return {
    title: "",
    projectId: "",
    status: "todo",
    priority: "medium",
  };
}

export function TaskForm({ projects, onSubmit, onCancel }) {
  const [form, setForm] = useState(createInitialForm);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    onSubmit({
      ...form,
      projectId: Number(form.projectId),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="task-form__field">
        <label htmlFor="task-title">Task Title</label>

        <input
          id="task-title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter task title"
          required
        />
      </div>

      <div className="task-form__field">
        <label htmlFor="task-project">Project</label>

        <select
          id="task-project"
          name="projectId"
          value={form.projectId}
          onChange={handleChange}
          required
        >
          <option value="">Select a project</option>

          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
      </div>

      <div className="task-form__field">
        <label htmlFor="task-status">Status</label>

        <select
          id="task-status"
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="task-form__field">
        <label htmlFor="task-priority">Priority</label>

        <select
          id="task-priority"
          name="priority"
          value={form.priority}
          onChange={handleChange}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="task-form__actions">
        <button type="button" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit">Add Task</button>
      </div>
    </form>
  );
}
