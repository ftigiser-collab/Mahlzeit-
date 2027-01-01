// GEWIMMEL 2 – Auskunft: was hinter den Zahlen in der Kopfzeile steckt
import * as St from './stand.js?v2'; import { I } from './zeichen.js?v2';
import { FRESSEN, ROHNAME, KASTEN, KASTE_IDS, KAMMERN, KAMMER_IDS, THRON, QUELLEN, HALLEN, TIERE, REKRUTEN, LINIEN, LINIE_IDS, STATURPREIS, STATURNAME, STATUR, PLAN } from './daten.js?v2';
const ganz = n => Math.round(n).toLocaleString('de-DE'), zahl = n => n < 10 && Math.abs(n - Math.round(n)) > 0.05 ? n.toLocaleString('de-DE', { maximumFractionDigits: 1 }) : ganz(n), cl = (v, a, b) => v < a ? a : v > b ? b : v;
const GRUND = { sammeln: 'Draußen gesammelt', jagd: 'Beute zerlegt', melken: 'Blattläuse gemolken', ernte: 'Pilze geerntet', feind: 'Eindringlinge erlegt', ziel: 'Aufgaben erledigt', rueck: 'Ei umbestimmt', weg: 'Während ihr weg wart', fressen: 'Das Volk frisst', arb: 'Eier: Arbeiterinnen', sol: 'Eier: Soldatinnen', sae: 'Eier: Schützinnen', maj: 'Eier: Riesinnen', larve: 'Larven gefüttert', bau: 'Kammern gegraben', koenigin: 'Königin gefüttert', zucht: 'Zucht', tier: 'Tiere gestärkt', posten: 'Außenposten', laus: 'Läuse gefüttert', beet: 'Beete bepflanzt', raub: 'Gestohlen' };
const INNEN = { t: ['Zofe', 'Zofen'], brut: ['Amme', 'Ammen'], weide: ['Melkerin', 'Melkerinnen'], pilz: ['Gärtnerin', 'Gärtnerinnen'], stall: ['Tierpflegerin', 'Tierpflegerinnen'], kranken: ['Krankenpflegerin', 'Krankenpflegerinnen'], wache: ['Wache', 'Wachen'] };
const mz = (n, [a, b]) => `${n} ${n === 1 ? a : b}`;

// ---------- Ein Rohstoff: woher, wohin, wofür ----------
function preise(s, r) { // alles, was sich gerade kaufen ließe und diesen Rohstoff braucht
  const L = [], nimm = (n, k) => { if (k?.[r]) L.push([n, k[r]]); };
  nimm(`Königin, Stufe ${s.thron.st + 2}`, THRON.kosten[s.thron.st]);
  s.plaetze.forEach(p => { if (p?.fertig && p.st < KAMMERN[p.k].max) nimm(`${KAMMERN[p.k].name}, Stufe ${p.st + 1}`, St.preis(s, p.k, p.st)); });
  if (s.plaetze.some((p, i) => !p && St.frei(s, i))) for (const k of KAMMER_IDS) if (St.baubar(s, k)) nimm(`${KAMMERN[k].name} graben`, St.preis(s, k, 0));
  if (St.zucht(s)) { for (const l of LINIE_IDS) { const q = St.linieStatus(s, l); if (!q.fertig && q.offen && St.zucht(s) >= q.st + 1) nimm(`${LINIEN[l].name}, Stufe ${q.st + 1}`, q.preis); } if (s.statur < St.staturMax(s)) nimm(`Statur: ${STATURNAME[s.statur + 1]}`, STATURPREIS[s.statur]); }
  if (Object.keys(HALLEN).some(h => HALLEN[h].posten && s.hallen[h].besucht && !s.hallen[h].posten)) nimm('Außenposten', St.postenPreis(s));
  for (const t of s.tiere) if (t.st < 5) nimm(`${TIERE[t.k].name} stärken`, St.sternKosten(t));
  return L.sort((a, b) => a[1] - b[1]);
}
function laufend(s, r) { const L = KASTE_IDS.filter(c => St.hatKaste(s, c) && KASTEN[c].kosten[r]).map(c => [`Ei: ${KASTEN[c].name}`, KASTEN[c].kosten[r]]); if (r === 'f' && St.anzahl(s, 'brut')) L.push(['Larve füttern', 3]); if (r === 'g' && St.anzahl(s, 'pilz')) L.push(['Beet bepflanzen', 8]); return L; }
const zeile = (n, v, max, art) => `<div class="kz ${art}"><span>${n}</span><i><b style="width:${cl(v / max * 100, 3, 100)}%"></b></i><em>${art === 'rein' ? '+' : '−'}${zahl(v)}</em></div>`;
const preisZeilen = (L, s, r) => `<div class="kp">${L.map(([n, v]) => `<div class="${s.res[r] >= v ? '' : 'fehlt'}"><span>${n}</span><em>${ganz(v)}</em></div>`).join('')}</div>`;
function rohstoff(s, W, r) {
  const K = St.kasse(s, r), m = St.lager(s), max = Math.max(1, ...K.rein.map(x => x[1]), ...K.raus.map(x => x[1])), netto = K.plus - K.minus, L = preise(s, r), A = laufend(s, r), hier = Object.values(QUELLEN).filter(q => q.res === r && q.halle?.[W.halle]).map(q => q.name);
  return `<div class="kk1">${I[r]}<h3>${ROHNAME[r]}</h3><strong>${ganz(s.res[r])}<small> / ${ganz(m)}</small></strong></div><div class="kl1"><b style="width:${cl(s.res[r] / m * 100, 0, 100)}%"></b></div>
${K.rein.length || K.raus.length ? `<h4>${K.min >= 8 ? 'Letzte 8 Minuten' : K.min < 2 ? 'Letzte Minute' : `Letzte ${K.min} Minuten`}<em class="${netto < -0.5 ? 'minus' : 'plus'}">${netto < -0.5 ? '−' : '+'}${zahl(Math.abs(netto))}</em></h4>${K.rein.map(([g, v]) => zeile(GRUND[g] || g, v, max, 'rein')).join('')}${K.raus.map(([g, v]) => zeile(GRUND[g] || g, v, max, 'raus')).join('')}${K.voll > 0.5 ? `<p class="kw">${zahl(K.voll)} gingen verloren, weil der Speicher voll war.</p>` : ''}` : '<p>In letzter Zeit kam nichts herein und ging nichts hinaus.</p>'}
${r === 'h' ? `<p>${ganz(St.kopfzahl(s))} Köpfe fressen ${zahl(St.kopfzahl(s) * FRESSEN * 60)} Honigtau pro Minute. Eine Riesin isst für vier.</p>` : ''}
${A.length ? `<h4>Kostet jedes Mal</h4>${preisZeilen(A, s, r)}` : ''}${L.length ? `<h4>Kostet einmal</h4>${preisZeilen(L.slice(0, 7), s, r)}${L.length > 7 ? `<p>Und ${L.length - 7} teurere.</p>` : ''}` : ''}
<p>${hier.length ? `In dieser Halle: ${hier.join(', ')}.` : 'In dieser Halle wächst davon nichts nach.'}${r === 'f' ? ' Dazu jede Beute.' : ''}</p>`;
}

// ---------- Horde und Volk ----------
function horde(s, W, hilf) {
  const innen = { arb: s.thron.arb || 0, sol: 0, sae: 0, maj: 0 }, wer = s.thron.arb ? [mz(s.thron.arb, INNEN.t)] : []; for (const p of s.plaetze) if (p?.fertig && p.arb) { innen[KAMMERN[p.k].soldat ? 'sol' : 'arb'] += p.arb; wer.push(mz(p.arb, INNEN[p.k] || ['Arbeiterin', 'Arbeiterinnen'])); }
  const dr = { arb: 0, sol: 0, sae: 0, maj: 0 }, ve = { arb: 0, sol: 0, sae: 0, maj: 0 }; let hp = 0, max = 0, trag = 0; const T = { sammeln: 0, tragen: 0, kaempfen: 0, heim: 0, folgen: 0 };
  for (const a of W.a) { if (a.st === 'w') { ve[a.c]++; continue; } if (a.st === 'r') { innen[a.c]++; continue; } dr[a.c]++; hp += a.hp; max += a.max; trag += a.D.trag; T[a.st === 'e' ? 'sammeln' : a.st === 'l' ? 'tragen' : 'khg'.includes(a.st) ? 'kaempfen' : 'folgen']++; } for (const w of s.wund) ve[w.c]++;
  const ei = { arb: 0, sol: 0, sae: 0, maj: 0 }; for (const p of s.plaetze) for (const e of p?.brut || []) if (e.p !== undefined) ei[e.c]++;
  const sum = o => KASTE_IDS.reduce((a, c) => a + o[c], 0), D = KASTE_IDS.filter(c => dr[c] + innen[c] + ve[c] + ei[c] || St.hatKaste(s, c)), n = v => v ? `<td>${v}</td>` : '<td class="null">0</td>', kraft = W.kraft(), TI = s.tiere.filter(t => t.da === 'horde');
  const tun = [['sammeln', T.sammeln], ['tragen Lasten', T.tragen], ['kämpfen', T.kaempfen], ['folgen', T.folgen]].filter(x => x[1]);
  return `<div class="kk1">${I.alle}<h3>Horde</h3><strong>${sum(dr)}${TI.length ? `<small> + ${TI.length} ${TI.length === 1 ? 'Tier' : 'Tiere'}</small>` : ''}</strong></div>
<table class="kt"><tr><th></th><th>Horde</th><th>Im Bau</th><th>Verletzt</th><th>Brut</th></tr>${D.map(c => `<tr><th><img src="${hilf.ameise(c)}" alt="">${KASTEN[c].mz}</th>${n(dr[c])}${n(innen[c])}${n(ve[c])}${n(ei[c])}</tr>`).join('')}<tr class="ks"><th>Zusammen</th>${n(sum(dr))}${n(sum(innen))}${n(sum(ve))}${n(sum(ei))}</tr></table>
<p>${ganz(St.kopfzahl(s))} von ${ganz(St.volkMax(s))} Plätzen belegt${s.volk.maj || ei.maj ? ', eine Riesin zählt für vier' : ''}. Mehr Platz gibt die Königin.</p>
${sum(dr) ? `<h4>Gerade</h4><div class="km">${tun.map(([t, v]) => `<span>${v} ${v === 1 ? { sammeln: 'sammelt', 'tragen Lasten': 'trägt Last', 'kämpfen': 'kämpft', folgen: 'folgt' }[t] : t}</span>`).join('')}</div><h4>Stärke</h4><div class="kz"><span>Gesundheit</span><i><b style="width:${hp / Math.max(1, max) * 100}%"></b></i><em>${ganz(hp / Math.max(1, max) * 100)} %</em></div><div class="km"><span>Biss ${ganz(kraft.d)} pro Sekunde</span><span>Tragkraft ${ganz(trag)}</span><span>${STATURNAME[s.statur]} ×${STATUR[s.statur].toLocaleString('de-DE')}</span>${Object.values(s.an).filter(Boolean).map(l => LINIEN[l] ? `<span>${LINIEN[l].name} ${s.linien[l] || ''}</span>` : '').join('')}</div>` : ''}
${wer.length ? `<h4>Im Bau arbeiten</h4><p>${wer.join(', ')}</p>` : ''}
${s.tiere.length ? `<h4>Tiere<em>${TI.length} von ${platzTiere(s)} draußen</em></h4>${s.tiere.map(t => { const m = St.rekrutHp(s, t); return `<div class="kti"><img src="${hilf.tier(t.k)}" alt=""><span><b>${TIERE[t.k].name}</b> ${REKRUTEN[t.k].rolle}, Stufe ${t.st}<small>${t.da === 'horde' ? 'In der Horde' : t.krank ? 'Erholt sich im Stall' : 'Wartet im Stall'}</small></span><i><b style="width:${cl(t.hp / m * 100, 0, 100)}%"></b></i></div>`; }).join('')}` : ''}`;
}
export const platzTiere = s => [0, 1, 1, 2, 3, 4][St.kammern(s, 'stall')[0]?.st || 0];

// ---------- Uhr ----------
export const planHtml = s => PLAN.map(p => `<div class="termin">${I[p.icon] || ''}<b>${String(p.name.startsWith('Hitze') && s.hallen.wueste.regler ? 12 : p.h).padStart(2, '0')}:00</b>${p.ab && !p.ab(s) ? '<span class="leise">unbekannt</span>' : p.name}${p.bis ? `<small>bis ${s.hallen.wueste.regler ? 15 : p.bis} Uhr</small>` : ''}</div>`).join('');
const uhrzeit = (s, W, hilf) => `<div class="kk1">${W.hell < 0.4 ? I.mond : I.sonne2}<h3>Tag ${St.tag(s)}</h3><strong>${hilf.uhr()}</strong></div><p>Eine Stunde dauert 20 Sekunden, ein ganzer Tag acht Minuten.</p>${planHtml(s)}`;

export const inhalt = (id, s, W, hilf) => id === 'volk' ? horde(s, W, hilf) : id === 'uhr' ? uhrzeit(s, W, hilf) : rohstoff(s, W, id);
