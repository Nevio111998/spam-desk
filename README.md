# SPAM Desk / SPAM Sync

Inoffizielle lokale Browser-Erweiterung für SPAM. Version 2.1.0 (Desk 0.13.0).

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

Dieses Repository enthält nur Programmcode. Niemals private Kontoexporte, Matcharchive, Cookies, Tokens oder Datenbank-Backups committen. Die offiziellen Spiel- und Karteninhalte verbleiben bei ihren jeweiligen Rechteinhabern. Die Browser-Erweiterung wird lokal ausgeführt; Eine statische Website allein kann die Erweiterung nicht ersetzen.

## Katalog und Builds

«Online-Katalog prüfen» akzeptiert die offizielle öffentliche index.json-URL von spamgame.com. Die URL wird lokal gespeichert; der Abruf erfolgt nur auf Klick, ohne Zugangsdaten. Keine Rückstufung des Katalogs. Nutzungsbedingungen vor Nutzung prüfen. Bei Fehlern bleibt der bisherige Katalog erhalten. Der Dateiimport bleibt möglich.

Unter Actions → Tests and extension ZIP → erfolgreicher Lauf → Artifacts → SPAM-Sync steht das ZIP bereit. Es enthält keinen Kartenkatalog. Bestehenden Erweiterungsordner aktualisieren, nicht die Erweiterung löschen. Tests lokal: `node --test tests/*.test.cjs` (Node 22).

## Cloudflare Pages

Website: https://spam-desk.pages.dev/. Einmal Sync 2.1.0 im bestehenden Erweiterungsordner installieren und in Edge neu laden. Auf der Website synchronisieren; das Addon überträgt nach ausdrücklicher Bestätigung nur normalisierte Daten. Das vorhandene IndexedDB-Archiv des Addons wird beim Sync übernommen. Vor dem Update ein Backup anlegen. Das alte lokale Dashboard bleibt über «Lokales Addon öffnen» erreichbar. Die Website verwendet eine eigene IndexedDB und eigenen localStorage; der deutsche Katalog muss gegebenenfalls einmal importiert werden. Die Website hat eine eigene Origin, getrennt von TradingDesk. Der alte GitHub-Pages-Stand wird auf die neue Adresse umgeleitet und darf nicht mehr synchronisieren. GitHub Pages für dieses Repository separat deaktivieren. Keine Rohdaten oder Zugangsdaten auf GitHub hochladen. Browser-/Addon-Daten können beim Löschen verloren gehen. Website-Löschung entfernt nicht das separate Addon-Archiv. Cloudflare Pages selbst kann den angemeldeten Export nicht auslösen; das Addon bleibt erforderlich. Änderungen an der Website werden nach Deployment sichtbar, Änderungen am Addon müssen weiterhin installiert werden.

## Dashboard 0.9

Website-Update ohne Addon-Update: Übersicht, Sammlungsraster und Tabelle, visuelle Decks, Matchanalyse und Einstellungen. Winrate-Verlauf basiert nur auf datierten entschiedenen archivierten Kämpfen, nicht auf Prognosen. Kartenillustrationen sind nicht enthalten. Online-Katalogprüfung verwendet nach erstmaliger Einrichtung die gespeicherte öffentliche URL; kein Hintergrundabruf.

## Optimierer 2.0

Exakte Suche über erkannte eigene Karten und verfügbare Talente (bis 2 Mio. Varianten); bis zu vier Karten/Talente fixierbar. Kampf-, Economy- und Elementmodi, Vergleich mit eigenen Decks, optional geglättete Ranked-Historie. Grundwerte aus importiertem Katalog; Modellannahmen und heuristische Gewichte im UI. Quellenhinweise: https://metabot.gg/en/spam/mechanics (Drittanbieter, ältere Client-Version), https://spamgame.com/patch-notes (offiziell). Keine vollständige Simulation; Positionen und Tox nur als bedingte Vorschläge. Website-only, Sync 2.0.1 unverändert.

## Shop-Berater (Desk 0.11 / Sync 2.1)

Einmaliges Addon-Update erforderlich, um dailyRolls und halfDailyRolls als reduzierte Shopdaten zu übernehmen. Preis, Währung, Karten-ID, Talent, Nutzungsflag und Ablaufzeit; keine Kaufbelege, Konto- oder Roll-IDs. Der Export ist kein Live-Shop. Wunschlisten testen Einzelersetzungen in Top-10-Decks und gespeicherten Decks oder einem gewählten Deck, keine globale Neuoptimierung pro Kauf. Budgets und Reserven sind veränderbar; keine automatischen Käufe. Alte Sync-Versionen können weiterhin normale Daten übertragen, aber keine Shopangebote.

## Matchanalyse 0.12

Lokale Matchstatistiken, kombinierte Filter, Wilson-Intervalle, getrennte Deck-/Talentgruppen und deskriptive Niederlagenvergleiche. Winrate = Siege / (Siege + Niederlagen). Unbekannte Werte bleiben unbekannt. Keine globale Meta oder MMR-Daten. Kein Addon-Update erforderlich.

## Kartenansicht 0.13

Optionale offizielle Illustrationen über die relativen Artwork-Pfade des lokal importierten Katalogs (spamgame.com/data). Standardmässig deaktiviert. Aktivierung erst nach eigener Prüfung der offiziellen Nutzungsbedingungen. Kein Bildmaterial im Repository. Anonymer CORS-Abruf ohne Referrer; falls der Server dies nicht erlaubt, bleiben Element-Symbole sichtbar. Künstlernachweise aus dem Katalog. Karten-Detaildialog mit Fähigkeiten, Talenten und Resistenzen; Seltenheitsfilter. Sync 2.1.0 bleibt unverändert.

## Sync 2.1.1

Einmaliges Update im bisherigen Addon-Ordner. Tababfrage und offizieller Export erhalten eigene Zeitgrenzen. Bei einem blockierten Export bitte die SPAM-Kontoseite neu laden; kein automatischer Wiederholungsversuch. Archiv und Berechtigungen bleiben unverändert.

## Meta-Labor 0.14

Theoretische relative S–D-Tiers aus Einzelprofilen des geladenen Katalogs; optional alle Katalogtalente, auch noch nicht freigeschaltete. Keine globalen Winrates. Beam-Suche über alle Profile je Tiefe, Breite 48 plus Elementvielfalt beim ersten Schritt; nicht erschöpfend. Top 10 unterschiedliche Karten-Sets, Besitz- und Talentabgleich, schrittweise spielbare Ersatzdecks und Zieldeck-Übergabe an Shop-Berater. Persönliche Winrate separat aus bestätigten menschlichen Ranked-Archivmatches. Keine Änderungen am Addon, Daten oder Berechtigungen.

## Kampflabor 0.15 (Beta)

Lokale, reproduzierbare Kämpfe mit explizit begrenzter Mechanik: LP, Elementresistenzen, Grundfähigkeiten, Abklingzeiten, begrenzte Nutzungen, Treffer/Krit, Elementbonus, einfache Heilung und ausgewählte Passive/feste Talente. Nicht unterstützte Fähigkeiten werden vollständig ausgelassen und angezeigt. Startspieler je Seed-Paar getauscht; 100–2'000 Kämpfe, Abbruch möglich, 19 Runden maximal vor Overtime. Rundenlimit ist kein echter Draw. Keine Tox-Käufe, kein Gelände, keine vollständige Status-/Positionssimulation. Modellannahmen sind im UI angegeben. Quellen: https://metabot.gg/en/spam/mechanics und https://spamgame-wiki.com/en/basics/ (Drittanbieter, nicht für alle Patchregeln bestätigt). Website-only, Sync 2.1.1 unverändert.

## Kampflabor 0.2 (Desk 0.15.1)

Neue Kampfdiagnose unterscheidet Aktivierungen, Treffer, Angriffsschaden und Overtime-Verlust. Overtime und Spamton-Einkommen nach öffentlich dokumentierten Regeln (MetaBot, Client v1.28.1; linearer Overtime-Zuwachs angenommen), Jackpot, Vitalentzug, Max-LP-Zuwachs, ausgewählte Provokation, Resilienz und Abheben. Kein vollständiger Tox-Shop: Jackpot kann überbewertet werden. Max-LP-Anpassung und Statusdauer sind Modellannahmen. Standard 40 Runden inkl. Overtime; 19 Runden optional. Keine Addon-Änderung.

## Kampflabor 0.3 (Desk 0.15.2)

Fix: multi-element full-board attack despite generic damage action, Shado, AoE, Brutal, Reset, partial choice damage. Default 19 rounds; pre-overtime decisions separate. Optional restricted shop scenario with Hearts/Berserk/AoE using published older values and interpolated rarity probabilities, equal family weights, open slots only. Not a complete shop or real win rate. Per-action sample trace and purchase diagnostics. Sources: https://metabot.gg/en/spam/guides/tox-shop and https://metabot.gg/en/spam/mechanics. No addon change.

## Vollständiger Sammlungsexport 0.16

Sammlung/SpamDex → Vollständiger Sammlungsexport → eigene/alle Karten → JSON oder CSV. Deutsch/Englisch exakt gleicher Katalogversion, optional aktuelle Online-Paarprüfung oder lokale Sprachdateien. Originalkarten, Aktionscodes, Beschreibungen, Katalog-Glossar und alle sonstigen Felder vollständig erhalten. CSV enthält eine Metadatenzeile und eine Zeile pro Karte mit vollständigem JSON-Record; keine verschachtelten Daten gehen verloren. Alte Snapshots: nicht sicher belegte Nullwerte bleiben unbekannt. Sync 2.1.2 überträgt zusätzliche ausdrücklich zugelassene Besitzfelder, ohne Konto-IDs oder neue Berechtigungen; bestehende 2.1.1-Synchronisierung bleibt kompatibel. Kein Einfluss auf Kampflabor, Optimierer oder Archiv. Fehlende Spielversion, Level, Kosten oder Niederlagen werden nicht erfunden.

## Analyse-Zusatzdaten 0.16.1

JSON und CSV enthalten zusätzlich analysisSupplement: Quellenstand 03.12.2026, Tox-Glossarabdeckung, Bomba-Patchbeleg nur bei Katalog 1.32, separat gekennzeichnete historische Tox-/Regelreferenzen (1.28.1), Tierz als freiwillige Community-Matchstichprobe mit gemischten Patchversionen und persönliche Archivaggregate. Aktuelle vollständige Shopdaten, exakte Serverlogik und verifizierte reine 1.32-Meta-Winrates bleiben null. Keine automatische Drittanbieter-Abfrage oder Weitergabe. Persönliche Ranked-Ergebnisse nach Bot-Status getrennt; Spielversion der Archivmatches unbekannt. Keine Änderung am Addon, Kampflabor oder Optimierer.

## Deck-Builder 3.0 (Desk 0.17)

Default strategic own-card ranking, with explicit legacy 2.0 selector. Exact four-card search up to 300,000 talent variants, cancelable, no silent pruning. Twelve-turn planning scenario (early 45%, late 55%): cooldown/use/Echo availability, choice policies, element generation before subsequent turns, fixed talents, passive income/regen/AoE/Berserk/resistance hearts; separate max-HP pressure and conditional Jackpot sensitivity. Unknown effects are listed, not scored as fact. No combat simulation, current Tox shop prices or empirical win-rate claims. Weights and target counts are heuristics. Meta-Labor, Shop-Berater and battle lab continue using their original models; the export, archive and sync are unchanged.

## Robustheitsmodell 3.1 (Desk 0.17.1)

Statische exakte Vorauswahl 3.0, 48 beste unterschiedliche Karten-Sets mit statisch bester Talentvariante plus gespeicherte Decks. Je 48 reproduzierbare synthetische 12-Zug-Druckszenarien. Einzelne RNG-Ereignisse, dynamische Krit-/Präzision, effektiver Schaden und begrenzte Heilung, Kartenverluste, verschiedene dokumentierte passive/Talent-Trigger. Mittelwert, P20/P80, SD/CV und Szenario-Rang 70% Mittelwert +30% P20. Unbekannte/teilweise Effekte werden angezeigt. Keine vollständige Gegnersimulation, keine Tox-Ökonomie, keine echte Winrate; Druck, Ziel-LP, Resistenz, Seed und Gewichtung sind ausgewiesene Annahmen. Statisches Modell 3.0 und 2.0 bleiben auswählbar. Shop, Meta, Kampflabor, Export, Sync und Archiv unverändert.

## Patch-Analyse (Desk 0.18)

Neuer Tab Patch-Analyse: öffentlicher Versionsindex auf Klick, zwei gleichsprachige Katalogstände wählen oder historische JSON-Datei lokal importieren. Versionierte lokale IndexedDB-Kataloghistorie; vor aktiven Katalogwechseln werden beide Stände gesichert. Keine Hintergrundabfragen, kein automatischer Katalogwechsel im Vergleich. Karten-ID-Abgleich, Fähigkeiten/Passive nach ID+Auftreten, Talente nach Slot, Originalwerte und fehlende Felder getrennt, Tox-/Regelglossar. Numerische Tendenzen nur für klar gerichtete Werte, keine pauschale Buff/Nerf-Zuordnung. Eigene Karten, ausgerüstete vs. andere Talente, betroffene Decks, statischer Modell-3.0-Vorher/Nachher-Vergleich und JSON-Bericht. Kein vollständiges Patchnotes-/Shoparchiv, keine echte Winrate. Löschen lokaler Daten löscht auch Kataloghistorie. Sync-Addon 2.1.2 bleibt kompatibel; Web-Update genügt.

## Deck-Vergleich (Desk 0.19)

Neuer Tab für zwei oder drei eigene Decks: gespeicherte Decks, letzte Optimierer-Empfehlungen (Sitzung), freie Kartenauswahl mit freigeschalteten Talenten. Direktlinks aus Decks und Optimierer. Gleiche Druckmodell-3.1-Konfiguration mit 48 oder 240 Szenarien, 12 Zügen, identischen Seeds (unterschiedliche Ereignispfade), ohne Historienkorrektur. Separates statisches 3.0-Potenzial, Verlaufskurven, Schadensverteilung, Haltbarkeit, Economy, Elementbonus, Kartenbeiträge, Abdeckung und echte Ranked-Archivstatistik nach Botstatus. JSON-Export ohne Match- oder Konto-IDs. Keine Gegenüberstellung als direkte Kämpfe, keine Winrate-Prognose. Auswahl bleibt in der Sitzung; gespeicherte Decks, Optimierer und Kampflabor bleiben unverändert.

## Sammlungsstrategie (Desk 0.20)

Eigener Tab für hypothetische Einzelkäufe. Alle fehlenden Basiskarten und gesperrten Talente eigener Karten statisch gegen die Top 12 eigenen Deck-Sets plus gespeicherte Decks oder ein gewähltes Deck prüfen. Top 12 Karten und Top 12 Talente plus passende offene Shopangebote: je bis zu zwei statische Varianten mit 48 Druckszenarien bewerten, gleiche robuste Ausgangsbasis. Kein globales Optimum nach Kauf, kein Mehrfachkauf. Sichtbare Modellpluswerte, verbesserte Ausgangsdecks, vorgeschlagener Ersatz, Abdeckung, Budgetreserve, echte exportierte Angebote und JSON-Bericht. Keine angenommenen Preise, kein Kaufauftrag, keine Änderung an Besitz/Decks. Klassischer Shop-Berater bleibt erhalten.

## Persönlicher Performance-Tracker (Desk 0.21)

Neuer Tab mit echten Archivdaten: standardmässig bestätigte menschliche Ranked-Spiele, Gegner-/Modus-/Zeitraum-/Deckfilter, kumulierte und rollierende Winrates über vollständige 10/20/50 datierte Entscheidungen, vorherige nicht überlappende Fenster, Wilson-Intervalle, Serien, UTC-Tage/Wochen, Deckentwicklung und tatsächliche Kampfmetriken. Prospektive Deckbeobachtungen aus Optimierer und gespeicherten Decks: lokaler kontogebundener Startzeitpunkt, Modell-/Katalogreferenz, nur spätere exakte Karten-/Talentkombinationen (Position ignoriert), Gegnerstatus getrennt, beenden/löschen und JSON-Export ohne Match-/Konto-IDs. Beobachtungen sind nicht Teil des bestehenden Matcharchiv-Backups; lokales Löschen entfernt sie. Keine Rang/MMR- oder Matchpatchhistorie verfügbar; kein kausaler Modellnachweis. Kein neues Addon, keine Änderung an Modellen oder Matcharchiv.

### 0.21.1
Performance startet mit allen Partien und Gegnern, inklusive unbekanntem Botstatus. Decktests zeigen alle passenden Ranked-Partien als Hauptwert und trennen Gegnerstatus zusätzlich. Kein Botstatus wird geraten.

## Kampflabor 0.4 (Desk 0.22)

Neue beidseitige Ereignis-Engine; klassische 0.3 weiterhin auswählbar. Dynamische LP, Krit, Präzision, Elementboni, Einzelzufall, Kosten, Wahl, Status, Einfrieren/Eisbruch, Todestrigger, Phönix, Vampirismus, Gift, Reflexion, Erosion, Immunität (Nebeneffekte), Wiederbelebung und weitere katalogisierte Aktionen. Vollständige Ausführung nicht garantiert: unklare Spezialeffekte in Abdeckung, Ziel-/Timing-/Overtime-Annahmen, begrenzter Mysterium-Pool, keine aktuelle vollständige Tox-Tabelle. Standard 40 Runden, Shop aus, optional altes Teilmodell. Keine echte Winrate oder Kalibrierung. Bestehende Optimierermodelle unverändert.

## Desk 0.23.0 – Battle Engine 0.5 (Entwicklungsstand)

Audit des privaten 1.32-Exports: 151 Karten, 245 aktive Fähigkeiten, 123 ursprüngliche Passive, 453 Talentzuordnungen, 51 unterschiedliche aktive und 55 Talent-Aktionscodes. Kein Katalog oder Kontodaten im Repo. Der lokale Audit prüft alle Karten und Slots einzeln und weist bekannte Compilerlücken aus; er beweist keine Serverparität.

Neue Engine: Grundboni vor Elementsystem, fehlende-LP-Bonusschaden separat (historische 50%-Annahme, siehe https://codex-spam.com/en/card/rongeur_nuageux/ und https://metabot.gg/en/spam/cards/aleera-nightmare-eater), Echo/Reset sofort, erneute Bereitschaft nach Cooldown-Reduktion, Gift-Snapshot, getrennte Freeze-Endzeitpunkte, Zielprotokoll, Arena-Gelände und strategische Zielwahl. Mechanikreferenz (älterer Client): https://metabot.gg/en/spam/mechanics ; Patch 1.32: https://steamdb.info/patchnotes/27092980/ . 256 Aktionen pro Zug sind ein technischer Sicherheitsabbruch, keine Spielregel. Unvollständige Talent-/Aktionscode-Ausführung, Shop-Preise und -Verteilung, KI-Planung, exakte Schadens-/Statustrigger, Reihenfolge, Overtime und reale Replay-Validierung bleiben offen. Optimizer noch nicht mit Engine 0.5 verbunden.

## Desk 0.23.1 – Talentereignisse

Engine 0.5.1 verarbeitet 20 zusätzliche Talenttypen über explizite Ereignisse statt Übersetzungs-Regex; genaue Triggergranularität, Reihenfolge und Grenzfälle bleiben Modellannahmen. Transformationen, zufällige Slot-Ersetzungen, Spezialkonter und vollständiger Shop sind nicht abgeschlossen. Keine reale Winrate.

## Desk 0.23.2 – Spezialereignisse und Diagnose

Engine 0.5.2 trennt zufällige Ziele von zufälligen Elementen; zusätzliche Start-/Zug-Talente und einmalige Phönix-Rückgabe, LP-Transfer sowie Spamton-Trigger. Der Beispielkampf kann als JSON mit Zustands-Snapshots exportiert werden. Zufällige Transformationen, Slot-Ersetzungen, Spezialkonter, Shop und Zielwahl für freie Zielaktionen sind weiterhin nicht vollständig serververifiziert. Der Export ist ein Modellprotokoll, kein Replay des Spiels.

## Desk 0.23.3 – Spezialtalente und Slot-Ereignisse

Engine 0.5.3 verwendet aus Katalog 1.32 belegte Zugnummern 6/8, Elementaratem (30 Schaden, eigener Elementtyp, CD 1), Evolution bei 75/50/25 Prozent LP, 10 Prozent Heilungsumkehr und einmalige Revitalisierung in Zug 1–20. Modellstrategien (keine belegten Serverregeln): bei Slot-Ersatz freien Slot bevorzugen, sonst letzten Passiv- bzw. Fähigkeitsslot; Evolution erhöht je Schwelle die Seltenheit relativ zum ursprünglichen Passiv, sofern im geladenen Katalog verfügbar; Revitalisierung bei höchstens 50 Prozent LP, Horn maximiert den unmittelbaren LP-Vorteil, Mysterium wird aus dem verfügbaren Passivpool gezogen. Diese Annahmen erscheinen als Modelllücken. Spezialkonter, Anticipation, zufälliger Angriff ab Zug 6, Nebel, Transformationen, Shop und Replay-Validierung bleiben offen. Kein vollständiges Ranked-Modell.

## Desk 0.23.4 – Reaktionsereignisse

Engine 0.5.4: Antizipation löst vor dem ersten normalen Zug jede vorhandene Fähigkeit einmal aus (gemeinsames zufälliges gegnerisches Einzelziel); Contre wird einmalig bei überlebtem direktem gegnerischem Schaden mit verbleibenden LP unter 25 Prozent nach Abschluss des auslösenden Casts ausgeführt. Annahmen: Startreihenfolge wie Startspieler, Kosten/Präzision/Krit/Verbrauch gelten auch bei erzwungenen Aktionen, Cooldowns werden neu gesetzt, kein weiterer Wechsel eines bereits getöteten Einzelziels, Reaktionsbudget 256 je Zug. Jugement-6 zieht aus den lokal kompilierbaren eindeutigen Angriffsnamen (kein verifizierter Serverpool). Nouvelle vie zieht aus Phoenix_C/Cimetiere_C, TCoeurCorrompu nur aus verfügbaren epischen Elementarherzen; wenn kein passender Eintrag existiert, bleibt der Effekt offen und wird im Beispielprotokoll vermerkt. Der 1.32-Export enthält keine vollständigen epischen Herzwerte. Alle fünf Talent-IDs als approximiert markiert. Transformationen (Transition, Imprudent, Virage360), Nebel und weitere Sonderfälle bleiben offen. Patch 1.26 dokumentiert das Löschen von Status bei Metamorphose (https://steamdb.info/patchnotes/26109944/), aber die vollständige Übernahme von LP, Slots und Talenten ist nicht belegt. Kein vollständig validiertes Ranked-Modell.

## Desk 0.24.0 – Adaptive Kampfstrategie (Engine 0.6)

Im Kampflabor ist pro Deck die adaptive Strategie (Beta) auswählbar (neuer Standard der Ereignis-Engine). Vor jedem normalen Cast werden alle aktuell ausführbaren Fähigkeiten, Wahlzweige, legalen gegnerischen Einzelziele und gegebenenfalls Heilziele bewertet. Die deterministische Heuristik berücksichtigt erwarteten Schaden und Treffer/Krit, effektive LP, Kill-Nutzen und Bedrohung, Heilung, Kontrolle, Element-Synergien in einem kurzen Horizont bis drei Züge, Spamtons und Kosten. Situative Aktionen ohne positiven Nutzen (z.B. Wiederbelebung ohne tote Karten) und teure Aktionen mit nichtpositivem Score können ausgelassen werden. Zufallsaktionen werden mit Erwartungswerten bewertet, nicht mit zukünftigen Würfen; echte Würfe erfolgen erst bei Ausführung. Reaktionen bleiben gesondert. Nutzenwerte sind heuristisch und keine LP-Prognose, kein vollständiger Suchbaum, keine trainierte KI; Gewichte nicht empirisch kalibriert. Nicht alle Ziel- und Spezialeffekte sind vollständig modelliert. Klassisches Modell 0.3 verwendet bei Auswahl Adaptiv den Fokus-Modus. Beispielprotokoll und JSON enthalten KI-Entscheidungen. Vollständiger Tox-Shop, Nebel/Metamorphose, reale Replay-Validierung und Optimizer-Anbindung offen.

## Desk 0.25.0 – Erweiterter Tox-Shop (Engine 0.7)

Optionales Szenario für Katalog 1.32: 95 Tox-Varianten aus 34 Familien mit bereits modellierten oder teilweise modellierten Effekten. Historische Werte/Preise aus https://metabot.gg/en/spam/tox (1.28.1), historische Glückskurve aus https://metabot.gg/en/spam/tox-shop ; bekannte Änderungen: Common Spamland +4 Einkommen / Preis 1 (https://steamdb.info/patchnotes/26619300/), Bomba Preis 150 und dynamischer Todesschaden (https://steamdb.info/patchnotes/27092980/). Keine vollständige aktuelle Datenbank. Nicht unterstützte Tox wie Nebel, Metamorphose, Revenge oder Inversion sind ausgeschlossen, dadurch verändert sich die Ziehverteilung. Gleichgewichtete Ziehung innerhalb der verfügbaren Seltenheitsstufe mit Wiederholung, interpolierte historische Glücksanker, maximal zwei Rerolls als Modellgrenze. Je Seite optional ein vorab ausgewählter Familienbann, für beide Seiten wirksam; kein KI-Bann-Timing. Ein Kauf oder Skip pro Shop. Kaufscore schätzt kurz- bis mittelfristigen Nutzen, Slotverlust, Kosten und Jackpot-Opportunitätskosten; heuristische Gewichte, keine kalibrierte optimale Strategie. Kontrollmodus bleibt Standard. Modellierte Shop-Angebote, Rerolls, Käufe, Skips und Glück im Beispielprotokoll/JSON; keine reale Winrate.

## Desk 0.26.0 – Robustheitsprüfung (Engine 0.7.1)

Im Kampflabor: zwei Decks wählen, `Robustheit prüfen` starten. Drei Seed-Blöcke mit je 20/40/100 Kämpfen pro Szenario, jeder Seed einmal pro Startspieler. Identische Seed-Paare über deduplizierte Szenarien: adaptiv/fokus ohne Shop, gewählte Einstellungen, adaptiv mit Teilshop und (1.32) erweitertem Shop. 95%-Hoeffding-Intervall der A-Siegquote über unabhängige simulierte Seed-Paare (konservative Monte-Carlo-Unsicherheit, keine Unsicherheit über Spielregeln; offene Fälle nicht als Siege). Startvorteil und Seed-Spanne in Prozentpunkten. Pro Block je zwei zusätzliche Diagnosekämpfe (Wiederholung und A/B-Tausch), nicht in Stichprobe. Zustandsprüfung für LP, endliche Werte, Ergebnis und Schadens-/Heilungsbuchhaltung. A/B-Tausch kann feste Reihenfolgen/RNG-Zuordnung aufdecken, keine vollständige Zustandsvalidierung. Laufzeitlücken werden auch ohne Trace erfasst, jedoch nur explizit als unmodelled protokollierte Ereignisse; unbekannte oder approximierte Regeln bleiben im Katalog-Audit. JSON-Bericht enthält Einzelresultate, Szenarien, Seeds, Diagnose und exakte Archiv-Deckkombinationen nach Botstatus, keine Gegneridentitäten. Archiv ohne vollständige Patch-/Replay-/Entscheidungsdaten ist keine reale Kalibrierung. Kontrolltest mit synthetischen Economy- und Element-Decks: 480 Kämpfe, 0 ungültige Endzustände, alle 12 Stichproben-Wiederholungen und A/B-Tauschchecks erfolgreich. Keine Aussage zu tatsächlichen Nutzerdecks. Optimizer weiterhin nicht angebunden.

## Desk 0.27.0 – Experimenteller Kampf-Optimizer 4.0

Im Deck-Builder das Bewertungsmodell `Kampf-Optimizer 4.0 (Beta)` wählen. Die Modelle 3.1/3.0/2.0 bleiben verfügbar; Standard bleibt 3.1. Vier verschiedene eigene Karten, nur freigeschaltete Talente und Fixierungen für Kandidaten. Statische Suche 3.0 bis zum bestehenden Limit von 300'000 Talentvarianten; bis 24 verschiedene Karten-Sets mit je der besten statischen Talentvariante, bis acht passende gespeicherte Decks (Positionen erhalten). Kein globales Optimum, keine vollständige Talent-/Positionssuche. Kampfmodus beeinflusst die Vorauswahl, nicht die Endwertung; Elementmissionen nicht unterstützt. Historie wird nicht als Scorekorrektur verwendet. Referenzpool pro Lauf fest: bis zwei gespeicherte Decks, bis zwei häufige exakte Deck-/Talent-Sets bestätigter menschlicher Ranked-Archivgegner, ergänzt durch talentlose synthetische Katalog-Archetypen (drei bis fünf Referenzen). Archivtalente können als Slot 0 normalisiert sein, keine Patchzuordnung, keine globale Meta-Repräsentativität. Eigene Decks können auch Referenzen sein; Spiegelmatch ist absichtlich nicht ausgeschlossen. Adaptive KI auf beiden Seiten, ohne Terrain/Banns, bis 40 Runden, ohne Shop und mit erweitertem Shop für 1.32, sonst Teilmodell. Acht Screeningkämpfe je Kandidat/Gegner/Shop; bis acht technisch gültige Finalisten erhalten 24 weitere Kämpfe je Zelle mit disjunkten Seed-Paaren. Gemeinsame Seeds zwischen Kandidaten, je Seed einmal je Startspieler. Kleine Stichproben je Zelle, keine Unabhängigkeit zwischen Matchups vorausgesetzt. Score = 0.7 × mittlere A-Siegquote + 0.3 × schlechteste A-Siegquote einer Gegner-/Shop-Zelle. Offene Fälle zählen nicht als Siege; ungültige Endzustände und Aktivierungslimit schliessen Kandidaten aus, explizite Laufzeitlücken und statische Modelllücken werden ausgewiesen. Finale allein bestimmt Rangfolge; Screening bleibt separat sichtbar. Ergebnisexport ohne private Kontodaten, Gegneridentitäten oder Rohkatalog; Karten und Talent-IDs, Referenzen, Seeds, Resultate, Modelllücken. Übergabe an Kampflabor mit getesteter Reihenfolge. Engine 0.7.1 unverändert, historisches Shop-Modell, keine reale Ranked-Winrate. Zwölf gezielte Regressionstests einschliesslich synthetischer Zwei-Stufen-Tests erfolgreich.

## Desk 0.27.1 – Kampf-Optimizer 4.0.1 für grosse Sammlungen

Der Kampf-Optimizer nutzt bis 30'000 theoretischen Talentvarianten die exakte statische Vorauswahl. Darüber deterministische Beam-Suche: zulässige Profile aus der ganzen eigenen Sammlung, alle fixierten Talentvarianten zuerst, dann freie Karten einzeln ergänzen. Pro Zwischenstufe 48 Teilkandidaten, höchstens zwei Talentvarianten je Kartenset, im letzten Schritt bis 24 verschiedene Sets. Jede zugelassene Karte/Talentvariante wird mindestens in einem Teilkandidaten betrachtet, nicht jede vollständige Kombination. Der Teildeckscore ist eine Heuristik, synergistische Kombinationen können verloren gehen. Kein globales Optimum; die alte 300'000-Grenze blockiert Modell 4.0.1 nicht mehr. Theorieumfang, tatsächliche Bewertungen, Profilabdeckung und Suchmethode im Ergebnis und JSON sichtbar; bestehende Kampf-Screening- und Finalphase unverändert. Modelle 3.1/3.0 behalten ihre bisherigen Grenzen. Test mit synthetischen 40 Karten und zwei Profilen pro Karte (1'462'240 theoretische Varianten), Fixierung, Determinismus, Abbruch. Engine 0.7.1 unverändert.

## Desk 0.28.0 – Kampf-Optimizer 4.1 (Evolution)

Die Vorauswahl 4.0.1 bleibt erhalten. Nach dem Screening der bis 32 Ausgangskandidaten werden bis drei Generationen mit jeweils zwölf eindeutigen neuen geordneten Decks erzeugt. Die besten technisch gültigen Screening-Kandidaten (bis sechs Eltern, verschiedene Karten-/Talentsets bevorzugt) bilden die Elternpopulation; unveränderte bisherige Kandidaten bleiben im Pool. Operatoren: Ersatz einer freien Karte mit beliebigem freigeschaltetem Talent, Talentwechsel, Positionswechsel, Kreuzung zweier Eltern, zufälliges neues Deck. Fixierte Karten und Talente sowie Besitz und vier unterschiedliche Karten bleiben zwingend erhalten. Die Mutationssuche hat ein endliches Versuchsbudget und kann weniger Kinder erzeugen. Alle neuen Kandidaten durchlaufen dieselben acht Screeningkämpfe je Referenz/Shop mit gemeinsamen Seeds; dadurch vergleichbare Modellstichprobe, aber Overfitting auf diese Stichprobe möglich. Bis acht Finalisten, darunter bestes technisch gültiges gespeichertes Deck als Benchmark (sofern vorhanden), erhalten 40 neue Kämpfe je Referenz/Shop auf disjunkten Seeds. Gleicher Score 70 % Mittelwert + 30 % schlechteste Szenario-Siegquote. Maximal 2'560 + 2'880 + 3'200 = 8'640 Kämpfe bei fünf Referenzen; keine vollständige Suche. Generationen, Elternschlüssel, Mutationstypen, Fehlkompilierungen, Karten-/Talentnamen und Ergebnisdaten im Export. Fester Gegnerpool unverändert gegenüber 4.0.1; keine zusätzliche Meta-Abdeckung oder reale Kalibrierung, historische Shopdaten und bekannte Engine-Lücken bleiben. Kein Garant für Verbesserung ausser nicht abnehmendem besten gültigen Screening-Score innerhalb eines Laufs. 14 gezielte Regressionstests erfolgreich. Engine 0.7.1 bleibt unverändert.

## Desk 0.28.1 – Diagnose für Engine 0.7.2 / Optimizer 4.1.1

Im Optimierer unten den Bereich Fehlerdiagnose öffnen, vorhandenen Bericht 4.1 oder 4.1.1 als JSON importieren und Fehlerhafte Kämpfe reproduzieren klicken. Gleiche Katalogversion und gleicher Kataloginhalt bzw. Reihenfolge erforderlich. Nur betroffene Kandidaten-/Referenz-/Shop-/Phasenzellen mit ihren ursprünglichen Seeds und beiden Startseiten werden neu simuliert; maximal 2'000 Wiederholungen, bis 16 zusätzliche vollständige Trace-Wiederholungen. Trace-Auswahl: individuelle Limit-/Zustandsfehler und je ein Vertreter eines identischen Laufzeitlücken-Fingerprints, innerhalb des gemeinsamen Limits. Alle auffälligen Kämpfe bleiben mit Seed, Decks, Settings, Limitzustand und Laufzeitlücken im Export. Zellen werden auf alte/neue Aggregate verglichen; Abweichungen ausdrücklich markiert. Protokoll enthält Cast-Start, Cooldown-Änderungen (u.a. Temporality), Reset/Echo, Shopereignisse, Zustände und häufigste Aktivierungen. Trace-/Nontrace-Gleichheit wird geprüft. Keine Änderung an Kampfregeln, Sicherheitslimit oder Ranking-Logik; Root Cause erst nach Reproduktion bewerten. Neuer Optimizer-Export enthält bereits genaue Anomalie-Seeds. Dateigrössenlimit 12 MiB. 15 gezielte Regressionstests inkl. synthetischer Echo-Schleife. Diagnoseexport SPAM-Fehlerdiagnose-0.7.2.json.

## Desk 0.28.2 – Engine 0.7.3 / Kampf-Optimizer 4.1.2

Diagnose 0.7.2 reproduzierte alle 16 auffälligen Zellen: sechs Abbrüche durch Vladislaus/Transfusion mit Temporalität (255–256 Aktivierungen im Abbruchzug), 80 Laufzeitlücken durch fehlende epische Elementarherzen bei Verderbtes Herz. Transfusion erkennt nun die Max-LP-Transfer-Aktion anhand Aktionscode und Beschreibung; normale KI-Nutzung nur bei fehlender HP und lebendem Spender mit über 1 Max-LP. Auswahl minimiert heuristisch aktuellen LP-Verlust und Max-LP-Kosten. Adaptive Bewertung nutzt tatsächlichen möglichen Transfer und Spenderkosten, keine positive Standardbewertung für wirkungslose Transfers. Der Transfer heilt um den entzogenen Betrag, begrenzt durch fehlende HP, ohne Krit-/Element-/Berserk-Multiplikator. Spenderuntergrenze, Zielstrategie und genaue Triggerregel sind Modellannahmen, keine verifizierten Serverregeln. Temporalität wirkt bei positiver tatsächlicher Heilung; echte Mehrfachaktivierungen weiterhin möglich, Echo/Reset und Limit 256 unverändert. Verderbtes Herz zieht aus den sechs epischen Elementarherzen (Patch 1.29: https://steamdb.info/patchnotes/26433924/); fehlende Einträge bei Katalog 1.32 aus versionierter historischer Shop-Referenz (5 Elementpunkte), vorhandene Katalogwerte bevorzugt. Kein globaler Austausch der Passivpools. Diagnose akzeptiert 4.1/4.1.1/4.1.2; alten Bericht 4.1 erneut importieren. Abweichungen in alten Aggregaten sind nach Regelkorrektur erwartet; entscheidend sind neue Limit-/Lückenzahlen, keine ungültigen Zustände. 16 gezielte Regressionstests bestanden; ursprüngliche Nutzerkämpfe noch nicht unter 0.7.3 wiederholt.
