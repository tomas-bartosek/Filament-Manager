
import { Bell, UserRound } from "lucide-react";

const pageInfo = {
  dashboard: {
    title: "Dashboard",
    description: "Přehled tvého filamentového inventáře.",
  },
  filaments: {
    title: "Filamenty",
    description: "Spravuj své filamenty a jejich zásoby.",
  },
  calculator: {
    title: "Kalkulačka",
    description: "Vypočítej spotřebu a cenu tisku.",
  },
  settings: {
    title: "Nastavení",
    description: "Správa aplikace a dat.",
  },
};

function Header({ activePage }) {
  const currentPage = pageInfo[activePage] || pageInfo.dashboard;

  const today = new Intl.DateTimeFormat("cs-CZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <header className="header">
      <div className="header-title">
        <h1>{currentPage.title}</h1>
        <p>{currentPage.description}</p>
      </div>

      <div className="header-actions">
        <span className="header-date">{today}</span>

        <button
          className="header-icon-button"
          aria-label="Oznámení"
          title="Oznámení"
        >
          <Bell size={19} />
        </button>

        <div className="header-avatar" title="Uživatel">
          <UserRound size={19} />
        </div>
      </div>
    </header>
  );
}

export default Header;
