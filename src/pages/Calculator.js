import { useState, useMemo } from "react";
import { Plus, X, Download, Upload } from "lucide-react";
import { useFilaments } from "../context/FilamentContext";
import FilamentSpool from "../components/filament/FilamentSpool";

const initialCalculation = {
  modelWeight: 0,
  printTimeHours: 0,
  printTimeMinutes: 0,
  electricityPrice: 6.5,
  printerPowerWatts: 120,
  markupPercentage: 20,
};

function Calculator() {
  const { filaments } = useFilaments();
  const [selectedFilaments, setSelectedFilaments] = useState([]);
  const [calculation, setCalculation] = useState(initialCalculation);
  const [showImportModal, setShowImportModal] = useState(false);

  const totalModelWeight = useMemo(() => {
    return selectedFilaments.reduce((sum, f) => sum + f.weight, 0);
  }, [selectedFilaments]);

  const results = useMemo(() => {
    if (selectedFilaments.length === 0 || calculation.modelWeight <= 0) {
      return null;
    }

    const printTimeHours = calculation.printTimeHours + calculation.printTimeMinutes / 60;
    const electricityCost = printTimeHours * (calculation.printerPowerWatts / 1000) * calculation.electricityPrice;

    const filamentCosts = selectedFilaments.map((f) => {
      const pricePerGram = f.filament.price / f.filament.initialWeight;
      const cost = pricePerGram * f.weight;
      return { ...f, pricePerGram, cost };
    });

    const totalFilamentCost = filamentCosts.reduce((sum, f) => sum + f.cost, 0);
    const subtotal = totalFilamentCost + electricityCost;
    const markup = subtotal * (calculation.markupPercentage / 100);
    const total = subtotal + markup;

    return {
      filamentCosts,
      totalFilamentCost,
      electricityCost,
      subtotal,
      markup,
      total,
      printTimeHours,
    };
  }, [selectedFilaments, calculation]);

  const handleAddFilament = (filament) => {
    setSelectedFilaments((current) => [...current, { filament, weight: 0 }]);
  };

  const handleRemoveFilament = (index) => {
    setSelectedFilaments((current) => current.filter((_, i) => i !== index));
  };

  const handleWeightChange = (index, weight) => {
    setSelectedFilaments((current) =>
      current.map((item, i) => (i === index ? { ...item, weight: Math.max(0, Number(weight)) } : item))
    );
  };

  const handleCalculationChange = (field, value) => {
    setCalculation((current) => ({ ...current, [field]: value }));
  };

  const handleExport = () => {
    const exportData = {
      selectedFilaments: selectedFilaments.map((f) => ({
        filamentId: f.filament.id,
        weight: f.weight,
      })),
      calculation,
      exportDate: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kalkulacka-export-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (data.selectedFilaments && Array.isArray(data.selectedFilaments)) {
          const imported = data.selectedFilaments
            .map((item) => {
              const filament = filaments.find((f) => f.id === item.filamentId);
              return filament ? { filament, weight: item.weight } : null;
            })
            .filter(Boolean);
          setSelectedFilaments(imported);
        }
        if (data.calculation) {
          setCalculation(data.calculation);
        }
        setShowImportModal(false);
      } catch (error) {
        alert("Chyba při importu: " + error.message);
      }
    };
    reader.readAsText(file);
  };

  if (filaments.length === 0) {
    return (
      <div className="calculator-page">
        <div className="calculator-heading">
          <div>
            <h2>Kalkulačka ceny tisku</h2>
            <p>Vypočítej cenu tisku na základě vybraných filamentů a parametrů.</p>
          </div>
        </div>
        <div className="empty-state">
          <FileJson size={32} />
          <h3>Žádné filamenty v inventáři</h3>
          <p>Přidej filamenty na stránce <strong>Filamenty</strong>, abys mohl používat kalkulačku.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="calculator-page">
      <div className="calculator-heading">
        <div>
          <h2>Kalkulačka ceny tisku</h2>
          <p>Vypočítej cenu tisku na základě vybraných filamentů a parametrů.</p>
        </div>
        <div className="calculator-actions">
          <button className="secondary-button" onClick={handleExport} title="Exportovat nastavení">
            <Download size={16} />
            Export
          </button>
          <button className="secondary-button" onClick={() => setShowImportModal(true)} title="Importovat nastavení">
            <Upload size={16} />
            Import
          </button>
        </div>
      </div>

      <div className="calculator-grid">
        <div className="calculator-left">
          <section className="calculator-section">
            <h3>Vybrané filamenty</h3>
            {selectedFilaments.length === 0 ? (
              <div className="selected-empty">
                <p>Zatím nejsou vybrané žádné filamenty.</p>
                <p className="hint">Klikni na filament v seznamu vpravo pro přidání.</p>
              </div>
            ) : (
              <div className="selected-filaments">
                {selectedFilaments.map((item, index) => (
                  <div key={index} className="selected-filament-item">
                    <div className="selected-filament-info">
                      <FilamentSpool color={item.filament.color.hex} width={36} height={30} />
                      <div>
                        <strong>{item.filament.name}</strong>
                        <span>{item.filament.brand} • {item.filament.material}</span>
                      </div>
                    </div>
                    <div className="selected-filament-input">
                      <label>
                        Váha (g)
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={item.weight}
                          onChange={(e) => handleWeightChange(index, e.target.value)}
                        />
                      </label>
                      <button
                        className="remove-filament-btn"
                        onClick={() => handleRemoveFilament(index)}
                        aria-label="Odebrat filament"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                ))}
                <div className="total-weight">
                  Celková váha modelu: <strong>{totalModelWeight} g</strong>
                </div>
              </div>
            )}
          </section>

          <section className="calculator-section">
            <h3>Parametry tisku</h3>
            <div className="calc-form-grid">
              <label className="calc-field">
                Váha modelu (g)
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={calculation.modelWeight}
                  onChange={(e) => handleCalculationChange("modelWeight", Number(e.target.value) || 0)}
                />
              </label>
              <label className="calc-field">
                Doba tisku - hodiny
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={calculation.printTimeHours}
                  onChange={(e) => handleCalculationChange("printTimeHours", Number(e.target.value) || 0)}
                />
              </label>
              <label className="calc-field">
                Doba tisku - minuty
                <input
                  type="number"
                  min="0"
                  max="59"
                  step="1"
                  value={calculation.printTimeMinutes}
                  onChange={(e) => handleCalculationChange("printTimeMinutes", Number(e.target.value) || 0)}
                />
              </label>
              <label className="calc-field">
                Cena elektřiny (Kč/kWh)
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={calculation.electricityPrice}
                  onChange={(e) => handleCalculationChange("electricityPrice", Number(e.target.value) || 0)}
                />
              </label>
              <label className="calc-field">
                Výkon tiskárny (W)
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={calculation.printerPowerWatts}
                  onChange={(e) => handleCalculationChange("printerPowerWatts", Number(e.target.value) || 0)}
                />
              </label>
              <label className="calc-field">
                Přirážka (%)
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={calculation.markupPercentage}
                  onChange={(e) => handleCalculationChange("markupPercentage", Number(e.target.value) || 0)}
                />
              </label>
            </div>
          </section>
        </div>

        <div className="calculator-right">
          <section className="calculator-section filament-selector">
            <h3>Dostupné filamenty <span className="count">({filaments.length})</span></h3>
            <div className="filament-selector-grid">
              {filaments.map((filament) => (
                <button
                  key={filament.id}
                  className="filament-selector-card"
                  onClick={() => handleAddFilament(filament)}
                >
                  <FilamentSpool color={filament.color.hex} width={52} height={44} />
                  <div className="selector-info">
                    <strong>{filament.name}</strong>
                    <span>{filament.brand} • {filament.material}</span>
                    <div className="selector-price">
                      {filament.price} Kč / {filament.initialWeight} g
                      <small>= {(filament.price / filament.initialWeight).toFixed(2)} Kč/g</small>
                    </div>
                  </div>
                  <Plus size={18} />
                </button>
              ))}
            </div>
          </section>

          {results && (
            <section className="calculator-section results">
              <h3>Výsledky</h3>
              <div className="results-grid">
                <div className="result-item">
                  <span className="result-label">Cena filamentů</span>
                  <span className="result-value">{results.totalFilamentCost.toFixed(2)} Kč</span>
                </div>
                <div className="result-item">
                  <span className="result-label">Náklady na elektřinu</span>
                  <span className="result-value">{results.electricityCost.toFixed(2)} Kč</span>
                </div>
                <div className="result-item">
                  <span className="result-label">Celkem bez přirážky</span>
                  <span className="result-value">{results.subtotal.toFixed(2)} Kč</span>
                </div>
                <div className="result-item">
                  <span className="result-label">Přirážka ({calculation.markupPercentage}%)</span>
                  <span className="result-value">{results.markup.toFixed(2)} Kč</span>
                </div>
                <div className="result-item total">
                  <span className="result-label">CELKEM</span>
                  <span className="result-value">{results.total.toFixed(2)} Kč</span>
                </div>
              </div>
              <div className="results-detail">
                <h4>Rozpis filamentů</h4>
                <div className="filament-breakdown">
                  {results.filamentCosts.map((f, i) => (
                    <div key={i} className="breakdown-item">
                      <span>{f.filament.name} ({f.weight} g)</span>
                      <span>{f.cost.toFixed(2)} Kč</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {showImportModal && (
        <div className="modal-overlay" onClick={() => setShowImportModal(false)}>
          <div className="import-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Import nastavení kalkulačky</h2>
              <button className="modal-close-button" onClick={() => setShowImportModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="import-content">
              <p>Vyber JSON soubor s exportovaným nastavením kalkulačky.</p>
              <input
                type="file"
                accept=".json"
                onChange={(e) => e.target.files[0] && handleImport(e.target.files[0])}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Calculator;