
import Sidebar from "./Sidebar";
import Header from "./Header";

function MainLayout({ activePage, onNavigate, children }) {
  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
      />

      <main className="main-content">
        <Header activePage={activePage} />

        <div className="page-content">
          {children}
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
