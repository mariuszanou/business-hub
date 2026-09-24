export function ProjectDetails({ project, customer, onBack }) {
  if (!project) {
    return (
      <section className="project-details-page">
        <h1>Project Not Found</h1>

        <p>The project you're looking for could not be found.</p>

        <button type="button" onClick={onBack}>
          Back to Projects
        </button>
      </section>
    );
  }

  return (
    <section className="project-details-page">
      <div className="project-details-page__header">
        <div>
          <button type="button" onClick={onBack}>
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

          <p>Tasks associated with this project will appear here.</p>
        </article>
      </div>
    </section>
  );
}
