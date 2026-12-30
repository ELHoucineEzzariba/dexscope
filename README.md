# DexScope

Pokédex mit Suche auf Deutsch und Englisch. Demo: https://dexscope.pages.dev

- Suche nach deutschem Namen, englischem Namen oder Nummer
- Filter nach Typ, 24 Pokémon pro Seite, Zustand steht in der Adresse
- Detailseite mit Werten, Fähigkeiten, Größe und Gewicht
- Favoriten bleiben im Browser gespeichert
- Lade-, Fehler- und Leerzustände, nutzbar am Handy und mit reduzierter Bewegung

React, TypeScript, TanStack Query, Vite. Die Daten kommen live von der [PokéAPI](https://pokeapi.co), die deutschen Namen liegen in `src/data/deutsche-namen.json`.

```bash
npm install
npm run dev
```

## Tests & CI

```bash
npm test        # Vitest: Helfer und API-Mapping (fetch gemockt)
npm run lint
npm run build
```

Jeder Push auf `main` läuft über GitHub Actions (`.github/workflows/ci.yml`): Lint → Tests → Build.

## Mein Teil

Allein umgesetzt, der Code entstand mit Claude. Planung und Reihenfolge der Arbeiten stehen in [PROJECT_PLAN.md](PROJECT_PLAN.md) und [ROADMAP.md](ROADMAP.md).

Fanprojekt ohne Verbindung zu Nintendo oder The Pokémon Company.
