# Changelog

## Desk 0.9.0 (Sync 2.0.1 unverändert)
- Responsive Übersicht mit Sammlungsfortschritt, archivierter kumulierter Winrate und letzten Kämpfen.
- Seitennavigation, Kartenraster/Tabelle mit Suche, Filtern und Sortierung; visuelle Deckpositionen.
- Einstellungen bündeln Katalog, Backups und Datenverwaltung. Gespeicherte Katalogquelle wird bei Prüfung wiederverwendet.
- Keine externen Kartenillustrationen, keine Änderung an Archivschema, Sync-Addon oder Origin.

## 2.0.1 / Desk 0.8.1
- Cloudflare Pages als einzige zugelassene Website-Origin, getrennt von TradingDesk.
- Alte GitHub-Pages-Adresse leitet vor Speicherzugriff um.
- Regressionstests für Origin und Sender-Validierung.

## 2.0.0 / Desk 0.8.0
- GitHub Pages Dashboard mit lokalem Sync-Addon und separatem Website-Speicher.
- Bestehendes Addon-Archiv beim Sync übernehmen, Rohdaten im Addon bereinigen.
- Datenübertragung nur nach Benutzerklick und Bestätigung; lokales Dashboard bleibt verfügbar.

## 1.4.0 / Desk 0.7.0
- GitHub Actions: Syntaxprüfung, Regressionstests, ZIP-Artefakt.
- Optionaler Online-Katalogcheck per Klick, Versionsprüfung und Validierung; kein Hintergrundabruf.
- Bestehende lokale Archivstruktur unverändert.

## 1.3.0 / Desk 0.6.0
- Permanentes Matcharchiv, Duplikaterkennung, Backup und Wiederherstellung.
