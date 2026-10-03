export function ProjectDetails({ project, customer, taskList, onBack }) {
  if (!project) {
    return (
      <section className="project-details-page">
        <h1>Project Not Found</h1>

        <p>The project you're looking for could not be found.</p>

        <button
          type="button"
          className="btn btn-secondary btn-md"
          onClick={onBack}
        >
          Back to Projects
        </button>
      </section>
    );
  }

  const relatedTasks = taskList.filter((task) => task.projectId === project.id);

  return (
    <section className="project-details-page">
      <div className="project-details-page__header">
        <div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onBack}
          >
            ← Back to Projects
          </button>

          <h1>{project.name}</h1>
          <p>Project details and information.</p>
        </div>

        <span
          className={`project-details-page__status project-details-page__status--${project.status}`}
        >
          {project.status}
        </span>
      </div>

      <div className="project-details-page__grid">
        <article className="project-details-page__card">
          <h2>Project Overview</h2>

          <div className="project-details-page__info">
            <div>
              <span>Project Name</span>
              <strong>{project.name}</strong>
            </div>

            <div>
              <span>Customer</span>
              <strong>{customer?.name ?? "Unknown customer"}</strong>
            </div>

            <div>
              <span>Status</span>
              <strong>{project.status}</strong>
            </div>

            <div>
              <span>Budget</span>
              <strong>${project.budget.toLocaleString()}</strong>
            </div>
          </div>
        </article>

        <article className="project-details-page__card">
          <h2>Progress</h2>

          <div className="project-details-page__progress">
            <div className="project-details-page__progress-header">
              <span>Completion</span>
              <strong>{project.progress}%</strong>
            </div>

            <div className="project-details-page__progress-track">
              <div
                className="project-details-page__progress-bar"
                style={{
                  width: `${project.progress}%`,
                }}
              />
            </div>
          </div>
        </article>

        <article className="project-details-page__card">
          <h2>Related Tasks</h2>

          {relatedTasks.length > 0 ? (
            <div className="project-details-page__tasks">
              {relatedTasks.map((task) => (
                <div className="project-details-page__task" key={task.id}>
                  <h3>{task.title}</h3>

                  <p>Status: {task.status}</p>

                  <p>Priority: {task.priority}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>No tasks are currently associated with this project.</p>
          )}
        </article>
      </div>
    </section>
  );
}
