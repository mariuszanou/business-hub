const navigation = [
  {
    label: "Dashboard",
    icon: "⌂",
  },
  {
    label: "Customers",
    icon: "♙",
  },
  {
    label: "Projects",
    icon: "▣",
  },
  {
    label: "Tasks",
    icon: "✓",
  },
  {
    label: "Reports",
    icon: "▤",
  },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__logo">B</span>

        <span className="sidebar__brand-name">BusinessHub</span>
      </div>

      <nav className="sidebar__nav">
        <ul className="sidebar__list">
          {navigation.map((item) => (
            <li key={item.label}>
              <button type="button" className="sidebar__link">
                <span className="sidebar__icon" aria-hidden="true">
                  {item.icon}
                </span>

                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar__footer">
        <button type="button" className="sidebar__link">
          <span className="sidebar__icon" aria-hidden="true">
            ⚙
          </span>

          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}
