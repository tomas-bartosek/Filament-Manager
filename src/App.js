import { useState } from "react";
import "./App.css";

import { FilamentProvider, useFilaments } from "./context/FilamentContext";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import Filaments from "./pages/Filaments";
import Calculator from "./pages/Calculator";
import Settings from "./pages/Settings";

function AppContent() {
  const { filaments } = useFilaments();

  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard filaments={filaments} />;

      case "filaments":
        return <Filaments />;

      case "calculator":
        return <Calculator />;

      case "settings":
        return <Settings />;

      default:
        return <div>Stránka nebyla nalezena.</div>;
    }
  };

  return (
    <MainLayout
      activePage={activePage}
      onNavigate={setActivePage}
    >
      {renderPage()}
    </MainLayout>
  );
}

function App() {
  return (
    <FilamentProvider>
      <AppContent />
    </FilamentProvider>
  );
}

export default App;