# DexScope - Roadmap

Die Roadmap ist für ein schnelles Portfolio-Projekt ausgelegt. Zuerst wird ein vollständiges MVP gebaut. Erweiterungen beginnen erst, wenn das MVP getestet und veröffentlicht ist.

## Prioritäten

- `P0`: für das MVP zwingend erforderlich
- `P1`: wichtig für Portfolio-Qualität
- `P2`: optionale Erweiterung

## Phase 0 - Vorbereitung

Zeitbudget: 30 Minuten

- [ ] `P0` Projektordner in VS Code öffnen
- [ ] `P0` Git-Repository initialisieren
- [ ] `P0` React-TypeScript-Projekt mit Vite erstellen
- [ ] `P0` erste Anwendung starten
- [ ] `P0` initialen Commit erstellen
- [ ] `P1` GitHub-Repository `dexscope-pokedex` anlegen

Abnahme:

- Entwicklungsserver startet ohne Fehler.
- TypeScript funktioniert.
- Das Repository enthält einen sauberen initialen Commit.

## Phase 1 - Fundament und Design-System

Zeitbudget: 60 bis 90 Minuten

- [ ] `P0` Router konfigurieren
- [ ] `P0` TanStack Query konfigurieren
- [ ] `P0` Ordnerstruktur anlegen
- [ ] `P0` globale CSS-Tokens definieren
- [ ] `P0` Schriftarten konfigurieren
- [ ] `P0` AppShell und Header bauen
- [ ] `P1` Fokus- und Reduced-Motion-Regeln definieren
- [ ] `P1` Grundlayout für drei Breakpoints erstellen

Abnahme:

- `/`, `/favorites` und eine Test-Detailroute sind erreichbar.
- Header und Grundlayout funktionieren auf Mobile und Desktop.
- Farben und Abstände kommen aus Tokens.

## Phase 2 - API und Datenmodelle

Zeitbudget: 90 Minuten

- [ ] `P0` TypeScript-Interfaces definieren
- [ ] `P0` API-Basisfunktion mit Fehlerbehandlung erstellen
- [ ] `P0` paginierte Pokémon-Liste abrufen
- [ ] `P0` Pokémon-Details abrufen
- [ ] `P0` API-Antworten transformieren
- [ ] `P0` Query Keys zentral definieren
- [ ] `P1` Anfragen mit `AbortSignal` abbrechen
- [ ] `P1` API-Transformation testen

Abnahme:

- 24 Pokémon werden über einen Hook bereitgestellt.
- Komponenten erhalten nur interne Datenmodelle.
- Fehler werden als kontrollierter Zustand zurückgegeben.

## Phase 3 - Pokémon-Liste

Zeitbudget: 90 bis 120 Minuten

- [ ] `P0` PokemonCard bauen
- [ ] `P0` TypeBadge bauen
- [ ] `P0` PokemonGrid bauen
- [ ] `P0` 24 Pokémon anzeigen
- [ ] `P0` Karten mit Detailseiten verlinken
- [ ] `P0` SkeletonCard bauen
- [ ] `P0` ErrorState und Retry-Button bauen
- [ ] `P1` Bild-Fallback hinzufügen
- [ ] `P1` Grid responsiv optimieren

Abnahme:

- Liste zeigt Bild, Nummer, Name und Typen.
- Lade- und Fehlerzustand sind sichtbar.
- jede Karte ist per Tastatur erreichbar.

## Phase 4 - Suche, Filter und Pagination

Zeitbudget: 90 bis 120 Minuten

- [ ] `P0` SearchBar mit sichtbarem Label erstellen
- [ ] `P0` Suche nach Name und Nummer umsetzen
- [ ] `P0` TypeFilter erstellen
- [ ] `P0` Pagination erstellen
- [ ] `P0` Filterzustand mit URL synchronisieren
- [ ] `P0` Filteränderung setzt Seite auf 1
- [ ] `P0` NoResults-State hinzufügen
- [ ] `P1` Eingabe verzögern
- [ ] `P1` Sortierung nach Nummer und Name hinzufügen

Abnahme:

- URL kann einen gefilterten Zustand wiederherstellen.
- Browser-Zurück funktioniert korrekt.
- Suche, Typfilter und Pagination sind kombinierbar.

## Phase 5 - Detailseite

Zeitbudget: 90 bis 120 Minuten

- [ ] `P0` dynamische Route `/pokemon/:id` erstellen
- [ ] `P0` Detaildaten laden
- [ ] `P0` große Pokémon-Abbildung anzeigen
- [ ] `P0` Größe, Gewicht und Fähigkeiten anzeigen
- [ ] `P0` StatBar-Komponente bauen
- [ ] `P0` Zurücknavigation hinzufügen
- [ ] `P0` nicht vorhandenes Pokémon behandeln
- [ ] `P1` Species-Beschreibung integrieren
- [ ] `P1` Scanner-Animation ergänzen

Abnahme:

- direkter Aufruf einer gültigen Detailseite funktioniert.
- ungültige IDs erzeugen eine verständliche Fehleransicht.
- Statuswerte sind lesbar und nicht nur farblich codiert.

## Phase 6 - Favoriten

Zeitbudget: 60 Minuten

- [ ] `P0` useFavorites-Hook erstellen
- [ ] `P0` Favoriten versioniert in `localStorage` speichern
- [ ] `P0` FavoriteButton bauen
- [ ] `P0` Favoriten auf Karten und Detailseite synchronisieren
- [ ] `P0` Favoritenseite bauen
- [ ] `P0` leeren Favoritenzustand gestalten
- [ ] `P1` ungültige Speicherdaten abfangen

Abnahme:

- Favoriten bleiben nach Reload vorhanden.
- Hinzufügen und Entfernen funktioniert überall konsistent.

## Phase 7 - Motion und Feinschliff

Zeitbudget: 60 bis 90 Minuten

- [ ] `P1` Karten-Einblendung hinzufügen
- [ ] `P1` dezente Hoverbewegung hinzufügen
- [ ] `P1` Statusbalken animieren
- [ ] `P1` Favoritenfeedback animieren
- [ ] `P1` Scanner-Animation einmalig abspielen
- [ ] `P1` Reduced Motion vollständig prüfen
- [ ] `P1` sichtbare Fokuszustände prüfen
- [ ] `P1` Abstände und Typografie korrigieren

Abnahme:

- Animationen unterstützen die Orientierung.
- bei reduzierter Bewegung bleibt alles vollständig nutzbar.
- keine Animation verursacht Layout-Verschiebungen.

## Phase 8 - Tests und Qualität

Zeitbudget: 90 bis 120 Minuten

- [ ] `P0` Utility-Tests schreiben
- [ ] `P0` API-Transformation testen
- [ ] `P0` PokemonCard testen
- [ ] `P0` FavoriteButton testen
- [ ] `P0` Fehler- und Leerzustand testen
- [ ] `P1` Playwright-Hauptablauf erstellen
- [ ] `P1` Tastaturbedienung manuell testen
- [ ] `P1` responsive Ansichten testen
- [ ] `P1` langsames Netzwerk testen
- [ ] `P1` Produktions-Build ausführen

Abnahme:

- alle automatisierten Tests bestehen.
- Build endet ohne Fehler.
- keine Console-Fehler.
- wichtigster Nutzerablauf funktioniert.

## Phase 9 - Portfolio und Veröffentlichung

Zeitbudget: 60 bis 90 Minuten

- [ ] `P0` README mit Installation und Funktionen aktualisieren
- [ ] `P0` mindestens drei hochwertige Screenshots erstellen
- [ ] `P0` Architektur kurz dokumentieren
- [ ] `P0` technische Herausforderung beschreiben
- [ ] `P0` GitHub-Repository veröffentlichen
- [ ] `P0` Anwendung deployen
- [ ] `P0` Live-Link im README ergänzen
- [ ] `P1` Projekt im Portfolio ergänzen

Abnahme:

- öffentlicher GitHub-Link funktioniert.
- Live-Demo funktioniert auf Mobile und Desktop.
- README erklärt Projekt, Stack, Start und Architektur.

## Optionale Erweiterungen

Erst nach abgeschlossenem MVP beginnen.

### Release 1.1

- [ ] `P2` zwei Pokémon vergleichen
- [ ] `P2` Pokémon des Tages
- [ ] `P2` Theme-Schalter
- [ ] `P2` Teilen-Link

### Release 1.2

- [ ] `P2` Evolutionskette
- [ ] `P2` Pokémon-Rufe
- [ ] `P2` erweiterte Sortierung
- [ ] `P2` PWA-Installation
- [ ] `P2` Offline-Favoriten

## Empfohlene Arbeitstage

### Tag 1 - funktionsfähiges MVP

```text
09:00-09:30  Setup
09:30-10:30  Design-System und AppShell
10:30-12:00  API und Datenmodelle
12:30-14:00  Pokémon-Liste
14:00-15:30  Suche, Filter und Pagination
15:30-17:00  Detailseite
```

### Tag 2 - Portfolio-Qualität

```text
09:00-10:00  Favoriten
10:00-11:00  UI-Zustände und Responsive Design
11:00-12:00  Animationen und Accessibility
12:30-14:00  Tests
14:00-15:00  README und Screenshots
15:00-16:00  Deployment und Portfolio-Eintrag
```

## Projektabschluss

Das Projekt wird nicht durch weitere Funktionen abgeschlossen, sondern durch nachgewiesene Qualität:

- funktionierender Build
- getesteter Hauptablauf
- responsive Oberfläche
- gute Accessibility
- verständliches README
- öffentliche Live-Demo

