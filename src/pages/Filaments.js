import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Layers,
} from "lucide-react";

import Filament from "../components/filament/Filament";
import FilamentForm from "../components/filament/FilamentForm";
import InventoryStats from "../components/filament/InventoryStats";
import { useFilaments } from "../context/FilamentContext";

function Filaments() {
  const { filaments, addFilament, updateFilament, deleteFilament } = useFilaments();
  const [search, setSearch] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("all");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingFilament, setEditingFilament] = useState(null);

  // Statistiky inventáře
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

  // Vyhledávání a filtrování filamentů
  const filteredFilaments = filaments.filter((filament) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      filament.name.toLowerCase().includes(searchValue) ||
      filament.brand.toLowerCase().includes(searchValue) ||
      filament.material.toLowerCase().includes(searchValue) ||
      filament.color.name.toLowerCase().includes(searchValue) ||
      filament.color.hex.toLowerCase().includes(searchValue);

    const matchesMaterial =
      selectedMaterial === "all" ||
      filament.material === selectedMaterial;

    return matchesSearch && matchesMaterial;
  });

  // Odstranění filamentu
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Opravdu chceš tento filament odstranit?"
    );

    if (!confirmed) return;

    deleteFilament(id);
  };

  // Otevření formuláře pro úpravu
  const handleEdit = (filament) => {
    setEditingFilament(filament);
    setIsFormOpen(true);
  };

  // Přidání nového filamentu
  const handleAdd = (newFilament) => {
    addFilament(newFilament);
    setIsFormOpen(false);
  };

  // Uložení změn existujícího filamentu
  const handleUpdate = (updatedFilament) => {
    updateFilament(updatedFilament);
    setEditingFilament(null);
    setIsFormOpen(false);
  };

  return (
    <div className="filaments-page">
      {/* Nadpis stránky */}
      <div className="filaments-heading">
        <div>
          <h2>Můj inventář</h2>
          <p>Spravuj své filamenty a kontroluj stav zásob.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setEditingFilament(null);
            setIsFormOpen(true);
          }}
        >
          <Plus size={18} />
          Přidat filament
        </button>
      </div>

      {/* Statistiky inventáře */}
      <InventoryStats
        totalFilaments={totalFilaments}
        totalWeight={totalWeight}
        uniqueMaterials={uniqueMaterials}
        lowStockFilaments={lowStockFilaments}
      />

      {/* Vyhledávání a filtrování */}
      <div className="filaments-toolbar">
        <div className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Hledat filament..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="filter-box">
          <Filter size={17} />

          <select
            value={selectedMaterial}
            onChange={(event) =>
              setSelectedMaterial(event.target.value)
            }
          >
            <option value="all">Všechny materiály</option>
            <option value="PLA">PLA</option>
            <option value="PLA+">PLA+</option>
            <option value="PETG">PETG</option>
            <option value="ABS">ABS</option>
            <option value="TPU">TPU</option>
          </select>
        </div>
      </div>

      {/* Seznam filamentů */}
      {filteredFilaments.length > 0 ? (
        <div className="filaments-grid">
          {filteredFilaments.map((filament) => (
            <Filament
              key={filament.id}
              filament={filament}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="filaments-empty-state">
          <div className="empty-icon">
            <Layers size={30} />
          </div>

          <h3>
            {filaments.length === 0
              ? "Tvůj inventář je prázdný"
              : "Žádné výsledky"}
          </h3>

          <p>
            {filaments.length === 0
              ? "Přidej svůj první filament a začni spravovat své zásoby."
              : "Zkus změnit hledaný výraz nebo vybraný materiál."}
          </p>
        </div>
      )}

      {/* Formulář pro přidání a úpravu */}
      {isFormOpen && (
        <FilamentForm
          initialData={editingFilament}
          onClose={() => {
            setIsFormOpen(false);
            setEditingFilament(null);
          }}
          onSave={editingFilament ? handleUpdate : handleAdd}
        />
      )}
    </div>
  );
}

export default Filaments;