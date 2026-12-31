// MAHLZEIT – Daten: Formen, Organe, Reviere, Beute, Vermerke
// 1 Einheit in der Simulation = 1 Meter (auf der Anzeige).

export const FORMEN = [
  { name: 'Larve',        m: 0.9, start: 12.5, max: 21, text: 'Blass, weich, dauernd hungrig. So fangen sie alle an.' },
  { name: 'Jungwurm',     m: 2.0, start: 13, max: 26, text: 'Doppelt so groß. Fahrzeuge, vor denen du geflohen bist, sind jetzt Häppchen.' },
  { name: 'Sandwurm',     m: 4.5, start: 15, max: 32, text: 'Gepanzerte Ringe, dunkler Rücken. Karten bekommen ab hier einen Warnhinweis.' },
  { name: 'Koloss',       m: 10,  start: 18, max: 40, text: 'Unter der Haut glüht es. Städte haben für dich einen eigenen Notfallplan.' },
  { name: 'Leviathan',    m: 22,  start: 21, max: 48, text: 'Schwarzer Panzer, goldene Adern. Es gibt Leute, die zu dir beten.' },
  { name: 'Weltenfresser',m: 60,  start: 24, max: 54, text: 'Es ist nichts mehr da, was größer ist. Außer dem Hunger.' },
];

// Preis je Stufe 2/3/4; ab = Form (0-basiert), ab der die Stufe wachsen kann
export const STUFE_AB = [0, 0, 1, 3];

export const ORGANE = {
  maul: { name: 'Maul', kurz: 'Was du fressen kannst', stufen: [
    { name: 'Milchzähne', kann: 'Frisst weiche Beute. An Panzern beißt du dir die Zähne aus.', optik: 'Zwei kleine Zangen' },
    { name: 'Dreikiefer', preis: 320, kann: 'Knackt Panzerfahrzeuge und beißt weiter.', optik: 'Drei große Kiefer, die sich im Flug öffnen' },
    { name: 'Ringmaul', preis: 3200, kann: 'Saugt Beute vor dir an. Knackt auch Türme und Bunker.', optik: 'Rundes Maul mit drei Zahnreihen' },
    { name: 'Mahlwerk', preis: 16500, kann: 'Frisst alles, auch Felsen und Minen.', optik: 'Rotierende Zahnkränze, die Funken schlagen' },
  ]},
  muskel: { name: 'Muskel', kurz: 'Wie hoch du springst', stufen: [
    { name: 'Ringmuskel', kann: 'Reicht für niedrige Flieger.', optik: 'Glatter Leib' },
    { name: 'Sprungleib', preis: 150, kann: 'Springt anderthalbmal so hoch. Hohe Flieger kommen in Reichweite.', optik: 'Dicke Muskelstränge und Flossen' },
    { name: 'Luftruck', preis: 2800, kann: 'Tippen im Sprung: zweiter Stoß, direkt auf die nächste Beute zu.', optik: 'Düsenkiemen, die beim Stoß feuern' },
    { name: 'Hautschwingen', preis: 15500, kann: 'Gleitet nach dem Sprung. Jeder Biss in der Luft lädt den Luftruck neu.', optik: 'Flügelpaare, die sich im Sprung entfalten' },
  ]},
  panzer: { name: 'Panzer', kurz: 'Was dich verletzt', stufen: [
    { name: 'Weiche Haut', kann: 'Jeder Treffer reißt Segmente ab.', optik: 'Nackte Haut' },
    { name: 'Chitinplatten', preis: 260, kann: 'Halbiert jeden Schaden.', optik: 'Rückenplatten auf jedem Segment' },
    { name: 'Stachelkleid', preis: 3000, kann: 'Weiche Beute, die deinen Körper berührt, wird aufgespießt und gefressen.', optik: 'Lange Stacheln am ganzen Leib' },
    { name: 'Spiegelschuppen', preis: 14500, kann: 'Geschosse prallen ab und treffen den Schützen.', optik: 'Kristallschuppen, die das Licht brechen' },
  ]},
  schwanz: { name: 'Schwanz', kurz: 'Was beim Landen passiert', stufen: [
    { name: 'Stummel', kann: 'Nichts. Er ist halt da.', optik: 'Kurzes Ende' },
    { name: 'Keule', preis: 380, kann: 'Jede Landung wirft Beute im Umkreis in die Luft. Mundgerecht.', optik: 'Knochenkeule' },
    { name: 'Sichel', preis: 3500, kann: 'Der Schwanz schlägt beim Eintauchen nach und zerteilt Flieger in der Nähe.', optik: 'Lange Doppelklinge' },
    { name: 'Donnerschwanz', preis: 17500, kann: 'Jede Landung schickt Kettenblitze durch bis zu sechs Ziele.', optik: 'Gabel mit Lichtbogen' },
  ]},
  druese: { name: 'Drüse', kurz: 'Dein Knopf', stufen: [
    { name: 'Leer', kann: 'Noch kein Knopf. Lohnt sich früh.', optik: 'Nichts zu sehen' },
    { name: 'Säuredrüse', preis: 480, kann: 'Knopf: Säuresalve nach vorn. Weiche Ziele zerfallen, harte werden weich.', optik: 'Grüne Säcke hinter dem Kopf' },
    { name: 'Brüllsack', preis: 3900, kann: 'Knopf: Schrei. Flieger stürzen ab, Geschosse verpuffen, alles erstarrt.', optik: 'Blauer Kehlsack, der sich aufbläht' },
    { name: 'Glutofen', preis: 19000, kann: 'Knopf: Glutstrahl, zwei Sekunden lang. Was er trifft, ist gar.', optik: 'Weißglühende Rippen' },
  ]},
  sinn: { name: 'Sinne', kurz: 'Was du bemerkst', stufen: [
    { name: 'Blind', kann: 'Du fährst nach Gehör.', optik: 'Keine Augen' },
    { name: 'Tasthaare', preis: 110, kann: 'Zeigt Beute vor dem Bildrand an. Bernstein zählt doppelt.', optik: 'Leuchtende Fühler' },
    { name: 'Beutesinn', preis: 2300, kann: 'Die Zeit wird langsam, kurz bevor du im Sprung zuschnappst.', optik: 'Vier glimmende Augen' },
    { name: 'Drittes Auge', preis: 13500, kann: 'Goldene Beute taucht auf, fünffacher Wert. Ketten halten doppelt so lang.', optik: 'Großes Auge auf der Stirn' },
  ]},
};
export const ORGAN_IDS = ['maul', 'muskel', 'panzer', 'schwanz', 'druese', 'sinn'];

// Beute-Bauplan. hart 1–4, r = Radius, masse = Segmente, bio = Biomasse
const B = (name, art, hart, r, masse, bio, urteil, x = {}) => ({ name, art, hart, r, masse, bio, urteil, ...x });

export const REVIERE = [
  {
    id: 'glut', name: 'Glutmeer', unter: 'Sandwüste', medium: 'sand', hunger: 0.82, wf: 1, bioF: 1, boss: 900,
    amt: 'Wüstenaufsichtsamt, Außenstelle Dünenmeer',
    regel: 'Loser Sand. Tief tauchen, hoch springen.',
    wellen: [[1.9, 0.052, 0.3], [0.9, 0.131, 1.7], [0.25, 0.37, 0.6]],
    beute: {
      fuss:   B('Schürfer', 'fuss', 1, 0.55, 0.42, 2, 'Sandig im Biss, aber ehrlich.'),
      leicht: B('Dünenflitzer', 'leicht', 1, 1.25, 1.1, 6, 'Knusprige Felgen. Innen ein Fahrer.'),
      schwer: B('Kettenernter', 'schwer', 2, 1.9, 2.1, 15, 'Schwere Kost, dafür mit Gewürzfüllung.', { feuer: 'kugel', takt: 2.6 }),
      flug:   B('Schwirrer', 'flug', 1, 1.35, 1.3, 11, 'Flattert noch lange nach.', { h: [6.5, 10] }),
      jaeger: B('Hochthopter', 'jaeger', 2, 1.8, 2.2, 24, 'Zarter Flügel, zähe Besatzung.', { h: [13, 16.5], feuer: 'bombe', takt: 2.4 }),
      turm:   B('Wachturm', 'turm', 3, 2.0, 2.6, 28, 'Viel Beilage, wenig Fleisch.', { feuer: 'kugel', takt: 1.7 }),
      extra:  B('Stampfer', 'stampfer', 1, 0.8, 0.6, 8, 'Lädt sich selbst zum Essen ein.', { info: 'Fressen gibt sofort +4 auf die Kette.' }),
    },
    gegner: 'großernter', bossName: 'Großernter „Adelheid“',
    marken: ['Ab hier: Hochthopter mit Bomben', 'Ab hier: Wachtürme', 'Du hörst Adelheids Motoren'],
  },
  {
    id: 'oed', name: 'Restland', unter: 'Ödland nach dem Ende', medium: 'fels', hunger: 1.35, wf: 1.28, bioF: 1.7, boss: 1050,
    amt: 'Restverwaltung Restland (kommissarisch)',
    regel: 'Mehr Felsen im Boden. Giftfässer: doppelte Biomasse, doppelter Hunger.',
    wellen: [[1.2, 0.041, 1.1], [0.7, 0.17, 0.2], [0.35, 0.41, 2.6]],
    beute: {
      fuss:   B('Plünderer', 'fuss', 1, 0.5, 0.42, 2, 'Nietenanteil über dem Grenzwert.'),
      leicht: B('Schrottbuggy', 'leicht', 1, 1.3, 1.1, 6, 'Schmeckt nach Rost und schlechten Entscheidungen.', { tempo: 7 }),
      schwer: B('Panzerbus', 'schwer', 2, 2.0, 2.2, 16, 'Linie 7. Fährt nicht mehr.', { feuer: 'kugel', takt: 2.0 }),
      flug:   B('Tragschrauber', 'flug', 1, 1.35, 1.3, 11, 'Selbst gebaut. Merkt man.', { h: [6.5, 10.5], feuer: 'kugel', takt: 3.2 }),
      jaeger: B('Fassbomber', 'jaeger', 2, 1.9, 2.3, 25, 'Vorsicht, Füllung.', { h: [13, 17], feuer: 'bombe', takt: 1.9 }),
      turm:   B('Schrottfeste', 'turm', 3, 2.2, 2.7, 28, 'Sieben Bewohner, keine Fluchtwege.', { feuer: 'kugel', takt: 1.4 }),
      extra:  B('Giftfass', 'fass', 1, 0.8, 0.5, 6, 'Leuchtet im Abgang.', { info: 'Fünf Sekunden verstrahlt: doppelte Biomasse, doppelter Hunger.' }),
      tief:   B('Schutzraum', 'bunker', 3, 2.3, 4.0, 45, 'Zweihundert Jahre gereift.', { info: 'Liegt tief im Boden. Braucht ein starkes Maul oder viel Tempo.' }),
    },
    gegner: 'wanderburg', bossName: 'Wanderburg „Ordnung“',
    marken: ['Ab hier: Fassbomber', 'Ab hier: Schutzräume in der Tiefe', 'Der Boden zittert. Das bist nicht du.'],
  },
  {
    id: 'eis', name: 'Weißes Meer', unter: 'Arktische Walfangstation', medium: 'wasser', hunger: 1.6, wf: 1.62, bioF: 2.6, boss: 1150,
    amt: 'Königliche Walfangkammer, Amt für Fehlfänge',
    regel: 'Unter dem Eis ist Wasser: schneller, aber träge. Das Eis bricht nur mit Schwung.',
    wellen: [[0.5, 0.047, 0.4], [0.35, 0.19, 1.3], [0.2, 0.53, 0.1]],
    beute: {
      fuss:   B('Flenser', 'fuss', 1, 0.45, 0.42, 2, 'Tranig. Außen Wolle.'),
      leicht: B('Dampfschlitten', 'leicht', 1, 1.25, 1.1, 6, 'Heiß serviert.', { tempo: 6 }),
      schwer: B('Harpunenläufer', 'schwer', 2, 2.0, 2.3, 17, 'Mit Zahnstocher gereicht.', { feuer: 'harpune', takt: 3.4, info: 'Hängt die Harpune fest: tief tauchen, dann reißt das Seil und zieht den Läufer mit.' }),
      flug:   B('Spähballon', 'flug', 1, 1.5, 1.3, 12, 'Luftig. Fast ein Soufflé.', { h: [7, 11] }),
      jaeger: B('Kesselgleiter', 'jaeger', 2, 1.8, 2.3, 26, 'Unter Druck gegart.', { h: [13, 17], feuer: 'bombe', takt: 1.8 }),
      turm:   B('Trankocherei', 'turm', 3, 2.3, 2.9, 30, 'Endlich riecht es mal nach denen.', { feuer: 'kugel', takt: 1.4 }),
      extra:  B('Köderwal', 'stampfer', 1, 0.9, 0.8, 9, 'Aus Blech. Frechheit.', { info: 'Fressen gibt sofort +4 auf die Kette.' }),
    },
    gegner: 'luftschiff', bossName: 'Fangschiff „Fürstin Gisela“',
    marken: ['Ab hier: Kesselgleiter', 'Ab hier: Trankochereien', 'Ein Schatten so groß wie eine Stadt'],
  },
  {
    id: 'neon', name: 'Neonschlucht', unter: 'Konzernstadt bei Nacht', medium: 'beton', hunger: 2.1, wf: 2.05, bioF: 4, boss: 1250,
    amt: 'Helios-Brandt AG, Kundenservice Vorfälle',
    regel: 'Unter dir fährt die U-Bahn. Schildträger machen alles um sich herum härter.',
    wellen: [[0.0, 0.05, 0], [0.12, 0.21, 0], [0, 0.4, 0]],
    beute: {
      fuss:   B('Pendler', 'fuss', 1, 0.42, 0.42, 2, 'Koffeinhaltig.'),
      leicht: B('Schwebetaxi', 'leicht', 1, 1.2, 1.1, 6, 'Trinkgeld inklusive.', { tempo: 7.5 }),
      schwer: B('Räumpanzer', 'schwer', 3, 1.9, 2.3, 18, 'Für Demonstranten gebaut, nicht für Gäste.', { feuer: 'kugel', takt: 1.5 }),
      flug:   B('Werbedrohne', 'flug', 1, 1.3, 1.2, 12, 'Sagt beim Kauen noch den Preis durch.', { h: [6, 11] }),
      jaeger: B('Konzernheli', 'jaeger', 2, 1.8, 2.4, 28, 'Ledersitze, zart.', { h: [12, 17], feuer: 'rakete', takt: 2.0 }),
      turm:   B('Filialturm', 'turm', 3, 2.4, 3.0, 32, 'Durchgehend geöffnet. Jetzt auch oben.', { feuer: 'kugel', takt: 1.1 }),
      extra:  B('Schildträger', 'schild', 2, 1.3, 1.6, 22, 'Prickelt auf der Zunge.', { h: [7, 11], info: 'Solange er fliegt, ist Beute in seiner Nähe zwei Stufen härter.' }),
      tief:   B('U-Bahn-Wagen', 'bahn', 2, 1.6, 1.5, 14, 'Fünf Gänge, pünktlich serviert.', { info: 'Fährt in acht Metern Tiefe. Fünf Wagen am Stück.' }),
    },
    gegner: 'vorstand', bossName: 'Vorstandsetage',
    marken: ['Ab hier: Schildträger', 'Ab hier: Filialtürme', 'Der Vorstand möchte mit dir sprechen'],
  },
  {
    id: 'schmiede', name: 'Schmiedewelt', unter: 'Kathedralen aus Eisen', medium: 'schlacke', hunger: 2.25, wf: 2.55, bioF: 5.5, boss: 1400,
    amt: 'Officium der Heiligen Schmiede, Dekretkanzlei',
    regel: 'Magma in der Tiefe: verbrennt, macht aber rasend schnell. Kapseln fallen vom Himmel.',
    wellen: [[1.0, 0.049, 0.9], [0.6, 0.15, 0.7], [0.3, 0.45, 1.9]],
    beute: {
      fuss:   B('Schmiedediener', 'fuss', 1, 0.42, 0.42, 2, 'Zur Hälfte Schraube.'),
      leicht: B('Weihrauchkarren', 'leicht', 1, 1.25, 1.1, 6, 'Geräuchert.'),
      schwer: B('Ablasspanzer', 'schwer', 3, 2.0, 2.4, 19, 'Vergibt dir jeden Bissen.', { feuer: 'kugel', takt: 1.3 }),
      flug:   B('Glockendrohne', 'flug', 1, 1.3, 1.3, 13, 'Läutet zu Tisch.', { h: [6.5, 11], feuer: 'kugel', takt: 2.6 }),
      jaeger: B('Kanzelschiff', 'jaeger', 3, 2.0, 2.6, 30, 'Predigt bis zuletzt.', { h: [12.5, 17.5], feuer: 'rakete', takt: 1.6 }),
      turm:   B('Orgelgeschütz', 'turm', 4, 2.4, 3.2, 36, 'Kräftiger Nachhall.', { feuer: 'kugel', takt: 0.9 }),
      extra:  B('Landekapsel', 'kapsel', 2, 1.5, 2.2, 34, 'Fangfrisch aus dem Orbit.', { info: 'Fällt auf die Markierung. In der Luft geschnappt: dreifacher Wert.' }),
    },
    gegner: 'titan', bossName: 'Kathedralläufer „Letzte Instanz“',
    marken: ['Ab hier: Landekapseln', 'Ab hier: Orgelgeschütze', 'Es hat Beine. Es hat Glocken.'],
  },
];

// Vermerke = Aufgaben, je Revier vier. wert(l) liest das Laufergebnis.
const V = (text, ziel, wert, lohn) => ({ text, ziel, wert, lohn });
export const VERMERKE = [
  [ V('Kette von 10', 10, l => l.ketteMax, 60),
    V('Friss 3 Flieger in einem Lauf', 3, l => l.zahl('flug', 'jaeger', 'schild'), 70),
    V('Friss 4 Happen in einem Sprung', 4, l => l.sprungMax, 100),
    V('Verschlinge Adelheid', 1, l => l.bossTot, 200) ],
  [ V('Kette von 18', 18, l => l.ketteMax, 180),
    V('Friss 3 Giftfässer in einem Lauf', 3, l => l.zahl('fass'), 180),
    V('Knacke einen Schutzraum', 1, l => l.zahl('bunker'), 260),
    V('Verschlinge die Wanderburg', 1, l => l.bossTot, 500) ],
  [ V('Zieh 2 Harpunenläufer unter das Eis', 2, l => l.gerissen, 350),
    V('Kette von 26', 26, l => l.ketteMax, 350),
    V('Friss 6 Happen in einem Sprung', 6, l => l.sprungMax, 450),
    V('Verschlinge die Fürstin Gisela', 1, l => l.bossTot, 900) ],
  [ V('Friss 8 U-Bahn-Wagen in einem Lauf', 8, l => l.zahl('bahn'), 600),
    V('Friss 4 Schildträger in einem Lauf', 4, l => l.zahl('schild'), 600),
    V('Kette von 36', 36, l => l.ketteMax, 900),
    V('Verschlinge die Vorstandsetage', 1, l => l.bossTot, 1500) ],
  [ V('Schnapp 3 Kapseln in der Luft', 3, l => l.kapselLuft, 1000),
    V('Friss 9 Happen in einem Sprung', 9, l => l.sprungMax, 1200),
    V('Kette von 50', 50, l => l.ketteMax, 1500),
    V('Verschlinge die Letzte Instanz', 1, l => l.bossTot, 3000) ],
];
export const MARKEN_LOHN = [40, 120, 220, 400, 600]; // je Marke × (1,1.5,2)

// Boss-Teile: dx vom Boss-Mittelpunkt, y über Boden, r, hp
export const BOSSE = {
  'großernter': { art: 'boden', w: 13, h: 12, masse: 3, teile: [
      { n: 'Schürfwalze', dx: -12, y: 2.2, r: 2.6, hp: 2.5 }, { n: 'Kessel', dx: 0, y: 7.6, r: 2.4, hp: 2.5 }, { n: 'Kran', dx: 9.5, y: 11.2, r: 2.2, hp: 2.5 } ],
    kern: { dx: 1, y: 5.5, r: 4 }, muster: ['salve', 'truppen', 'moerser'], takt: 3.0 },
  'wanderburg': { art: 'boden', w: 12, h: 16, masse: 3, teile: [
      { n: 'Vorderbein', dx: -9, y: 3, r: 2.3, hp: 5 }, { n: 'Hinterbein', dx: 9, y: 3, r: 2.3, hp: 5 }, { n: 'Fasslager', dx: -5, y: 11, r: 2.4, hp: 5 }, { n: 'Ausguck', dx: 6, y: 14.5, r: 2.2, hp: 5 } ],
    kern: { dx: 0, y: 9.5, r: 4.2 }, muster: ['moerser', 'bomben', 'truppen', 'salve'], takt: 2.6 },
  'luftschiff': { art: 'luft', w: 20, h: 17, masse: 3.5, teile: [
      { n: 'Harpunengondel', dx: -9, y: 9.5, r: 2.4, hp: 8.5 }, { n: 'Kesselgondel', dx: 8, y: 9.5, r: 2.4, hp: 8.5 }, { n: 'Brücke', dx: 0, y: 11, r: 2.6, hp: 8.5 }, { n: 'Ruder', dx: 17, y: 14.5, r: 2.4, hp: 8.5 } ],
    kern: { dx: 0, y: 14.5, r: 4.6 }, muster: ['bomben', 'harpune', 'truppen', 'bomben'], takt: 2.9 },
  'vorstand': { art: 'luft', w: 13, h: 16, masse: 3.5, schild: true, teile: [
      { n: 'Schubturbine West', dx: -11, y: 8.5, r: 2.3, hp: 11 }, { n: 'Schubturbine Ost', dx: 11, y: 8.5, r: 2.3, hp: 11 }, { n: 'Serverraum', dx: 0, y: 9.5, r: 2.4, hp: 11 }, { n: 'Dachgarten', dx: 0, y: 16.5, r: 2.4, hp: 11 } ],
    kern: { dx: 0, y: 13, r: 4.4 }, muster: ['laser', 'salve', 'truppen', 'raketen'], takt: 2.3 },
  'titan': { art: 'boden', w: 13, h: 21, masse: 4, teile: [
      { n: 'Linkes Knie', dx: -6, y: 4.5, r: 2.4, hp: 15 }, { n: 'Rechtes Knie', dx: 6, y: 4.5, r: 2.4, hp: 15 }, { n: 'Orgelarm', dx: -10.5, y: 12, r: 2.5, hp: 15 }, { n: 'Glockenarm', dx: 10.5, y: 12, r: 2.5, hp: 15 }, { n: 'Kanzel', dx: 0, y: 18.5, r: 2.5, hp: 15 } ],
    kern: { dx: 0, y: 12.5, r: 4.6 }, muster: ['salve', 'laser', 'raketen', 'moerser', 'truppen'], takt: 2.0 },
};

// ---------- Der Bau ----------
export const KAMMERN = {
  brut: { name: 'Brutkammer', kurz: 'Hier schlüpft der Bernstein, den du heimbringst', stufen: [
    { preis: 40, ab: 0, kann: 'Platz für 8 Jungtiere. Sie jagen von allein, auch wenn du weg bist.' }, { preis: 430, ab: 0, kann: 'Platz für 20 Jungtiere.' }, { preis: 2300, ab: 1, kann: 'Platz für 45 Jungtiere.' }, { preis: 9600, ab: 2, kann: 'Platz für 90 Jungtiere.' }, { preis: 24000, ab: 3, kann: 'Platz für 160 Jungtiere. Es wird laut.' } ] },
  vorrat: { name: 'Vorrat', kurz: 'Hier landet, was die Brut heimträgt', stufen: [
    { preis: 60, ab: 0, kann: 'Fasst 150 Biomasse.' }, { preis: 380, ab: 0, kann: 'Fasst 500 Biomasse.' }, { preis: 1900, ab: 1, kann: 'Fasst 1.800 Biomasse.' }, { preis: 8000, ab: 2, kann: 'Fasst 6.000 Biomasse.' }, { preis: 21000, ab: 3, kann: 'Fasst 16.000 Biomasse.' } ] },
  naehr: { name: 'Nährpilze', kurz: 'Du gehst satt aus dem Haus', stufen: [
    { preis: 240, ab: 0, kann: 'Du startest jede Jagd ein Fünftel länger.' }, { preis: 1800, ab: 1, kann: 'Du startest zwei Fünftel länger.' }, { preis: 8300, ab: 2, kann: 'Notreserve: Einmal je Jagd stehst du wieder auf, statt zu sterben.' } ] },
  schwarm: { name: 'Schwarmgang', kurz: 'Jungtiere jagen an deiner Seite', stufen: [
    { preis: 340, ab: 0, kann: 'Ein Jungtier begleitet dich und schnappt sich weiche Beute selbst.' }, { preis: 2400, ab: 1, kann: 'Zwei Jungtiere begleiten dich.' }, { preis: 12000, ab: 2, kann: 'Drei Jungtiere, und sie knacken auch Panzer.' } ] },
  horch: { name: 'Horchgang', kurz: 'Du kennst Abkürzungen', stufen: [
    { preis: 180, ab: 0, kann: 'Jagd ab der ersten Marke starten, wenn du sie erreicht hast.' }, { preis: 1200, ab: 1, kann: 'Jagd ab der zweiten Marke starten.' }, { preis: 4600, ab: 2, kann: 'Jagd ab der dritten Marke starten, kurz vor dem Endgegner.' } ] },
  gaer: { name: 'Gärkeller', kurz: 'Du gehst mit Wut aus dem Haus', stufen: [
    { preis: 520, ab: 0, kann: 'Du startest mit 5er-Kette und voller Drüse.' }, { preis: 2800, ab: 1, kann: 'Du startest im Fressrausch.' }, { preis: 13500, ab: 2, kann: 'Taucht ein Endgegner auf, kommt der Fressrausch zurück.' } ] },
};
export const KAMMER_IDS = ['brut', 'vorrat', 'naehr', 'schwarm', 'horch', 'gaer'];
export const PLAETZE = [0, 8, 20, 45, 90, 160], FASST = [60, 150, 500, 1800, 6000, 16000], JE_TIER = 0.25; // Biomasse je Minute und Jungtier
export const GESCHWISTER = [
  { name: 'Krume', f: '#f0b45c', text: 'Gräbt schneller, als sie denkt.' }, { name: 'Rost', f: '#b7d84a', text: 'Schläft viel. Leuchtet dabei.' }, { name: 'Flosse', f: '#8fe0f0', text: 'Kann schwimmen und erzählt es jedem.' }, { name: 'Flimmer', f: '#ff6aa8', text: 'Kennt noch den Preis von allem.' }, { name: 'Die Erste', f: '#ffd45a', text: 'Hat neunhundert Jahre gebrannt. Singt wieder.' } ];
