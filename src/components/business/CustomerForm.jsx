import { useState } from "react";

export function CustomerForm({ customer, onSubmit, onCancel }) {
  function createInitialForm(customer) {
    return {
      name: customer?.name ?? "",
      contact: customer?.contact ?? "",
      email: customer?.email ?? "",
      status: customer?.status ?? "active",
    };
  }

  const [form, setForm] = useState(() => createInitialForm(customer));

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.contact.trim() || !form.email.trim()) {
      return;
    }

    onSubmit({
      ...(customer ?? {}),
      ...form,
      name: form.name.trim(),
      contact: form.contact.trim(),
      email: form.email.trim(),
    });

    setForm(createInitialForm(customer));
  }

  return (
    <form className="customer-form" onSubmit={handleSubmit}>
      <div className="customer-form__header">
        <div>
          <h2>{customer ? "Edit Customer" : "Add Customer"}</h2>

          <p>Add a new customer to your business.</p>
        </div>

        <button
          type="button"
          className="customer-form__close"
          onClick={onCancel}
          aria-label="Close form"
        >
          ×
        </button>
      </div>

      <div className="customer-form__fields">
        <div className="customer-form__field">
          <label htmlFor="customer-name">Company name</label>

          <input
            id="customer-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Acme Corporation"
            required
          />
        </div>

        <div className="customer-form__field">
          <label htmlFor="customer-contact">Contact person</label>

          <input
            id="customer-contact"
            name="contact"
            type="text"
            value={form.contact}
            onChange={handleChange}
            placeholder="John Smith"
            required
          />
        </div>

        <div className="customer-form__field">
          <label htmlFor="customer-email">Email</label>

          <input
            id="customer-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="john@example.com"
            required
          />
        </div>

        <div className="customer-form__field">
          <label htmlFor="customer-status">Status</label>

          <select
            id="customer-status"
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="customer-form__actions">
        <button
          type="button"
          className="customer-form__cancel"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button type="submit" className="customer-form__submit">
          {customer ? "Save Changes" : "Add Customer"}
        </button>
      </div>
    </form>
  );
}
