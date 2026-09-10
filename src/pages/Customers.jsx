import { useState } from "react";

import { customers } from "../data/customers.js";

import { CustomerCard } from "../components/business/CustomerCard.jsx";
import { CustomerForm } from "../components/business/CustomerForm.jsx";

import { Modal } from "../../../pureui-react/src/components/Modal/Modal.jsx";

export function Customers() {
  const [customerList, setCustomerList] = useState(customers);

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("all");

  const [isFormOpen, setIsFormOpen] = useState(false);

  const [editingCustomer, setEditingCustomer] = useState(null);

  const [deletingCustomer, setDeletingCustomer] = useState(null);

  const filteredCustomers = customerList.filter((customer) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      customer.name.toLowerCase().includes(search) ||
      customer.contact.toLowerCase().includes(search) ||
      customer.email.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "all" || customer.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  function handleAddCustomer(customer) {
    const newCustomer = {
      ...customer,
      id: Date.now(),
    };

    setCustomerList((current) => [...current, newCustomer]);

    setIsFormOpen(false);
  }

  function handleEditCustomer(updatedCustomer) {
    setCustomerList((current) =>
      current.map((customer) =>
        customer.id === updatedCustomer.id ? updatedCustomer : customer,
      ),
    );

    setEditingCustomer(null);
  }

  function handleDeleteCustomer() {
    if (!deletingCustomer) {
      return;
    }

    setCustomerList((current) =>
      current.filter((customer) => customer.id !== deletingCustomer.id),
    );

    setDeletingCustomer(null);
  }

  return (
    <section className="customers">
      <div className="customers__intro">
        <div>
          <h1>Customers</h1>

          <p>Manage your customers and client relationships.</p>
        </div>

        <button
          type="button"
          className="customers__add-button"
          onClick={() => setIsFormOpen(true)}
        >
          + Add Customer
        </button>
      </div>

      <div className="customers__filters">
        <div className="customers__search">
          <label htmlFor="customer-search">Search customers</label>

          <input
            id="customer-search"
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by name, contact, or email..."
          />
        </div>

        <div className="customers__status-filter">
          <label htmlFor="customer-status">Status</label>

          <select
            id="customer-status"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="customers__summary">
        <strong>{filteredCustomers.length}</strong>

        <span>{filteredCustomers.length === 1 ? "customer" : "customers"}</span>
      </div>

      {filteredCustomers.length > 0 ? (
        <div className="customers__list">
          {filteredCustomers.map((customer) => (
            <CustomerCard
              key={customer.id}
              customer={customer}
              onEdit={setEditingCustomer}
              onDelete={setDeletingCustomer}
            />
          ))}
        </div>
      ) : (
        <div className="customers__empty">
          <h2>No customers found</h2>

          <p>Try adjusting your search or status filter.</p>
        </div>
      )}

      {/* {isFormOpen && (
        <div
          className="customer-form__backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsFormOpen(false);
            }
          }}
        >
          <CustomerForm
            onSubmit={handleAddCustomer}
            onCancel={() => setIsFormOpen(false)}
          />
        </div>
      )} */}

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="Add Customer"
        description="Add a new customer to your business."
      >
        <CustomerForm
          onSubmit={handleAddCustomer}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>

      {/* {editingCustomer && (
        <div
          className="customer-form__backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setEditingCustomer(null);
            }
          }}
        >
          <CustomerForm
            customer={editingCustomer}
            onSubmit={handleEditCustomer}
            onCancel={() => setEditingCustomer(null)}
          />
        </div>
      )} */}

      <Modal
        isOpen={Boolean(editingCustomer)}
        onClose={() => setEditingCustomer(null)}
        title="Edit Customer"
        description="Update the customer's information."
      >
        {editingCustomer && (
          <CustomerForm
            customer={editingCustomer}
            onSubmit={handleEditCustomer}
            onCancel={() => setEditingCustomer(null)}
          />
        )}
      </Modal>

      {/* {deletingCustomer && (
        <div
          className="customer-form__backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setDeletingCustomer(null);
            }
          }}
        >
          <div className="delete-confirmation">
            <div className="delete-confirmation__header">
              <h2>Delete Customer?</h2>

              <button
                type="button"
                className="customer-form__close"
                onClick={() => setDeletingCustomer(null)}
                aria-label="Close confirmation"
              >
                ×
              </button>
            </div>

            <p>
              Are you sure you want to delete{" "}
              <strong>{deletingCustomer.name}</strong>?
            </p>

            <p>This action cannot be undone.</p>

            <div className="delete-confirmation__actions">
              <button
                type="button"
                className="customer-form__cancel"
                onClick={() => setDeletingCustomer(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="delete-confirmation__delete"
                onClick={handleDeleteCustomer}
              >
                Delete Customer
              </button>
            </div>
          </div>
        </div>
      )} */}

      <Modal
        isOpen={Boolean(deletingCustomer)}
        onClose={() => setDeletingCustomer(null)}
        title="Delete Customer?"
        description={
          deletingCustomer
            ? `Are you sure you want to delete ${deletingCustomer.name}? This action cannot be undone.`
            : undefined
        }
        footer={
          <>
            <button
              type="button"
              className="customer-form__cancel"
              onClick={() => setDeletingCustomer(null)}
            >
              Cancel
            </button>

            <button
              type="button"
              className="delete-confirmation__delete"
              onClick={handleDeleteCustomer}
            >
              Delete Customer
            </button>
          </>
        }
      >
        <p>
          This will permanently remove the customer from the current customer
          list.
        </p>
      </Modal>
    </section>
  );
}
