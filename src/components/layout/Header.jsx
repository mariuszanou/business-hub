const pageTitles = {
  dashboard: "Dashboard",
  customers: "Customers",
  projects: "Projects",
  tasks: "Tasks",
  reports: "Reports",
  settings: "Settings",
};

export function Header({ activePage }) {
  const title = pageTitles[activePage] ?? "Dashboard";

  return (
    <header className="header">
      <div className="header__content">
        <div>
          <p className="header__eyebrow">Business Overview</p>

          <h2 className="header__title">{title}</h2>
        </div>

        <div className="header__actions">
          <button
            type="button"
            className="header__notification"
            aria-label="Notifications"
          >
            <i className="ri-notification-4-line"></i>
          </button>

          <button type="button" className="header__profile">
            <span className="header__avatar">MZ</span>

            <span className="header__profile-name">Marius</span>
          </button>
        </div>
      </div>
    </header>
  );
}
