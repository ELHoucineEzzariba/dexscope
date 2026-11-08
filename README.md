# DexScope - Pokédex Field Terminal

Ein kompakter, moderner Pokédex als React-Portfolio-Projekt. DexScope verbindet die Daten der PokéAPI mit einer responsiven Forschungs-Terminal-Oberfläche, Suche, Filtern, Detailansichten und lokal gespeicherten Favoriten.

## Projektziel

Das Projekt soll innerhalb von 10 bis 14 Stunden als vollständige, veröffentlichbare Webanwendung entstehen. Es zeigt Recruitern insbesondere:

- React und TypeScript
- strukturierte API-Integration
- Routing und URL-State
- asynchrones Datenmanagement und Caching
- Responsive Design
- Accessibility
- sinnvolle Animationen
- automatisierte Tests
- saubere Projektdokumentation

## Kernfunktionen

- Pokémon-Liste mit Bild, Nummer, Name und Typen
- Suche nach Name oder Pokédex-Nummer
- Filter nach Pokémon-Typ
- Pagination mit 24 Pokémon pro Seite
- Detailseite mit Statuswerten, Fähigkeiten, Größe und Gewicht
- Favoriten mit Speicherung im Browser
- Skeleton-, Fehler- und Leerzustände
- responsive Bedienung auf Smartphone, Tablet und Desktop
- Unterstützung von `prefers-reduced-motion`


## Tests & CI

```bash
npm test        # Vitest: Helfer und API-Mapping (fetch gemockt)
npm run lint
npm run build
```

Jeder Push auf `main` läuft über GitHub Actions (`.github/workflows/ci.yml`): Lint → Tests → Build.

## Geplanter Technologie-Stack

- React
- TypeScript
- Vite
- React Router
- TanStack Query
- CSS Modules oder Tailwind CSS
- Framer Motion
- Recharts
- Vitest
- React Testing Library
- Playwright
- PokéAPI

## Geplante Routen

| Route | Aufgabe |
| --- | --- |
| `/` | Pokémon-Liste, Suche, Filter und Pagination |
| `/pokemon/:id` | Detailansicht eines Pokémon |
| `/favorites` | Gespeicherte Favoriten |
| `*` | Fehlerseite für unbekannte URLs |

## Geplante Projektstruktur

```text
pokedex/
├── docs/
├── public/
├── src/
│   ├── api/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── styles/
│   ├── test/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── tests/
├── PROJECT_PLAN.md
├── ROADMAP.md
└── README.md
```

## Vorgesehener Projektstart

Nach dem Erstellen der React-Anwendung:

```bash
npm create vite@latest . -- --template react-ts
npm install
npm install react-router-dom @tanstack/react-query framer-motion recharts
npm install -D vitest @testing-library/react @testing-library/jest-dom @playwright/test
npm run dev
```

Die Entwicklungsumgebung ist fest auf Port 3004 vorbereitet:

```bash
npm run dev -- --port 3004
```

Danach ist DexScope lokal unter `http://localhost:3004` erreichbar.

Vor der Installation sollte geprüft werden, ob sich im Ordner bereits wichtige Dateien befinden. Die vorhandenen Markdown-Dokumente müssen erhalten bleiben.

## API

Basis-URL:

```text
https://pokeapi.co/api/v2
```

Wichtige Endpunkte:

```text
GET /pokemon?limit=24&offset=0
GET /pokemon/{name-or-id}
GET /pokemon-species/{name-or-id}
GET /type
```

## Qualitätsziele

- keine TypeScript-Fehler
- keine Fehler oder Warnungen in der Browser-Konsole
- vollständig mit Tastatur bedienbar
- sinnvoll beschriftete Formulare und Buttons
- funktionierende direkte Detail-URLs
- stabile Darstellung ab 320 Pixel Breite
- Lade-, Fehler- und Leerzustände
- mindestens vier Unit- oder Component-Tests
- mindestens ein vollständiger Playwright-Test
- gute Lighthouse-Werte für Accessibility und Best Practices

## Dokumentation

- [PROJECT_PLAN.md](PROJECT_PLAN.md) enthält die detaillierte technische und gestalterische Planung.
- [ROADMAP.md](ROADMAP.md) enthält die priorisierte Umsetzung in einzelnen Arbeitspaketen.

## Geplanter Portfolio-Text

> DexScope ist ein responsiver Pokédex, der paginierte Daten der PokéAPI in einer schnellen Forschungs-Terminal-Oberfläche aufbereitet. Suche, Typfilter, Detailansichten, URL-synchronisierte Zustände und lokale Favoriten wurden mit React und TypeScript umgesetzt. TanStack Query übernimmt Caching und Fehlerbehandlung; automatisierte Tests sichern den wichtigsten Nutzerablauf ab.

## Status

Das React-MVP ist umgesetzt und lokal lauffähig. Enthalten sind Pokémon-Liste, Suche, Typfilter, Pagination, Detailansichten, deutsche Beschreibungen, Statuswerte, Favoriten, responsive Breakpoints sowie Lade-, Fehler- und Leerzustände. Der Produktions-Build wurde erfolgreich geprüft.
