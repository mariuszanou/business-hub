import { Sidebar } from "../components/layout/Sidebar.jsx";
import { Header } from "../components/layout/Header.jsx";

export function AppLayout({ activePage, onNavigate, children }) {
  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />

      <div className="app-layout__content">
        <Header activePage={activePage} />

        <main className="app-layout__main">{children}</main>
      </div>
    </div>
  );
}
