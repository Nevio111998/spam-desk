# SPAM Desk / SPAM Sync

Inoffizielle lokale Browser-Erweiterung für SPAM. Version 1.4.0 (Desk 0.7.0).

## Installation

1. Dieses Repository herunterladen und entpacken. In Edge `edge://extensions` öffnen, Entwicklermodus aktivieren und «Entpackte Erweiterung laden» wählen.
2. Den Ordner mit `manifest.json` auswählen. Bei einem Update die bestehende installierte Kopie aktualisieren, um die Erweiterungs-ID und lokale Daten zu behalten.
3. SPAM-Kontoseite öffnen und anmelden. Im Desk «Jetzt synchronisieren» anklicken. Die Erweiterung löst ausschliesslich den eindeutig identifizierten offiziellen Export-Button aus. Manueller Sync oder Dateiimport bleiben möglich.
4. Den offiziellen Kartenkatalog `cards.de.json` über «Katalog aktualisieren» importieren. Die Daten des Kartenkatalogs sind absichtlich nicht im Repository enthalten. [Nutzungsbedingungen](https://spamgame.com/conditions-donnees-cartes).

## Matcharchiv

- Alle verfügbaren eigenen Matches aus dem Kontoexport, dedupliziert anhand ihrer Match-ID.
- Lokale Speicherung in IndexedDB; neue Exporte ergänzen die Historie, statt sie zu überschreiben.
- Migration aus v1.2 beim ersten Start, unter der Annahme desselben SPAM-Kontos. Erster Sync ordnet das Archiv dem Konto zu.
- Backup und Zusammenführung mit einem neuen Archiv nach Sync desselben Kontos. Backup enthält Match-IDs und einen pseudonymen Kontofingerabdruck. Privat halten.
- Keine Zugangsdaten, Roh-Kontoexporte oder Spielernamen im Archiv. Keine Übertragung an Drittanbieter, keine Hintergrundabfragen.
- Keine Garantie, ältere nicht mehr vom Server bereitgestellte Matches rekonstruieren zu können. Browser-/Erweiterungsdaten können beim Entfernen verloren gehen; Backup erstellen.

## Entwicklungsstand

Deck-Optimierer ist ein heuristisches Modell, keine Kampfsimulation. Statistiken aus dem Konto und lokale Archivstatistiken können unterschiedliche Grundgesamtheiten haben. Die Archivlogik und UI wurden mit simulierten Exporten geprüft; echte Edge-Persistenz und Live-Sync dieser Version müssen noch bestätigt werden.

## Datenschutz

Dieses Repository enthält nur Programmcode. Niemals private Kontoexporte, Matcharchive, Cookies, Tokens oder Datenbank-Backups committen. Die offiziellen Spiel- und Karteninhalte verbleiben bei ihren jeweiligen Rechteinhabern. Die Browser-Erweiterung wird lokal ausgeführt; GitHub Pages allein kann die Erweiterung nicht ersetzen.

## Katalog und Builds

«Online-Katalog prüfen» akzeptiert die offizielle öffentliche index.json-URL von spamgame.com. Die URL wird lokal gespeichert; der Abruf erfolgt nur auf Klick, ohne Zugangsdaten. Keine Rückstufung des Katalogs. Nutzungsbedingungen vor Nutzung prüfen. Bei Fehlern bleibt der bisherige Katalog erhalten. Der Dateiimport bleibt möglich.

Unter Actions → Tests and extension ZIP → erfolgreicher Lauf → Artifacts → SPAM-Sync steht das ZIP bereit. Es enthält keinen Kartenkatalog. Bestehenden Erweiterungsordner aktualisieren, nicht die Erweiterung löschen. Tests lokal: `node --test tests/*.test.cjs` (Node 22).
