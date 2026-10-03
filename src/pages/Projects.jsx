import { useState } from "react";

import { Modal } from "../../../pureui-react/src/components/Modal/Modal.jsx";
import { customers } from "../data/customers";
import { ProjectCard } from "../components/business/ProjectCard";
import { ProjectForm } from "../components/business/ProjectForm";

export function Projects({ projectList, setProjectList, onViewProject }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deletingProject, setDeletingProject] = useState(null);

  const filteredProjects = projectList.filter((project) => {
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

  function handleAddProject(project) {
    const newProject = {
      ...project,
      id: Date.now(),
    };

    setProjectList((current) => [...current, newProject]);

    setIsFormOpen(false);
  }

  function handleEditProject(project) {
    setEditingProject(project);
    setIsFormOpen(true);
  }

  function handleDeleteProject(project) {
    setDeletingProject(project);
  }

  function confirmDeleteProject() {
    setProjectList((current) =>
      current.filter((project) => project.id !== deletingProject.id),
    );

    setDeletingProject(null);
  }

  function handleUpdateProject(updatedProject) {
    setProjectList((current) =>
      current.map((project) =>
        project.id === editingProject.id
          ? {
              ...updatedProject,
              id: editingProject.id,
            }
          : project,
      ),
    );

    setEditingProject(null);
    setIsFormOpen(false);
  }

  return (
    <section className="projects-page">
      <div className="projects-page__header">
        <div>
          <h1>Projects</h1>
          <p>Manage active and completed projects.</p>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-primary btn-md"
        onClick={() => setIsFormOpen(true)}
      >
        Add Project
      </button>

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
                onEdit={handleEditProject}
                onDelete={handleDeleteProject}
                onView={onViewProject}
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

      <Modal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingProject(null);
        }}
        title={editingProject ? "Edit Project" : "Add Project"}
        description={
          editingProject
            ? "Update the project details."
            : "Create a new project for your business."
        }
      >
        <ProjectForm
          key={editingProject ? editingProject.id : "add-project"}
          project={editingProject}
          customers={customers}
          onSubmit={editingProject ? handleUpdateProject : handleAddProject}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingProject(null);
          }}
        />
      </Modal>

      <Modal
        isOpen={Boolean(deletingProject)}
        onClose={() => setDeletingProject(null)}
        title="Delete Project"
        description="This action cannot be undone."
      >
        <div className="delete-confirmation">
          <p>
            Are you sure you want to delete{" "}
            <strong>{deletingProject?.name}</strong>?
          </p>

          <div className="delete-confirmation__actions">
            <button
              type="button"
              className="btn btn-secondary btn-md"
              onClick={() => setDeletingProject(null)}
            >
              Cancel
            </button>

            <button
              type="button"
              className="btn btn-danger-solid btn-md"
              onClick={confirmDeleteProject}
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
