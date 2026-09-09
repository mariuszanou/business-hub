const activityIcons = {
  task: "task-line",
  customer: "team-line",
  project: "kanban-view",
};

export function ActivityItem({ activity }) {
  const icon = activityIcons[activity.type] ?? "•";

  return (
    <article className="activity-item">
      <div className="activity-item__icon" aria-hidden="true">
        <i className={`ri-${icon}`}></i>
      </div>

      <div className="activity-item__content">
        <h3 className="activity-item__title">{activity.title}</h3>

        <p className="activity-item__description">{activity.description}</p>

        <time className="activity-item__time">{activity.timestamp}</time>
      </div>
    </article>
  );
}
