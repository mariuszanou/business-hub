import { useState } from "react";

import { AppLayout } from "./AppLayout.jsx";

import { Dashboard } from "../pages/Dashboard.jsx";
import { Customers } from "../pages/Customers.jsx";
import { Projects } from "../pages/Projects.jsx";
import { Tasks } from "../pages/Tasks.jsx";
import { Reports } from "../pages/Reports.jsx";
import { Settings } from "../pages/Settings.jsx";

export function App() {
  const [activePage, setActivePage] = useState("dashboard");

  function renderPage() {
    switch (activePage) {
      case "customers":
        return <Customers />;

      case "projects":
        return <Projects />;

      case "tasks":
        return <Tasks />;

      case "reports":
        return <Reports />;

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
