// GEWIMMEL 2 – Texte: Vorspann, Haustafeln, Hinweise, Schluss
export const VORSPANN = [
  ['Die Flut kam. Kolonie 7 war nicht zu Hause.', 'Jemand hatte sie rechtzeitig umgesetzt: in ein Klimahaus mit sechs Hallen und einer Wärmepumpe.'],
  ['Dann sind auch hier alle gegangen.', 'Die Anlage läuft weiter, so gut sie kann. Draußen ist Winter. Drinnen ist jedes Wetter, nur nie das richtige.'],
  ['Ihr seid zwölf und eine Königin.', 'Das Haus ist groß, es hat Bewohner, und die haben Hunger. Haltet euch an die Hausordnung. Es gibt keine.'],
];
// Karten beim ersten Betreten
export const HALLENTEXT = {
  tropen: 'Hier wächst alles, auch das, was euch frisst. Um 16 Uhr regnet es. Ein Tropfen wiegt so viel wie dreißig von euch.',
  moor: 'Boden mit Meinung. Was glitzert, klebt. Nachts kommt Nebel, und im Nebel kommt der Rest.',
  wueste: 'Von 10 bis 17 Uhr brennt die Sonne aus sechzehn Lampen. Dann ist Schatten kein Luxus, sondern Medizin. Nachts ist es kühl, nur eben auch bewohnt.',
  kaelte: 'Niemand hat den Kompressor je ausgeschaltet. Bleibt nie lange im Offenen. Lampe, Rohr und Thermoskanne halten euch warm.',
  zentrale: 'Von hier aus wird alles gesteuert. Es brummt, es blinkt, und an der Ladestation steht jemand und wartet auf vier Uhr.',
};
// Der Hausanzeiger: erscheint einmal, sobald die Bedingung stimmt
export const ANZEIGER = [
  { id: 'a1', wenn: s => s.stat.geschluepft >= 3, kopf: 'Nachwuchs meldet sich zum Dienst', text: 'Die ersten im Klimahaus geschlüpften Schwestern haben ihre Arbeit aufgenommen. Eine fragte, wo hier draußen sei. Man arbeitet an einer Antwort.' },
  { id: 'a2', wenn: s => s.stat.gemolken >= 12, kopf: 'Blattläuse fühlen sich verstanden', text: 'Seit sie jemand regelmäßig ausdrückt, geben sie doppelt so viel. Der Betriebsrat der Läuse besteht aus einer Laus und ist zufrieden.' },
  { id: 'a3', wenn: s => s.stat.tote >= 10, kopf: 'Es fehlen zehn', text: 'Ihre Plätze in der Kolonne bleiben heute frei. Morgen nicht mehr. So ist das hier, und niemand findet es richtig.' },
  { id: 'a4', wenn: s => s.tiere.length >= 1, kopf: 'Erste Kollegin mit vierzehn Beinen', text: 'Sie kam nicht ganz freiwillig und blieb dann doch. Der Stall ist warm, das Essen kommt pünktlich, und seither fragt sie nie, wann Schluss ist.' },
  { id: 'a5', wenn: s => s.hallen.garten.volk > 0, kopf: 'Rote Verwandtschaft eingetroffen', text: 'Vier Puppen aus fremdem Haus sind geschlüpft und halten uns für ihre Familie. Eine hat gleich beim Abendessen in den Tisch geätzt. Wir nennen es Begabung.' },
  { id: 'a6', wenn: s => s.robo > 0, kopf: 'Unbekannter putzt um vier', text: 'Rund, laut, gründlich. Er hat keine Augen und sieht trotzdem alles, was am Boden liegt. Bitte ab halb vier nicht am Boden liegen.' },
  { id: 'a7', wenn: s => s.stat.geerntet >= 10, kopf: 'Pilz dankt für Blätter', text: 'Er sagt es nicht, er wächst. Die Gärtnerinnen schwören, dass er bei Musik schneller wächst. Bei der Musik der Gärtnerinnen allerdings nicht.' },
  { id: 'a8', wenn: s => s.hallen.tropen.regler, kopf: 'Ein Hahn zu, ein Weg auf', text: 'Drei Schwestern drehten am Ventil, hundert hielten die drei. Seitdem ist im Moor der Fußboden wieder da. Im Klimahaus hängt alles zusammen, meistens an einer Leitung.' },
  { id: 'a9', wenn: s => s.linien.floss, kopf: 'Schwimmkurs ausgebucht', text: 'Die Feuerameisen bilden bei Hochwasser ein Floß. Unten nimmt man Platz, oben auch. Getauscht wird, wenn unten jemand hustet.' },
  { id: 'a10', wenn: s => s.funde.notizbuch, kopf: 'Handschrift erkannt', text: 'Dr. Lindner hat Kolonie 7 zweimal gerettet und einmal gezählt. Sie kam auf 11. Wir waren 12, eine stand hinter ihr.' },
  { id: 'a11', wenn: s => s.hallen.moor.regler, kopf: 'In der Wüste steht jetzt ein See', text: 'Es ist ein kleiner See. Man kann um ihn herumgehen, und genau das tun seit gestern alle.' },
  { id: 'a12', wenn: s => s.linien.silber, kopf: 'Neue Mode: Haare', text: 'Silbern, dicht, kühl. Wer mittags im Freien arbeitet, trägt sie. Wer nicht, trägt sie auch, es sieht nämlich gut aus.' },
  { id: 'a13', wenn: s => s.hallen.wueste.regler, kopf: 'Wärme gerecht verteilt', text: 'Es ist im ganzen Haus immer gleich viel Wärme vorhanden. Sie war nur jahrelang am falschen Ort. Kennt man.' },
  { id: 'a14', wenn: s => s.hallen.kaelte.herr, kopf: 'Spitzmaus besiegt', text: 'Zusammen wiegen wir jetzt mehr als sie. Das war gestern noch anders, und zwar deutlich.' },
  { id: 'a15', wenn: s => s.funde.chip, kopf: 'Tag 61', text: 'Auf der Karte ist eine Stimme. Sie sagt, sie lasse das Haus laufen, falls jemand bleibt. Wir haben es dreimal gehört und dann das Licht im Flur angelassen.' },
  { id: 'a16', wenn: s => s.hallen.zentrale.herr, kopf: 'Putzroboter wechselt die Seite', text: 'Er war nie böse. Er war nur ordentlich. Ab sofort fährt er, wohin wir zeigen, und bekommt dafür Strom und gelegentlich einen Krümel, den er dann aufsaugt.' },
];
export const SCHLUSS = [
  ['Der Hauptschalter fällt um 6 Uhr.', 'In sechs Hallen geht gleichzeitig das Licht an. Zum ersten Mal ist es überall genau so warm, wie es sein soll.'],
  ['Durch das Glas sieht man den Garten.', 'Der Schnee ist weg. Draußen steht jemand mit einem Koffer und einer Teetasse und zählt.'],
  ['Sie kommt auf alle.', 'Danke fürs Spielen. Das Haus bleibt offen, und wenn ihr wollt, beginnt ein neues Jahr: größere Gegner, größerer Staat.'],
];
// Einmalige Hinweise im Spiel
export const TIPP = {
  zahlen: 'Tippe oben auf einen Vorrat oder die Ameisenzahl: Da steht, was hereinkommt, was weggeht und wer dabei ist.',
  notbrut: 'Es sind zu wenige. Die Königin zieht die Ersten selbst groß, ganz ohne Honigtau.',
  start: 'Tippe auf den Boden: Die Horde läuft hin. Tippe auf einen Krümel: Sie trägt ihn heim.',
  ziehen: 'Wischen verschiebt den Blick, zwei Finger zoomen. Die Horde macht derweil weiter.',
  rot: 'Rot heißt: gleich trifft es dort. Weg tippen oder ausschwärmen.',
  jagd: 'Es hat euch gesehen. Kämpfen, wegschicken oder in einen Unterschlupf: Grüne Kreise sind für Große zu eng.',
  stutzt: 'Ein Fragezeichen heißt: Es wittert euch. Zieht euch zurück, bevor daraus ein Ausrufezeichen wird.',
  schwach: 'Erschöpft! Antippen und entscheiden: aufnehmen oder erlegen.',
  bau: 'Der Bau läuft weiter, während ihr draußen seid. Und umgekehrt.',
  nacht: 'Nachts jagen andere als am Tag. Wer schläft, trägt drei Bläschen über dem Kopf.',
  last: 'Die Zahl zeigt, wie viele Trägerinnen eine Last braucht.',
  hitze: 'Es brennt. Blaue Kreise sind Schatten.',
  kaelte: 'Orange Kreise sind warm. Der blaue Balken zeigt, wie durchgefroren ihr seid.',
  regen: 'Es regnet. Ein Unterschlupf hält trocken.',
  putzer: 'Vier Uhr. Der Putzroboter fährt los. Runter vom Weg oder in einen Unterschlupf. Er überrollt auch eure Feinde.',
  amsel: 'Die Amsel hat sich ins Haus verirrt. Schatten heißt Schnabel.',
  einbruch: 'Im Bau tippst du Eindringlinge direkt an. Wer da ist, beißt mit.',
  voll: 'Der Speicher ist voll. Ausbauen oder ausgeben.',
  hunger: 'Kein Honigtau mehr. Ohne ihn wird alles langsam.',
  trupp: 'Ein fremder Trupp ist unterwegs zu euch. Soldatinnen nach vorn.',
  gruppen: 'Unten wählst du, wer gehen soll: alle, nur Arbeiterinnen, nur Kämpferinnen oder die Tiere.',
  posten: 'Zwischen Außenposten und Bau gibt es Tunnel. Öffne die Karte und tippe auf einen davon.',
};
export const HERRTEXT = { mantis: 'Sie hat aufgehört zu beten.', vogelspinne: 'Acht Beine, alle auf euch gerichtet.', kroete: 'Das war kein Hügel.', skorpion: 'Der Sand steht auf.', maus: 'Der Boden zittert im Takt von vier Pfoten.', putzer: 'VERSCHMUTZUNG ERKANNT.' };
