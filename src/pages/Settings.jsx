import { useState } from "react";

export function Settings() {
  const [profile, setProfile] = useState({
    name: "Marius",
    email: "marius@example.com",
  });

  const [saved, setSaved] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setProfile((current) => ({
      ...current,
      [name]: value,
    }));

    setSaved(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <section className="settings-page">
      <header className="settings-page__header">
        <h1>Settings</h1>
        <p>Manage your account and application preferences.</p>
      </header>

      <section className="settings-section">
        <div className="settings-section__header">
          <h2>Profile</h2>
          <p>Update your personal information.</p>
        </div>

        <form className="settings-form" onSubmit={handleSubmit}>
          <div className="settings-form__field">
            <label htmlFor="profile-name">Full Name</label>

            <input
              id="profile-name"
              name="name"
              type="text"
              value={profile.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="settings-form__field">
            <label htmlFor="profile-email">Email Address</label>

            <input
              id="profile-email"
              name="email"
              type="email"
              value={profile.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="settings-form__actions">
            <button type="submit" className="btn btn-primary btn-md">
              Save Changes
            </button>

            {saved && (
              <p className="settings-form__success" role="status">
                Changes saved successfully!
              </p>
            )}
          </div>
        </form>
      </section>
    </section>
  );
}
