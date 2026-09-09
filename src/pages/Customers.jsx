import { useState } from "react";

import { customers } from "../data/customers.js";

import { CustomerCard } from "../components/business/CustomerCard.jsx";
import { CustomerForm } from "../components/business/CustomerForm.jsx";

export function Customers() {
  const [customerList, setCustomerList] = useState(customers);

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("all");

  const [isFormOpen, setIsFormOpen] = useState(false);

  const [editingCustomer, setEditingCustomer] = useState(null);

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
            />
          ))}
        </div>
      ) : (
        <div className="customers__empty">
          <h2>No customers found</h2>

          <p>Try adjusting your search or status filter.</p>
        </div>
      )}

      {isFormOpen && (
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
      )}

      {editingCustomer && (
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
      )}
    </section>
  );
}
