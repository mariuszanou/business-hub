export function Header() {
  return (
    <header className="header">
      <div className="header__content">
        <div>
          <p className="header__eyebrow">Business Overview</p>

          <h2 className="header__title">Dashboard</h2>
        </div>

        <div className="header__actions">
          <button
            type="button"
            className="header__notification"
            aria-label="Notifications"
          >
            🔔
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
