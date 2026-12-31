# Gewimmel

Ein Ameisenstaat unter einem Haus am Meer. Du führst eine mutierte Ameise mit dem Daumen, dein Schwarm kämpft und trägt von allein.

- **Draußen:** Ziehen = laufen, Tippen oder Knopf = springen (der Schwarm springt mit). Ein Tag dauert zweieinhalb Minuten.
- **Mutationen:** 15 Organe in fünf Körperbereichen, jedes mit drei Stufen. Wer ein Tier besiegt und sein Organ heimträgt, kann es anbauen.
- **Fusionen:** Acht Organpaare verschmelzen, wenn beide am Körper sind.
- **Schwarm:** sieben Einheiten (Arbeiterin, Soldatin, Trägerin, Schützin, Flugameise, Türhüterin, Sprengameise), verteilt auf fünf Trupps.
- **Tiere:** 35 Arten, sechs davon Endgegner, dazu sechs Mutationsformen.
- **Jeder Tag anders:** Tageslaunen, Aufträge und je Revier ein Großereignis. Nach dem Endgegner lässt sich eine Flutstufe wählen: stärkere Gegner, mehr Beute.
- **Bau:** acht Kammern, zwei davon produzieren auch offline.
- **Zwei Welten:** drei Reviere im Garten, drei in der Tiefsee, je ein Endgegner.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `js/daten.js` | Tiere, Lasten, Fundstücke, Mutationen, Kammern, Reviere, Preise |
| `js/sim.js` | Regeln eines Tages ohne Grafik, läuft auch in Node |
| `js/stand.js` | Spielstand, Käufe, Produktion, Abrechnung |
| `js/geschichte.js` | Texte |
| `js/optik.js` | Nachbearbeitung (Leuchten, Makro-Unschärfe, Lichtbahnen), schaltet sich auf schwachen Geräten ab |
| `js/formen.js`, `js/tiere.js`, `js/welt.js`, `js/feld.js`, `js/bau.js` | Grafik (three.js in `lib/`) |
| `js/ton.js`, `ton/` | Klang und Musik |
| `js/haupt.js`, `js/zeichen.js` | Ablauf, Oberfläche, Steuerung |

Kein Bauschritt. Lokal starten: `python3 -m http.server`.

`node test/kampagne.mjs 0,0.4,0.8 v` spielt die Kampagne mit Testspielern durch. Nach jeder Änderung `VERSION` in `sw.js` hochzählen.
