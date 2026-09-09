import { customers } from "../data/customers.js";
import { projects } from "../data/projects.js";
import { tasks } from "../data/tasks.js";

import { StatCard } from "../components/business/StatCard.jsx";
import { ProjectCard } from "../components/business/ProjectCard.jsx";

import { activities } from "../data/activity.js";

import { ActivityItem } from "../components/business/ActivityItem.jsx";

export function Dashboard() {
  const activeCustomers = customers.filter(
    (customer) => customer.status === "active",
  );

  const activeProjects = projects.filter(
    (project) => project.status === "active",
  );

  const openTasks = tasks.filter((task) => task.status !== "completed");

  const totalRevenue = projects.reduce(
    (total, project) => total + project.budget,
    0,
  );

  const recentProjects = projects.slice(0, 4);

  const recentActivity = activities.slice(0, 5);

  return (
    <section className="dashboard">
      <div className="dashboard__intro">
        <h1>Dashboard</h1>

        <p>Welcome back. Here's what's happening with your business.</p>
      </div>

      <div className="dashboard__stats">
        <StatCard
          label="Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          description="Total project value"
        />

        <StatCard
          label="Customers"
          value={activeCustomers.length}
          description="Active customers"
        />

        <StatCard
          label="Projects"
          value={activeProjects.length}
          description="Active projects"
        />

        <StatCard
          label="Tasks"
          value={openTasks.length}
          description="Open tasks"
        />
      </div>

      <div className="dashboard__columns">
        <section className="dashboard__section">
          <div className="dashboard__section-header">
            <div>
              <h2>Recent Projects</h2>

              <p>An overview of your latest projects.</p>
            </div>
          </div>

          <div className="dashboard__projects">
            {recentProjects.map((project) => {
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
        </section>

        <section className="dashboard__section">
          <div className="dashboard__section-header">
            <div>
              <h2>Recent Activity</h2>

              <p>Latest updates across your business.</p>
            </div>
          </div>

          <div className="dashboard__activity">
            {recentActivity.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
