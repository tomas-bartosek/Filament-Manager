<div align="center">

# 🧵 Filament Manager

**Moderní aplikace pro správu filamentů 3D tisku** • Vytvořeno v React 19

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Node Version](https://img.shields.io/badge/Node-%3E%3D18-339933?logo=node.js&logoColor=white)](https://nodejs.org)

[🇨🇿 České README](#-filament-manager) • [🇬🇧 English Version](#-filament-manager-1)

---

<img src="https://img.shields.io/badge/Theme-Dark-111116?style=flat-square" alt="Dark Theme">
<img src="https://img.shields.io/badge/Theme-Light-F8F7FC?style=flat-square" alt="Light Theme">
<img src="https://img.shields.io/badge/Theme-System-9565E8?style=flat-square" alt="System Theme">
<img src="https://img.shields.io/badge/Theme-Sweetie-F97316?style=flat-square" alt="Sweetie Theme">

</div>

---

## 📸 Náhled aplikace

| Dashboard | Filamenty | Kalkulačka | Nastavení |
|:---------:|:---------:|:----------:|:---------:|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Filamenty](docs/screenshots/filaments.png) | ![Kalkulačka](docs/screenshots/calculator.png) | ![Nastavení](docs/screenshots/settings.png) |

> **Poznámka:** Screenshots přidejte do složky `docs/screenshots/` pro úplnou dokumentaci.

---

## ✨ Funkce

### 📦 Správa inventáře
- **Přidávání / úprava / mazání** filamentů s kompletními parametry
- **Vyhledávání** podle názvu, značky, materiálu, barvy
- **Filtrování** podle typu materiálu (PLA, PETG, ABS, TPU, ASA, PVA, Nylon…)
- **Vizualizace zásob** – progress bar, zbývající hmotnost v %, barevná indikace nízkého stavu
- **Statistiky** – počet civek, celková hmotnost, počet materiálů, varování

### 🧮 Kalkulačka ceny tisku
- Výběr **jednoho nebo více filamentů** z inventáře
- Nastavení **hmotnosti modelu**, **doby tisku**, **ceny elektřiny**, **výkonu tiskárny**, **přirážky**
- Automatický výpočet:
  - Cena filamentu (podle ceny za kg)
  - Náklady na elektřinu
  - Celková cena s přirážkou
- **Rozpis po jednotlivých filamentech**
- **Export / Import** nastavení kalkulačky do JSON

### ⚙️ Nastavení & Témata
- **4 motivy vzhledu:**
  - 🌙 **Tmavý** – výchozí, šetrný k očím
  - ☀️ **Světlý** – pro denní práci
  - 💻 **Systémový** – řídí se nastavením OS
  - 🍊 **Sweetie** – jako liška
- **Export všech dat** (filamenty + nastavení) do JSON
- **Import dat** ze souboru JSON
- **Vymazání všech dat** s potvrzením
- Statistiky inventáře a info o aplikaci

### 💾 Persistence dat
- **Export / Import JSON** jako **jediný způsob** uchování dat mezi relacemi
- Verze exportu, datum, validace struktury

---

## 🚀 Rychlý start

### Požadavky
- **Node.js ≥ 18** (doporučeno LTS)
- **npm ≥ 9** (nebo yarn / pnpm)

### Instalace

```bash
# Naklonování repozitáře
git clone https://github.com/tomas-bartosek/filament-manager.git
cd filament-manager

# Instalace závislostí
npm install

# Spuštění dev serveru
npm start
```

Aplikace poběží na **http://localhost:3000**

### Build pro produkci

```bash
npm run build
```

Výstup ve složce `build/` – ready pro nasazení (Vercel, Netlify, GitHub Pages, …)

---

## 📁 Struktura projektu

```
src/
├── components/
│   ├── filament/
│   │   ├── Filament.js           # Karta filamentu
│   │   ├── FilamentForm.js       # Modal formuláře
│   │   ├── FilamentSpool.js      # SVG cívka
│   │   └── InventoryStats.js     # Statistiky
│   └── layout/
│       ├── Header.js             # Hlavička s nadpisem stránky
│       ├── MainLayout.js         # Hlavní layout (sidebar + content)
│       └── Sidebar.js            # Navigační panel
├── context/
│   └── FilamentContext.js        # Globální stav + export/import
├── pages/
│   ├── Dashboard.js              # Přehled + nedávno přidané
│   ├── Filaments.js              # Hlavní stránka inventáře
│   ├── Calculator.js             # Kalkulačka ceny tisku
│   └── Settings.js               # Nastavení, témata, export/import
├── App.js                        # Routing + Provider
├── App.css                       # Všechny styly + CSS custom properties
└── index.js                      # Entry point + theme init
```

---

## 🎨 Témata – technické detaily

Aplikace používá **CSS Custom Properties** (proměnné) definované na `:root` a přepínané třídou na `<html>`:

```css
:root {
  --app-background: var(--bg-primary);
  --bg-primary: #111116;
  --bg-secondary: #17171F;
  --bg-tertiary: #1C1C26;
  --border-primary: #30303B;
  --text-primary: #F4F1FA;
  --accent-primary: #9565E8;
  /* ... */
}

.theme-sweetie {
  --app-background: linear-gradient(
    135deg, #160D08 0%, #2A140B 12%, #7C2D12 27%,
    #C2410C 50%, #EA580C 72%, #FB923C 84%, #241108 100%
  );
  --bg-primary: #2A140B;
  --accent-primary: #F97316;
  /* ... */
}
```

- `.app-layout` používá `background: var(--app-background)` s `background-attachment: fixed`
- `.main-content` je `transparent` → gradient projde celou aplikací
- Všechny komponenty referenční barvy **pouze přes proměnné** – žádné hardcoded hex

---

## 📦 Export / Import formát

```json
{
  "filaments": [
    {
      "id": 1701234567890,
      "name": "Premium PLA",
      "brand": "Prusament",
      "material": "PLA",
      "color": { "name": "Galaxy Black", "hex": "#1A1A2E" },
      "initialWeight": 1000,
      "remainingWeight": 750,
      "price": 599
    }
  ],
  "settings": {
    "theme": "dark"
  },
  "exportDate": "2025-01-15T14:30:00.000Z",
  "version": "1.0"
}
```

> **Tip:** Ukládejte exporty pravidelně. Aplikace nepamatuje data po zavření prohlížeče.

---

## 🛠️ Vývoj

### Dostupné skripty

```bash
npm start       # Dev server na localhost:3000
npm run build   # Produkční build do /build
npm test        # Spuštění testů (watch mode)
npm run eject   # Odstranění CRA závislosti (jednosměrné!)
```

### Technický stack

| Technologie | Verze | Účel |
|-------------|-------|------|
| React | 19 | UI knihovna |
| Create React App | 5 | Build tooling |
| Lucide React | 1.76 | Ikony |
| CSS Custom Properties | – | Témata & stylování |

### Přidání nového motivu

1. Přidejte objekt do `themes` v `src/pages/Settings.js`
2. Definujte `.theme-{id}` v `src/App.css` (sekce THEMES)
3. Přidejte `.theme-{id}` do `applyTheme()` v Settings
4. Hotovo – motiv se automaticky zobrazí v UI

---

## 🤝 Přispívání

1. Forkněte repozitář
2. Vytvořte branch: `git checkout -b feature/amazing-feature`
3. Commitněte změny: `git commit -m 'Add amazing feature'`
4. Pushněte: `git push origin feature/amazing-feature`
5. Otevřete Pull Request

---

## 📄 Licence

Distribuováno pod **MIT licencí**. Viz `LICENSE` pro více informací.

---

<div align="center">

**Vytvořeno s ❤️ pro komunitu 3D tisku**

[⬆ Zpět nahoru](#-filament-manager)

</div>
