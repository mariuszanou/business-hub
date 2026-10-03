import { useState } from "react";

import { Modal } from "../../../pureui-react/src/components/Modal/Modal.jsx";
import { TaskForm } from "../components/business/TaskForm";

export function Tasks({ taskList, setTaskList, projectList }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  function handleAddTask(task) {
    const newTask = {
      ...task,
      id: Date.now(),
    };

    setTaskList((current) => [...current, newTask]);

    setIsFormOpen(false);
  }

  function handleEditTask(task) {
    setEditingTask(task);
    setIsFormOpen(true);
  }

  function handleUpdateTask(updatedTask) {
    setTaskList((current) =>
      current.map((task) =>
        task.id === editingTask.id
          ? { ...updatedTask, id: editingTask.id }
          : task,
      ),
    );

    setEditingTask(null);
    setIsFormOpen(false);
  }

  function handleDeleteTask(task) {
    setDeletingTask(task);
  }

  function confirmDeleteTask() {
    setTaskList((current) =>
      current.filter((task) => task.id !== deletingTask.id),
    );

    setDeletingTask(null);
  }

  return (
    <section className="tasks-page">
      <div className="tasks-page__header">
        <div>
          <h1>Tasks</h1>
          <p>Track tasks and project work.</p>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-primary btn-md"
        onClick={() => setIsFormOpen(true)}
      >
        Add Task
      </button>

      <div className="tasks-page__grid">
        {taskList.map((task) => {
          const project = projectList.find(
            (project) => project.id === task.projectId,
          );

          return (
            <article className="task-card" key={task.id}>
              <div className="task-card__header">
                <h2 className="task-card__title">{task.title}</h2>

                <span
                  className={`task-card__status task-card__status--${task.status}`}
                >
                  {task.status}
                </span>
              </div>

              <p className="task-card__project">
                {project?.name ?? "Unknown project"}
              </p>

              <div className="task-card__footer">
                <span
                  className={`task-card__priority task-card__priority--${task.priority}`}
                >
                  {task.priority} priority
                </span>

                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => handleEditTask(task)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteTask(task)}
                >
                  Delete
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <Modal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingTask(null);
        }}
        title={editingTask ? "Edit Task" : "Add Task"}
        description={
          editingTask
            ? "Update the task details."
            : "Create a task and assign it to a project."
        }
      >
        <TaskForm
          key={
            isFormOpen
              ? editingTask
                ? `edit-${editingTask.id}`
                : "add-task-open"
              : "task-form-closed"
          }
          task={editingTask}
          projects={projectList}
          onSubmit={editingTask ? handleUpdateTask : handleAddTask}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingTask(null);
          }}
        />
      </Modal>

      <Modal
        isOpen={Boolean(deletingTask)}
        onClose={() => setDeletingTask(null)}
        title="Delete Task?"
        description="Are you sure you want to delete this task?"
      >
        {deletingTask && (
          <div className="task-delete">
            <p>You are about to delete:</p>

            <strong>{deletingTask.title}</strong>

            <p>This action cannot be undone.</p>

            <div className="task-form__actions">
              <button
                type="button"
                className="btn btn-secondary btn-md"
                onClick={() => setDeletingTask(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn btn-danger-solid btn-md"
                onClick={confirmDeleteTask}
              >
                Delete Task
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
