# Gewimmel 2

Ein Ameisenstaat in einem verlassenen Klimahaus. Spielen: https://ftigiser-collab.github.io/Mahlzeit-/

Teil 1 (Mutationen, Garten und Tiefsee) liegt unverändert in [`teil1/`](teil1/) und ist unter https://ftigiser-collab.github.io/Mahlzeit-/teil1/ spielbar. Alte Spielstände bleiben dort erhalten.

- **Draußen:** Tippen schickt die Horde los, Wischen verschiebt den Blick, zwei Finger zoomen. Die Gruppen (Sammeln, Kampf, Tiere) lassen sich einzeln schicken. Ausschwärmen, Rückzug, Raserei und Köder sind Knöpfe.
- **Auskunft:** Ein Tipp auf einen Vorrat zeigt Einnahmen und Ausgaben der letzten acht Minuten und was er kostet. Ein Tipp auf die Ameisenzahl zeigt, wer in der Horde ist, im Bau arbeitet oder verletzt ist. „Heim“ holt alle zurück zum Bau.
- **Sechs Hallen, ein Kreislauf:** Wintergarten, Tropenhaus, Moorhaus, Wüstenhaus, Kältekammer, Klimazentrale. Eine Wärmepumpe verbindet sie. Wer einen Regler repariert, öffnet die nächste Halle und verändert eine andere.
- **Betriebsplan:** Licht, Hitze, Regen, Nebel und der Putzroboter kommen zu festen Uhrzeiten. Ein Spieltag dauert acht Minuten.
- **Gegner:** weniger, dafür gefährlicher. 45 Arten in vier Größen (jung, normal, alt, Koloss), mit Revier, Schlafzeiten, Misstrauen und Sättigung. Angriffe werden rot angesagt. Sechs Herrscher, sechs fremde Völker.
- **Bau:** Läuft neben der Welt weiter. Läuse einfangen und melken, Beete pflanzen, jäten und ernten, Eiern eine Aufgabe geben, Arbeiterinnen zuteilen, Eindringlinge vertreiben. Die Lage einer Kammer zählt.
- **Zucht statt Mutation:** Ameisenlinien für Kiefer, Panzer, Hinterleib und Beine in je drei Stufen, dazu sechs Staturen. Alles ist an den Tieren zu sehen.
- **Aufnehmen:** Erschöpfte Tiere heimtragen, im Stall pflegen, in die Horde schicken.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `js/daten.js` | Hallen, Tiere, Völker, Kammern, Linien, Fundstücke, Preise |
| `js/karte.js` | Lage der Dinge, Hindernisraster, Wegfelder |
| `js/regeln.js`, `js/bauregeln.js` | Regeln der Welt und des Baus ohne Grafik, laufen auch in Node |
| `js/stand.js` | Spielstand, Preise, Ziele |
| `js/texte.js` | Texte |
| `js/formen.js`, `js/tiere.js`, `js/altbestand.js`, `js/landschaft.js`, `js/hallen.js`, `js/effekte.js`, `js/optik.js` | Modelle, Gelände, Effekte (three.js in `lib/`) |
| `js/feld.js`, `js/bau.js` | Darstellung von Welt und Bau |
| `js/ton.js`, `ton/` | Klang und Musik |
| `js/haupt.js`, `js/zeichen.js` | Ablauf, Oberfläche, Steuerung |
| `js/kontext.js` | Auskunft zu Vorräten, Horde und Uhrzeit |

Kein Bauschritt. Lokal starten: `python3 -m http.server`. Nach jeder Änderung `python3 packe.py <nächste Fassung>` aufrufen, das setzt `?v…` in allen Adressen und schreibt `sw.js` neu.

`node test/spieler.mjs 4` lässt einen Testspieler vier Stunden spielen und zeigt Tempo, Verluste und Kampfeinschätzung.
