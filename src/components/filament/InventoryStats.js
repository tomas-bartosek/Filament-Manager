
import {
  Layers,
  Weight,
  Boxes,
  AlertTriangle,
} from "lucide-react";

function InventoryStats({
  totalFilaments,
  totalWeight,
  uniqueMaterials,
  lowStockFilaments,
}) {
  const stats = [
    {
      label: "Celkem filamentů",
      value: totalFilaments,
      description: "Cívek v inventáři",
      icon: Layers,
      color: "#9565E8",
    },
    {
      label: "Celková zásoba",
      value: `${(totalWeight / 1000).toFixed(2)} kg`,
      description: "Zbývající hmotnost",
      icon: Weight,
      color: "#55A6D8",
    },
    {
      label: "Materiály",
      value: uniqueMaterials,
      description: "Různé typy materiálů",
      icon: Boxes,
      color: "#53B88B",
    },
    {
      label: "Nízké zásoby",
      value: lowStockFilaments,
      description: "Pod 25 % kapacity",
      icon: AlertTriangle,
      color: "#E5AD61",
    },
  ];

  return (
    <div className="inventory-stats">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div className="inventory-stat-card" key={stat.label}>
            <div className="inventory-stat-top">
              <span>{stat.label}</span>

              <div
                className="inventory-stat-icon"
                style={{ color: stat.color }}
              >
                <Icon size={20} />
              </div>
            </div>

            <strong>{stat.value}</strong>

            <small>{stat.description}</small>
          </div>
        );
      })}
    </div>
  );
}

export default InventoryStats;
