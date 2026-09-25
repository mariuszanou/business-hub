import { useState } from "react";

import { Modal } from "../../../pureui-react/src/components/Modal/Modal.jsx";
import { TaskForm } from "../components/business/TaskForm";

export function Tasks({ taskList, setTaskList, projectList }) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  function handleAddTask(task) {
    const newTask = {
      ...task,
      id: Date.now(),
    };

    setTaskList((current) => [...current, newTask]);

    setIsFormOpen(false);
  }

  return (
    <section className="tasks-page">
      <div className="tasks-page__header">
        <div>
          <h1>Tasks</h1>
          <p>Track tasks and project work.</p>
        </div>
      </div>

      <button type="button" onClick={() => setIsFormOpen(true)}>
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
              </div>
            </article>
          );
        })}
      </div>

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="Add Task"
        description="Create a task and assign it to a project."
      >
        <TaskForm
          key={isFormOpen ? "task-form-open" : "task-form-closed"}
          projects={projectList}
          onSubmit={handleAddTask}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>
    </section>
  );
}
