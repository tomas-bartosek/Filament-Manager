import { useState, useCallback, useEffect } from "react";
import { Download, Upload, FileJson, Trash2, Palette, Monitor, Sun, Moon, Sparkles, X } from "lucide-react";
import { useFilaments } from "../context/FilamentContext";

const themes = [
  { id: "dark", name: "Tmavý", icon: Moon, description: "Výchozí tmavý motiv" },
  { id: "light", name: "Světlý", icon: Sun, description: "Světlý motiv pro denní práci" },
  { id: "system", name: "Systémový", icon: Monitor, description: "Použije nastavení systému" },
  { id: "sweetie", name: "Sweetie", icon: Sparkles, description: "Jako liška" },
];

function Settings() {
  const { filaments, importData } = useFilaments();
  const [activeTheme, setActiveTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "dark";
    }
    return "dark";
  });
  const [showImportModal, setShowImportModal] = useState(false);
  const [importMessage, setImportMessage] = useState(null);

  const applyTheme = useCallback((theme) => {
    const root = document.documentElement;
    root.classList.remove("theme-dark", "theme-light", "theme-system", "theme-sweetie");
    root.classList.add(`theme-${theme}`);
    localStorage.setItem("theme", theme);
  }, []);

  useEffect(() => {
    applyTheme(activeTheme);
  }, [activeTheme, applyTheme]);

  const handleThemeChange = (theme) => {
    setActiveTheme(theme);
    applyTheme(theme);
  };

  const handleExportAll = () => {
    const data = {
      filaments,
      settings: {
        theme: activeTheme,
      },
      exportDate: new Date().toISOString(),
      version: "1.0",
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `filament-manager-full-export-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportAll = (file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (data.filaments && Array.isArray(data.filaments)) {
          importData(data.filaments);
        }
        if (data.settings && data.settings.theme) {
          handleThemeChange(data.settings.theme);
        }
        setShowImportModal(false);
        setImportMessage({ type: "success", text: `Importováno ${data.filaments?.length || 0} filamentů a nastavení.` });
        setTimeout(() => setImportMessage(null), 3000);
      } catch (error) {
        setImportMessage({ type: "error", text: "Chyba při importu: " + error.message });
      }
    };
    reader.onerror = () => setImportMessage({ type: "error", text: "Chyba při čtení souboru" });
    reader.readAsText(file);
  };

  const handleClearAll = () => {
    if (window.confirm("Opravdu chceš smazat VŠECHNY filamenty? Tato akce je nevratná.")) {
      if (window.confirm("Poslední varování: Všechna data budou trvale smazána. Pokračovat?")) {
        importData([]);
        setImportMessage({ type: "success", text: "Všechny filamenty byly smazány." });
        setTimeout(() => setImportMessage(null), 3000);
      }
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-heading">
        <div>
          <h2>Nastavení</h2>
          <p>Správa vzhledu aplikace, dat a import/export.</p>
        </div>
      </div>

      {importMessage && (
        <div className={`toast ${importMessage.type}`}>
          {importMessage.text}
        </div>
      )}

      <section className="settings-section">
        <div className="section-header">
          <Palette size={20} />
          <h3>Vzhled a motivy</h3>
        </div>
        <p className="section-description">Vyber si motiv aplikace podle svých preferencí.</p>

        <div className="theme-grid">
          {themes.map((theme) => {
            const Icon = theme.icon;
            return (
              <button
                key={theme.id}
                className={`theme-card ${activeTheme === theme.id ? "active" : ""}`}
                onClick={() => handleThemeChange(theme.id)}
              >
                <div className="theme-icon">
                  <Icon size={24} />
                </div>
                <div className="theme-info">
                  <strong>{theme.name}</strong>
                  <span>{theme.description}</span>
                </div>
                {activeTheme === theme.id && (
                  <div className="theme-check">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="settings-section">
        <div className="section-header">
          <FileJson size={20} />
          <h3>Data a zálohování</h3>
        </div>
        <p className="section-description">
          Aplikace neukládá data automaticky do prohlížeče. Pro zachování dat použij export do JSON souboru
          a při příštím otevření soubor naimportuj.
        </p>

        <div className="settings-actions">
          <button className="action-button primary" onClick={handleExportAll}>
            <Download size={18} />
            <div>
              <strong>Exportovat vše</strong>
              <span>Stáhne JSON se všemi filamenty a nastavením</span>
            </div>
          </button>

          <button className="action-button secondary" onClick={() => setShowImportModal(true)}>
            <Upload size={18} />
            <div>
              <strong>Importovat vše</strong>
              <span>Nahraje filamenty a nastavení ze souboru JSON</span>
            </div>
          </button>

          <button className="action-button danger" onClick={handleClearAll}>
            <Trash2 size={18} />
            <div>
              <strong>Vymazat všechna data</strong>
              <span>Trvale odstraní všechny filamenty z aplikace</span>
            </div>
          </button>
        </div>

        <div className="stats-summary">
          <strong>Počet filamentů v inventáři: {filaments.length}</strong>
          <span>Celková zbývající hmotnost: {(filaments.reduce((sum, f) => sum + f.remainingWeight, 0) / 1000).toFixed(2)} kg</span>
        </div>
      </section>

      <section className="settings-section">
        <div className="section-header">
          <Palette size={20} />
          <h3>Informace o aplikaci</h3>
        </div>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Verze</span>
            <span className="info-value">1.4.0</span>
          </div>
          <div className="info-item">
            <span className="info-label">Framework</span>
            <span className="info-value">React 19 + Create React App</span>
          </div>
        </div>
      </section>

      {showImportModal && (
        <div className="modal-overlay" onClick={() => setShowImportModal(false)}>
          <div className="import-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Import dat ze souboru</h2>
              <button className="modal-close-button" onClick={() => setShowImportModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="import-content">
              <p>Vyber JSON soubor exportovaný z této aplikace.</p>
              <input
                type="file"
                accept=".json"
                onChange={(e) => e.target.files[0] && handleImportAll(e.target.files[0])}
              />
              <p className="import-hint">Soubor musí obsahovat pole <code>filaments</code> a volitelně <code>settings.theme</code>.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Settings;