import { createContext, useContext, useState, useCallback, useEffect } from "react";

const FilamentContext = createContext(null);

const initialFilaments = [
  {
    id: 1,
    name: "Premium PLA",
    brand: "VoidMoon",
    material: "PLA+",
    color: {
      name: "Purple",
      hex: "#8054C7",
    },
    initialWeight: 1000,
    remainingWeight: 750,
    price: 399,
  },
  {
    id: 2,
    name: "Premium PETG",
    brand: "Prusament",
    material: "PETG",
    color: {
      name: "Black",
      hex: "#25252D",
    },
    initialWeight: 1000,
    remainingWeight: 420,
    price: 549,
  },
  {
    id: 3,
    name: "PLA Basic",
    brand: "eSUN",
    material: "PLA",
    color: {
      name: "White",
      hex: "#E8E8E8",
    },
    initialWeight: 1000,
    remainingWeight: 890,
    price: 329,
  },
  {
    id: 4,
    name: "Flexible TPU",
    brand: "AzureFilm",
    material: "TPU",
    color: {
      name: "Red",
      hex: "#C74747",
    },
    initialWeight: 500,
    remainingWeight: 180,
    price: 499,
  },
];

export function FilamentProvider({ children }) {
  const [filaments, setFilaments] = useState(initialFilaments);

  const addFilament = useCallback((filament) => {
    setFilaments((current) => [...current, { ...filament, id: Date.now() }]);
  }, []);

  const updateFilament = useCallback((updatedFilament) => {
    setFilaments((current) =>
      current.map((filament) =>
        filament.id === updatedFilament.id ? updatedFilament : filament
      )
    );
  }, []);

  const deleteFilament = useCallback((id) => {
    setFilaments((current) => current.filter((filament) => filament.id !== id));
  }, []);

  const exportData = useCallback(() => {
    const data = {
      filaments,
      exportDate: new Date().toISOString(),
      version: "1.0",
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `filament-manager-export-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [filaments]);

  const importData = useCallback((file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          if (data.filaments && Array.isArray(data.filaments)) {
            setFilaments(data.filaments);
            resolve({ success: true, count: data.filaments.length });
          } else {
            reject(new Error("Neplatný formát souboru"));
          }
        } catch (error) {
          reject(new Error("Chyba při parsování JSON: " + error.message));
        }
      };
      reader.onerror = () => reject(new Error("Chyba při čtení souboru"));
      reader.readAsText(file);
    });
  }, []);

  const value = {
    filaments,
    addFilament,
    updateFilament,
    deleteFilament,
    exportData,
    importData,
  };

  return (
    <FilamentContext.Provider value={value}>
      {children}
    </FilamentContext.Provider>
  );
}

export function useFilaments() {
  const context = useContext(FilamentContext);
  if (!context) {
    throw new Error("useFilaments must be used within a FilamentProvider");
  }
  return context;
}