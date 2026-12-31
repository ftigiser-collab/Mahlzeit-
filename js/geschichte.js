// GEWIMMEL – Texte: Vorspann, Staatsanzeiger, Schlagzeilen, Schluss
export const VORSPANN = [
  ['Unter einem Haus am Meer', 'leben 10 Ameisen, eine Königin und sehr viele Vorschriften.'],
  ['Vor drei Tagen fiel ein Tropfen Bernstein in den Bau.', 'Eine von euch hat davon getrunken. Du.'],
  ['Seitdem wirst du, was du isst.', 'Der Staat hat dafür ein Formular angelegt.'],
];
// Fortsetzungsgeschichte: erscheint der Reihe nach, sobald die Bedingung stimmt
export const KAPITEL = [
  { id: 'k1', wenn: s => s.tag >= 1, kopf: 'Heldin offiziell gemeldet', text: 'Das Amt für Körperteile bestätigt den Eingang einer Ameise mit Sonderstatus. Zuständig ist niemand. Man habe ihr einen Schwarm mitgegeben und viel Glück gewünscht.' },
  { id: 'k2', wenn: s => s.tag >= 3, kopf: 'Feuchtigkeit im untersten Schacht', text: 'Grabtrupp Vier meldet Wasser, wo gestern keins war. Es schmeckt nach Salz. Der Trupp empfiehlt eine Schleuse. Der Trupp empfiehlt sie dringend.' },
  { id: 'k3', wenn: s => s.kammern.schleuse > 0, kopf: 'Meer entdeckt, Meer unbeeindruckt', text: 'Hinter der letzten Kammer beginnt eine Grotte. Wer den Tropfen im Blut hat, kann darin atmen. Alle anderen bekommen eine Luftblase und eine Belehrung.' },
  { id: 'k4', wenn: s => s.boss[0] > 0, kopf: 'Gottesanbeterin betet nicht mehr', text: 'Das Beet ist frei. Vom Rand aus sieht man das Haus der Großen. Die Fenster sind dunkel, die Tür ist abgeschlossen, der Schlüssel steckt außen.' },
  { id: 'k5', wenn: s => s.boss[3] > 0, kopf: 'Pegel steigt um eine Ameisenlänge', text: 'Die Wetterwarte (Schwester 12 mit einem Stöckchen) misst seit gestern jeden Morgen. Sie bittet um ein längeres Stöckchen.' },
  { id: 'k6', wenn: s => s.boss[1] > 0, kopf: 'Terrasse übernommen, Frühstück gesichert', text: 'Auf dem Tisch stehen zwei Tassen, eine davon voll. Die Großen sind mitten in einem Morgen gegangen. Im Holz sieht man, wie hoch das Wasser damals stand.' },
  { id: 'k7', wenn: s => s.boss[4] > 0, kopf: 'Der Wal war älter als der Staat', text: 'Er liegt seit vierzig Jahren dort unten und ernährt immer noch einen Bezirk. Die Königin hat verfügt, dass wir es eines Tages ebenso halten.' },
  { id: 'k8', wenn: s => s.boss[2] > 0, kopf: 'Kröte geräumt. Wald gehört uns, kurz', text: 'Vom höchsten Stumpf aus sieht man das Meer. Es ist näher als auf allen Karten. Die Königin hat die Karten einziehen lassen und dann geweint, was Königinnen nicht tun.' },
  { id: 'k9', wenn: s => s.funde.notizbuch, kopf: 'Handschrift der Großen übersetzt', text: 'Eine von ihnen hat uns beobachtet, vermessen und gemocht. Der Tropfen fiel nicht. Er wurde hingelegt.' },
  { id: 'k10', wenn: s => s.boss.filter(b => b).length >= 5, kopf: 'Königin ordnet Umzug an', text: 'Sobald der letzte Bezirk unten sicher ist, ziehen wir in zwei Richtungen zugleich. Eine Hälfte nach oben, eine nach unten. Ein Staat, zwei Adressen. Das Formular ist fertig.' },
];
export const SCHLUSS = [
  ['In der Nacht nach dem Kraken kam die Flut.', 'Sie nahm das Beet, die Terrasse und die zwei Tassen.'],
  ['Den Bau nahm sie nicht.', 'Unten brannte Licht. Oben auf den Balken zählte jemand durch und kam auf alle.'],
  ['Es gibt jetzt Ameisen im Meer.', 'Sie haben eine Königin, einen Wal und sehr viele Vorschriften.'],
  ['Danke fürs Spielen.', 'Der Staat bleibt offen. Alle Reviere, Fundstücke und Stufen warten weiter auf dich.'],
];
const w = (L, n) => L[Math.abs(n * 7919 + 13) % L.length];
export function schlagzeile(s, e, a, n) { // Zustand, Ergebnis, Abrechnung, Tagnummer
  const T = a.namen; if (a.boss) return w([`${T.boss} besiegt`, `${T.boss}: Akte geschlossen`], n);
  if (a.funde.length) return w([`Fundbüro meldet: ${a.funde[0]}`, `${a.funde[0]} heimgetragen`], n); if (a.teile.length) return w([`Neues Körperteil: ${a.teile[0]}`, `${a.teile[0]} liegt im Labor`], n);
  if (e.grund === 'getragen') return w(['Heldin heimgetragen, schimpft', 'Heldin liegt, Schwarm trägt', 'Kleiner Rückzug, große Würde', 'Heute nicht'], n); if (a.rekord) return w(['Rekordernte, Lager jubelt', 'So viel war noch nie', 'Speicherwart bittet um Pause'], n);
  if (e.tote > 25) return w(['Hohe Verluste, Königin legt nach', 'Ein teurer Tag'], n); if (e.nahrung < 25) return w(['Magerer Tag', 'Suppe, dünn', 'Lager zeigt Boden'], n);
  return w(['Ruhiger Tag mit Beute', 'Krümel um Krümel', 'Kolonne pünktlich zurück', 'Alles trägt', 'Straße frei bis zum Eingang', 'Ordentliche Ernte'], n);
}
const NEBENBEI = ['Das Amt für Krümelwesen weist darauf hin: Krümel sind Staatseigentum, sobald man sie sieht.', 'Verloren: ein Bein, hinten links. Der ehrliche Finder darf es behalten.', 'Tunnel C ist wieder zweispurig. Bitte weiterhin auf der Decke überholen.', 'Der Chor probt heute im Pilzgarten. Der Pilz hat zugestimmt.', 'Aus der Reihe „Berufe“: die Türschließerin. Sie ist die Tür.', 'Wetter: oben hell, unten dunkel, in der Mitte Berufsverkehr.', 'Die Blattläuse streiken. Niemand hat es bemerkt, sie sitzen sonst auch nur da.', 'Schwester 3 hat eine Abkürzung gefunden. Suchtrupp ist unterwegs.', 'Richtigstellung: Der gestrige Stein war ein Käfer.', 'Leserbrief: „Früher war die Erde lockerer.“ Name der Redaktion bekannt, alle heißen so.', 'Die Königin hat heute 412 Kinder bekommen und um etwas Ruhe gebeten.', 'Neu im Sortiment: Honigtau, Jahrgang gestern.', 'Das Amt für Körperteile hat Sprechstunde. Bitte keine fremden Köpfe mitbringen.', 'Zu verschenken: Loch, gut erhalten.', 'Sport: Tauziehen gegen den Regenwurm 0:1. Der Regenwurm wusste nichts davon.', 'Die Tiefenschleuse ist kein Schwimmbad. Das Schild hängt jetzt höher.', 'Hinweis der Kaserne: Dornen bitte vor dem Kuscheln anlegen heißt, sie abzulegen.', 'Umfrage: 100 % der Befragten sind Ameisen.', 'Gerücht: Der Himmel sei nur eine sehr hohe Decke. Die Decke äußert sich nicht.', 'Heute vor einer Woche war letzte Woche. Der Staat gratuliert.'];
export const nebenbei = n => w(NEBENBEI, n);
export const HINWEISE = { ziehen: 'Ziehen: laufen. Der Schwarm kommt mit und packt an, was in deiner Nähe liegt.', sprung: 'Rot am Boden heißt: gleich trifft es dort. Lauf raus oder tippe zum Springen. Der Schwarm springt mit.', last: 'Die Zahl zeigt, wie viele Ameisen eine Last braucht. Reicht es, tragen sie allein heim.', schub: 'Mutagen füllt den grünen Balken oben. Voll heißt: Du suchst dir einen Schub aus.', heim: 'Am Bau kannst du den Tag vorzeitig beenden. Es geht nichts verloren.', luft: 'Unten läuft die Luft ab. In den Blasensäulen holst du dir neue.', teil: 'Ein Organ! Hilf dem Schwarm, es heimzutragen, dann kannst du es dir anbauen.' };
