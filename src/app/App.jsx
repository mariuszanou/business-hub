import { useState } from "react";

import { AppLayout } from "./AppLayout.jsx";

import { Dashboard } from "../pages/Dashboard.jsx";
import { Customers } from "../pages/Customers.jsx";
import { Projects } from "../pages/Projects.jsx";
import { Tasks } from "../pages/Tasks.jsx";
import { Reports } from "../pages/Reports.jsx";
import { Settings } from "../pages/Settings.jsx";

import { projects } from "../data/projects.js";

import { ProjectDetails } from "../pages/ProjectDetails.jsx";
import { customers } from "../data/customers.js";

import { tasks } from "../data/tasks.js";

export function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [projectList, setProjectList] = useState(projects);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [taskList, setTaskList] = useState(tasks);

  function renderPage() {
    switch (activePage) {
      case "customers":
        return <Customers />;

      case "projects":
        return (
          <Projects
            projectList={projectList}
            setProjectList={setProjectList}
            onViewProject={(project) => {
              setSelectedProjectId(project.id);
              setActivePage("project-details");
            }}
          />
        );

      case "tasks":
        return (
          <Tasks
            taskList={taskList}
            setTaskList={setTaskList}
            projectList={projectList}
          />
        );

      case "reports":
        return <Reports projectList={projectList} taskList={taskList} />;

      case "project-details": {
        const selectedProject = projectList.find(
          (project) => project.id === selectedProjectId,
        );

        const customer = customers.find(
          (customer) => customer.id === selectedProject?.customerId,
        );

        return (
          <ProjectDetails
            project={selectedProject}
            customer={customer}
            taskList={taskList}
            onBack={() => {
              setSelectedProjectId(null);
              setActivePage("projects");
            }}
          />
        );
      }

      case "settings":
        return <Settings />;

      case "dashboard":
      default:
        return <Dashboard />;
    }
  }

  return (
    <AppLayout activePage={activePage} onNavigate={setActivePage}>
      {renderPage()}
    </AppLayout>
  );
}
