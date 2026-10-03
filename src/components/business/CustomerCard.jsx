export function CustomerCard({ customer, onEdit, onDelete }) {
  return (
    <article className="customer-card">
      <div className="customer-card__avatar">{customer.name.charAt(0)}</div>

      <div className="customer-card__content">
        <div className="customer-card__header">
          <div>
            <h3 className="customer-card__name">{customer.name}</h3>

            <p className="customer-card__contact">{customer.contact}</p>
          </div>

          <span
            className={`customer-card__status customer-card__status--${customer.status}`}
          >
            {customer.status}
          </span>
        </div>

        <a className="customer-card__email" href={`mailto:${customer.email}`}>
          {customer.email}
        </a>

        <div className="customer-card__actions">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onEdit(customer)}
          >
            Edit
          </button>

          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(customer)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
