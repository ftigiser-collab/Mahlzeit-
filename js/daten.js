// GEWIMMEL 2 – alle Werte und Namen. Eine Einheit ist eine Ameisenlänge, eine Spielstunde sind 20 Sekunden.
export const FASSUNG = '2.1';
export const STUNDE = 20, TAGLANG = 24 * STUNDE;
export const PI2 = Math.PI * 2;

// ---------- Rohstoffe ----------
export const ROH = ['h', 'f', 'g', 'b'];
export const FRESSEN = 0.0045; // Honigtau je Kopf und Sekunde
export const ROHNAME = { h: 'Honigtau', f: 'Eiweiß', g: 'Grünschnitt', b: 'Baustoff' };

// ---------- Kasten ----------
export const KASTEN = {
  arb: { name: 'Arbeiterin', mz: 'Arbeiterinnen', hp: 10, biss: 2.2, takt: 0.55, v: 6.7, trag: 1, r: 0.5, gr: 1, platz: 1, kosten: { h: 8 }, zeit: 26, text: 'Trägt, melkt, gräbt, pflegt. Beißt, wenn es sein muss.' },
  sol: { name: 'Soldatin', mz: 'Soldatinnen', hp: 30, biss: 6.4, takt: 0.6, v: 6.3, trag: 0.6, r: 0.6, gr: 1.24, platz: 1, kosten: { h: 12, f: 12 }, zeit: 44, text: 'Großer Kopf, große Kiefer, kurze Sätze. Steht vorn.' },
  sae: { name: 'Schützin', mz: 'Schützinnen', hp: 13, biss: 6.2, takt: 1.05, v: 6.5, trag: 0.5, r: 0.5, gr: 1.05, platz: 1, weit: 8.5, kosten: { h: 18, f: 14 }, zeit: 46, linie: 'saeure', text: 'Verspritzt Ameisensäure auf acht Längen. Trifft auch Fliegendes, Panzer nützt nichts.' },
  maj: { name: 'Riesin', mz: 'Riesinnen', hp: 150, biss: 26, takt: 0.8, v: 5.4, trag: 7, r: 1.05, gr: 2.15, platz: 4, kosten: { h: 60, f: 90 }, zeit: 100, brut: 3, text: 'Zählt für vier. Hebt, was sonst keine hebt, und hält aus, was sonst keine aushält.' },
};
export const KASTE_IDS = Object.keys(KASTEN);

// ---------- Hallen: ein Haus, eine Wärmepumpe, sechs Klimazonen ----------
// m = Mitte der Halle. Alle Koordinaten innerhalb einer Halle sind örtlich (-58 bis 58).
export const HALB = 60;
export const HALLEN = {
  garten: { name: 'Wintergarten', m: [0, 0], kurz: 'Gemäßigt', klima: '19 Grad, trocken, Reste einer Teestunde', farbe: '#8fb84a', herr: 'mantis', volk: 'rot', nest: [40, 34], lager: [-37, -37], teil: 'sicherung', regler: [38, -47], reglerName: 'Sicherungskasten', posten: null },
  tropen: { name: 'Tropenhaus', m: [0, 124], kurz: 'Regenwald', klima: '28 Grad, Regen um 16 Uhr', farbe: '#2f9a5a', herr: 'vogelspinne', volk: 'blatt', nest: [38, -16], lager: [-38, 34], teil: 'ventilgriff', regler: [44, 42], reglerName: 'Beregnungsventil', posten: [-16, -24], postenName: 'Unter dem Thermosbecher' },
  moor: { name: 'Moorhaus', m: [-124, 0], kurz: 'Sumpf', klima: '16 Grad, nachts Nebel', farbe: '#7a8a5a', herr: 'kroete', volk: 'feuer', nest: [8, -42], lager: [-34, 32], teil: 'dichtung', regler: [-46, -44], reglerName: 'Umwälzpumpe', posten: [36, 16], postenName: 'Im Gummistiefel' },
  wueste: { name: 'Wüstenhaus', m: [124, 0], kurz: 'Wüste', klima: '46 Grad von 10 bis 17 Uhr', farbe: '#e0a04a', herr: 'skorpion', volk: 'silber', nest: [-18, -44], lager: [36, 36], teil: 'zahnrad', regler: [46, -42], reglerName: 'Zeitschaltuhr', posten: [-36, 9], postenName: 'Hinter der Sonnencreme' },
  kaelte: { name: 'Kältekammer', m: [0, -124], kurz: 'Tundra', klima: 'Minus 6 Grad, immer', farbe: '#9fd0e8', herr: 'maus', volk: 'winter', nest: [40, -40], lager: [-36, 28], teil: 'riemen', regler: [-46, -42], reglerName: 'Kompressor', posten: [24, 32], postenName: 'Im Fäustling' },
  zentrale: { name: 'Klimazentrale', m: [124, -124], kurz: 'Technik', klima: '31 Grad, brummt', farbe: '#c0a0d8', herr: 'putzer', volk: 'pharao', nest: [-32, -42], lager: [6, -34], teil: null, regler: [46, -46], reglerName: 'Hauptschalter', posten: [-36, 26], postenName: 'Unter dem Schaltplan' },
};
export const HALLE_IDS = Object.keys(HALLEN);
// Türen: Mitte, Richtung (x = Wand steht quer zu x), frei sobald Regler in Halle ... läuft
export const TUEREN = [
  { id: 'gt', a: 'garten', b: 'tropen', x: 0, z: 62, quer: 'z', nach: 'garten', zu: 'Die Schiebetür hat keinen Strom.' },
  { id: 'gm', a: 'garten', b: 'moor', x: -62, z: 0, quer: 'x', nach: 'tropen', zu: 'Der Durchgang steht unter Wasser. Es kommt aus dem Tropenhaus.' },
  { id: 'gw', a: 'garten', b: 'wueste', x: 62, z: 0, quer: 'x', nach: 'moor', zu: 'Hitzesperre. Öffnet erst, wenn drüben wieder Wasser ankommt.' },
  { id: 'gk', a: 'garten', b: 'kaelte', x: 0, z: -62, quer: 'z', nach: 'wueste', zu: 'Zugefroren. Es fehlt Wärme, und die bleibt im Wüstenhaus.' },
  { id: 'kz', a: 'kaelte', b: 'zentrale', x: 62, z: -124, quer: 'x', nach: 'kaelte', zu: 'Stahltür. Sie geht auf, wenn der Kompressor läuft.' },
  { id: 'wz', a: 'wueste', b: 'zentrale', x: 124, z: -62, quer: 'z', nach: 'zentrale', zu: 'Notausgang. Geht nur von der anderen Seite auf.' },
];
export const TUERBREIT = 9; // halbe Breite

// Was sich im Haus ändert, sobald ein Regler läuft
export const KREISLAUF = {
  garten: { tat: 'Sicherung einsetzen', titel: 'Es gibt wieder Strom', text: 'Licht geht an, die Schiebetür zum Tropenhaus auch. Leider wacht damit noch etwas auf: Ab heute putzt nachts um vier jemand.' },
  tropen: { tat: 'Ventil zudrehen', titel: 'Der Überlauf versiegt', text: 'Der Regen im Tropenhaus fällt nur noch sanft. Das Wasser im Durchgang zum Moor läuft ab.' },
  moor: { tat: 'Pumpe abdichten', titel: 'Das Wasser zieht weiter', text: 'Die Teiche im Moor sinken. Dafür blüht im Wüstenhaus eine Oase, und die Hitzesperre gibt den Weg frei.' },
  wueste: { tat: 'Zeitschaltuhr stellen', titel: 'Wärme wird umverteilt', text: 'In der Wüste brennt es nur noch von 12 bis 15 Uhr. Die übrige Wärme taut die Tür zur Kältekammer auf.' },
  kaelte: { tat: 'Kompressor starten', titel: 'Der Kreis schließt sich', text: 'Die Wärmepumpe läuft rund. In der Kältekammer schmelzen warme Inseln ins Eis, und die Stahltür zur Zentrale summt auf.' },
  zentrale: { tat: 'Hauptschalter umlegen', titel: 'Das Haus gehört euch', text: 'Sechs Hallen, ein Schalter, ein Staat.' },
};

// ---------- Tageslauf des Hauses ----------
export const PLAN = [
  { h: 4, name: 'Reinigung', icon: 'putz', ab: s => s.hallen.garten.regler }, { h: 6, name: 'Licht an', icon: 'sonne' }, { h: 10, bis: 17, name: 'Hitze im Wüstenhaus', icon: 'hitze', ab: s => s.hallen.wueste.besucht },
  { h: 16, name: 'Regen im Tropenhaus', icon: 'regen', ab: s => s.hallen.tropen.besucht }, { h: 20, name: 'Licht aus', icon: 'mond' }, { h: 22, name: 'Nebel im Moor', icon: 'nebel', ab: s => s.hallen.moor.besucht },
];

// ---------- Größen ----------
export const WUCHS = [{ n: 'jung', f: 0.72 }, { n: '', f: 1 }, { n: 'alt', f: 1.3 }, { n: 'Koloss', f: 1.65 }];

// ---------- Tiere ----------
// akt: t = Tag, n = Nacht, i = immer. pz = zieht jedem Biss ab. fang = lässt sich aufnehmen
// att: kreis, kegel, linie (Ansturm), sprung, zunge (greift), feger, ring, tupf (mehrere Kreise)
export const TIERE = {
  // Wintergarten
  blattlaus: { name: 'Blattlaus', hp: 5, r: 0.7, v: 1.1, vieh: 1, tau: 4, f: 2, text: 'Trinkt Pflanzensaft, scheidet Honigtau aus und hält das für einen Beruf.' },
  assel: { name: 'Kellerassel', hp: 70, r: 1.5, v: 2.6, zahm: 1, kugel: 1, pz: 1, f: 16, fang: 1, text: 'Ein Krebs, der irgendwann falsch abgebogen ist. Rollt sich zusammen, wenn es zu viel wird.' },
  raupe: { name: 'Raupe', hp: 130, r: 1.7, v: 1.4, zahm: 1, wehrt: 1, f: 46, att: [{ art: 'kreis', wind: 1.1, r: 3.6, s: 9, cd: 2.8 }], text: 'Ein Festmahl mit Haaren. Bäumt sich auf und lässt sich fallen.' },
  schnecke: { name: 'Nacktschnecke', hp: 700, r: 2.1, v: 0.8, zahm: 1, schleim: 1, f: 130, text: 'Vier Tage Essen, wenn man den Schleim aushält.' },
  marienkaefer: { name: 'Marienkäfer', hp: 120, r: 1.75, v: 4.4, sicht: 9, akt: 't', pz: 0.7, f: 18, fang: 1, lausfeind: 1, att: [{ art: 'linie', wind: 0.8, l: 10, b: 1.8, s: 12, cd: 2.3 }], text: 'Alle finden ihn niedlich. Alle außer Blattläusen.' },
  ohrwurm: { name: 'Ohrwurm', hp: 230, r: 1.7, v: 5.4, sicht: 10, akt: 'n', pz: 0.5, f: 26, att: [{ art: 'kegel', wind: 0.65, r: 4.6, a: 0.85, s: 15, cd: 1.5 }], text: 'Kneift nach hinten, meint aber dich.' },
  spinne: { name: 'Wolfsspinne', hp: 480, r: 2.1, v: 5.6, sicht: 13, akt: 'i', f: 44, att: [{ art: 'sprung', wind: 0.8, r: 3, w: 12, s: 20, cd: 2.5 }, { art: 'biss', wind: 0.35, r: 3.4, n: 1, s: 40, cd: 1.4 }], text: 'Webt nichts, wartet nicht. Springt auf den roten Kreis und nimmt eine mit.' },
  laufkaefer: { name: 'Goldlaufkäfer', hp: 1100, r: 2.3, v: 7.1, sicht: 13, akt: 'i', pz: 1.4, f: 70, streift: 1, fang: 1, att: [{ art: 'linie', wind: 0.6, l: 14, b: 2.3, s: 24, cd: 2.1 }, { art: 'biss', wind: 0.3, r: 3.6, n: 2, s: 40, cd: 1.3 }], text: 'Läuft Streife durch den ganzen Garten. Schneller als ihr. Nicht rennen, verstecken.' },
  kreuzspinne: { name: 'Kreuzspinne', hp: 700, r: 2.2, v: 4.2, sicht: 12, akt: 'n', f: 50, att: [{ art: 'tupf', wind: 0.85, r: 2.6, n: 3, w: 11, s: 8, cd: 2.2, netz: 1 }, { art: 'biss', wind: 0.35, r: 3.6, n: 2, s: 40, cd: 1.5 }], text: 'Webt euch erst den Weg zu und kommt dann selbst.' },
  mantis: { name: 'Gottesanbeterin', herr: 1, hp: 5200, r: 3.3, gr: 1.25, v: 3.6, sicht: 15, akt: 't', pz: 0.8, f: 260, att: [{ art: 'kegel', wind: 0.85, r: 9.5, a: 1.1, s: 34, cd: 2 }, { art: 'zunge', wind: 0.5, l: 11, b: 1.4, n: 3, s: 60, cd: 3 }, { art: 'linie', wind: 1, l: 15, b: 2.8, s: 34, cd: 3.4 }], text: 'Mäht im Halbkreis vor sich. Hinter ihr ist es sicher, und nachts schläft sie.' },
  // Tropenhaus
  zirpe: { name: 'Buckelzirpe', hp: 10, r: 0.8, v: 1.4, vieh: 2, tau: 9, f: 3, text: 'Trägt einen Dorn auf dem Rücken und den besten Honigtau des Hauses im Bauch.' },
  stab: { name: 'Stabschrecke', hp: 700, r: 1.9, v: 1.6, zahm: 1, f: 170, text: 'Überzeugt davon, ein Ast zu sein. Bitte nicht aufklären.' },
  schrecke: { name: 'Heuschrecke', hp: 320, r: 1.9, v: 5, zahm: 1, flieht: 1, f: 90, text: 'Ein Sprung, und sie ist weg. Einkreisen oder Schützinnen schicken.' },
  springspinne: { name: 'Springspinne', hp: 620, r: 1.6, v: 6.8, sicht: 17, akt: 't', f: 40, fang: 1, att: [{ art: 'sprung', wind: 0.6, r: 2.6, w: 15, s: 26, cd: 1.7 }], text: 'Acht Augen, alle auf dich. Winkt, bevor sie springt.' },
  orchidee: { name: 'Orchideenmantis', hp: 1500, r: 2.4, v: 3.8, sicht: 6.5, akt: 'i', tarn: 1, f: 90, att: [{ art: 'zunge', wind: 0.42, l: 7.5, b: 1.5, n: 3, s: 60, cd: 2 }, { art: 'kegel', wind: 0.6, r: 6.5, a: 0.9, s: 30, cd: 1.7 }], text: 'Sieht aus wie eine Blüte. Blüten blinzeln nicht.' },
  frosch: { name: 'Pfeilgiftfrosch', hp: 2300, r: 3.1, v: 6, sicht: 14, akt: 't', huepft: 1, gifthaut: 1, f: 120, att: [{ art: 'zunge', wind: 0.5, l: 14, b: 1.5, n: 4, s: 80, cd: 1.9 }, { art: 'sprung', wind: 0.85, r: 4, w: 15, s: 30, cd: 2.8 }], text: 'Blau heißt: nicht reinbeißen. Seine Haut vergiftet jede, die auf ihm sitzt. Schützinnen haben Ruhe.' },
  riesenlaeufer: { name: 'Riesenläufer', bild: 'hundertfuesser', hp: 3400, r: 2.1, gr: 1.3, v: 7.6, sicht: 15, akt: 'n', pz: 1.2, lang: 1, f: 150, att: [{ art: 'linie', wind: 0.6, l: 15, b: 2.2, s: 34, cd: 1.7 }, { art: 'kreis', wind: 0.75, r: 4.8, s: 30, cd: 2.2 }], text: 'Zwanzig Beinpaare, eine Absicht. Jagt nur im Dunkeln.' },
  nashorn: { name: 'Nashornkäfer', hp: 3200, r: 3, v: 3.4, zahm: 1, wehrt: 1, pz: 2.4, f: 160, fang: 1, att: [{ art: 'linie', wind: 0.95, l: 17, b: 3.2, s: 46, cd: 2.4 }], text: 'Friedlich, bis man ihn zwickt. Danach ein Güterzug.' },
  vogelspinne: { name: 'Vogelspinne', herr: 1, hp: 13500, r: 4.7, v: 5, sicht: 17, akt: 'n', pz: 1, f: 520, att: [{ art: 'sprung', wind: 0.95, r: 5.6, w: 18, s: 46, cd: 2.6 }, { art: 'biss', wind: 0.4, r: 6.4, n: 4, s: 90, cd: 1.7 }, { art: 'tupf', wind: 0.95, r: 2.8, n: 7, w: 13, s: 22, cd: 3.2 }], text: 'Schläft bei Tag in ihrer Höhle. Nachts gehört ihr das halbe Haus. Wirft mit Brennhaaren.' },
  // Moor
  gluehwurm: { name: 'Glühwürmchen', hp: 60, r: 1, v: 3, zahm: 1, flug: 1, akt: 'n', f: 9, licht: '#d8ff6a', fang: 1, text: 'Macht Licht, wo ihr keins habt. Braucht dafür erstaunlich wenig Lob.' },
  egel: { name: 'Blutegel', hp: 700, r: 1.6, v: 3, sicht: 9, akt: 'i', saugt: 1, f: 60, att: [{ art: 'biss', wind: 0.5, r: 3.4, n: 2, s: 30, cd: 1.4 }], text: 'Trinkt sich an euch wieder gesund. Schnell erledigen oder gar nicht anfangen.' },
  muecke: { name: 'Stechmücke', hp: 70, r: 0.8, v: 7.6, sicht: 15, akt: 'n', flug: 1, f: 6, att: [{ art: 'linie', wind: 0.5, l: 8, b: 1, s: 12, cd: 1.6 }], text: 'Kommt nie allein. Schützinnen holen sie herunter.' },
  wasserlaeufer: { name: 'Wasserläufer', hp: 420, r: 1.8, v: 8, sicht: 14, akt: 'i', wasser: 1, f: 40, att: [{ art: 'linie', wind: 0.55, l: 11, b: 1.6, s: 24, cd: 1.6 }], text: 'Das Wasser hat eine Haut, und die gehört ihm.' },
  bombardier: { name: 'Bombardierkäfer', hp: 1500, r: 2, v: 3.2, sicht: 10, akt: 'i', pz: 1.3, f: 70, fang: 1, att: [{ art: 'kegel', wind: 0.95, r: 9.5, a: 0.55, s: 34, cd: 2.4, pfuetze: 1 }], text: 'Mischt zwei Säfte im Hinterleib und zielt. Von der Seite angreifen.' },
  libelle: { name: 'Libelle', hp: 1700, r: 2.2, v: 10, sicht: 18, akt: 't', flug: 1, hoch: 1, f: 90, att: [{ art: 'linie', wind: 0.6, l: 20, b: 1.8, s: 40, n: 2, cd: 2.2 }], text: 'Frisst im Flug. Nach dem Stoß sitzt sie kurz, dann kommt auch der Rest von euch ran.' },
  sonnentau: { name: 'Sonnentau', hp: 900, r: 2, v: 0, pflanze: 1, akt: 'i', f: 20, g: 40, text: 'Glitzert, klebt, verdaut. Einen Bogen darum machen oder Schützinnen holen.' },
  salamander: { name: 'Feuersalamander', hp: 6000, r: 3, gr: 1.35, v: 4, sicht: 13, akt: 'n', f: 240, att: [{ art: 'feger', wind: 0.7, r: 8.5, a: 1.3, s: 38, cd: 2 }, { art: 'zunge', wind: 0.5, l: 11, b: 1.6, n: 4, s: 80, cd: 2.4 }], text: 'Schwarz und gelb, damit es später nicht heißt, niemand hätte gewarnt.' },
  kroete: { name: 'Erdkröte', herr: 1, hp: 31000, r: 7, gr: 1.55, v: 4, sicht: 20, akt: 'n', f: 1100, att: [{ art: 'zunge', wind: 0.65, l: 24, b: 2.2, n: 7, s: 200, cd: 1.9 }, { art: 'sprung', wind: 1.05, r: 8.5, w: 26, s: 70, cd: 2.8 }, { art: 'tupf', wind: 1, r: 3.6, n: 7, w: 16, s: 34, cd: 3.4 }], text: 'Für sie seid ihr kein Volk, sondern eine Portion. Schläft bei Tag, mit offenen Augen.' },
  // Wüste
  schildlaus: { name: 'Schildlaus', hp: 24, r: 0.9, v: 0.5, vieh: 2, tau: 7, wachs: 1, pz: 1, f: 3, text: 'Sitzt, saugt, schweigt. Gibt Honigtau und nebenbei etwas Wachs zum Bauen.' },
  ameisenloewe: { name: 'Ameisenlöwe', hp: 1100, r: 1.7, v: 0, sicht: 9, akt: 'i', sog: 8, f: 60, att: [{ art: 'kreis', wind: 0.7, r: 3.6, s: 60, cd: 1.7 }], text: 'Wohnt unten im Trichter. Der Sand rutscht nur in eine Richtung.' },
  mistkaefer: { name: 'Mistkäfer', hp: 2200, r: 2.1, v: 4, zahm: 1, wehrt: 1, pz: 1.7, f: 80, fang: 1, att: [{ art: 'linie', wind: 0.9, l: 16, b: 2.6, s: 40, cd: 2.6 }], text: 'Rollt seine Kugel nach den Sternen. Hier drin sind es LEDs, er beschwert sich nicht.' },
  tausend: { name: 'Tausendfüßer', hp: 3000, r: 2, v: 3, zahm: 1, kugel: 1, pz: 2, lang: 1, f: 170, fang: 1, text: 'Hat keine tausend Füße. Trägt trotzdem alle, die aufsteigen wollen.' },
  gecko: { name: 'Leopardgecko', hp: 7500, r: 3.4, gr: 1.4, v: 8.6, sicht: 17, akt: 'n', f: 280, att: [{ art: 'zunge', wind: 0.45, l: 13, b: 1.8, n: 4, s: 120, cd: 1.6 }, { art: 'feger', wind: 0.65, r: 9, a: 1.3, s: 44, cd: 2.4 }], text: 'Leckt sich im Vorbeigehen die Augen sauber. Lässt bei Gefahr den Schwanz da.' },
  jungskorpion: { name: 'Sandskorpion', bild: 'skorpion', hp: 4200, r: 2.5, gr: 0.55, v: 5, sicht: 12, akt: 'n', pz: 2.2, f: 120, fang: 1, att: [{ art: 'kegel', wind: 0.6, r: 6, a: 0.8, s: 36, cd: 1.7 }, { art: 'stich', wind: 0.75, r: 3, w: 9, s: 90, cd: 2.4 }], text: 'Klein für einen Skorpion. Groß für alles andere hier.' },
  walze: { name: 'Walzenspinne', hp: 9000, r: 2.9, v: 9.6, sicht: 19, akt: 'n', f: 220, att: [{ art: 'linie', wind: 0.5, l: 17, b: 2.6, s: 48, cd: 1.5 }, { art: 'biss', wind: 0.3, r: 4.6, n: 3, s: 120, cd: 1.1 }], text: 'Das schnellste Tier im Haus. Weglaufen ist keine Meinung. Unterschlupf suchen.' },
  skorpion: { name: 'Kaiserskorpion', herr: 1, hp: 60000, r: 6.2, gr: 1.35, v: 5, sicht: 19, akt: 'n', pz: 3, f: 1500, att: [{ art: 'kegel', wind: 0.75, r: 13, a: 0.95, s: 80, cd: 1.9 }, { art: 'stich', wind: 0.9, r: 4.4, w: 17, s: 240, cd: 2 }, { art: 'linie', wind: 0.9, l: 20, b: 4.6, s: 80, cd: 3.4 }], text: 'Vorn Scheren, hinten Gift, überall Panzer. Säure oder Dolche, sonst kratzt ihr nur.' },
  // Kälte
  springschwanz: { name: 'Springschwanz', hp: 8, r: 0.5, v: 4, zahm: 1, flieht: 1, akt: 'i', f: 7, text: 'Springt, ohne zu wissen wohin. Schmeckt nach Schnee.' },
  winterspinne: { name: 'Eiswolfspinne', hp: 8500, r: 2.8, gr: 1.35, v: 6.4, sicht: 14, akt: 'i', f: 200, att: [{ art: 'sprung', wind: 0.75, r: 4, w: 15, s: 56, cd: 2.3 }, { art: 'biss', wind: 0.35, r: 4.6, n: 3, s: 140, cd: 1.4 }], text: 'Läuft bei minus sechs Grad, als wäre nichts. Es ist auch nichts, für sie.' },
  weberknecht: { name: 'Weberknecht', hp: 5200, r: 2.4, v: 5, zahm: 1, wehrt: 1, f: 100, att: [{ art: 'tupf', wind: 0.8, r: 2.4, n: 5, w: 8, s: 40, cd: 1.9 }], text: 'Acht Stelzen, ein Punkt. Tritt daneben, meistens.' },
  eiskriecher: { name: 'Eiskriecher', hp: 6500, r: 2.3, v: 5.6, sicht: 11, akt: 'i', pz: 1.6, f: 140, fang: 1, att: [{ art: 'kegel', wind: 0.6, r: 6.5, a: 0.9, s: 50, cd: 1.5 }], text: 'Schmilzt in der Hand, sagt man. Es hat ihn noch keiner lange genug gehalten.' },
  maus: { name: 'Spitzmaus', herr: 1, hp: 115000, r: 8.2, v: 9, sicht: 22, akt: 'i', schlaf: [11, 15], f: 2600, att: [{ art: 'biss', wind: 0.45, r: 11, n: 8, s: 400, cd: 1.2 }, { art: 'linie', wind: 0.7, l: 26, b: 6, s: 110, cd: 2.4 }, { art: 'kreis', wind: 0.9, r: 12, s: 90, cd: 3.4 }], text: 'Muss jeden Tag ihr eigenes Gewicht fressen. Schläft nur von 11 bis 15 Uhr. Ihr wiegt zusammen elf Gramm.' },
  // Zentrale
  silberfisch: { name: 'Silberfisch', hp: 900, r: 1.5, v: 9, zahm: 1, flieht: 1, f: 80, text: 'Älter als die Dinosaurier und genauso scheu.' },
  schabe: { name: 'Küchenschabe', hp: 9000, r: 2.9, v: 9.4, sicht: 14, akt: 'i', pz: 2, dieb: 1, f: 180, fang: 1, att: [{ art: 'linie', wind: 0.6, l: 15, b: 2.8, s: 56, cd: 1.8 }], text: 'Klaut Lasten vom Weg. Überlebt angeblich alles, also auch euch.' },
  spinnenlaeufer: { name: 'Spinnenläufer', hp: 16000, r: 3, v: 11, sicht: 18, akt: 'i', f: 260, att: [{ art: 'linie', wind: 0.45, l: 18, b: 2.6, s: 70, cd: 1.3 }, { art: 'biss', wind: 0.28, r: 5, n: 4, s: 180, cd: 1.1 }], text: 'Dreißig lange Beine und kein Geräusch.' },
  motte: { name: 'Staubmotte', hp: 260, r: 1.2, v: 5, zahm: 1, flug: 1, f: 24, akt: 'n', text: 'Umkreist die Kontrollleuchten und hofft auf mehr.' },
  putzer: { name: 'Der Putzroboter', herr: 1, hp: 180000, r: 9.5, v: 10, sicht: 0, akt: 'i', maschine: 1, pz: 4, f: 0, att: [{ art: 'linie', wind: 1.1, l: 30, b: 9, s: 260, cd: 2.6 }, { art: 'kreis', wind: 1, r: 14, s: 120, cd: 3 }, { art: 'kegel', wind: 1.2, r: 20, a: 0.5, s: 60, cd: 3.4, sog: 1 }], text: 'Modell Sauber 3000. Kennt zwei Zustände: schmutzig und gleich nicht mehr.' },
};
export const TIER_IDS = Object.keys(TIERE);
export const VIEH = TIER_IDS.filter(k => TIERE[k].vieh);

// Besatzung der Hallen: [Art, Anzahl, Mindestabstand zum Eingang, Rudelgröße, ab Tag]
export const BESATZ = {
  garten: [['blattlaus', 5, 12, 4], ['assel', 3, 16], ['raupe', 3, 18], ['schnecke', 1, 32], ['marienkaefer', 2, 20], ['ohrwurm', 2, 22], ['spinne', 2, 26], ['laufkaefer', 1, 40, 1, 3], ['kreuzspinne', 1, 34, 1, 2]],
  tropen: [['zirpe', 4, 14, 3], ['blattlaus', 2, 12, 4], ['stab', 2, 24], ['schrecke', 3, 18], ['springspinne', 2, 20], ['orchidee', 2, 22], ['frosch', 2, 32], ['riesenlaeufer', 1, 34], ['nashorn', 1, 36], ['raupe', 2, 18]],
  moor: [['gluehwurm', 3, 16], ['blattlaus', 2, 14, 4], ['egel', 3, 18], ['muecke', 2, 24, 4], ['wasserlaeufer', 3, 20], ['bombardier', 2, 26], ['libelle', 2, 28], ['sonnentau', 6, 16], ['salamander', 1, 36], ['schnecke', 2, 22]],
  wueste: [['schildlaus', 4, 16, 3], ['ameisenloewe', 5, 18], ['mistkaefer', 2, 22], ['tausend', 1, 28], ['schrecke', 3, 18], ['gecko', 1, 34], ['jungskorpion', 2, 28], ['walze', 1, 38]],
  kaelte: [['springschwanz', 4, 14, 5], ['winterspinne', 2, 28], ['weberknecht', 2, 22], ['eiskriecher', 2, 26]],
  zentrale: [['silberfisch', 4, 16], ['schabe', 4, 22], ['spinnenlaeufer', 2, 32], ['motte', 4, 14]],
};

// ---------- Nahrung und Baustoff in der Welt: [Art, Anzahl] ----------
export const QUELLEN = {
  kruemel: { name: 'Krümel', res: 'h', je: 1.2, voll: 24, r: 1.3, halle: { garten: 9, zentrale: 5 } },
  zucker: { name: 'Zuckerwürfel', res: 'h', je: 1.6, voll: 110, r: 1.7, halle: { garten: 3, tropen: 1, wueste: 1, zentrale: 2 } },
  beere: { name: 'Beere', res: 'h', je: 1.6, voll: 80, r: 1.6, halle: { garten: 2, tropen: 4, moor: 4 } },
  nektar: { name: 'Nektarkelch', res: 'h', je: 2.6, voll: 190, r: 1.6, halle: { tropen: 3, wueste: 4 } },
  samen: { name: 'Samenhaufen', res: 'f', je: 1, voll: 40, r: 1.3, halle: { garten: 5, wueste: 6, tropen: 2 } },
  fliege: { name: 'Tote Fliege', res: 'f', je: 1.5, voll: 42, r: 1.4, halle: { garten: 3, tropen: 3, moor: 5, zentrale: 6, kaelte: 4 } },
  klee: { name: 'Klee', res: 'g', je: 1, voll: 50, r: 1.5, pflanze: 1, halle: { garten: 8, moor: 3 } },
  farn: { name: 'Großes Blatt', res: 'g', je: 2, voll: 160, r: 1.9, pflanze: 1, halle: { tropen: 9, moor: 4 } },
  moos: { name: 'Moospolster', res: 'g', je: 1.6, voll: 90, r: 1.6, pflanze: 1, halle: { moor: 4, kaelte: 6 } },
  oase: { name: 'Oasengrün', res: 'g', je: 2.6, voll: 240, r: 1.9, pflanze: 1, nach: 'moor', halle: { wueste: 5 } },
  kies: { name: 'Kieshaufen', res: 'b', je: 1, voll: 50, r: 1.5, halle: { garten: 6, wueste: 7, kaelte: 4, moor: 3 } },
  harz: { name: 'Harztropfen', res: 'b', je: 2, voll: 80, r: 1.4, halle: { garten: 2, tropen: 6, moor: 2 } },
  splitter: { name: 'Eissplitter', res: 'b', je: 2.6, voll: 150, r: 1.5, halle: { kaelte: 5 } },
  schrott: { name: 'Kabelreste', res: 'b', je: 3.4, voll: 230, r: 1.6, halle: { zentrale: 7 } },
};
export const NACHWUCHS = 0.028; // Anteil je Spielstunde

// ---------- Fremde Völker: wer ihre Puppen heimträgt, bekommt ihre Linie ----------
export const VOELKER = {
  rot: { name: 'Rote Waldameisen', hp: 13, s: 2.6, n: 12, puppen: 4, farbe: '#b8341a', linie: ['saeure'], v: 6.2, text: 'Verspritzen Säure und reden viel darüber.' },
  blatt: { name: 'Blattschneiderinnen', hp: 38, s: 5, n: 26, puppen: 5, farbe: '#a8703a', linie: ['saege'], v: 5.8, text: 'Schneiden Grün, züchten Pilz, grüßen nicht.' },
  feuer: { name: 'Feuerameisen', hp: 58, s: 9, n: 34, puppen: 6, farbe: '#d8481a', linie: ['stachel', 'floss'], v: 6.4, text: 'Bauen bei Hochwasser ein Floß aus sich selbst.' },
  silber: { name: 'Silberameisen', hp: 90, s: 15, n: 38, puppen: 7, farbe: '#d8dce4', linie: ['silber', 'lang'], v: 9, text: 'Gehen mittags aus, weil dann niemand sonst mehr lebt.' },
  winter: { name: 'Winterameisen', hp: 170, s: 26, n: 40, puppen: 8, farbe: '#5a4a5a', linie: ['frost', 'honig'], v: 5.6, text: 'Haben Frostschutz im Blut und Vorräte im Bauch.' },
  pharao: { name: 'Pharaoameisen', hp: 110, s: 24, n: 60, puppen: 10, farbe: '#e8b85a', linie: ['vielkoenigin'], v: 7, text: 'Wohnen seit Jahren in der Wand. Zwanzig Königinnen, keine Meinungsverschiedenheit.' },
};

// ---------- Linien: was eine Ameise sein kann ----------
export const TEILE = { kiefer: 'Kiefer', panzer: 'Panzer', leib: 'Leib', beine: 'Beine' };
export const LINIEN = {
  saege: { teil: 'kiefer', name: 'Sägekiefer', von: 'blatt', kurz: 'Schneidet Grün', text: w => `Doppelt so viel Grünschnitt je Weg, Biss +${w} %.`, w: [15, 30, 50] },
  schnapp: { teil: 'kiefer', name: 'Schnappkiefer', zucht: 1, kurz: 'Erster Biss sitzt', text: w => `Der erste Biss an jedem Gegner trifft ${w}-fach. Danach lädt er acht Sekunden.`, w: [5, 8, 12] },
  dolch: { teil: 'kiefer', name: 'Dolchkiefer', zucht: 2, kurz: 'Geht durch Panzer', text: w => `Panzer zählt nicht mehr, Biss +${w} %.`, w: [10, 25, 45] },
  dorn: { teil: 'panzer', name: 'Dornen', zucht: 1, kurz: 'Wer beißt, bereut es', text: w => `Leben +${w} %. Wer eine von euch packt, wird gestochen.`, w: [25, 50, 90] },
  silber: { teil: 'panzer', name: 'Silberhaar', von: 'silber', kurz: 'Hält Hitze aus', text: w => `${w} % weniger Hitze, dazu etwas schneller.`, w: [60, 85, 100] },
  frost: { teil: 'panzer', name: 'Frostschutz', von: 'winter', kurz: 'Hält Kälte aus', text: w => `${w} % weniger Kälte, dazu 20 % mehr Leben.`, w: [60, 85, 100] },
  saeure: { teil: 'leib', name: 'Säureblase', von: 'rot', kurz: 'Schützinnen treffen härter', text: w => `Schützinnen +${w} % Schaden und mehr Reichweite.`, w: [25, 50, 90] },
  stachel: { teil: 'leib', name: 'Giftstachel', von: 'feuer', kurz: 'Gift wirkt nach', text: w => `Jeder Biss vergiftet: noch einmal ${w} % über vier Sekunden.`, w: [30, 50, 80] },
  honig: { teil: 'leib', name: 'Honigbauch', von: 'winter', kurz: 'Trägt und heilt', text: w => `${w} % mehr Ertrag je Weg, und die Horde heilt unterwegs.`, w: [40, 70, 110] },
  lang: { teil: 'beine', name: 'Langbeine', von: 'silber', kurz: 'Läuft schneller', text: w => `Alle laufen ${w} % schneller.`, w: [15, 25, 38] },
  haft: { teil: 'beine', name: 'Haftsohlen', zucht: 1, kurz: 'Lässt nicht los', text: w => `Beim Abschütteln bleiben ${w} % oben. Rutscht in keinen Trichter.`, w: [40, 65, 90] },
  floss: { teil: 'beine', name: 'Floßbeine', von: 'feuer', kurz: 'Geht über Wasser', text: w => `Die Horde überquert Wasser als Floß, mit ${w} % Tempo.`, w: [55, 75, 100] },
};
export const LINIE_IDS = Object.keys(LINIEN);
export const LINIENPREIS = [{ h: 60, f: 60 }, { h: 260, f: 260 }, { h: 1000, f: 1000 }];
export const STATUR = [1, 1.35, 1.8, 2.45, 3.3, 4.4]; // Leben und Biss
export const STATURGR = [1, 1.05, 1.1, 1.16, 1.22, 1.3];
export const STATURPREIS = [{ h: 90, f: 120 }, { h: 260, f: 340 }, { h: 700, f: 900 }, { h: 1700, f: 2200 }, { h: 4000, f: 5200 }];
export const STATURNAME = ['Schmächtig', 'Kräftig', 'Stattlich', 'Mächtig', 'Gewaltig', 'Sagenhaft'];

// ---------- Rekruten ----------
export const REKRUTEN = {
  assel: { rolle: 'Schild', kosten: { h: 30 }, kraft: 1, hp: 3.2, trag: 8, text: 'Rollt voran und zieht Angriffe auf sich.' },
  marienkaefer: { rolle: 'Rammbock', kosten: { h: 40 }, kraft: 1.6, hp: 2, trag: 4, text: 'Stürmt geradeaus durch alles, was klein ist.' },
  laufkaefer: { rolle: 'Jäger', kosten: { h: 120, f: 60 }, kraft: 1.4, hp: 1.2, trag: 6, text: 'Schnell und bissig. Jagt, was flieht.' },
  springspinne: { rolle: 'Klinge', kosten: { h: 160, f: 80 }, kraft: 2.2, hp: 1.1, trag: 2, text: 'Springt den Gegner an, bevor der euch sieht.' },
  nashorn: { rolle: 'Brecher', kosten: { h: 400, f: 300 }, kraft: 1.5, hp: 1.3, trag: 30, text: 'Schiebt schwere Lasten fast allein und wirft Gegner um.' },
  gluehwurm: { rolle: 'Laterne', kosten: { h: 80 }, kraft: 0.4, hp: 2, trag: 1, licht: 1, text: 'Leuchtet der Horde bei Nacht und Nebel.' },
  bombardier: { rolle: 'Geschütz', kosten: { h: 260, f: 200 }, kraft: 1.7, hp: 1.2, trag: 6, weit: 9, text: 'Feuert kochende Säure in einem Strahl.' },
  mistkaefer: { rolle: 'Fuhrwerk', kosten: { h: 300, f: 200 }, kraft: 1.2, hp: 1.3, trag: 40, text: 'Zieht, was sonst zwanzig von euch bräuchte.' },
  tausend: { rolle: 'Bus', kosten: { h: 400, f: 200 }, kraft: 0.6, hp: 1.6, trag: 30, tempo: 1, text: 'Alle laufen 15 % schneller, solange er dabei ist.' },
  jungskorpion: { rolle: 'Panzer', kosten: { h: 600, f: 600 }, kraft: 1.5, hp: 1.6, trag: 14, text: 'Schere, Stachel, wenig Geduld.' },
  eiskriecher: { rolle: 'Eisbrecher', kosten: { h: 700, f: 600 }, kraft: 1.6, hp: 1.5, trag: 12, warm: 1, text: 'Nimmt der Kälte die Hälfte. Kämpft wie im Sommer.' },
  schabe: { rolle: 'Plünderer', kosten: { h: 900, f: 700 }, kraft: 1.4, hp: 1.7, trag: 24, text: 'Schleppt schnell und stirbt langsam.' },
  putzer: { rolle: 'Festung', kosten: {}, kraft: 1, hp: 1, trag: 200, text: 'Euer Putzroboter. Fegt aus, was ihr ihm zeigt.' },
};
export const REKRUTPLATZ = [0, 1, 2, 3, 4, 6];
export const STERNPREIS = n => ({ f: Math.round(60 * 2.1 ** n), h: Math.round(50 * 2.1 ** n) });

// ---------- Kammern ----------
export const KAMMERN = {
  brut: { name: 'Brutkammer', max: 4, mehr: 2, will: 'warm', kosten: [{ b: 12 }, { b: 90, h: 60 }, { b: 300, h: 220 }, { b: 930, h: 740 }], arb: [2, 4, 6, 8], platz: [4, 6, 9, 12], wirkung: s => `${KAMMERN.brut.platz[s - 1]} Plätze für Eier`, text: 'Aus Eiern werden Larven, aus Larven Puppen, aus Puppen Kolleginnen.', rat: 'Tippe auf ein Ei und bestimme, was daraus wird. Ammen beschleunigen.' },
  weide: { name: 'Blattlausweide', max: 4, mehr: 2, will: 'wurzel', kosten: [{ b: 18 }, { b: 110, h: 70 }, { b: 350, h: 250 }, { b: 1050, h: 810 }], arb: [2, 3, 5, 7], platz: [5, 9, 14, 20], wirkung: s => `Platz für ${KAMMERN.weide.platz[s - 1]} Läuse`, text: 'Sie trinken Saft, ihr trinkt sie. Alle nennen es Symbiose.', rat: 'Pralle Läuse antippen heißt melken. Melkerinnen machen es allein, nur langsamer.' },
  pilz: { name: 'Pilzgarten', max: 4, mehr: 2, will: 'feucht', kosten: [{ b: 40, g: 20 }, { b: 160, g: 90 }, { b: 450, g: 250 }, { b: 1300, g: 740 }], arb: [2, 3, 5, 7], platz: [3, 4, 6, 8], wirkung: s => `${KAMMERN.pilz.platz[s - 1]} Beete`, text: 'Grünschnitt hinein, Eiweiß heraus. Dazwischen liegt Geduld.', rat: 'Leeres Beet antippen: bepflanzen. Reifes Beet: ernten. Dunkle Flecken: jäten, schnell.' },
  speicher: { name: 'Speicher', max: 5, mehr: 2, will: 'trocken', kosten: [{ b: 20 }, { b: 90 }, { b: 270, h: 144.0 }, { b: 810, h: 500 }, { b: 2090, h: 1430 }], arb: [0, 0, 0, 0, 0], platz: [150, 500, 1500, 4200, 11000], wirkung: s => `Fasst ${KAMMERN.speicher.platz[s - 1].toLocaleString('de-DE')} mehr von allem`, text: 'Der Honigtau hängt in Schwestern an der Decke. Sie haben sich freiwillig gemeldet, sagen die anderen.', rat: 'Je voller der Speicher, desto dicker die Honigtöpfe.' },
  stall: { name: 'Stall', max: 5, mehr: 1, will: 'trocken', kosten: [{ b: 60, h: 40 }, { b: 240, h: 200 }, { b: 580, h: 500 }, { b: 1360, h: 1120 }, { b: 2860, h: 2310 }], arb: [1, 2, 3, 3, 4], platz: [1, 2, 3, 4, 6], wirkung: s => `Platz für ${KAMMERN.stall.platz[s - 1]} ${s === 1 ? 'Tier' : 'Tiere'}`, text: 'Hier wohnen alle, die freiwillig bei euch sind. Der Riegel ist nur gegen Zugluft.', rat: 'Erschöpfte Tiere draußen antippen, dann schleppen eure Arbeiterinnen sie her.' },
  kranken: { name: 'Krankenlager', max: 3, mehr: 1, will: 'warm', kosten: [{ b: 45, h: 30 }, { b: 320, h: 260 }, { b: 1080, h: 940 }], arb: [1, 3, 5], platz: [5, 12, 26], wirkung: s => `${KAMMERN.kranken.platz[s - 1]} Betten, ${[42, 57, 72][s - 1]} % überleben schwer verletzt`, text: 'Früher starb man hier. Dann kam jemand auf die Idee, die Wunden zu lecken.', rat: 'Verletzte humpeln von allein heim. Pflegerinnen verkürzen die Wartezeit.' },
  wache: { name: 'Torwache', max: 3, mehr: 1, oben: 1, kosten: [{ b: 40, f: 30 }, { b: 300, f: 260 }, { b: 1010, f: 860 }], arb: [3, 6, 10], soldat: 1, platz: [3, 6, 10], wirkung: s => `${KAMMERN.wache.platz[s - 1]} Soldatinnen bewachen den Bau`, text: 'Ein Kopf im Eingang ist billiger als eine Tür.', rat: 'Soldatinnen zuteilen. Sie stellen sich jedem Eindringling in den Weg.' },
  zucht: { name: 'Zuchtkammer', max: 4, mehr: 1, kosten: [{ b: 70, h: 60, f: 40 }, { b: 420, h: 400, f: 400 }, { b: 1150, h: 1080, f: 1080 }, { b: 2600, h: 2480, f: 2480 }], arb: [0, 0, 0, 0], wirkung: s => [`Linien bis Stufe 1, Statur bis Kräftig`, 'Linien bis Stufe 2, Statur bis Mächtig', 'Linien bis Stufe 3, Statur bis Gewaltig', 'Statur bis Sagenhaft'][s - 1], text: 'Hier entscheidet sich, wie die nächste Generation aussieht. Die jetzige zieht nach.', rat: 'Neue Linien bringen fremde Völker mit. Ihre Puppen heimtragen lohnt sich.' },
  duft: { name: 'Duftküche', max: 3, mehr: 1, kosten: [{ b: 80, h: 120 }, { b: 500, h: 700 }, { b: 1440, h: 1870 }], arb: [0, 0, 0], wirkung: s => ['Duft „Raserei“: acht Sekunden Biss +60 %', 'Duft „Köder“: lockt Jäger an eine Stelle', 'Alle Düfte laden ein Drittel schneller'][s - 1], text: 'Gesprochen wird hier nicht. Es riecht nur sehr bestimmt.', rat: 'Neue Düfte liegen draußen als Knöpfe neben dem Ausschwärmen.' },
  schatz: { name: 'Fundkammer', max: 1, mehr: 1, kosten: [{ b: 25 }], arb: [0], wirkung: () => 'Fundstücke der Großen wirken für alle', text: 'Niemand weiß, wozu die Sachen gut sind. Man fühlt sich besser, seit sie da sind.', rat: 'Fundstücke liegen in allen Hallen. Sie brauchen viele Trägerinnen.' },
};
export const KAMMER_IDS = Object.keys(KAMMERN);
export const THRON = { name: 'Thronkammer', cap: [20, 32, 46, 62, 82, 106, 134, 166, 204], kosten: [{ h: 40, f: 20 }, { h: 110, f: 90 }, { h: 260, f: 240 }, { h: 600, f: 600 }, { h: 1300, f: 1350 }, { h: 2600, f: 2700 }, { h: 4800, f: 5000 }, { h: 8000, f: 8500 }], arb: [1, 1, 2, 2, 3, 3, 4, 4, 5], text: 'Sie legt Eier. Sie hat noch nie um etwas anderes gebeten, außer um mehr Essen.' };
export const GRUNDLAGER = 120;

// Plätze im Bau: x, y, Halbachsen, was der Platz bietet
export const PLAETZE = [
  { x: -3.1, y: -3.3, rx: 1.95, ry: 1.1, hat: 'trocken' }, { x: 3.1, y: -3.5, rx: 1.95, ry: 1.1, hat: 'warm' },
  { x: 3.05, y: -7.2, rx: 1.95, ry: 1.2, hat: 'wurzel' }, { x: -3.0, y: -11.0, rx: 2.0, ry: 1.2, hat: 'wurzel' },
  { x: 3.1, y: -11.2, rx: 1.95, ry: 1.2, hat: 'trocken' }, { x: -3.0, y: -14.9, rx: 2.0, ry: 1.2, hat: 'feucht' },
  { x: 3.05, y: -15.2, rx: 1.95, ry: 1.2, hat: 'warm' }, { x: -3.0, y: -18.8, rx: 2.0, ry: 1.2, hat: 'feucht' },
  { x: 3.1, y: -19.1, rx: 1.95, ry: 1.2, hat: 'wurzel' }, { x: -3.0, y: -22.7, rx: 2.0, ry: 1.2, hat: 'warm' },
  { x: 3.05, y: -23.0, rx: 1.95, ry: 1.2, hat: 'feucht' }, { x: 0, y: -26.4, rx: 2.6, ry: 1.3, hat: 'trocken' },
];
export const THRONPLATZ = { x: -2.6, y: -7.2, rx: 2.45, ry: 1.5 };
export const HATNAME = { warm: 'Warm: das Heizungsrohr', feucht: 'Feucht: hier tropft es', wurzel: 'Wurzel: Läuse trinken gratis', trocken: 'Trocken und ruhig' };
export const WILLNUTZEN = { brut: 'Brut wächst 30 % schneller', weide: 'Läuse brauchen keinen Grünschnitt', pilz: 'Pilz wächst 30 % schneller', speicher: '30 % mehr Platz', stall: 'Tiere heilen doppelt so schnell', kranken: 'Verletzte heilen 50 % schneller' };
export const PLATZAB = [0, 0, 0, 1, 2, 3, 3, 4, 5, 6, 7, 8]; // ab dieser Thronstufe grabbar

// ---------- Fundstücke ----------
export const BONI = { sammeln: v => `Sammlerinnen tragen ${v} % mehr`, biss: v => `Alle beißen ${v} % stärker`, leben: v => `Alle haben ${v} % mehr Leben`, tempo: v => `Alle laufen ${v} % schneller`, brut: v => `Brut wächst ${v} % schneller`, volk: v => `Platz für ${v} Ameisen mehr`, licht: v => `Nachts ${v} % mehr Sicht`, lager: v => `${v} % mehr Lagerplatz`, tau: v => `Läuse geben ${v} % mehr`, pilz: v => `Pilz bringt ${v} % mehr`, glueck: v => `${v} % mehr Verletzte überleben`, tier: v => `Rekruten ${v} % stärker` };
export const FUNDE = {
  knopf: { halle: 'garten', p: [22, 18], last: 14, name: 'Der Knopf', b: ['sammeln', 10], text: 'Vier Löcher, kein Zweck. Seit er hier liegt, laufen alle etwas gerader.' },
  centmuenze: { halle: 'garten', p: [-46, 14], last: 22, name: 'Kupfermünze', b: ['lager', 10], text: 'Eine Zahl und ein Blatt. Die Großen haben offenbar mit Blättern bezahlt.' },
  ring: { halle: 'garten', p: [8, -44], last: 30, name: 'Ehering', b: ['brut', 10], text: 'Er lag auf dem Fensterbrett. Nicht verloren, abgelegt.' },
  kompass: { halle: 'tropen', p: [-44, -34], last: 40, name: 'Kompass', b: ['tempo', 6], text: 'Zeigt immer zur Kältekammer. Er hat dort wohl noch etwas zu klären.' },
  lupe: { halle: 'tropen', p: [20, 46], last: 52, name: 'Lupe', b: ['biss', 10], text: 'Durch sie sehen wir aus, wie wir uns fühlen.' },
  notizbuch: { halle: 'tropen', p: [48, 8], last: 64, name: 'Notizbuch', b: ['volk', 12], text: '„Kolonie 7 umgesetzt ins Klimahaus. Hier ist es überall gleich weit bis zum Glück: eine Tür.“ Die Schrift gehört Dr. Lindner.' },
  brille: { halle: 'moor', p: [-10, 46], last: 66, name: 'Lesebrille', b: ['licht', 25], text: 'Wir sehen damit nicht besser. Aber wir wirken belesener.' },
  schluessel: { halle: 'moor', p: [-50, 4], last: 78, name: 'Generalschlüssel', b: ['leben', 12], text: 'Passt überall. Niemand hat ihn je vermisst.' },
  perle: { halle: 'moor', p: [40, -46], last: 58, name: 'Perlenohrring', b: ['tau', 20], text: 'Die Blattläuse sitzen gern daneben und geben mehr. Wir fragen nicht.' },
  uhr: { halle: 'wueste', p: [48, 6], last: 92, name: 'Armbanduhr', b: ['pilz', 20], text: 'Geht elf Minuten vor. Der Pilz richtet sich trotzdem danach.' },
  thermo: { halle: 'wueste', p: [4, 48], last: 84, name: 'Thermometer', b: ['glueck', 10], text: 'Zeigt, was wir längst wissen: Es ist entweder zu warm oder zu kalt.' },
  patrone: { halle: 'wueste', p: [-46, -30], last: 100, name: 'Signalpatrone', b: ['tier', 15], text: 'Rot, laut, unbenutzt. Wer sie zünden wollte, hat es sich anders überlegt.' },
  schraube: { halle: 'kaelte', p: [-12, -48], last: 110, name: 'Eisschraube', b: ['biss', 15], text: 'Hält einen Menschen an einer Wand aus Eis. Einen.' },
  zahn: { halle: 'kaelte', p: [48, 8], last: 120, name: 'Weisheitszahn', b: ['leben', 15], text: 'Steht drauf: „Bernd, 2024“. Mehr weiß man nicht.' },
  chip: { halle: 'zentrale', p: [-48, -8], last: 130, name: 'Speicherkarte', b: ['tempo', 8], text: '„Tag 61. Alle sind gegangen. Ich lasse das Haus laufen. Falls jemand bleibt, soll er es warm haben.“' },
  tropfen: { halle: 'zentrale', p: [40, 30], last: 150, name: 'Bernsteintropfen', b: ['volk', 20], text: 'Warm, und innen läuft etwas. Wir kennen ihn von früher. Er uns auch.' },
};
export const FUND_IDS = Object.keys(FUNDE);
export const ERSATZTEILE = {
  sicherung: { name: 'Schmelzsicherung', last: 26 }, ventilgriff: { name: 'Ventilgriff', last: 60 }, dichtung: { name: 'Dichtungsring', last: 80 }, zahnrad: { name: 'Zahnrad', last: 130 }, riemen: { name: 'Keilriemen', last: 170 },
};

// ---------- Außenposten ----------
export const POSTENPREIS = [{ b: 60, h: 40 }, { b: 260, h: 260 }, { b: 700, h: 700 }, { b: 1400, h: 1400 }, { b: 2600, h: 2600 }];

// ---------- Eindringlinge im Bau ----------
export const EINDRINGLINGE = {
  milbe: { name: 'Milben', hp: 14, n: 4, will: 'brut', s: 1, ab: 0, bild: 'milbe' },
  larve: { name: 'Marienkäferlarve', hp: 80, n: 1, will: 'weide', s: 4, ab: 2, bild: 'larve' },
  raeuber: { name: 'Räuberinnen', hp: 34, n: 4, will: 'speicher', s: 3, ab: 3, bild: 'raeuberin' },
  grille: { name: 'Maulwurfsgrille', hp: 700, n: 1, will: 'pilz', s: 9, ab: 5, bild: 'grille' },
};
