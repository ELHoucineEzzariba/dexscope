# DexScope - detaillierter Projektplan

## 1. Produktdefinition

### Produktname

DexScope - Pokédex Field Terminal

### Zielgruppe

- Pokémon-Fans, die Figuren schnell nachschlagen möchten
- Nutzer, die Pokémon nach Typ filtern und vergleichen möchten
- Recruiter, die React-, TypeScript- und UI-Kompetenzen bewerten

### Hauptaufgabe der Anwendung

Nutzer sollen ein Pokémon in wenigen Sekunden finden, seine wichtigsten Daten verstehen und interessante Pokémon als Favoriten speichern können.

### Projektgrenzen

DexScope ist keine vollständige Spieleplattform. Nicht Teil des MVP sind Benutzerkonten, Kämpfe, ein eigener Server, Chat, Bezahlfunktionen oder umfangreiche soziale Funktionen.

## 2. Erfolgsdefinition

Das MVP gilt als erfolgreich, wenn ein Nutzer:

1. die Pokémon-Liste öffnen kann,
2. nach Pikachu suchen kann,
3. ein Ergebnis nach Typ filtern kann,
4. die Detailseite öffnen kann,
5. Statuswerte und Fähigkeiten versteht,
6. das Pokémon als Favorit speichern kann,
7. den Favoriten auch nach einem Reload wiederfindet.

## 3. Informationsarchitektur

```text
DexScope
├── Pokédex
│   ├── Suche
│   ├── Typfilter
│   ├── Sortierung
│   ├── Ergebnisliste
│   └── Pagination
├── Pokémon-Detail
│   ├── Identität
│   ├── Typen
│   ├── Basisinformationen
│   ├── Fähigkeiten
│   └── Statuswerte
├── Favoriten
└── Fehlerseite
```

## 4. Designkonzept

### Visuelle Idee

Die Anwendung sieht wie eine moderne Forschungsstation aus. Sie verbindet technische Datendarstellung mit der vertrauten visuellen Sprache eines Pokédex. Das Interface darf spielerisch wirken, bleibt aber übersichtlich und professionell.

### Wiedererkennbares Element

Die Detailseite erhält eine horizontale Scanner-Linie, die beim ersten Laden einmal über die Pokémon-Abbildung läuft. Dieses Element wird nicht auf jeder Karte wiederholt, damit die Gestaltung ruhig bleibt.

### Farb-Tokens

```css
:root {
  --color-terminal: #101828;
  --color-panel: #253247;
  --color-pokedex: #dc2743;
  --color-scanner: #39d9e6;
  --color-display: #f3f6f8;
  --color-data: #7ed957;
  --color-text: #172033;
  --color-muted: #667085;
  --color-border: #d8dee9;
}
```

Pokémon-Typen erhalten zusätzliche semantische Farben. Typen werden immer zusätzlich als Text angezeigt, damit Bedeutung nicht ausschließlich über Farbe vermittelt wird.

### Typografie

- Display und Seitenüberschriften: Space Grotesk
- Fließtext und Bedienelemente: Inter
- Nummern und technische Werte: JetBrains Mono

### Abstände

Eine konsistente 4-Pixel-Skala verwenden:

```text
4, 8, 12, 16, 24, 32, 48, 64
```

### Responsive Breakpoints

```text
Mobile:   320-639 px
Tablet:   640-1023 px
Desktop:  ab 1024 px
Wide:     ab 1440 px
```

## 5. Seitenplanung

### 5.1 Pokédex-Seite

Enthält:

- Kopfzeile mit Logo, Favoriten und Theme-Schalter
- kompakte Einführung
- Suchfeld
- horizontale oder umbrechende Typfilter
- Sortierung
- Ergebnisanzahl
- Pokémon-Grid
- Pagination

Desktop:

```text
┌─────────────────────────────────────────────────────────┐
│ DEXSCOPE                       Favoriten      Theme      │
├─────────────────────────────────────────────────────────┤
│ Pokémon Research Terminal                              │
│ [ Pokémon oder Nummer suchen............. ] [Suchen]   │
│ [Alle] [Feuer] [Wasser] [Pflanze] [...]  Sortierung ▼ │
├─────────────────────────────────────────────────────────┤
│ [Pokémon] [Pokémon] [Pokémon] [Pokémon]                │
│ [Pokémon] [Pokémon] [Pokémon] [Pokémon]                │
│                                                         │
│              Zurück  Seite 1  Weiter                    │
└─────────────────────────────────────────────────────────┘
```

Mobile:

```text
┌───────────────────────┐
│ DEXSCOPE          ♡   │
│ Research Terminal     │
│ [Suche.............]  │
│ [Typfilter scroll →]  │
│ [Pokémon] [Pokémon]   │
│ [Pokémon] [Pokémon]   │
│   Zurück  1  Weiter   │
└───────────────────────┘
```

### 5.2 Detailseite

Enthält:

- Zurücknavigation
- Favoritenaktion
- Pokédex-Nummer und Name
- große Abbildung
- Typ-Badges
- Größe und Gewicht
- Fähigkeiten
- animierte Statuswerte
- optionale Beschreibung aus `pokemon-species`

### 5.3 Favoritenseite

- Liste gespeicherter Pokémon
- Anzahl der Favoriten
- Entfernen einzelner Favoriten
- verständlicher Leerzustand
- Link zurück zur Suche

### 5.4 Fehlerseite

- kurze Erklärung
- Rückkehr zum Pokédex
- keine technische Fehlermeldung für Endnutzer

## 6. Technische Architektur

### Komponenten

```text
AppShell
├── Header
├── SearchBar
├── TypeFilter
├── SortSelect
├── PokemonGrid
│   └── PokemonCard
│       ├── PokemonArtwork
│       ├── TypeBadge
│       └── FavoriteButton
├── Pagination
├── PokemonDetail
│   ├── ScannerArtwork
│   ├── PokemonFacts
│   └── StatChart
├── SkeletonCard
├── EmptyState
└── ErrorState
```

### API-Schicht

Die API-Schicht übernimmt:

- HTTP-Anfragen
- Fehlernormalisierung
- Abbruchsignale
- Umwandlung der PokéAPI-Antworten
- Rückgabe kleiner interner Datenmodelle

Komponenten dürfen keine vollständigen PokéAPI-Antworten verarbeiten.

### Hooks

```text
usePokemonList(page, search, type, sort)
usePokemonDetails(id)
usePokemonSpecies(id)
usePokemonTypes()
useFavorites()
useUrlFilters()
```

### Interne Modelle

```ts
export interface PokemonSummary {
  id: number;
  name: string;
  image: string;
  types: PokemonType[];
}

export interface PokemonDetails extends PokemonSummary {
  height: number;
  weight: number;
  abilities: string[];
  stats: PokemonStat[];
  description?: string;
}

export interface PokemonStat {
  name: string;
  value: number;
}
```

## 7. Datenstrategie

### Pagination

- 24 Pokémon pro Seite
- `offset = (page - 1) * 24`
- aktuelle Seite in der URL speichern
- bei Filteränderung auf Seite 1 zurücksetzen

### Detailanfragen

Die Listen-API liefert Namen und URLs. Nur für die aktuell sichtbaren 24 Ergebnisse werden Details parallel geladen. TanStack Query speichert jedes Pokémon unter einem stabilen Query Key:

```ts
["pokemon", pokemonId]
```

### Suche

- Eingabe trimmen und in Kleinbuchstaben umwandeln
- Suche nach Name oder Nummer
- Eingabe um 250 bis 350 Millisekunden verzögern
- vorhandene Anfrage bei neuer Suche abbrechen
- Suchbegriff in der URL speichern

### Filter

Filterzustand:

```text
/?search=pika&type=electric&page=1&sort=id
```

### Favoriten

```ts
interface FavoriteStorage {
  version: 1;
  pokemonIds: number[];
}
```

Speicherschlüssel:

```text
dexscope:favorites
```

Fehlerhafte oder alte Daten müssen sicher auf einen leeren Zustand zurückfallen.

## 8. UI-Zustände

Folgende Zustände müssen gestaltet und getestet werden:

- initiales Laden
- Laden einer neuen Seite
- Laden einer Detailseite
- erfolgreiche Anzeige
- API nicht erreichbar
- Pokémon nicht gefunden
- Filter liefert keine Ergebnisse
- keine Favoriten vorhanden
- Bild nicht verfügbar
- unbekannte Route
- eingeschränkte oder fehlende Netzwerkverbindung

## 9. Animationen

### Erlaubte Animationen

- Karten: 160 ms Einblendung
- Hover: maximal 4 px Bewegung
- Favorit: 180 ms Skalierungsimpuls
- Stat-Balken: 450 ms Aufbau
- Detail-Scanner: einmalig 700 ms
- Seitenübergang: 180 bis 240 ms

### Regeln

- keine unendlichen dekorativen Animationen
- keine Animation darf Navigation verzögern
- keine Layout-Verschiebungen
- bei `prefers-reduced-motion` Animationen deaktivieren

## 10. Accessibility

- jede Eingabe hat ein sichtbares Label
- interaktive Elemente sind native Buttons oder Links
- Fokuszustände sind deutlich sichtbar
- vollständige Tastaturbedienung
- Typen werden durch Farbe und Text ausgezeichnet
- Bilder besitzen sinnvolle Alternativtexte
- dekorative Elemente haben leere Alternativtexte
- Statusmeldungen verwenden `aria-live`
- aktuelle Pagination nutzt `aria-current="page"`
- Überschriften folgen einer korrekten Hierarchie
- Dialoge erhalten Fokusmanagement, falls später eingesetzt
- Ziel: WCAG 2.1 AA

## 11. Fehlerbehandlung

Technische Fehler werden für Nutzer übersetzt:

```text
API-Fehler:
"Die Pokémon-Daten konnten nicht geladen werden. Versuche es erneut."

Kein Suchergebnis:
"Kein Pokémon gefunden. Prüfe den Namen oder entferne den Typfilter."

Leere Favoriten:
"Noch keine Favoriten. Markiere Pokémon mit dem Herzsymbol."
```

Jeder wiederholbare Fehler erhält einen Button `Erneut versuchen`.

## 12. Testplan

### Unit Tests

- Pokémon-Nummer wird korrekt formatiert
- Größe und Gewicht werden korrekt umgerechnet
- API-Daten werden in interne Modelle transformiert
- unbekannter Typ erhält eine Standardfarbe
- ungültiger Favoritenspeicher fällt sicher zurück

### Component Tests

- Pokémon-Karte zeigt Name, Nummer und Typ
- Suche aktualisiert den URL-Parameter
- FavoriteButton speichert und entfernt eine ID
- EmptyState erscheint bei null Ergebnissen
- ErrorState ermöglicht erneutes Laden

### End-to-End-Test

```text
Given: Der Nutzer befindet sich auf der Startseite.
When: Er sucht nach Pikachu.
And: Er öffnet die Detailseite.
And: Er markiert Pikachu als Favorit.
And: Er öffnet die Favoritenseite.
Then: Pikachu wird dort angezeigt.
```

### Manuelle Tests

- 320 px, 768 px, 1024 px und 1440 px
- Tastaturnavigation
- reduzierte Bewegung
- langsames Netzwerk
- Offline-Modus
- direkter Aufruf einer Detail-URL
- Browser-Zurück und Browser-Vorwärts

## 13. Performance

- nur sichtbare Datensätze laden
- Query Cache verwenden
- Detailseite bei Hover oder Fokus vorladen
- Bilder mit festen Dimensionen rendern
- `loading="lazy"` für Kartenbilder
- schwere Diagramm- oder Animationsmodule bei Bedarf dynamisch laden
- keine unnötigen globalen States
- keine Komponenten innerhalb anderer Komponenten definieren
- Listen mit stabilen IDs als Keys rendern

## 14. Sicherheit und Datenschutz

- keine geheimen API-Schlüssel erforderlich
- keine personenbezogenen Daten speichern
- keine unbereinigten HTML-Inhalte rendern
- externe Daten ausschließlich als Text behandeln
- externe Links sicher kennzeichnen
- Abhängigkeiten vor Veröffentlichung prüfen

## 15. Git-Strategie

Empfohlene Commits:

```text
chore: initialize React TypeScript project
feat: add global design tokens and app shell
feat: integrate paginated Pokemon API
feat: build searchable Pokemon grid
feat: add type filtering and URL state
feat: implement Pokemon detail page
feat: persist favorite Pokemon locally
feat: add loading error and empty states
feat: add responsive motion and reduced-motion support
test: cover search favorites and detail flow
docs: add project case study and screenshots
```

## 16. Definition of Done

- [ ] Suche funktioniert nach Name und Nummer
- [ ] Typfilter funktioniert
- [ ] Pagination funktioniert
- [ ] URL enthält Such-, Filter- und Seitenzustand
- [ ] Detailseiten funktionieren direkt und über Navigation
- [ ] Favoriten überleben einen Reload
- [ ] alle UI-Zustände sind gestaltet
- [ ] Oberfläche funktioniert ab 320 px
- [ ] Anwendung ist per Tastatur bedienbar
- [ ] reduzierte Bewegung wird respektiert
- [ ] Tests laufen erfolgreich
- [ ] Produktions-Build läuft erfolgreich
- [ ] README enthält Screenshots und Live-Link
- [ ] GitHub-Repository ist öffentlich
- [ ] Live-Demo ist veröffentlicht

