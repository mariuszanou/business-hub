const navigation = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "dashboard-line",
  },
  {
    id: "customers",
    label: "Customers",
    icon: "team-line",
  },
  {
    id: "projects",
    label: "Projects",
    icon: "kanban-view",
  },
  {
    id: "tasks",
    label: "Tasks",
    icon: "task-line",
  },
  {
    id: "reports",
    label: "Reports",
    icon: "file-chart-line",
  },
];

export function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__logo">B</span>

        <span className="sidebar__brand-name">BusinessHub</span>
      </div>

      <nav className="sidebar__nav" aria-label="Main navigation">
        <ul className="sidebar__list">
          {navigation.map((item) => {
            const isActive = activePage === item.id;

            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`sidebar__link ${
                    isActive ? "sidebar__link--active" : ""
                  }`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => onNavigate(item.id)}
                >
                  <span className="sidebar__icon" aria-hidden="true">
                    <i className={`ri-${item.icon}`}></i>
                  </span>

                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sidebar__footer">
        <button
          type="button"
          className={`sidebar__link ${
            activePage === "settings" ? "sidebar__link--active" : ""
          }`}
          aria-current={activePage === "settings" ? "page" : undefined}
          onClick={() => onNavigate("settings")}
        >
          <span className="sidebar__icon" aria-hidden="true">
            <i className="ri-settings-3-line"></i>
          </span>

          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}
