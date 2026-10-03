export function ProjectCard({ project, customer, onEdit, onDelete, onView }) {
  return (
    <article className="project-card">
      <div className="project-card__header">
        <div>
          <h3 className="project-card__title">{project.name}</h3>

          <p className="project-card__customer">
            {customer?.name ?? "Unknown customer"}
          </p>
        </div>

        <span
          className={`project-card__status project-card__status--${project.status}`}
        >
          {project.status}
        </span>
      </div>

      <div className="project-card__progress">
        <div className="project-card__progress-header">
          <span>Progress</span>
          <span>{project.progress}%</span>
        </div>

        <div
          className="project-card__progress-track"
          aria-label={`Project ${project.progress}% complete`}
        >
          <div
            className="project-card__progress-bar"
            style={{
              width: `${project.progress}%`,
            }}
          />
        </div>
      </div>

      <div className="project-card__footer">
        <span>Budget</span>
        <strong>${project.budget.toLocaleString()}</strong>
      </div>

      {(onView || onEdit || onDelete) && (
        <div className="project-card__actions">
          {onView && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onView(project)}
            >
              View Details
            </button>
          )}

          {onEdit && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => onEdit(project)}
            >
              Edit
            </button>
          )}

          {onDelete && (
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(project)}
            >
              Delete
            </button>
          )}
        </div>
      )}
    </article>
  );
}
