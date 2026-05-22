import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import Permis from "./pages/Permis";
import SitesMiniers from "./pages/SitesMiniers";
import Cartographie from "./pages/Cartographie";
import Rapports from "./pages/Rapports";
import Utilisateurs from "./pages/Utilisateurs";
import "./index.css";

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const pages = {
    dashboard: <Dashboard />,
    permis: <Permis />,
    sites: <SitesMiniers />,
    cartographie: <Cartographie />,
    rapports: <Rapports />,
    utilisateurs: <Utilisateurs />,
  };

  return (
    <div className="app-root">
      <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="app-body">
        <Sidebar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          isOpen={sidebarOpen}
        />
        <main className={`main-content ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
          {pages[currentPage] || <Dashboard />}
        </main>
      </div>
      <Footer />
    </div>
  );
}
