import { useState } from "react";

import { projects } from "../data/projects";
import { customers } from "../data/customers";
import { ProjectCard } from "../components/business/ProjectCard";

export function Projects() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredProjects = projects.filter((project) => {
    const customer = customers.find(
      (customer) => customer.id === project.customerId,
    );

    const searchValue = searchTerm.toLowerCase();

    const matchesSearch =
      project.name.toLowerCase().includes(searchValue) ||
      customer?.name.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "all" || project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <section className="projects-page">
      <div className="projects-page__header">
        <div>
          <h1>Projects</h1>
          <p>Manage active and completed projects.</p>
        </div>
      </div>

      <div className="projects-page__filters">
        <input
          type="search"
          placeholder="Search projects..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="review">Review</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="projects-page__grid">
          {filteredProjects.map((project) => {
            const customer = customers.find(
              (customer) => customer.id === project.customerId,
            );

            return (
              <ProjectCard
                key={project.id}
                project={project}
                customer={customer}
              />
            );
          })}
        </div>
      ) : (
        <div className="projects-page__empty">
          <h2>No projects found</h2>
          <p>Try adjusting your search or status filter.</p>
        </div>
      )}
    </section>
  );
}
