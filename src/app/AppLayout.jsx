import { Sidebar } from "../components/layout/Sidebar.jsx";
import { Header } from "../components/layout/Header.jsx";

export function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="app-layout__content">
        <Header />

        <main className="app-layout__main">{children}</main>
      </div>
    </div>
  );
}
