export function Reports({ projectList, taskList }) {
  const totalProjects = projectList.length;
  const totalTasks = taskList.length;

  const completedTasks = taskList.filter(
    (task) => task.status === "completed",
  ).length;

  const inProgressTasks = taskList.filter(
    (task) => task.status === "in-progress",
  ).length;

  const completionRate =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <section className="reports-page">
      <header className="reports-page__header">
        <h1>Reports</h1>
        <p>View business performance and reports.</p>
      </header>

      <div className="reports-page__grid">
        <article className="report-card">
          <h2>Total Projects</h2>
          <p className="report-card__value">{totalProjects}</p>
        </article>

        <article className="report-card">
          <h2>Total Tasks</h2>
          <p className="report-card__value">{totalTasks}</p>
        </article>

        <article className="report-card">
          <h2>Completed Tasks</h2>
          <p className="report-card__value">{completedTasks}</p>
        </article>

        <article className="report-card">
          <h2>In Progress</h2>
          <p className="report-card__value">{inProgressTasks}</p>
        </article>
      </div>

      <div className="report-section">
        <h2>Task Completion</h2>

        <div className="report-progress">
          <div className="report-progress__header">
            <span>Overall completion</span>
            <strong>{completionRate}%</strong>
          </div>

          <div
            className="report-progress__track"
            role="progressbar"
            aria-label="Task completion"
            aria-valuenow={completionRate}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="report-progress__fill"
              style={{ width: `${completionRate}%` }}
            />
          </div>

          <p>
            {completedTasks} of {totalTasks} tasks completed
          </p>
        </div>
      </div>

      <div className="report-section">
        <h2>Tasks by Project</h2>

        <div className="reports-page__project-list">
          {projectList.map((project) => {
            const projectTasks = taskList.filter(
              (task) => task.projectId === project.id,
            );

            const completed = projectTasks.filter(
              (task) => task.status === "completed",
            ).length;

            return (
              <article className="report-project" key={project.id}>
                <div>
                  <h3>{project.name}</h3>
                  <p>
                    {projectTasks.length} tasks · {completed} completed
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
