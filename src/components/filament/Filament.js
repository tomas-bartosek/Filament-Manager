import { Pencil, Trash2 } from "lucide-react";
import FilamentSpool from "./FilamentSpool";

function Filament({ filament, onEdit, onDelete }) {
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
    <article className="filament-card">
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

        <div className="filament-actions">
          <button
            className="filament-action-button"
            onClick={() => onEdit(filament)}
            title="Upravit"
            aria-label="Upravit filament"
          >
            <Pencil size={16} />
          </button>

          <button
            className="filament-action-button delete"
            onClick={() => onDelete(filament.id)}
            title="Smazat"
            aria-label="Smazat filament"
          >
            <Trash2 size={16} />
          </button>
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

export default Filament;