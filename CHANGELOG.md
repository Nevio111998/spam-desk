## 0.35.0 – Ranked-Optimizer 4.7

- Ranked-Suche mit 100 % Tox-Shop; Kontrolle ohne Shop nur im Finale, nicht gewertet.
- Worst-Case und technische Rangzulassung nur aus gewerteten Shop-Kämpfen; getrennte Kontrollstatistik und Exportmetadaten.
- Engine 0.7.4 unverändert.

## 0.34.0 – Tox-Shop-Verbesserung

- Engine 0.7.4 / Kampf-Optimizer 4.6.2: unterschiedliche Shopangebote, dokumentierte Glückstabelle bis 50, Casino, Schnäppchen, Magische Münze.
- Reroll-Nutzen abhängig von erreichbarer Seltenheit, Budget und vorhandenen Angeboten; Kauf-/Sparheuristik verbessert, Trace erweitert.
- Kein vollständiger 1.32-Shop; keine Addon-Änderung.

## 0.33.2 – Gegnerpool und Modellwahl

- Kampf-Optimizer als Standard; importierter Pool aktiviert Kampfmodell und ausreichendes Suchbudget automatisch.
- Alte Modelle können nicht versehentlich mit importiertem Gegnerpool laufen; bestehende Beam-Suche unverändert.

## 0.33.1 – Manueller Gegnerbenchmark

- Separater lokaler Benchmark-Import mit 3–12 selbst zusammengestellten Decks, gleich gewichtet; keine vorgetäuschte Ranked-Statistik.
- Optimizer 4.6.1; Engine 0.7.3 unverändert.

# Changelog

## Desk 0.33.0
- Kampf-Optimizer 4.6: lokaler, freigabebasierter Ranked-Meta-JSON-Import mit exaktem Patch, Zeitraum, Rangbereich, Quellenlink, Deckauftritten und Karten-/Talentvalidierung; kein Scraping oder automatischer Drittanbieterabruf. Vorlage und Karten-/Talent-ID-Liste exportierbar.
- Eigener Meta-Modus wählt bis 5/8/12 häufigste modellierbare importierte Deckvarianten unabhängig vom eigenen Besitz, ohne synthetische Auffüllung. Gewichte nach beobachteten Deckauftritten innerhalb des abgedeckten Pools; Abdeckung und unbekannte Talente/Positionen ausgewiesen. Score 70% gewichteter Mittelwert (Shop-Szenarien gleich gewichtet), 30% schlechteste Zelle; gewichtete Shop-Ergebnisse separat. Turnier im Meta-Modus deaktiviert; Standard-Modus bleibt erhalten.
- Engine 0.7.3 unverändert, 21 gezielte Tests bestanden. Importdaten vom Nutzer bestätigt, nicht unabhängig verifiziert; reale Meta-Daten, API-Freigabe, Holdout-Gegner und Kalibrierung offen. Snapshot lokal im Browser, nicht im Archiv-Backup.

## Desk 0.32.0
- Kampf-Optimizer 4.5: separates Finalisten-Turnier (jeder gegen jeden, ohne/mit Tox, beide Startseiten, 24/40/60 Kämpfe je Paarung und Shop). Maximal 15/28/66 Paarungen und 720/2’240/7’920 Zusatzkämpfe. Referenzranking und Favoritenauswahl unverändert.
- Turnierranking nach Siegen geteilt durch alle Kämpfe, offene Kämpfe kein Sieg für beide; ungültige Zustände oder Aktivierungsabbrüche schliessen die betroffenen Decks vom Turnierranking aus. Zwei Matchup-Matrizen, einzelne Paarungen und separate Seeds im Export. Turnierfehler mit bisheriger Diagnose reproduzierbar.
- Maximalbudgets 6’000 / 21’184 / 80’496 Kämpfe. Engine 0.7.3 unverändert; 20 gezielte Regressionstests bestanden. Keine unabhängigen externen Testgegner oder reale Kalibrierung.

## Desk 0.31.0
- Kampf-Optimizer 4.4: nach Screening und Evolution erhalten bis 12/16/24 vielfältige Kandidaten zusätzliche 12/16/24 Kämpfe je Gegner und Shop (Schnell/Standard/Intensiv). Zusammen 18/24/36 Kämpfe je Zelle, gleich grosse Stichproben für die vertiefte Rangliste. Nur vertieft geprüfte technisch gültige Kandidaten gelangen ins Finale. Eigenes Deck und früherer Favorit als Benchmarks reserviert, höchstens zwei Varianten je Kartenset.
- Drei disjunkte Seed-Blöcke, gewichtete Zusammenführung der ursprünglichen und zusätzlichen Ergebnisse; finale Seeds unverändert getrennt. JSON enthält refineSeeds, refineFights, refineSelection, refineExtra und refined. Fehlerdiagnose kann zusätzliche Stichprobe reproduzieren; Favoritenimport unterstützt 4.4.
- Maximalbudgets 5’280 / 18’944 / 72’576 Kämpfe. Engine 0.7.3 unverändert, 19 gezielte Tests bestanden. Weiterhin heuristische Vorauswahl, kein sequenzieller Signifikanztest; Elternwahl der Evolution bleibt beim ersten Screening. Unabhängige Gegner und Finalduelle offen.

## Desk 0.30.0
- Kampf-Optimizer 4.3: maximal zwei Varianten pro identischem Vier-Karten-Set im Finale; unterschiedliche Kartensets zuerst, reservierte Benchmarks für bestes gültiges gespeichertes Deck und einen früheren Finalisten. Elternvielfalt nach Karten- statt Karten-/Talentset.
- Lokaler Favoritenspeicher je synchronisiertem Konto: bis acht verschiedene Kartensets, automatische Übernahme von bis drei unterschiedlichen Finalsets je erfolgreichem Lauf, Import alter Optimizer-JSONs 4.0 bis 4.3. Besitz, Talente und Fixierungen bei neuer Suche geprüft; alte Scores nicht für die neue Rangfolge verwendet. Lokaler Speicher noch nicht im Archiv-Backup; Löschen über Favoriten oder Reset.
- Suchbudgets inkl. acht zusätzlicher Favoriten: maximal 3’840 / 14’848 / 58’752 Kämpfe. Engine 0.7.3 und Referenzlogik unverändert; 18 gezielte Regressionstests erfolgreich. Adaptive Stichprobe und unabhängige Gegner noch offen.

## Desk 0.29.0
- Kampf-Optimizer 4.2: Suchintensität Schnell / Standard / Intensiv (bis 5/8/12 Referenzen, 1/3/6 Generationen, 6/8/12 Screening- und 24/40/60 Finalkämpfe je Gegner und Shop). Maximal 3’360 / 13’824 / 56’448 Kämpfe; tatsächlicher Aufwand abhängig von Kandidaten und Referenzen.
- Referenzpool: verschiedene Karten-Sets, eindeutige Namen, bis zwei gespeicherte Decks und zwei bestätigte Archivgegner; synthetische Rollen-/Elementarchetypen mit Wiederverwendungsgrenze zwei angestrebt, deterministische Lockerung bei fehlenden Alternativen. Auswertung der tatsächlichen Diversität und Budgetdaten im JSON. Diagnoseimport bis zwölf Referenzen kompatibel.
- Engine 0.7.3 unverändert. 17 gezielte Tests bestanden; keine reale Kalibrierung, keine getrennten Testgegner oder direkten Finalduelle in dieser Version.

## Desk 0.28.2
- Engine 0.7.3: Transfusion nur bei fehlenden LP und geeignetem lebendem Spender einplanen. KI berücksichtigt tatsächlich mögliche Heilung und Spenderverlust. Transfer heilt um den tatsächlich entzogenen Max-LP-Betrag (ohne Schadens-/Krit-/Elementmultiplikator). Spenderuntergrenze 1 Max-LP bleibt Modellannahme. Temporalität reduziert Cooldowns nach positiver tatsächlicher Heilung, nicht bei 0 LP; genaue Servertriggerregel unbestätigt. Echo/Reset und Sicherheitslimit unverändert.
- Verderbtes Herz: sechs epische Elementarherzen aus Katalog, fehlende Werte bei 1.32 aus versionierter Shop-Referenz (historische Werte, nicht serververifiziert). Keine Resistenz-/Vitalherzen im Pool.
- Optimizer 4.1.2, Diagnoseimport unterstützt alte und neue Berichte. 16 gezielte Tests bestanden. Sechs ursprüngliche Abbruchkämpfe und 80 Talentlücken müssen mit Nutzerkatalog erneut geprüft werden.

## Desk 0.28.1
- Engine 0.7.2 / Kampf-Optimizer 4.1.1: Diagnose-only, Kampfregeln und Sicherheitslimit unverändert. Fehlerhafte Kämpfe erhalten genaue Seed-, Startseiten-, Rundendaten, Cooldown-Ursachen und Limit-Zustand.
- Import bestehender Optimizer-Berichte 4.1/4.1.1: nur auffällige Zellen erneut simulieren (max. 2’000 Kämpfe), bis 16 vollständige Fehler-Traces, Vergleich mit Original und JSON-Export. Beim Nutzerbericht sind 160 Wiederholungen erforderlich. Kein erneuter kompletter Optimizer-Lauf nötig.
- 15 gezielte Regressionstests bestanden, inklusive synthetischer 100%-Echo-Schleife und Trace-/Nontrace-Gleichheit; reale Fehlerursache noch nicht reproduziert.

## Desk 0.28.0
- Kampf-Optimizer 4.1: evolutionäre Kandidatensuche nach dem bisherigen Screening. Bis drei Generationen mit je zwölf neuen Decks, Karten-/Talent-/Positionsmutation, Kreuzung, zufällige Kandidaten; Elternwahl anhand simuliertem Score, unveränderte Elite, Besitz und Fixierungen bleiben erhalten.
- Finale 40 statt 24 Kämpfe je Gegner/Shop; bestes technisch gültiges gespeichertes Deck als Benchmark reserviert, disjunkte Finalseeds. Generationsübersicht, Abstammung und Karten-/Talentnamen im JSON. Bis 8'640 Kämpfe, 14 gezielte Regressionstests; Engine 0.7.1 unverändert. Keine reale Kalibrierung.

## Desk 0.27.1
- Kampf-Optimizer 4.0.1: grosse Sammlungen ohne Kartenfixierung. Bis 30'000 Talentvarianten exakte Vorauswahl, darüber deterministische Beam-Suche mit 48 Teilkandidaten und höchstens zwei Talentvarianten je Teil-Kartenset. Alle zugelassenen Karten-/Talentprofile werden berücksichtigt, aber nicht alle Kombinationen. Suchumfang, theoretischer Suchraum und Fortschritt sichtbar und im JSON. Alte Modelle behalten ihre bisherigen Grenzen.
- Regressionstest für 1'462'240 theoretische Talentvarianten, Fixierungen, Reproduzierbarkeit und Abbruch. Kampf-Engine unverändert.

## Desk 0.27.0
- Experimenteller Kampf-Optimizer 4.0 als zusätzliches Bewertungsmodell: statische Vorauswahl bis 24 Kartensets und bis acht passende gespeicherte Decks; drei bis fünf feste Referenzgegner aus eigenen Decks, bestätigtem menschlichem Ranked-Archiv und synthetischen Katalog-Archetypen.
- Gepaarte Startspieler, adaptive Kampf-KI, Kontroll- und Shop-Szenarien, acht Screening- und 24 Finalkämpfe pro Gegner/Shop, maximal acht Finalisten mit getrennten Seeds. Score 70 % Mittelwert + 30 % schlechteste Zelle. Offene Fälle keine Siege; ungültige Endzustände und Aktivierungslimits schliessen Rangwertung aus. Matchup-Tabelle, Modelllücken, JSON-Export und Übergabe an Kampflabor. Zwölf gezielte Regressionstests; Engine bleibt 0.7.1, keine reale Kalibrierung.

## Desk 0.26.0
- Engine 0.7.1: Robustheitsprüfung im Kampflabor über drei Seed-Blöcke und gepaarte Startspieler, gemeinsame Seeds für Strategie-/Shop-Szenarien, konservative Monte-Carlo-Intervalle, Startvorteil und Seed-Spanne, Zustandstests und A/B-Tausch-Diagnose.
- JSON-Validierungsbericht mit Einzelresultaten, Einstellungen, Modelllücken und getrenntem Archivvergleich. Laufzeitlücken auch ohne Trace erfasst. Elf gezielte Regressionstests; keine reale Kalibrierung oder Optimizer-Anbindung.

## Desk 0.25.0
- Engine 0.7: erweitertes, ausdrücklich historisches Tox-Shop-Szenario mit 95 Varianten in 34 Familien, bekannten Preisänderungen für Spamland/Bomba, Glück, Rerolls, Skip, gemeinsamen Szenario-Banns und Slot-Ersatz. Kaufheuristik wägt Team-/Kartennutzen gegen Slot- und Spamton-Kosten ab; Jackpot beeinflusst Sparentscheidungen.
- Shop-Option, Angebots-/Kaufprotokoll, Reroll-/Skip-Zähler und JSON-Einstellungen; Kontrolltest und vorheriges Teilszenario bleiben erhalten. Kein vollständig verifizierter Shop für 1.32. Zehn gezielte Kampf-Regressionstests.

## Desk 0.24.0
- Engine 0.6: neue adaptive Kampfstrategie (Beta), mit dynamischer Reihenfolge, gemeinsamen legalen Zielkandidaten, Wahlzweigen, erwarteten Krit-/Treffereffekten, Kill-Nutzen, Heilung, Kontrolle, Elementaufbau und Kosten. Situative Fähigkeiten und teure Aktionen können zurückgehalten werden. Alte Fokus-/Bedrohungs-/Resistenz-/Zufallsmodi bleiben verfügbar.
- Deterministische, zustandsabhängige Nutzenheuristik ohne Zugriff auf zukünftige Zufallswürfe; protokollierte KI-Entscheidungen. Neun gezielte Kampf-Regressionstests. Noch keine validierte Ranked-Spielstärke und kein vollständiger Tox-Shop.

## Desk 0.23.4
- Engine 0.5.4: Antizipation (Startphase, gemeinsames Einzelziel), einmaliger Konter unter 25% LP mit Reaktionswarteschlange, zufälliger katalogbasierter Angriff in Zug 6 und zufällige Startpassive für Nouvelle vie sowie TCoeurCorrompu, soweit im geladenen Pool vorhanden.
- Reaktionsereignisse im Protokoll; acht gezielte Kampf-Regressionstests. Timing, Auswahlpool, Slots und Kosten-/Cooldown-Verhalten der erzwungenen Fähigkeiten bleiben Modellannahmen; Transformation und Nebel weiterhin offen.

## Desk 0.23.3
- Engine 0.5.3: sechs weitere Talenttypen mit zeitgesteuertem Slot-Ersatz (Bomba/Immunität/Elementaratem), LP-abhängiger Evolution ursprünglicher Passive, 10%-Heilungsumkehr bei direkten gegnerischen Angriffen und einmaliger Revitalisierung.
- Horn-Fähigkeiten setzen LP auf einen Zielprozentsatz; Immunitäts- und Mysterium-Slotaktionen modelliert. Freie Ziel-/Slotwahl, Seltenheitsübergänge und Triggergrenzen bleiben ausdrücklich approximiert. Sieben gezielte Kampf-Regressionstests einschliesslich neuer Szenarien.

## Desk 0.23.2
- Engine 0.5.2: getrennte Zufallsziehung für Ziel und Element, 10 weitere Talentereignisse (Einkommen, Start-/Zugbeginn, Phönix, Präzision), Racket je effektivem Treffer statt pauschal je Fähigkeit, Max-LP-Transfer und Unterscheidung LP/Max-LP. Triggergranularität und Transferrandfälle bleiben Modellannahmen.
- Beispielkampf als lokaler JSON-Export mit Decks, Einstellungen, Abdeckung, Kartenstatus, LP, Elementboni, Cooldowns, Tox und Ereignissen. Keine Kontodaten im Export.

## Desk 0.23.1
- Engine 0.5.1: zusätzliche katalogbasierte Talent-Trigger nach Talent-ID (Krit/Präzision, Heilung, Tod, Echo, Spamtons und Resistenzen); Incisif wirkt auf das eigene Team. Resistenzänderungen begrenzt, LP-/Max-LP-Effekte korrigiert, globaler Krit-Effekt unterscheidet beide Teams. Weitere Sondertalente und Shop bleiben offen.

## Desk 0.23.0 (Entwicklungsstand)
- Ereignis-Engine 0.5: Grundschaden/Heilung vor Elementmultiplikator, unmittelbares Echo/Reset/Avenger, erneute Bereitschaft nach Cooldown-Reduktion, 256-Aktivierungen-Sicherheitslimit mit separatem offenen Ergebnis.
- Fehlende-LP-Schaden: historische 50%-Annahme ausdrücklich unvollständig; Gift speichert Max-LP bei Vergiftung, Freeze-Ende für eigene/gegnerische Seite getrennt, korrigierte teamweite Krit-Effekte und teilweise Resistenzaktionen.
- Vollständiger lokaler Katalog-Audit über alle Karten und Talentvarianten, optionales Arena-Gelände, strategische Zielwahl (Beta), Treffer-/Heilprotokoll mit Ziel und LP. Kein vollständiges Ranked-Modell, Shop weiter eingeschränkt.

## Desk 0.22.0
- Kampflabor: beidseitige Ereignis-Engine 0.4, dynamische Kartenwerte, Status und Todestrigger, ausführlicheres Protokoll, 40 Runden standardmässig, optional historisches Tox-Teilszenario. Engine 0.3 bleibt verfügbar.

## Desk 0.21.1
- Performance: standardmässig alle Partien und Gegner; Decktests zählen unbekannten Botstatus im Gesamtergebnis mit.

## Desk 0.21.0
- Performance-Tracker: echte Ranked-Verläufe, vollständige 10/20/50-Fenster, Serien, UTC-Tage/Wochen, Deckentwicklung und Wilson-Intervalle.
- Prospektive, lokale kontogebundene Decktests aus Optimierer und gespeicherten Decks, Modellreferenz und JSON-Bericht. Keine Rang-/MMR-Schätzung.

## Desk 0.20.0
- Sammlungsstrategie: gesamter Katalog, fehlende Basiskarten und Talente, statische Einzelersetzung und ausgewählte Robustheitstests.
- Kaufprioritäten für exportierte Angebote, Budgetreserve, Vielseitigkeit und JSON-Bericht. Kein automatischer Kauf.

## Desk 0.19.0
- Deck-Vergleich: zwei/drei Decks aus Sammlung, Empfehlungen oder freien Kombinationen; 48/240 identische Druckmodell-Szenarien je Deck.
- Schaden/Überleben/Elemente als Verlaufskurven, Robustheit, Economy, Kartenbeiträge, Abdeckung, getrennte echte Ranked-Historie und JSON-Export.

## Desk 0.18.0
- Patch-Analyse: versionierter Katalogvergleich, lokale Historie, Buff-/Nerf-Hinweise, Fähigkeiten, Talente, Passive und Tox-/Regelglossar.
- Eigene Karten und betroffene Decks, statischer Modellvergleich, JSON-Bericht. Historische Versionen verändern aktiven Katalog nicht.

## Desk 0.17.1
- Robustheitsmodell 3.1: einzelne Zufallsereignisse, dynamische Kritwerte, effektive Vampirheilung, Kartenverlust, Trigger und Elementmotoren.
- 48 synthetische Druckszenarien je vorausgewähltem Deck, Mittelwert/P20/P80/SD/CV, sichtbare nicht abgedeckte Mechaniken. Keine echte Winrate.

## Desk 0.17.0
- Deck-Builder 3.0: 12-Zug-Strategiemodell, frühe/späte Phase, Echo, Wahlzweige, Talent- und Elementmotoren.
- Max-LP-Entzug getrennt, Jackpot-Kontostands-Sensitivität, Resistenzherz, Rollen und Unsicherheiten. Exakte Suche mit Abbruch; Modell 2.0 als Vergleich.
- Meta, Shop, Kampflabor, Export und Sync unverändert.

## Desk 0.16.1
- Sammlungsexport: separate versionierte Tox-/Regelreferenzen, 1.32-Patchbeleg, Tierz-Quellenstatus und persönliche Matchaggregate.
- Keine erfundenen aktuellen Meta-Winrates oder vollständigen Shopdaten. Kein Sync- oder Simulatorupdate.

## Desk 0.16.0 / optional Sync 2.1.2
- Vollständiger bilingualer Sammlungsexport (JSON/CSV), eigene oder alle Karten, Originaldaten und Metadaten.
- Gleichversionsprüfung, vollständige Fähigkeiten/Talente/Passivdaten, Besitz und gespeicherte Deckzuordnung; unbekannte Werte null.
- Optional aktuelle DE/EN-Paarprüfung und lokale Sprachdateien. Keine Änderungen an Simulation oder Deckoptimierung.

## Desk 0.15.2 (Kampflabor 0.3)
- Fix mehrteiliger Flächenangriffe, Shado-Vampirismus, AoE, Brutal, Reset; Schadensanteil ausgewählter Wahlfähigkeiten.
- Eingeschränktes Tox-Szenario und Aktionsprotokoll, getrennte Ergebnisse vor/in Overtime. Standard 19 Runden, keine erzwungene Siegquote.

## Desk 0.15.1 (Kampflabor 0.2)
- Overtime ab Runde 20, Standard 40 Runden, Kampfdiagnose mit Aktivierungen, Treffern, Schaden und Overtime-Verlust.
- Spamton-Einkommen, Jackpot, Vitalentzug, LP-Zuwachs, ausgewählte Provokation, Abheben und Resilienz; Modellgrenzen ausgewiesen.
- Warnungen bei hoher Limit-/Overtimequote und Kämpfen ohne Schaden.

## Desk 0.15.0 (Sync 2.1.1 unverändert)
- Kampflabor Beta: zwei frei wählbare Decks, Katalogtalente, Zielstrategien, Seed und 100–2’000 lokale Kämpfe.
- Modellierte Grundfähigkeiten, Resistenzen, CDs, Elementbonus und ausgewählte Passive; fehlende Mechaniken und Rundenlimit ausdrücklich ausgewiesen.
- Startspielerwechsel, Kartenstatistiken, Beispielkampf, realer Archivvergleich; Übergabe aus Optimierer, Meta und eigenen Decks.

## Desk 0.14.0 (Sync 2.1.1 unverändert)
- Meta-Labor: relative theoretische S–D-Tiers, Strategie- und Besitzfilter, Katalogtalente.
- Beam-Suche über gesamten Katalog, Top 10 verschiedene Karten-Sets, spielbare Ersatzdecks und Shop-Zieldeck.
- Persönliche Ranked-Historie getrennt vom Modell, keine globalen Winrate-Behauptungen.

## Desk 0.13.3 / Sync 2.1.1
- Addon-seitige Zeitbegrenzung für Tababfrage und Export, verspätete Injektion startet keinen Export.
- Bridge-Antwort begrenzt, Website wartet etwas länger als Bridge. Keine automatischen Wiederholungen; bessere Fehlermeldungen. Speicher und Berechtigungen unverändert.

## Desk 0.13.2
- Lazy-Loading ohne hidden/display:none; Bild bekommt vor dem Abruf eine sichtbare Layoutfläche und wird erst nach Laden eingeblendet.
- Fallback auf kleine offizielle Illustration, automatische Einzelbildprüfung bei bereits aktivierten Bildern; kein Neuaufbau laufender Optimiererberechnungen.

## Desk 0.13.1
- Einzelbildtest mit 8-Sekunden-Abbruch, keine Serienabrufe bei nicht erreichbarer Quelle; einstellbarer offizieller Datenordner.
- Klarere Sync-Statusmeldungen und kürzerer automatischer Timeout. Addon und Archiv unverändert.

## Desk 0.13.0 (Sync 2.1.0 unverändert)
- Optionale offizielle Kartenillustrationen mit Künstlernachweis und sicherem Fallback.
- Karten-Detailansicht, Resistenzen, Fähigkeiten und Talentbesitz; Seltenheitsfilter.
- Kartenbilder in Sammlung, SpamDex, eigenen Decks und Optimierer. Keine Bildkopien im Repository, Opt-in nach Prüfung der Nutzungsbedingungen.

## Desk 0.12.0 (Sync 2.1.0 unverändert)
- Kombinierte Matchfilter, Deck-/Talent-/Kartenstatistiken, Matchups und Niederlagenvergleich.
- Stichprobengrössen und Wilson-Intervalle, fehlende Werte nicht als Null behandelt.
- Gefilterter CSV-Export; unverändertes Archiv und Addon.

## Desk 0.11.0 / Sync 2.1.0
- Shop-Berater: reduzierte tägliche und halbtägige Angebote, Kosten, Status und Währungen.
- Budget-/Reserveplanung und Einzelkauf-Screening für fehlende Karten und Talente gegen bestehende Decks.
- Wunschliste auch ohne Shopdaten; keine Käufe oder erfundenen Preise.
- Einmaliges Sync-Addon-Update für neue Exportfelder; Origin und Archivschema unverändert.

## Desk 0.10.0 (Sync 2.0.1 unverändert)
- Optimierer 2.0: Kampfprofile, Elementmotor, exakte Talent-/Kartenfixierung, historische Vergleichswerte und optional kleine geglättete Ranked-Korrektur.
- Präzisere Abklingzeit- und feste Talent-LP-Berechnung; bekannte passive Effekte, klar ausgewiesene Modellgrenzen.
- Bedingte Tox- und Positionsvorschläge, Risikoanalyse und Vergleich gespeicherter Decks.
- Kompakter Header und Navigation; Website-Hinweise in Einstellungen.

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
