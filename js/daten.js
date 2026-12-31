// GEWIMMEL – alle Werte und Texte. Eine Einheit ist eine Ameisenlänge.
export const SLOTS = ['kopf', 'arme', 'ruecken', 'leib', 'beine'];
export const SLOTNAME = { kopf: 'Kopf', arme: 'Arme', ruecken: 'Rücken', leib: 'Hinterleib', beine: 'Beine' };
// Mutationsteile: w = Wirkung je Stufe, damit Karte und Regel nie auseinanderlaufen
export const TEILE = {
  panzer: { slot: 'ruecken', name: 'Punktpanzer', von: 'marienkaefer', kurz: 'Fängt Treffer ab', text: w => `${w} Treffer prallen ab. Alle 10 Sekunden wächst einer nach.`, w: [1, 2, 3, 5], farbe: '#e0402a', end: { name: 'Igelrüstung', text: w => `${w} Treffer prallen ab, und jeder Abpraller schießt Stacheln in alle Richtungen.`, haken: 'Schwer: Du läufst 15 % langsamer.' } },
  spinne: { slot: 'leib', name: 'Spinndrüse', von: 'spinne', kurz: 'Klebt Gegner fest', text: w => `Alle 4 Sekunden ein Netz: Der nächste Gegner steht ${w} Sekunden still.`, w: [1.6, 2.2, 3, 3.6], farbe: '#e8e2d2', end: { name: 'Großnetz', text: w => `Alle 3 Sekunden ein Netz über die ganze Fläche: Alles darin steht ${w} Sekunden still.`, haken: 'Deine eigenen Ameisen kleben auch ein bisschen fest.' } },
  sicheln: { slot: 'arme', name: 'Fangsicheln', von: 'mantis', kurz: 'Mäht alles vor dir', text: w => `Jede Sekunde ein Schnitt nach vorn für ${w} Schaden.`, w: [16, 28, 46, 34], farbe: '#8fd14a', end: { name: 'Mähwerk', text: w => `Vier Klingen kreisen ohne Pause. ${w * 4} Schaden pro Sekunde rundherum.`, haken: 'Stillstehen geht nicht mehr. Du läufst immer weiter.' } },
  fluegel: { slot: 'ruecken', name: 'Wespenflügel', von: 'wespe', kurz: 'Fliegt beim Sprung', text: w => `Der Sprung trägt ${w} % weiter, auch über Hindernisse, und lädt schneller.`, w: [50, 75, 100, 130], farbe: '#ffd23e', end: { name: 'Dauerflug', text: w => `Du landest nie. Hindernisse, Pfützen und Trichter sind dir egal, der Sprung trägt ${w} % weiter.`, haken: 'In der Luft bremst nichts. Du driftest durch jede Kurve.' } },
  saeure: { slot: 'leib', name: 'Säuredrüse', von: 'bombardier', kurz: 'Schießt Säure', text: w => `Schießt von selbst auf 10 Längen, ${w} Schaden pro Schuss, dazu eine ätzende Pfütze.`, w: [9, 16, 26, 40], farbe: '#c9f04a', end: { name: 'Säureregen', text: w => `Beschießt drei Gegner zugleich, ${w} Schaden pro Schuss, und die Pfützen bleiben lange.`, haken: 'Verätzter Magen: Nur jeder zweite Nektar heilt dich.' } },
  zangen: { slot: 'kopf', name: 'Hirschzangen', von: 'hirschkaefer', kurz: 'Gewaltiger Biss', text: w => `Dein Biss macht ${w} Schaden. Jeder dritte betäubt.`, w: [10, 17, 27, 60], farbe: '#a4522a', end: { name: 'Guillotine', text: w => `Dein Biss macht ${w} Schaden. Wer unter ein Drittel fällt, verliert den Kopf sofort.`, haken: 'Es bleibt weniger übrig: Leichen bringen ein Drittel weniger Nahrung.' } },
  laeufer: { slot: 'beine', name: 'Läuferbeine', von: 'hundertfuesser', kurz: 'Alle werden schneller', text: w => `Du und dein Schwarm laufen ${w} % schneller.`, w: [15, 25, 38, 70], farbe: '#e07a2c', end: { name: 'Tausendfüßer', text: w => `Alle laufen ${w} % schneller, und du trampelst alles nieder, was im Weg steht.`, haken: 'So viele Beine haben Hunger: Beim Laufen frisst du Nahrung vom Tag.' } },
  gift: { slot: 'leib', name: 'Krötenblasen', von: 'kroete', kurz: 'Giftige Explosionen', text: w => `Alle 4 Sekunden platzt eine Blase am nächsten Gegner: ${w} Schaden im Umkreis.`, w: [34, 58, 92, 130], farbe: '#7fae3c', end: { name: 'Blasenvulkan', text: w => `Alle 3 Sekunden vier Blasen auf einmal, je ${w} Schaden im Umkreis.`, haken: 'Du stinkst. Kleingetier rennt schon von Weitem weg.' } },
  scheren: { slot: 'arme', name: 'Krabbenscheren', von: 'krabbe', kurz: 'Du trägst mit', text: w => `Stehst du bei einer Last, trägst du wie ${w} Ameisen. Kneift für ${w * 3} Schaden.`, w: [6, 12, 22, 60], farbe: '#ff7a5a', end: { name: 'Kranarme', text: w => `Du trägst allein wie ${w} Ameisen und kneifst alles um dich herum.`, haken: 'Hände voll: Solange du mitträgst, kannst du nicht springen.' } },
  nesseln: { slot: 'leib', name: 'Nesselschleier', von: 'qualle', kurz: 'Brennt alles um dich', text: w => `Alles im Umkreis von 5 Längen verliert ${w} Leben pro Sekunde.`, w: [8, 14, 23, 44], farbe: '#d98cff', end: { name: 'Medusa', text: w => `Alles im Umkreis von 9 Längen verliert ${w} Leben pro Sekunde.`, haken: 'Dein Schwarm hält lieber Abstand von dir.' } },
  keulen: { slot: 'arme', name: 'Schmetterkeulen', von: 'fangkrebs', kurz: 'Druckwelle, betäubt', text: w => `Alle 2 Sekunden ein Schlag: ${w} Schaden im Umkreis, unterbricht Angriffe.`, w: [30, 52, 84, 150], farbe: '#3fe0a8', end: { name: 'Erdbeben', text: w => `Alle 2 Sekunden bebt der Boden: ${w} Schaden im Umkreis von 9 Längen, alles ist betäubt.`, haken: 'Deine eigenen Ameisen fallen dabei auch um.' } },
  rolle: { slot: 'ruecken', name: 'Asselpanzer', von: 'assel', kurz: 'Sprung wird zur Kugel', text: w => `Beim Sprung rollst du durch Gegner: ${w} Schaden. Ameisen neben dir sind dabei sicher.`, w: [36, 62, 100, 190], farbe: '#b9c4d8', end: { name: 'Abrissbirne', text: w => `Der Sprung wird zur langen, lenkbaren Walze: ${w} Schaden für alles im Weg.`, haken: 'Nach dem Rollen ist dir kurz schwindelig.' } },
  angel: { slot: 'kopf', name: 'Angellicht', von: 'angler', kurz: 'Schwarm beißt stärker', text: w => `Im Schein deiner Laterne beißt der Schwarm ${w} % stärker. Du siehst weiter.`, w: [30, 50, 80, 160], farbe: '#6ff0ff', end: { name: 'Kleine Sonne', text: w => `Im Schein beißt der Schwarm ${w} % stärker. Nachts ist es um dich taghell, Falter verglühen.`, haken: 'Man sieht dich. Alle, von doppelt so weit.' } },
  blitz: { slot: 'leib', name: 'Zitterorgan', von: 'viper', kurz: 'Kettenblitze', text: w => `Alle 2,5 Sekunden springt ein Blitz auf bis zu 5 Gegner: ${w} Schaden.`, w: [26, 45, 74, 110], farbe: '#8ab8ff', end: { name: 'Gewitter', text: w => `Mehr als doppelt so oft ein Blitz, der auf 9 Gegner springt: ${w} Schaden.`, haken: 'Jeder achte Blitz erwischt dich selbst und lähmt dich kurz.' } },
  saug: { slot: 'beine', name: 'Saugarme', von: 'krake', kurz: 'Zieht Gegner heran', text: w => `Gegner im Umkreis werden ${w} % langsamer und zu dir gezogen.`, w: [30, 42, 55, 75], farbe: '#ff5c8a', end: { name: 'Strudel', text: w => `Zieht alles aus 13 Längen heran, auch Lasten. Was klein genug ist, verschwindet einfach.`, haken: 'Zu schwer zum Springen: Der Sprung ist nur halb so weit.' } },
};
export const TEIL_IDS = Object.keys(TEILE);
export const TEILPREIS = [0, 90, 340, 2000], ENDGLANZ = 10; // Mutagen für Stufe 2, 3 und die Endform; dazu Nachtglanz
// Was der Schwarm im Kleinen erbt, sobald ein Organ seine Endform hat
export const ERBE = { panzer: 'Mini-Panzer: Viel mehr Ameisen überstehen einen Treffer', spinne: 'Klebebeinchen: Gebissene Gegner sind ein Viertel langsamer', sicheln: 'Mini-Sicheln: Der Schwarm beißt 50 % stärker', fluegel: 'Stummelflügel: 25 % schneller, und Hindernisse stören nicht mehr', saeure: 'Säurezähne: Gebissene Gegner brennen weiter', zangen: 'Mini-Zangen: 60 % mehr Schaden an Endgegnern', laeufer: 'Extrabeine: Der ganze Schwarm läuft 30 % schneller', gift: 'Giftbauch: Fällt eine Ameise, platzt sie giftig', scheren: 'Mini-Scheren: Jede trägt 60 % mehr', nesseln: 'Brennhaare: Bisse brennen, 35 % mehr Schaden', keulen: 'Boxhandschuhe: Bisse betäuben manchmal', rolle: 'Kugelpanzer: Wer weggeschleudert wird, schlägt beim Landen ein', angel: 'Leuchtköpfe: 25 % mehr Schaden, und nachts siehst du weiter', blitz: 'Zitterfühler: Bisse schlagen manchmal Funken über', saug: 'Saugnäpfe: Hängen zehn an einem Gegner, steht er still' };
export const VERWANDLUNG = { land: { name: 'Die Kaiserfalterin', text: 'Haushoch, geflügelt, nicht zuständig für Kleinkram' }, see: { name: 'Die Leviathanin', text: 'Das Meer macht Platz' }, dauer: 15 };

// Tiere. att: kreis = Umkreis, kegel = nach vorn, linie = Ansturm, sprung = springt aufs Ziel, ring = Welle, zunge = schmaler Zug, tupf = mehrere Kreise
export const TIERE = {
  blattlaus: { name: 'Blattlaus', hp: 5, r: 0.7, v: 1.2, zahm: 1, last: 1, fr: 3, mut: 1, text: 'Melkbar, harmlos, lecker.' },
  marienkaefer: { name: 'Marienkäfer', hp: 46, r: 1.8, v: 4, aggro: 8, last: 4, fr: 12, mut: 5, teil: 'panzer', att: [{ art: 'linie', wind: 0.85, l: 9, b: 1.7, cd: 2.4 }], text: 'Rennt stur geradeaus. Zur Seite gehen genügt.' },
  raupe: { name: 'Raupe', hp: 85, r: 1.7, v: 1.5, aggro: 5, last: 8, fr: 24, mut: 6, att: [{ art: 'kreis', wind: 1.1, r: 3.6, cd: 2.8 }], text: 'Langsam und sehr nahrhaft. Bäumt sich auf und lässt sich fallen.' },
  spinne: { name: 'Wolfsspinne', hp: 120, r: 1.9, v: 5, aggro: 10, last: 7, fr: 20, mut: 10, teil: 'spinne', att: [{ art: 'sprung', wind: 0.85, r: 2.9, w: 11, cd: 2.6 }], text: 'Springt auf den roten Kreis. Wer weggeht, erwischt sie bei der Landung.' },
  mantis: { name: 'Gottesanbeterin', boss: 1, hp: 900, r: 2.6, v: 3.4, aggro: 15, last: 14, fr: 70, mut: 45, teil: 'sicheln', att: [{ art: 'kegel', wind: 0.9, r: 8, a: 1.15, cd: 2.1 }, { art: 'kegel', wind: 0.55, r: 6.5, a: 0.8, cd: 1.1, wut: 1 }, { art: 'linie', wind: 1.0, l: 14, b: 2.4, cd: 2.4 }], text: 'Mäht im Halbkreis vor sich. Hinter ihr ist es sicher.' },
  raeuberin: { name: 'Rote Räuberin', hp: 26, r: 0.8, v: 7.2, aggro: 7, raub: 1, last: 1, fr: 4, mut: 2, att: [{ art: 'kegel', wind: 0.5, r: 2.2, a: 0.9, cd: 1.4 }], text: 'Vom Nachbarstaat. Klaut dir die Beute vom Rücken und rennt damit heim.' },
  ameisenloewe: { name: 'Ameisenlöwe', hp: 190, r: 1.5, v: 0, aggro: 9, sog: 7.5, last: 6, fr: 22, mut: 14, att: [{ art: 'kreis', wind: 0.75, r: 3.4, cd: 1.9 }], text: 'Sitzt am Grund seines Trichters und wartet. Der Sand rutscht nur in eine Richtung.' },
  wespe: { name: 'Wespe', hp: 150, r: 1.6, v: 6.5, aggro: 12, flug: 1, last: 4, fr: 14, mut: 10, teil: 'fluegel', att: [{ art: 'linie', wind: 0.75, l: 13, b: 1.6, cd: 2.2 }], text: 'Sticht im Sturzflug. Nach dem Stich sitzt sie kurz fest, dann zuschlagen.' },
  bombardier: { name: 'Bombardierkäfer', hp: 320, r: 1.9, v: 3, aggro: 9, last: 6, fr: 20, mut: 13, teil: 'saeure', att: [{ art: 'kegel', wind: 1.0, r: 8.5, a: 0.6, cd: 2.6, pfuetze: 1 }], text: 'Sprüht kochende Säure in einem schmalen Strahl. Von der Seite angreifen.' },
  hirschkaefer: { name: 'Hirschkäfer', boss: 1, hp: 4600, r: 3.2, v: 3.6, aggro: 15, last: 24, fr: 120, mut: 80, teil: 'zangen', att: [{ art: 'linie', wind: 1.0, l: 18, b: 3.2, cd: 2.4 }, { art: 'kegel', wind: 0.8, r: 7, a: 0.9, cd: 1.8 }, { art: 'ring', wind: 1.1, r: 13, cd: 3, wut: 1 }], text: 'Rammt, bis er gegen etwas prallt. Dann liegt er kurz auf dem Rücken.' },
  eidechse: { name: 'Zauneidechse', hp: 620, r: 2.4, v: 6.4, aggro: 12, schwanz: 1, last: 14, fr: 40, mut: 26, att: [{ art: 'zunge', wind: 0.65, l: 10, b: 1.3, cd: 1.7 }, { art: 'feger', wind: 0.7, r: 6.2, a: 1.25, cd: 2 }], text: 'Wirft bei halber Kraft den Schwanz ab und flieht. Der Schwanz ist ein Festessen und zappelt noch.' },
  muecke: { name: 'Stechmücke', hp: 34, r: 0.8, v: 7.4, aggro: 13, flug: 1, saugt: 1, last: 1, fr: 4, mut: 4, att: [{ art: 'linie', wind: 0.55, l: 7, b: 1, cd: 1.6 }], text: 'Kommt nie allein. Schützinnen und Flugameisen holen sie vom Himmel.' },
  schnecke: { name: 'Nacktschnecke', hp: 800, r: 2.1, v: 0.9, zahm: 1, schleim: 1, last: 14, fr: 46, mut: 8, text: 'Harmlos, aber ihr Schleim bremst. Ein wandelndes Festmahl.' },
  hundertfuesser: { name: 'Hundertfüßer', hp: 850, r: 1.6, v: 6.2, aggro: 11, lang: 1, last: 12, fr: 34, mut: 20, teil: 'laeufer', att: [{ art: 'linie', wind: 0.65, l: 12, b: 1.7, cd: 1.7 }, { art: 'kreis', wind: 0.8, r: 4, cd: 2 }], text: 'Schnell und giftig. Erst ausweichen, dann von hinten.' },
  gluehwurm: { name: 'Glühwürmchen', hp: 60, r: 1, v: 3.2, zahm: 1, flug: 1, last: 2, fr: 9, mut: 12, licht: '#d8ff6a', text: 'Voller Mutagen. Wer Licht macht, wird gefunden.' },
  kroete: { name: 'Erdkröte', boss: 1, hp: 17000, r: 4.6, v: 3, aggro: 18, last: 45, fr: 220, mut: 150, teil: 'gift', att: [{ art: 'zunge', wind: 0.75, l: 17, b: 1.6, cd: 1.9 }, { art: 'sprung', wind: 1.05, r: 6, w: 20, cd: 2.4 }, { art: 'tupf', wind: 1.0, r: 2.7, n: 6, w: 11, cd: 2.4, wut: 1 }], text: 'Ihre Zunge ist schneller als jede Ameise. Nie auf einer Linie mit ihr bleiben.' },
  mistkaefer: { name: 'Mistkäfer', hp: 520, r: 1.8, v: 3.6, aggro: 11, kugelwurf: 1, last: 9, fr: 26, mut: 20, att: [{ art: 'roller', wind: 0.9, l: 26, b: 3, cd: 3.4 }], text: 'Rollt seine Kugel durch deine Reihen. Ist er besiegt, gehört die Kugel dir.' },
  salamander: { name: 'Feuersalamander', hp: 900, r: 2.3, v: 3.4, aggro: 10, last: 14, fr: 40, mut: 28, att: [{ art: 'kegel', wind: 0.85, r: 9, a: 0.75, cd: 2.2, pfuetze: 1 }, { art: 'ring', wind: 1, r: 10, cd: 3 }], text: 'Schwarz-gelb heißt: nicht anfassen. Schwitzt Gift, wenn man ihn ärgert.' },
  garnele: { name: 'Glasgarnele', hp: 8, r: 0.7, v: 3, zahm: 1, last: 1, fr: 4, mut: 2, licht: '#7fe8ff', text: 'Durchsichtig. Man sieht, was sie gestern hatte.' },
  krabbe: { name: 'Strandkrabbe', hp: 130, r: 2, v: 4.4, aggro: 9, seit: 1, last: 7, fr: 18, mut: 11, teil: 'scheren', att: [{ art: 'kegel', wind: 0.8, r: 5, a: 1.0, cd: 2.0 }], text: 'Läuft seitwärts, kneift nach vorn.' },
  qualle: { name: 'Leuchtqualle', hp: 110, r: 1.9, v: 1.6, aggro: 8, flug: 1, last: 4, fr: 12, mut: 14, teil: 'nesseln', licht: '#d98cff', att: [{ art: 'kreis', wind: 1.0, r: 4.6, cd: 2.3 }], text: 'Entlädt sich im Kreis. Danach ist sie zwei Sekunden leer.' },
  fangkrebs: { name: 'Fangschreckenkrebs', boss: 1, hp: 2300, r: 2.7, v: 4.4, aggro: 15, last: 16, fr: 80, mut: 90, teil: 'keulen', licht: '#4affc0', att: [{ art: 'kegel', wind: 0.6, r: 6.5, a: 0.8, cd: 1.5 }, { art: 'ring', wind: 1.1, r: 13, cd: 2.6 }, { art: 'linie', wind: 0.8, l: 15, b: 2.4, cd: 2, wut: 1 }], text: 'Der schnellste Schlag im Tierreich. Der blaue Ring ist die Welle danach: hindurchspringen.' },
  einsiedler: { name: 'Einsiedlerkrebs', hp: 150, r: 1.8, v: 3.2, aggro: 8, haus: 1, last: 8, fr: 22, mut: 13, att: [{ art: 'kegel', wind: 0.75, r: 4.6, a: 0.9, cd: 1.9 }], text: 'Zieht sich ins Haus zurück, sobald es wehtut. Warten, bis er wieder herausschaut.' },
  igel: { name: 'Seeigel', hp: 130, r: 1.6, v: 0, aggro: 7, stachel: 1, last: 5, fr: 20, mut: 9, att: [{ art: 'kreis', wind: 0.8, r: 4.4, cd: 2.6 }], text: 'Fährt die Stacheln aus und wieder ein. Zwischen zwei Stößen ist er nur eine Kugel mit Meinung.' },
  laternfisch: { name: 'Laternenfisch', hp: 45, r: 1.1, v: 5, zahm: 1, flug: 1, last: 2, fr: 7, mut: 7, licht: '#7fd8ff', text: 'Ein Schwarm Lampen auf der Flucht.' },
  assel: { name: 'Riesenassel', hp: 700, r: 2.3, v: 2.6, aggro: 8, kugel: 1, last: 12, fr: 30, mut: 22, teil: 'rolle', att: [{ art: 'linie', wind: 0.95, l: 14, b: 2.3, cd: 3 }], text: 'Rollt sich zur Kugel. Solange sie rollt, beißt man auf Stein.' },
  schleimaal: { name: 'Schleimaal', hp: 460, r: 1.5, v: 5.4, aggro: 10, lang: 1, last: 8, fr: 22, mut: 16, att: [{ art: 'linie', wind: 0.7, l: 10, b: 1.5, cd: 1.8, pfuetze: 2 }], text: 'Hinterlässt Schleim. Viel Schleim.' },
  angler: { name: 'Anglerfisch', boss: 1, hp: 10000, r: 3.8, v: 4, aggro: 17, last: 32, fr: 150, mut: 160, teil: 'angel', licht: '#9ffcff', att: [{ art: 'kegel', wind: 0.85, r: 8.5, a: 1.0, cd: 1.8 }, { art: 'linie', wind: 0.9, l: 20, b: 3.4, cd: 2.1 }, { art: 'tupf', wind: 1.0, r: 2.8, n: 5, w: 10, cd: 2.2, wut: 1 }], text: 'Das Licht ist nicht der Fisch. Der Fisch ist das Dunkle dahinter.' },
  drachenfisch: { name: 'Schwarzer Drachenfisch', hp: 420, r: 1.8, v: 7, aggro: 0, blick: 1, flug: 1, last: 8, fr: 24, mut: 26, licht: '#ff3a3a', att: [{ art: 'linie', wind: 0.45, l: 16, b: 2, cd: 1.5 }], text: 'Sucht mit rotem Licht, das sonst niemand sieht. Bleib aus dem Kegel, dann bist du nicht da.' },
  schlangenstern: { name: 'Schlangenstern', hp: 300, r: 2, v: 3.4, aggro: 8, last: 7, fr: 24, mut: 15, greift: 1, att: [{ art: 'stern', wind: 0.85, l: 8, b: 1.3, n: 5, cd: 2.2 }], text: 'Fünf Arme, fünf Richtungen. Dazwischen stehen ist erlaubt.' },
  yeti: { name: 'Yeti-Krabbe', hp: 1300, r: 2.2, v: 4.4, aggro: 10, seit: 1, last: 14, fr: 34, mut: 24, att: [{ art: 'kegel', wind: 0.7, r: 6, a: 1.1, cd: 1.7 }, { art: 'kreis', wind: 0.9, r: 4.5, cd: 2 }], text: 'Züchtet Bakterien im Pelz. Isst den Pelz.' },
  viper: { name: 'Vipernfisch', hp: 1100, r: 2, v: 6.4, aggro: 12, flug: 1, last: 10, fr: 24, mut: 30, teil: 'blitz', licht: '#8ab8ff', att: [{ art: 'linie', wind: 0.6, l: 14, b: 1.8, cd: 1.6 }, { art: 'tupf', wind: 0.9, r: 2.3, n: 4, w: 8, cd: 2.2 }], text: 'Unter Strom und schlecht gelaunt.' },
  krake: { name: 'Der Kraken', boss: 1, hp: 37000, r: 5.2, v: 2.2, aggro: 20, last: 70, fr: 320, mut: 300, teil: 'saug', licht: '#ff6a9a', att: [{ art: 'linie', wind: 0.85, l: 20, b: 2.6, cd: 1.3, still: 1 }, { art: 'tupf', wind: 0.95, r: 3.2, n: 7, w: 13, cd: 1.9 }, { art: 'ring', wind: 1.1, r: 18, cd: 2.4 }, { art: 'kreis', wind: 1.2, r: 9.5, cd: 2.4, wut: 1 }], text: 'Acht Arme, drei Herzen, kein Verständnis für Verwaltung.' },
  vampir: { name: 'Vampirtintenfisch', hp: 780, r: 2, v: 4.6, aggro: 12, flug: 1, blinzel: 1, last: 10, fr: 30, mut: 32, licht: '#ff5a6a', att: [{ art: 'kreis', wind: 0.8, r: 5, cd: 1.6 }, { art: 'tupf', wind: 0.9, r: 2.2, n: 5, w: 8, cd: 2.2 }], text: 'Verschwindet im Dunkeln und taucht hinter dir wieder auf. Achte auf die Funken.' },
  seespinne: { name: 'Riesenseespinne', hp: 1500, r: 2.6, v: 3.2, aggro: 12, stelzen: 1, last: 18, fr: 60, mut: 36, att: [{ art: 'tupf', wind: 0.75, r: 2.3, n: 5, w: 7, cd: 1.5 }, { art: 'kreis', wind: 1.1, r: 5.5, cd: 2.2 }], text: 'Beine wie Türme, der Körper hängt hoch darüber. Erst wenn sie sich setzt, kommt man heran.' },
};
// Nachttiere. Lebenspunkte und Beute wachsen mit dem Revier (NACHTMASS)
Object.assign(TIERE, {
  motte: { name: 'Nachtfalter', hp: 30, r: 1.1, v: 6, aggro: 99, flug: 1, nacht: 1, last: 2, fr: 7, mut: 2, att: [{ art: 'kreis', wind: 0.8, r: 2.9, cd: 3, staub: 1 }], text: 'Will nur zum Licht. Leider bist du das Licht. Ihr Staub macht es aus.' },
  kreuzspinne: { name: 'Kreuzspinne', hp: 150, r: 1.9, v: 4.6, aggro: 17, nacht: 1, last: 7, fr: 22, mut: 6, att: [{ art: 'tupf', wind: 0.85, r: 2.5, n: 3, w: 11, cd: 1.8, netz: 1 }, { art: 'sprung', wind: 0.8, r: 3, w: 12, cd: 2 }], text: 'Webt dir erst den Weg zu und kommt dann selbst.' },
  grille: { name: 'Maulwurfsgrille', hp: 220, r: 1.9, v: 5.6, aggro: 40, nacht: 1, graebt: 1, last: 9, fr: 30, mut: 8, att: [{ art: 'kreis', wind: 0.95, r: 3.9, cd: 1.2 }], text: 'Kommt von unten. Der wandernde Erdhügel ist die Vorwarnung.' },
  rippenqualle: { name: 'Rippenqualle', hp: 34, r: 1.3, v: 4.4, aggro: 99, flug: 1, nacht: 1, last: 2, fr: 7, mut: 2, licht: '#b8a0ff', att: [{ art: 'kreis', wind: 0.9, r: 3.1, cd: 3, staub: 1 }], text: 'Schillert in allen Farben und besitzt keine davon. Wo sie aufgeht, wird dein Licht blass.' },
  kalmar: { name: 'Pfeilkalmar', hp: 170, r: 1.7, v: 7.4, aggro: 19, flug: 1, nacht: 1, doppel: 1, last: 7, fr: 22, mut: 6, licht: '#ff8a6a', att: [{ art: 'linie', wind: 0.6, l: 13, b: 1.8, cd: 2.4 }], text: 'Steigt nachts aus der Tiefe auf. Schießt immer zweimal.' },
  bobbit: { name: 'Bobbitwurm', hp: 240, r: 1.7, v: 5.2, aggro: 40, nacht: 1, graebt: 1, last: 10, fr: 32, mut: 9, att: [{ art: 'kreis', wind: 0.95, r: 4.1, cd: 1.2 }], text: 'Wartet im Sand, manchmal jahrelang. Heute nicht.' },
});
export const NACHTTIERE = { land: ['motte', 'kreuzspinne', 'grille'], see: ['rippenqualle', 'kalmar', 'bobbit'] }, NACHTMASS = { hp: [1, 3.4, 7.5], fr: [1, 1.7, 2.6], mut: [1, 1.7, 2.4] }, NACHTZEIT = 90;
export const NACHTEREIGNIS = { land: { name: 'Die Fledermaus', text: 'Sie jagt mit den Ohren. Raus aus der Schneise!', art: 'fledermaus' }, see: { name: 'Der Pottwal', text: 'Drei Kilometer Anlauf, ein Bissen', art: 'pottwal' } };
export const BOSS_VON = r => REVIERE[r].boss;

export const LASTEN = {
  mondtau: { name: 'Mondtau', last: 3, fr: 0, glanz: 1, r: 1 }, leuchtperle: { name: 'Leuchtperle', last: 3, fr: 0, glanz: 1, r: 1 },
  kruemel: { name: 'Krümel', last: 1, fr: 3, r: 0.5 }, samen: { name: 'Samen', last: 2, fr: 5, r: 0.8 }, beere: { name: 'Walderdbeere', last: 6, fr: 20, r: 1.7 }, zucker: { name: 'Zuckerwürfel', last: 9, fr: 28, r: 1.6 }, keks: { name: 'Keksbrocken', last: 5, fr: 15, r: 1.5 },
  pilz: { name: 'Pilzhut', last: 7, fr: 24, r: 1.6 }, eichel: { name: 'Eichel', last: 14, fr: 46, r: 1.9 }, alge: { name: 'Algenfetzen', last: 1, fr: 4, r: 0.6 }, laich: { name: 'Laichballen', last: 4, fr: 12, r: 1.2 }, muschel: { name: 'Muschelfleisch', last: 9, fr: 24, r: 1.6 }, speck: { name: 'Walspeck', last: 6, fr: 20, r: 1.4 }, knochen: { name: 'Markknochen', last: 18, fr: 55, r: 2.2 }, matte: { name: 'Bakterienmatte', last: 3, fr: 13, r: 1.2 }, schwanz: { name: 'Eidechsenschwanz', last: 9, fr: 44, r: 1.6 }, dung: { name: 'Mistkugel', last: 8, fr: 30, r: 1.5 }, feder: { name: 'Schwarze Feder', last: 7, fr: 12, mut: 26, r: 1.8 }, fellball: { name: 'Fellball', last: 10, fr: 14, mut: 48, r: 1.6 }, stachel: { name: 'Igelstachel', last: 12, fr: 16, mut: 80, r: 1.8 }, strandgut: { name: 'Bernsteinsplitter', last: 7, fr: 12, mut: 34, r: 1.3 }, schuppe: { name: 'Haischuppe', last: 12, fr: 16, mut: 64, r: 1.5 }, obsidian: { name: 'Obsidian', last: 16, fr: 18, mut: 110, r: 1.5 }, roehre: { name: 'Röhrenwurm', last: 10, fr: 38, r: 1.7 },
};
// Fundstücke: d = Entfernung vom Bau, a = Richtung in Grad (0 = oben), bonus wirkt für immer
export const BONI = { nahrung: v => `Alle Nahrung +${v} %`, zeit: v => `Jeder Tag ${v} Sekunden länger`, herz: v => `+${v} Herz`, biss: v => `Schwarm beißt ${v} % stärker`, volk: v => `Platz für ${v} Ameisen mehr`, trag: v => `Tragen ${v} % schneller`, mut: v => `Mutagen +${v} %`, start: v => `Der erste Schub kommt ${v} % früher` };
export const FUNDE = {
  beet: [
    { id: 'knopf', name: 'Der Knopf', last: 10, d: 21, a: 65, b: ['trag', 10], text: 'Vier Löcher, kein Zweck. Vermutlich ein Wappen.' },
    { id: 'centmuenze', name: 'Kupfermünze', last: 18, d: 36, a: 300, b: ['nahrung', 10], text: 'Auf der Rückseite ein Eichenblatt. Die Großen beten also ebenfalls Bäume an.' },
    { id: 'ring', name: 'Ehering', last: 28, d: 40, a: 140, b: ['herz', 1], text: 'Innen steht ein Datum. Er lag nicht verloren da. Er lag hingelegt da.' },
  ],
  terrasse: [
    { id: 'schraube', name: 'Schraube', last: 22, d: 24, a: 250, b: ['biss', 10], text: 'Hält Dinge zusammen. Hier hielt sie nichts mehr.' },
    { id: 'schluessel', name: 'Hausschlüssel', last: 36, d: 38, a: 60, b: ['volk', 6], text: 'Steckte außen. Wer geht, ohne abzuschließen, kommt nicht wieder oder sofort.' },
    { id: 'uhr', name: 'Armbanduhr', last: 48, d: 43, a: 160, b: ['zeit', 15], text: 'Stehen geblieben um 04:12 Uhr. Um 04:15 Uhr stand das Wasser das erste Mal auf der Terrasse.' },
  ],
  totholz: [
    { id: 'patrone', name: 'Leere Hülse', last: 40, d: 26, a: 110, b: ['biss', 15], text: 'Riecht nach Donner. Signalmunition, rot. Niemand hat geantwortet.' },
    { id: 'lupe', name: 'Lupe', last: 56, d: 40, a: 285, b: ['mut', 20], text: 'Durch sie sehen wir aus, wie wir uns fühlen.' },
    { id: 'notizbuch', name: 'Notizbuch', last: 72, d: 42, a: 45, b: ['nahrung', 20], text: '„Kolonie 7 reagiert auf den Tropfen. Sie werden, was sie fressen. Falls das Wasser kommt: die hier schaffen es.“' },
  ],
  grotte: [
    { id: 'perle', name: 'Perle', last: 12, d: 22, a: 290, b: ['mut', 15], text: 'Ein Sandkorn, das nicht aufgegeben hat. Vorbildlich.' },
    { id: 'flasche', name: 'Flaschenpost', last: 24, d: 37, a: 70, b: ['start', 30], text: 'Der Zettel ist leer. Die Tinte schwimmt vermutlich noch irgendwo.' },
    { id: 'kompass', name: 'Kompass', last: 32, d: 41, a: 190, b: ['trag', 15], text: 'Zeigt nach Norden. Dort ist nichts. Er besteht darauf.' },
  ],
  walfall: [
    { id: 'zahn', name: 'Haizahn', last: 34, d: 26, a: 120, b: ['biss', 15], text: 'Der Vorbesitzer hatte dreitausend davon und hat keinen vermisst.' },
    { id: 'harpune', name: 'Harpunenspitze', last: 50, d: 39, a: 250, b: ['herz', 1], text: 'Steckte im Wal. Hundert Jahre alt. Er ist damit alt geworden.' },
    { id: 'brille', name: 'Taucherbrille', last: 62, d: 43, a: 20, b: ['zeit', 15], text: 'Kein Kratzer. Drinnen klebt ein Etikett: „Dr. A. Lindner, Station Seegras“.' },
  ],
  raucher: [
    { id: 'thermo', name: 'Thermometer', last: 56, d: 27, a: 240, b: ['mut', 25], text: '380 Grad. Daneben gedeihen Krabben. Beschwerden aus dem Beet über Mittagshitze werden nicht mehr angenommen.' },
    { id: 'chip', name: 'Speicherkarte', last: 74, d: 40, a: 110, b: ['volk', 12], text: 'Sechzehn Stunden Aufnahme. Man hört Wasser. Zweimal lacht jemand.' },
    { id: 'tropfen', name: 'Der zweite Tropfen', last: 90, d: 44, a: 325, b: ['nahrung', 30], text: 'Bernstein, warm, und innen läuft etwas. Er lag nicht im Harz eines Baumes. Er lag hier unten und hat gewartet.' },
  ],
};
// Reviere: ring = [min, max] Abstand vom Bau
export const REVIERE = [
  { id: 'beet', welt: 'land', name: 'Das Beet', unter: 'Morgen, trocken, voller Blattläuse', boss: 'mantis', bossA: 12, bossD: 45, marken: [50, 120, 220], lohn: [15, 30, 60],
    essen: [['kruemel', 22, 6, 50], ['samen', 12, 10, 52], ['beere', 5, 16, 50]], tiere: [['blattlaus', 14, 8, 46], ['marienkaefer', 4, 15, 42], ['raupe', 3, 18, 46], ['spinne', 2, 27, 46], ['ameisenloewe', 2, 22, 44]] },
  { id: 'terrasse', welt: 'land', name: 'Die Terrasse', unter: 'Abendsonne auf Holz, Reste eines Frühstücks', boss: 'hirschkaefer', bossA: 350, bossD: 45, marken: [140, 300, 520], lohn: [35, 70, 130],
    essen: [['kruemel', 24, 6, 50], ['keks', 8, 12, 50], ['zucker', 6, 16, 50]], tiere: [['blattlaus', 6, 8, 30], ['marienkaefer', 2, 12, 30], ['wespe', 4, 16, 46], ['bombardier', 3, 20, 46], ['spinne', 1, 20, 44], ['muecke', 7, 14, 44], ['eidechse', 1, 26, 44]] },
  { id: 'totholz', welt: 'land', name: 'Das Totholz', unter: 'Nacht, Pilzlicht, Regen in der Ferne', boss: 'kroete', bossA: 178, bossD: 45, marken: [240, 480, 800], lohn: [60, 120, 220],
    essen: [['samen', 16, 6, 50], ['pilz', 9, 12, 50], ['eichel', 6, 18, 50]], tiere: [['gluehwurm', 7, 10, 46], ['schnecke', 3, 16, 42], ['hundertfuesser', 4, 17, 46], ['mistkaefer', 3, 14, 44], ['salamander', 2, 22, 46], ['spinne', 2, 14, 40], ['ameisenloewe', 1, 20, 40]] },
  { id: 'grotte', welt: 'see', name: 'Die Flutgrotte', unter: 'Unter dem Bau, wo das Licht aufhört', boss: 'fangkrebs', bossA: 345, bossD: 45, marken: [50, 120, 220], lohn: [30, 55, 100],
    essen: [['alge', 22, 6, 50], ['laich', 8, 12, 50], ['muschel', 5, 18, 50]], tiere: [['garnele', 14, 8, 46], ['krabbe', 4, 14, 44], ['qualle', 4, 16, 46], ['einsiedler', 3, 14, 44], ['igel', 4, 14, 46]] },
  { id: 'walfall', welt: 'see', name: 'Der Walfall', unter: 'Ein Leichnam, groß wie ein Bezirk', boss: 'angler', bossA: 185, bossD: 45, marken: [150, 320, 540], lohn: [55, 110, 200],
    essen: [['alge', 16, 6, 50], ['speck', 12, 10, 50], ['knochen', 4, 20, 50]], tiere: [['laternfisch', 9, 10, 46], ['assel', 4, 15, 46], ['schleimaal', 4, 14, 46], ['drachenfisch', 2, 22, 42], ['schlangenstern', 4, 14, 46]] },
  { id: 'raucher', welt: 'see', name: 'Die Schwarzen Raucher', unter: 'Kein Licht, aber Hitze', boss: 'krake', bossA: 0, bossD: 46, marken: [260, 520, 880], lohn: [90, 180, 320],
    essen: [['matte', 18, 6, 50], ['roehre', 9, 13, 50], ['knochen', 3, 20, 50]], tiere: [['laternfisch', 6, 10, 46], ['yeti', 5, 14, 46], ['viper', 4, 17, 46], ['assel', 2, 14, 40], ['vampir', 3, 18, 44], ['seespinne', 2, 24, 44]] },
];
export const FASSUNG = '3.1';
export const RADIUS = 53, ZEIT = 150;
export const WEHRHAFT = k => !TIERE[k].zahm;
export const REVID = Object.fromEntries(REVIERE.map((r, i) => [r.id, i]));

// Kammern des Baus
export const VOLK = [10, 15, 21, 28, 36, 46, 58, 72, 88, 105], KASTE = [
  { name: 'Arbeiterinnen', biss: 1, zaeh: 0 }, { name: 'Zangenträgerinnen', biss: 1.45, zaeh: 0.15 }, { name: 'Rote Garde', biss: 2.1, zaeh: 0.3 }, { name: 'Dornenwache', biss: 3, zaeh: 0.45 }, { name: 'Kristallkaste', biss: 4.3, zaeh: 0.6 }];
export const PILZ = [0, 3, 7, 13, 22, 36, 56], LEUCHT = [0, 0.7, 1.5, 2.7, 4.5, 7], LAGER = [40, 120, 300, 700, 1500, 3200];
export const KAMMERN = {
  brut: { name: 'Königin', wirkung: s => `${VOLK[s]} Ameisen im Schwarm`, preis: [30, 90, 240, 600, 1300, 2600, 4600, 7500, 12000], text: 'Je besser sie isst, desto mehr sind wir.' },
  mutation: { name: 'Mutationskammer', wirkung: s => ['Noch keine Mutation möglich', 'Eine Mutation gleichzeitig', 'Zwei Mutationen gleichzeitig', 'Drei Mutationen, Teile bis Stufe 2', 'Vier Mutationen, Teile bis Stufe 3', 'Fünf Mutationen, Teile bis Stufe 3'][s], preis: [20, 160, 700, 2400, 6500], text: 'Hier wird angebaut, was andere nicht mehr brauchen.' },
  pilz: { name: 'Pilzgarten', wirkung: s => `${PILZ[s]} Nahrung pro Minute, auch wenn du weg bist`, preis: [45, 130, 340, 900, 2300, 5500], text: 'Wir füttern den Pilz, der Pilz füttert uns. Wer hier wen hält, ist strittig.' },
  kaste: { name: 'Kaserne', wirkung: s => s ? `${KASTE[s].name}: beißen ${Math.round(KASTE[s].biss * 100 - 100)} % stärker, ${Math.round(KASTE[s].zaeh * 100)} % überleben Treffer` : 'Arbeiterinnen', preis: [110, 650, 3000, 9500], text: 'Größere Kiefer, dickere Platten, schlechtere Laune.' },
  lager: { name: 'Vorratskammer', wirkung: s => `Fasst ${LAGER[s]} Nahrung aus dem Bau`, preis: [50, 170, 480, 1400, 3600], text: 'Was der Bau erzeugt, während du weg bist, wartet hier.' },
  puppen: { name: 'Puppenkammer', wirkung: s => s ? `Neue Einheit: ${EINHEITEN[FREI_AB[s]].name}. ${EINHEITEN[FREI_AB[s]].kurz}` : 'Nur Arbeiterinnen', preis: [40, 120, 300, 650, 1300, 2600], text: 'Aus derselben Larve wird alles Mögliche. Es kommt darauf an, was man ihr erzählt.' },
  schleuse: { name: 'Tiefenschleuse', wirkung: s => s ? `Öffnet die Tiefsee${s > 1 ? `, ${(s - 1) * 15} Sekunden mehr Luft` : ''}` : 'Dahinter rauscht etwas', preis: [60, 300, 1100, 3000], text: 'Der tiefste Schacht hat das Meer getroffen. Keine Seite hat sich entschuldigt.' },
  leucht: { name: 'Leuchtgarten', wirkung: s => `${LEUCHT[s]} Mutagen pro Minute, auch wenn du weg bist`.replace('.', ','), preis: [180, 520, 1500, 3800, 8000], ab: 'schleuse', text: 'Algen, die im Dunkeln leuchten. Riecht nach Fortschritt.' },
};
// Einheiten im Schwarm. leben = Chance, einen Treffer zu überstehen (kommt zur Ausbildung dazu)
export const EINHEITEN = {
  arbeiterin: { name: 'Arbeiterin', kurz: 'Kann alles ein bisschen', text: 'Trägt, beißt, kommt zurück. Ohne sie steht der Staat still.', biss: 1, trag: 1, tempo: 1, leben: 0, farbe: '#c87a42' },
  soldatin: { name: 'Soldatin', kurz: 'Beißt doppelt', text: 'Riesiger Kopf, riesige Zangen. Beißt für zwei und schüttelt sich nicht so leicht ab. Trägt nur im Notfall.', biss: 2.1, trag: 0.5, tempo: 0.95, leben: 0.15, farbe: '#e0402a' },
  traegerin: { name: 'Trägerin', kurz: 'Trägt für drei', text: 'Breiter Rücken, lange Beine. Hebt wie drei Arbeiterinnen und läuft mit Last schneller.', biss: 0.6, trag: 3, tempo: 1.1, leben: 0.05, farbe: '#e8b04a' },
  schuetzin: { name: 'Schützin', kurz: 'Spritzt Säure aus der Ferne', text: 'Bleibt auf Abstand und spritzt Ameisensäure. Trifft auch, was fliegt, und fällt selten.', biss: 1.25, trag: 0.7, tempo: 1, leben: 0.05, fern: 6.5, farbe: '#b8e83a' },
  fliegerin: { name: 'Flugameise', kurz: 'Schnell und in der Luft', text: 'Fliegt über Hindernisse, holt allein Krümel und Kleinkram und hängt sich an alles, was fliegt.', biss: 0.9, trag: 1, tempo: 1.55, leben: 0.35, flug: 1, farbe: '#8fd0ff' },
  tuerhueterin: { name: 'Türhüterin', kurz: 'Fängt Schläge ab', text: 'Ein Kopf wie ein Schild. Steht sie neben anderen, überleben die Treffer, die sonst tödlich wären.', biss: 0.8, trag: 0.8, tempo: 0.88, leben: 0.65, schutz: 1, farbe: '#9a7ae0' },
  sprengerin: { name: 'Sprengameise', kurz: 'Explodiert am Gegner', text: 'Gibt es wirklich. Wirft sich auf starke Gegner und platzt: hoher Schaden im Umkreis. Der Bau schickt sofort Ersatz.', biss: 0.7, trag: 1, tempo: 1.15, leben: 0, spreng: 1, farbe: '#ff9a2a' },
};
export const EINHEIT_IDS = Object.keys(EINHEITEN), FREI_AB = ['arbeiterin', 'soldatin', 'traegerin', 'schuetzin', 'fliegerin', 'tuerhueterin', 'sprengerin'];
// Mutierte Tiere: größer, zäher, mit einer Eigenschaft
export const MUTANTEN = {
  panzer: { name: 'Gepanzert', farbe: '#9ab0d0', text: 'Der Panzer hält, bis er bricht. Dann ist das Tier betäubt.' },
  rasend: { name: 'Rasend', farbe: '#ff4a2a', text: 'Schneller, und zwischen zwei Angriffen bleibt kaum Zeit.' },
  gift: { name: 'Giftig', farbe: '#a8f03a', text: 'Zieht eine Giftspur hinter sich her.' },
  teilt: { name: 'Teilend', farbe: '#d08cff', text: 'Zerfällt in zwei kleinere, wenn es besiegt ist.' },
  bombe: { name: 'Geladen', farbe: '#ffb02a', text: 'Explodiert kurz nach dem Tod. Schwarm rechtzeitig wegziehen.' },
  sauger: { name: 'Zehrend', farbe: '#ff5aa8', text: 'Heilt sich an jeder Ameise, die es erwischt.' },
};
// Tageslaunen: jeder Tag beginnt mit einer
export const LAUNEN = {
  normal: { name: 'Ruhiger Tag', text: 'Keine besonderen Vorkommnisse.' }, laeuse: { name: 'Läusejahr', text: 'Doppelt so viel Kleingetier unterwegs.', welt: 'land' }, garnelen: { name: 'Laichzeit', text: 'Doppelt so viel Kleingetier unterwegs.', welt: 'see' }, golden: { name: 'Goldener Tag', text: 'Jede Last bringt 50 % mehr Nahrung.' }, mutanten: { name: 'Mutagennebel', text: 'Fast jedes Tier ist mutiert. Dreifaches Mutagen von Mutierten.' }, raub: { name: 'Raubzug', text: 'Die Roten sind da und klauen. Holt es euch zurück.', welt: 'land' }, eile: { name: 'Rückenwind', text: 'Alle laufen und tragen 25 % schneller, aber der Tag ist 20 Sekunden kürzer.' }, riesen: { name: 'Riesentag', text: 'Weniger Tiere, dafür doppelt so groß und doppelt so nahrhaft.' }, schub: { name: 'Hormontag', text: 'Schübe kommen 40 % früher.' }, strom: { name: 'Wilde Strömung', text: 'Mehr Strömungen. Wer sie nutzt, fliegt.', welt: 'see' },
};
// Aufträge der Königin: einer pro Tag, mit Belohnung
export const AUFTRAEGE = [
  { id: 'tiere', text: n => `Besiegt ${n} wehrhafte Tiere`, n: [4, 6, 8], wert: S => S.wild }, { id: 'last', text: n => `Tragt ${n} große Lasten heim`, n: [4, 7, 10], wert: S => S.gross }, { id: 'mutant', text: n => `Besiegt ${n} mutierte${n > 1 ? ' Tiere' : 's Tier'}`, n: [1, 2, 3], wert: S => S.mutiert }, { id: 'schub', text: n => `Erreicht ${n} Mutationsschübe`, n: [3, 4, 5], wert: S => S.schubNr }, { id: 'heil', text: n => `Bringt ${n} Nahrung heim, ohne getroffen zu werden`, n: [40, 90, 150], wert: S => S.ohneTreffer }, { id: 'serie', text: n => `Besiegt ${n} Tiere innerhalb von 12 Sekunden`, n: [3, 4, 5], wert: S => S.serieMax },
];
// Fusionen: je ein Organ von Land und eins aus der See
export const FUSIONEN = {
  blitzklingen: { name: 'Blitzklingen', teile: ['sicheln', 'blitz'], text: 'Jeder Schnitt der Sicheln springt als Blitz auf drei weitere Gegner über.', farbe: '#9fd0ff' },
  saeurewelle: { name: 'Säurewelle', teile: ['saeure', 'keulen'], text: 'Die Druckwelle der Keulen lässt einen Ring aus Säure zurück, der Gegner verätzt.', farbe: '#c9f04a' },
  nesselregen: { name: 'Nesselregen', teile: ['fluegel', 'nesseln'], text: 'Im Sprung regnet es Nesseln: Alles unter der Flugbahn brennt.', farbe: '#e8a0ff' },
  leuchtschild: { name: 'Blendpanzer', teile: ['panzer', 'angel'], text: 'Prallt ein Treffer ab, blendet ein Lichtblitz alle Gegner für zwei Sekunden.', farbe: '#d8ffff' },
  schraubstock: { name: 'Schraubstock', teile: ['zangen', 'saug'], text: 'Herangezogene Gegner sitzen fest, und dein Biss trifft sie doppelt.', farbe: '#ff8aa8' },
  walze: { name: 'Dampfwalze', teile: ['laeufer', 'rolle'], text: 'Die Kugel rollt doppelt so weit und wirft Gegner um.', farbe: '#ffd27a' },
  blasenwerfer: { name: 'Blasenwerfer', teile: ['gift', 'scheren'], text: 'Die Scheren schleudern drei Giftblasen auf einmal.', farbe: '#a8e84a' },
  leuchtnetz: { name: 'Leuchtnetz', teile: ['spinne', 'angel'], text: 'Eingesponnene Gegner leuchten und nehmen 60 % mehr Schaden.', farbe: '#fff4b0' },
};
export const FUSION_IDS = Object.keys(FUSIONEN);
export const EREIGNISSE = { beet: { name: 'Die Amsel', text: 'Runter vom Schatten!', art: 'schnabel' }, terrasse: { name: 'Die Katze', text: 'Pfote von oben!', art: 'pfote' }, totholz: { name: 'Der Igel', text: 'Er sieht euch nicht. Er rennt nur.', art: 'igel' }, grotte: { name: 'Die Flutwelle', text: 'Hinter einen Felsen!', art: 'flut' }, walfall: { name: 'Der Grönlandhai', text: 'Vierhundert Jahre alt und hungrig', art: 'hai' }, raucher: { name: 'Der Ausbruch', text: 'Der Boden reißt auf!', art: 'ausbruch' } };
export const FLUT = n => ({ hp: (1 + Math.min(n, 8) * 0.55) * 1.16 ** Math.max(0, n - 8), lohn: 1 + n * 0.3, wind: 1 - Math.min(0.3, n * 0.06) }); // nach oben offen
export const KAMMER_IDS = Object.keys(KAMMERN);

// Schübe: wählbar während eines Tages, gelten nur bis zum Abend
export const SCHUEBE = {
  zucker: { name: 'Zuckerrausch', text: 'Der Schwarm läuft und trägt 30 % schneller', max: 3, farbe: '#ffe27a' },
  biss: { name: 'Doppelbiss', text: 'Der Schwarm beißt 40 % stärker', max: 4, farbe: '#ff8a4a' },
  nachschub: { name: 'Nachschub', text: 'Sofort 8 Ameisen, heute auch über den Platz hinaus', max: 4, farbe: '#ffb52e' },
  gelee: { name: 'Königsgelee', text: '+1 Herz und volle Heilung', max: 3, farbe: '#fff0b0' },
  saft: { name: 'Ameisensäure', text: 'Gebissene Gegner brennen weiter', max: 3, farbe: '#c9f04a' },
  platz: { name: 'Platzpatronen', text: 'Fällt eine Ameise, explodiert sie', max: 3, farbe: '#ff5a3a' },
  riesin: { name: 'Riesinnen', text: '3 Ameisen werden riesig: tragen und beißen wie vier', max: 4, farbe: '#d08cff' },
  sprung: { name: 'Sprungfedern', text: 'Sprung lädt 30 % schneller und schlägt bei der Landung zu', max: 3, farbe: '#8ff0ff' },
  kette: { name: 'Kettenreaktion', text: 'Besiegte Tiere explodieren', max: 3, farbe: '#ff9a3a' },
  duft: { name: 'Lähmduft', text: 'Gegner nahe bei dir sind 20 % langsamer', max: 3, farbe: '#b6ffb0' },
  spur: { name: 'Duftspur', text: 'Heimkehrerinnen bringen je 1 Nahrung extra mit', max: 3, farbe: '#ffcf6a' },
  ueber: { name: 'Überwuchs', text: 'Deine Mutationen wirken heute 35 % stärker', max: 4, farbe: '#d8ff3a', teil: 1 },
};
export const SCHUB_ZIEL = i => Math.round(10 * 1.32 ** i + 5 * i);
