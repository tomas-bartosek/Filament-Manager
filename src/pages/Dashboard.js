import {
  Layers,
  Weight,
  Palette,
  AlertTriangle,
} from "lucide-react";
import FilamentSpool from "../components/filament/FilamentSpool";

function StatCard({ title, value, description, icon: Icon, warning }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div className={`stat-icon ${warning ? "warning" : ""}`}>
          <Icon size={20} />
        </div>
        <span className="stat-label">{title}</span>
      </div>

      <div className="stat-value">{value}</div>
      <div className="stat-description">{description}</div>
    </div>
  );
}

function RecentFilamentCard({ filament }) {
  const {
    name,
    brand,
    material,
    color,
    initialWeight,
    remainingWeight,
  } = filament;

  const percentage = Math.min(
    100,
    Math.max(0, (remainingWeight / initialWeight) * 100)
  );

  return (
    <article className="filament-card recent-filament-card">
      <div className="filament-card-main">
        <FilamentSpool
          color={color.hex}
          width={76}
          height={65}
        />

        <div className="filament-info">
          <h3>{name}</h3>
          <p>{brand}</p>

          <span className="filament-material">
            {material}
          </span>

          <div className="filament-color-tag">
            <span
              className="filament-color-preview"
              style={{ backgroundColor: color.hex }}
            />

            {color.name}

            <small>{color.hex.toUpperCase()}</small>
          </div>
        </div>
      </div>

      <div className="filament-stock">
        <div className="filament-stock-info">
          <span>Zbývající množství</span>

          <strong>
            {remainingWeight} g
            <small> / {initialWeight} g</small>
          </strong>
        </div>

        <div className="filament-progress">
          <div
            className="filament-progress-bar"
            style={{
              width: `${percentage}%`,
              backgroundColor: color.hex,
            }}
          />
        </div>

        <div className="filament-stock-percentage">
          {Math.round(percentage)} % zbývá
        </div>
      </div>
    </article>
  );
}

function Dashboard({ filaments }) {
  const totalFilaments = filaments.length;
  const totalWeight = filaments.reduce(
    (total, filament) => total + filament.remainingWeight,
    0
  );
  const uniqueMaterials = new Set(
    filaments.map((filament) => filament.material)
  ).size;
  const lowStockFilaments = filaments.filter(
    (filament) =>
      (filament.remainingWeight / filament.initialWeight) * 100 < 25
  ).length;

  const recentFilaments = [...filaments].slice(-5).reverse();

  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <div>
          <h2>Přehled inventáře</h2>
          <p>Vítej ve svém filamentovém inventáři.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          title="CELKEM"
          value={totalFilaments}
          description="Filamentů"
          icon={Layers}
        />

        <StatCard
          title="ZÁSOBA"
          value={`${(totalWeight / 1000).toFixed(1).replace(".", ",")} kg`}
          description="Zbývající hmotnost"
          icon={Weight}
        />

        <StatCard
          title="MATERIÁLY"
          value={uniqueMaterials}
          description="Typy materiálů"
          icon={Palette}
        />

        <StatCard
          title="UPOZORNĚNÍ"
          value={lowStockFilaments}
          description="Docházející filamenty"
          icon={AlertTriangle}
          warning
        />
      </div>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Nedávno přidané filamenty</h2>
            <p>Poslední položky ve tvém inventáři.</p>
          </div>
        </div>

        {recentFilaments.length > 0 ? (
          <div className="recent-filaments-grid">
            {recentFilaments.map((filament) => (
              <RecentFilamentCard key={filament.id} filament={filament} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Layers size={32} />
            <h3>Zatím tu nic není</h3>
            <p>Jakmile přidáš filamenty, zobrazí se zde.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;