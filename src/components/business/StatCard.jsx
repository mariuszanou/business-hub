export function StatCard({ label, value, description }) {
  return (
    <article className="stat-card">
      <p className="stat-card__label">{label}</p>

      <p className="stat-card__value">{value}</p>

      {description && <p className="stat-card__description">{description}</p>}
    </article>
  );
}
