# Mahlzeit

Ein-Daumen-Spiel fürs Handy: Halten taucht, Loslassen springt. Du bist ein Wurm, frisst dich durch fünf Reviere und wächst dabei sichtbar.

- **Jagd:** Länge ist Leben. Ketten vervielfachen die Biomasse, sauberes Eintauchen gibt Schwung.
- **Organe:** sechs Stück mit je vier Stufen. Jede Stufe ändert Aussehen und Spielweise.
- **Bau:** sechs Kammern. Heimgebrachter Bernstein schlüpft, die Brut jagt von allein, auch offline.
- **Ereignisse:** jede Jagd bringt etwas Besonderes, von der Karawane bis zum Kopfgeldjäger.
- **Geschichte:** 20 Schriftstücke, fünf Geschwister, ein Ende.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `js/daten.js` | Formen, Organe, Kammern, Reviere, Beute, Endgegner, Preise |
| `js/sim.js` | Spielregeln ohne Grafik, läuft auch in Node |
| `js/stand.js` | Spielstand, Käufe, Belohnungen, Brut |
| `js/geschichte.js`, `js/akten.js` | Texte |
| `js/welt.js`, `js/wurm.js`, `js/modelle.js`, `js/nest.js`, `js/mini.js`, `js/partikel.js`, `js/ansicht.js` | Grafik (three.js, liegt in `lib/`) |
| `js/ton.js`, `ton/` | Geräusche (ein Sprite) und Musik in drei Spuren je Revier: ruhig, treibend, Endgegner. Herkunft in `QUELLEN.md` |
| `js/haupt.js` | Ablauf, Oberfläche, Eingabe |

Kein Bauschritt. Lokal starten: `python3 -m http.server`.

## Balance prüfen

`node test/kampagne.mjs 0,0.3,0.7` spielt die Kampagne mit Testspielern verschiedener Stärke durch, `node test/mess.mjs` misst einzelne Reviere. Stellschrauben: `hunger`, `wf`, `bioF` je Revier und die Preise in `js/daten.js`.

Nach jeder Änderung `VERSION` in `sw.js` hochzählen.
