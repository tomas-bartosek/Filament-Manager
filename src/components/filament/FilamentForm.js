
import { useState } from "react";
import { X } from "lucide-react";

function FilamentForm({ onClose, onSave, initialData = null }) {
  const [formData, setFormData] = useState(
    initialData || {
      name: "",
      brand: "",
      material: "PLA",
      color: {
        name: "Purple",
        hex: "#8054C7",
      },
      initialWeight: 1000,
      remainingWeight: 1000,
      price: "",
    }
  );

  const isEditing = Boolean(initialData);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleColorChange = (event) => {
    const hex = event.target.value;

    setFormData((current) => ({
      ...current,
      color: {
        ...current.color,
        name: "Vlastní barva",
        hex,
      },
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave({
      ...formData,
      initialWeight: Number(formData.initialWeight),
      remainingWeight: Number(formData.remainingWeight),
      price: Number(formData.price),
    });
  };

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div
        className="filament-modal"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>
              {isEditing ? "Upravit filament" : "Přidat filament"}
            </h2>
            <p>
              {isEditing
                ? "Uprav informace o vybraném filamentu."
                : "Vyplň informace o nové cívce."}
            </p>
          </div>

          <button
            type="button"
            className="modal-close-button"
            onClick={onClose}
            aria-label="Zavřít"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-form-grid">
            <label className="form-field">
              Název filamentu
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Např. PLA"
                required
              />
            </label>

            <label className="form-field">
              Značka
              <input
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                placeholder="Např. Prusament"
                required
              />
            </label>

            <label className="form-field">
              Materiál
              <select
                name="material"
                value={formData.material}
                onChange={handleChange}
              >
                <option value="PLA">PLA</option>
                <option value="PLA+">PLA+</option>
                <option value="PETG">PETG</option>
                <option value="ABS">ABS</option>
                <option value="ASA">ASA</option>
                <option value="TPU">TPU</option>
                <option value="PVA">PVA</option>
                <option value="Nylon">Nylon</option>
              </select>
            </label>

            <div className="form-field">
              <label htmlFor="filament-color">Barva</label>

              <div className="color-picker-field">
                <input
                  id="filament-color"
                  type="color"
                  value={formData.color.hex}
                  onChange={handleColorChange}
                />

                <span>{formData.color.hex.toUpperCase()}</span>
              </div>
            </div>

            <label className="form-field">
              Počáteční hmotnost (g)
              <input
                type="number"
                name="initialWeight"
                min="1"
                step="1"
                value={formData.initialWeight}
                onChange={handleChange}
                required
              />
            </label>

            <label className="form-field">
              Zbývající hmotnost (g)
              <input
                type="number"
                name="remainingWeight"
                min="0"
                max={formData.initialWeight}
                step="1"
                value={formData.remainingWeight}
                onChange={handleChange}
                required
              />
            </label>

            <label className="form-field">
              Cena (Kč)
              <input
                type="number"
                name="price"
                min="0"
                step="1"
                value={formData.price}
                onChange={handleChange}
                placeholder="Např. 499"
                required
              />
            </label>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Zrušit
            </button>

            <button type="submit" className="primary-button">
              {isEditing ? "Uložit změny" : "Přidat filament"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default FilamentForm;
