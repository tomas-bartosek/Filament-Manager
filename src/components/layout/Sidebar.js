
import {
  LayoutDashboard,
  Layers,
  Calculator,
  Settings,
} from "lucide-react";

const navigation = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "filaments", label: "Filamenty", icon: Layers },
  { id: "calculator", label: "Kalkulačka", icon: Calculator },
  { id: "settings", label: "Nastavení", icon: Settings },
];

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Layers size={22} />
        </div>
        <span>Filament Manager</span>
      </div>

      <div className="sidebar-section">
        <span className="sidebar-label">MENU</span>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`nav-item ${
                  activePage === item.id ? "active" : ""
                }`}
                onClick={() => onNavigate(item.id)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-footer">
        <span>Filament Manager</span>
        <span>Version 1.4.0</span>
      </div>
    </aside>
  );
}

export default Sidebar;
