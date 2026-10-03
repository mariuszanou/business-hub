import { useState } from "react";

function createInitialForm(task) {
  return {
    title: task?.title ?? "",
    projectId: task?.projectId ?? "",
    status: task?.status ?? "todo",
    priority: task?.priority ?? "medium",
  };
}

export function TaskForm({ task, projects, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(() => createInitialForm(task));

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    onSubmit({
      ...formData,
      projectId: Number(formData.projectId),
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
          value={formData.title}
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
          value={formData.projectId}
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
          value={formData.status}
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
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="task-form__actions">
        <button
          type="button"
          className="btn btn-secondary btn-md"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button type="submit" className="btn btn-primary btn-md">
          {task ? "Update Task" : "Add Task"}
        </button>
      </div>
    </form>
  );
}
