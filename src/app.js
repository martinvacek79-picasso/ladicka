const INK = '#081f29', CR = '#fff1d6', CO = '#ff7452', PI = '#ffb9c4', TE = '#1c4c5e';
const $ = q => document.querySelector(q), app = $('#app');
const PLACES = [['Říčany', 49.99, 14.65, 'Kousek za Prahou a Ř hned na začátku'], ['Křenice', 50.03, 14.67, 'S Říčany tvoří na mapě dvojhvězdu'], ['Litoměřice', 50.53, 14.13, 'Město nad soutokem Labe a Ohře'], ['Ondřejov', 49.90, 14.78, 'Hvězdárna! Sem Háček míří nejradši'], ['Příbram', 49.69, 14.01, 'Hornické město pod Svatou Horou'], ['Stříbro', 49.76, 13.00, 'Město i kov, obojí s Ř'], ['Klášterec nad Ohří', 50.39, 13.18, 'Dvě Ř by byla moc, stačí jedno'], ['Hořice', 50.37, 15.63, 'Odtud jsou hořické trubičky'], ['Třeboň', 49.00, 14.77, 'Rybníky, kapři a lázně'], ['Jindřichův Hradec', 49.14, 15.00, 'Zámek nad rybníkem Vajgar'], ['Pelhřimov', 49.43, 15.22, 'Město rekordů a kuriozit'], ['Třebíč', 49.21, 15.88, 'Bazilika svatého Prokopa'], ['Břeclav', 48.76, 16.88, 'Kousek od Slovenska, a stejně má Ř'], ['Kroměříž', 49.30, 17.39, 'Zámek a zahrady z UNESCO'], ['Přerov', 49.46, 17.45, 'Kdysi tu lovili mamuty'], ['Kopřivnice', 49.60, 18.14, 'Domov aut Tatra'], ['Havířov', 49.78, 18.44, 'Město pojmenované po havířích'], ['Třinec', 49.68, 18.67, 'Železárny a hokej']];
const CZ = 'M141 19L144 18L150 19L150 15L151 11L149 8L151 6L155 8L157 9L158 7L159 9L162 10L165 11L164 14L164 17L167 20L169 22L169 25L171 24L183 27L186 29L190 28L194 33L199 32L201 34L202 37L206 36L210 37L213 35L215 34L219 36L223 40L222 43L221 46L219 48L216 49L214 51L211 53L214 55L214 57L219 57L220 60L223 62L225 64L226 66L227 69L230 72L230 74L233 78L238 79L240 76L242 73L245 72L248 70L251 69L253 70L253 66L251 63L249 62L248 58L246 54L248 53L252 54L257 55L259 57L262 57L263 60L265 61L269 62L270 64L271 67L274 66L277 66L284 66L287 63L290 64L289 67L291 70L287 73L283 74L285 78L288 78L289 81L291 84L296 89L299 89L302 87L305 86L304 83L308 85L312 88L314 90L317 91L319 94L322 92L328 95L331 94L332 97L333 100L333 104L335 107L336 110L338 111L341 113L344 113L344 116L345 119L346 122L346 125L343 126L341 128L338 127L334 127L331 128L330 130L326 134L323 139L320 141L313 144L311 147L309 152L309 155L309 158L307 162L304 164L302 164L299 166L298 170L296 172L292 173L291 176L280 180L277 178L274 179L266 177L261 177L258 179L257 182L254 186L251 193L250 197L248 195L247 190L245 188L242 189L240 187L237 187L235 184L233 183L230 182L227 181L224 182L221 186L218 187L211 186L206 186L203 185L198 181L197 179L194 178L191 176L188 177L182 175L178 173L175 171L172 169L169 168L165 168L163 169L159 171L158 167L154 166L151 165L149 168L149 173L148 180L148 182L144 183L141 183L140 186L137 190L136 194L135 198L132 197L130 196L127 197L124 195L121 197L118 200L111 199L104 198L101 196L101 193L99 189L96 187L94 185L90 184L87 178L85 176L82 175L81 173L80 170L77 169L74 168L72 170L69 167L68 164L66 160L63 158L59 157L57 155L52 147L50 144L48 142L46 140L43 139L39 140L35 135L32 133L30 129L30 125L27 124L26 121L26 119L23 117L24 114L21 112L18 109L18 106L21 104L21 101L24 97L25 94L21 92L22 89L19 88L10 83L10 80L7 79L7 74L6 71L3 68L3 66L3 63L5 62L7 65L10 66L11 69L12 73L14 71L15 68L17 65L18 62L21 60L22 58L26 55L30 55L33 56L35 53L37 52L40 52L45 55L48 53L49 48L52 48L57 47L59 45L61 41L63 42L65 39L67 37L70 39L73 39L74 36L76 33L77 31L84 30L87 30L90 30L93 29L94 26L96 25L99 23L102 23L109 20L112 17L118 17L119 14L116 13L115 10L113 10L113 6L116 5L119 6L122 6L124 5L126 8L129 9L129 12L128 15L131 14L131 18L133 20L136 22L138 23L141 19Z';
const FOOD = [['řízek', 'Bez něj se do vesmíru nelétá', `<path d="M6 24 Q4 10 18 9 Q34 4 41 16 Q46 32 31 37 Q12 42 6 24Z" fill="#d98a3a"/><path d="M15 20 l3 2 M26 15 l3 2 M22 28 l3 2 M33 25 l3 2" stroke="#8f4f1a" stroke-width="3" stroke-linecap="round"/>`], ['řeřicha', 'Dvě Ř v jednom slově', `<path d="M24 42 V20 M24 32 L13 22 M24 30 L35 20" stroke="#3f7d3a" stroke-width="3"/><g fill="#6fb35c"><circle cx="24" cy="13" r="8"/><circle cx="11" cy="19" r="7"/><circle cx="37" cy="17" r="7"/></g>`], ['řepa', 'Červená, cukrová nebo salát', `<path d="M24 17 Q17 8 10 6 M24 17 Q24 8 26 4 M24 17 Q32 9 38 7" stroke="#6fb35c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M24 15 Q42 15 38 29 Q34 38 24 45 Q14 38 10 29 Q6 15 24 15Z" fill="#a62550"/>`], ['ředkvička', 'Malá, kulatá a štiplavá', `<path d="M24 18 Q14 10 15 3 Q24 6 24 18 Q26 6 35 5 Q34 14 24 18Z" fill="#6fb35c"/><circle cx="24" cy="28" r="12" fill="#e23b57"/><path d="M17 36 Q24 46 24 46 Q24 46 31 36Z" fill="#fff1d6" stroke="#c9a98a"/>`], ['křen', 'Vyžene slzy i Marťana', `<path d="M10 8 Q18 4 22 10 L40 38 Q42 44 36 41 L9 18 Q6 12 10 8Z" fill="#d9b98a"/><path d="M17 19 l5 -4 M24 27 l5 -4 M31 34 l4 -3" stroke="#93704a" stroke-width="2.5"/>`], ['pepř', 'Černé planetky do polévky', `<g fill="#3a2a2a"><circle cx="15" cy="16" r="8"/><circle cx="33" cy="20" r="8"/><circle cx="21" cy="34" r="8"/></g><g fill="#8c7676"><circle cx="12" cy="13" r="2"/><circle cx="30" cy="17" r="2"/><circle cx="18" cy="31" r="2"/></g>`], ['hořčice', 'K párku povinná', `<path d="M21 4 h6 l3 10 h-12Z" fill="#c8362a"/><rect x="13" y="14" width="22" height="30" rx="5" fill="#e8b21e"/><rect x="13" y="23" width="22" height="11" fill="#fff1d6"/>`], ['kuře', 'Jednotné číslo od Kuřátek', `<circle cx="22" cy="26" r="16" fill="#f2c230"/><path d="M37 21 l8 4 l-8 4Z" fill="#e2632c"/><circle cx="29" cy="20" r="2.6" fill="#081f29"/><path d="M12 26 q7 9 14 1" stroke="#b98a10" stroke-width="3" fill="none"/>`], ['vepřo knedlo zelo', 'Česká klasika na jeden nádech', `<ellipse cx="24" cy="28" rx="21" ry="14" fill="#fff" stroke="#9ab"/><ellipse cx="16" cy="25" rx="8" ry="5" fill="#a5582f"/><ellipse cx="31" cy="24" rx="7" ry="5" fill="#f3e3b5" stroke="#c9b27a"/><path d="M17 34 q4 -5 7 0 t7 0" stroke="#a9b84a" stroke-width="4" fill="none"/>`], ['skořice', 'Voní po Vánocích', `<g stroke="#6e3511" stroke-width="2" fill="#a9602c"><rect x="4" y="20" width="40" height="8" rx="4" transform="rotate(-24 24 24)"/><rect x="4" y="20" width="40" height="8" rx="4" transform="rotate(24 24 24)"/></g>`], ['ořech', 'Tvrdý, ale rozlouskneš ho', `<ellipse cx="24" cy="25" rx="16" ry="18" fill="#b9854a"/><path d="M24 7 V43 M15 16 q5 5 0 10 q-3 5 2 9 M33 16 q-5 5 0 10 q3 5 -2 9" stroke="#75491d" stroke-width="2.5" fill="none"/>`], ['třešně', 'Rostou ve dvojhvězdách', `<path d="M14 31 Q18 12 34 5 Q32 18 34 29" stroke="#3f7d3a" stroke-width="3" fill="none"/><circle cx="14" cy="34" r="9" fill="#c8213c"/><circle cx="34" cy="33" r="9" fill="#c8213c"/>`], ['hřib', 'Do omáčky i do košíku', `<path d="M18 22 h12 l3 20 h-18Z" fill="#f3e3c5" stroke="#c9b08a"/><path d="M4 25 Q6 6 24 6 Q42 6 44 25Z" fill="#8a4b22"/>`], ['zavařenina', 'Léto ve sklenici', `<rect x="12" y="6" width="24" height="7" rx="2" fill="#c8362a"/><rect x="9" y="13" width="30" height="31" rx="6" fill="#d8455f"/><rect x="14" y="22" width="20" height="13" rx="2" fill="#fff1d6"/>`]];
// Tvary souhvězdí podle dat d3-celestial (c) 2015 Olaf Frohn, licence BSD-3-Clause
const STARS = {
  'Vodnář': ['Zvířetník, podzimní obloha', [[90,49],[88,48],[70,42],[54,32],[47,34],[44,32],[41,32],[33,46],[21,49],[25,71],[54,57],[49,46],[45,29],[19,69],[10,65]], [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[2,10],[3,11],[5,12],[13,8],[8,14]]],
  'Pastýř': ['Hlídá Velkou medvědici', [[69,82],[66,80],[57,79],[50,55],[50,38],[37,34],[31,49],[44,62],[46,90],[57,22],[58,10],[53,10]], [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,2],[2,8],[4,9],[9,10],[10,11],[11,9]]],
  'Řeka Eridanus': ['Teče od Orionu na jih', [[16,13],[24,10],[26,10],[34,15],[39,25],[43,23],[43,20],[47,19],[58,18],[62,26],[62,33],[57,40],[51,37],[46,37],[42,40],[27,50],[30,56],[32,55],[41,59],[45,65],[51,69],[58,65],[63,64],[68,76],[71,82],[78,82],[84,90]], [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,14],[14,15],[15,16],[16,17],[17,18],[18,19],[19,20],[20,21],[21,22],[22,23],[23,24],[24,25],[25,26]]],
  'Jeřáb': ['Letí nízko nad jihem', [[19,90],[31,83],[36,59],[48,43],[68,60],[61,31],[70,21],[81,10]], [[0,1],[1,2],[2,3],[3,4],[4,2],[3,5],[5,6],[6,7]]],
  'Mřížka': ['Jižní obloha, drobná a nenápadná', [[26,56],[23,10],[53,40],[77,90]], [[0,1],[1,2],[2,3],[3,0]]],
  'Střelec': ['Letní čajník nad obzorem', [[77,68],[73,62],[75,49],[71,37],[80,24],[38,90],[37,79],[50,49],[60,41],[18,83],[15,64],[18,39],[29,35],[36,34],[42,36],[55,39],[85,51],[47,43],[49,26],[46,24],[41,18],[39,15],[39,10],[53,24],[55,29]], [[0,1],[1,2],[2,3],[3,4],[5,6],[6,7],[7,8],[8,3],[9,10],[10,11],[11,12],[12,13],[13,14],[14,15],[15,8],[8,2],[2,16],[16,1],[1,7],[7,17],[17,15],[15,18],[18,19],[19,20],[20,21],[21,22],[18,23],[23,24],[24,15]]],
  'Sochař': ['Tesá nízko na podzim', [[10,36],[66,31],[90,48],[79,69]], [[0,1],[1,2],[2,3]]],
  'Malíř': ['Maluje jižní oblohu', [[19,90],[78,48],[81,10]], [[0,1],[1,2]]],
  'Oltář': ['Jižní obloha, od nás není vidět', [[35,58],[29,90],[72,78],[63,55],[62,34],[28,10],[35,52]], [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]]],
  'Jižní kříž': ['Od nás není vidět', [[23,44],[77,32],[58,90],[50,10]], [[0,1],[2,3]]],
  'Kuřátka': ['Hvězdokupa v Býkovi', [[20,54],[38,50],[46,34],[60,38],[56,56],[76,60],[78,50]], []]
};
/*SLOVA*/
const SLAB = [['Ř před samohláskou', ['řa', 'řá', 'ře', 'řé', 'ři', 'ří', 'řo', 'řó', 'řu', 'řů', 'řou']], ['Ř po samohlásce', ['ař', 'ář', 'eř', 'éř', 'iř', 'íř', 'yř', 'ýř', 'oř', 'óř', 'uř', 'úř', 'ůř', 'ouř']]];
const LESSONS = {
  hlaska: { name: 'Samotné Ř', items: [{ t: 'Řřř', hint: 'Podrž ho, dokud se pruh nenaplní.', hold: 1 }] },
  slabiky: { name: 'Slabiky', pick: 1, need: 12, items: SLAB.flatMap(g => g[1]).map(t => ({ t, hint: 'Ř klidně natáhni: ' + t.replace('ř', 'řřř') })) },
  slova: { name: 'Slova', pick: 1, rand: 1, need: 10, items: slova.map(x => ({ ...x, hint: x.h || 'Ř klidně natáhni: ' + x.t.replace(/ř/i, m => m + 'řř') })) },
  vety: { name: 'Věty', pick: 1, rand: 1, need: 10, items: Object.entries(VETY).flatMap(([k, v]) => v.split('\n').map(t => ({ t, k, long: 1 }))) },
  jazykolam: { name: 'Jazykolam', items: [{ t: 'Tři sta třicet tři stříbrných raket přeletělo přes tři sta třicet tři stříbrných střech.', long: 1 }] },
  mista: { name: 'Česko', pick: 1, items: PLACES.map(([t, , , hint]) => ({ t, hint })) },
  jidlo: { name: 'Jídlo', pick: 1, items: FOOD.map(([t, hint]) => ({ t, hint })) }
};
const ORDER = Object.keys(LESSONS), RN = t => (t.match(/ř/gi) || []).length;

let S = { cal: null, got: {}, at: {} };
try { S = { ...S, ...JSON.parse(localStorage.getItem('ladicka-r')) }; } catch {}
const save = () => { try { localStorage.setItem('ladicka-r', JSON.stringify(S)); } catch {} };
const need = l => LESSONS[l].need || Math.ceil(LESSONS[l].items.length / 2), z = n => (n === 14 || (n > 99 && n < 200) || /^[3467]/.test(n) ? 'ze ' : 'z ') + n;
const gotN = l => LESSONS[l].items.filter(i => S.got[i.t]).length, done = l => gotN(l) >= need(l) && (LESSONS[l].pick || S.at[l] === 'end' || gotN(l) === LESSONS[l].items.length);

// ---------- kresby ----------
const hacek = (w, mood = 'ok', cls = '') => `<svg class="hacek ${cls}" aria-hidden="true" width="${w}" height="${Math.round(w * .74)}" viewBox="0 0 120 89">${hacekIn(mood)}</svg>`;
const hacekIn = mood => `<path d="M16 17 L60 58 L104 17" fill="none" stroke="${INK}" stroke-width="37" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 17 L60 58 L104 17" fill="none" stroke="${CO}" stroke-width="29" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 11 L40 37" stroke="${PI}" stroke-width="5" stroke-linecap="round"/><g fill="${CR}" stroke="${INK}" stroke-width="4"><circle cx="46" cy="38" r="13"/><circle cx="74" cy="38" r="13"/></g><circle cx="49" cy="41" r="5" fill="${INK}"/><circle cx="71" cy="41" r="5" fill="${INK}"/><path id="usta" d="${MOUTH[mood]}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
const MOUTH = { ok: 'M50 60 Q60 72 70 60', oh: 'M60 60 a5 6 0 1 0 .1 0', no: 'M50 67 Q60 57 70 67' };
const back = (to, label, right = '') => `<nav><a href="#${to}" aria-label="${label}"><svg aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 L6 10 L12 16"/></svg></a>${right}</nav>`;
const mic = `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5"/><path d="M4.5 11 a7.5 7.5 0 0 0 15 0 M12 18.5 V22"/></svg>`;
const con = (n, a, b) => { const [, p, l] = STARS[n]; return `<svg aria-hidden="true" width="92" height="92" viewBox="0 0 100 100">${l.map(([i, j]) => `<path d="M${p[i]} L${p[j]}" stroke="${b}" stroke-width="1.8"/>`).join('')}${p.map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="${p.length > 9 ? 2.8 : 3.8}" fill="${a}"/>`).join('')}</svg>`; };
const mouth = k => { const teeth = (y, h) => [0, 1, 2, 3, 4].map(i => `<rect x="${20 + i * 12}" y="${y}" width="11" height="${h}" rx="3" fill="${CR}"/>`).join('');
  const inner = k === 'r' ? `<ellipse cx="50" cy="42" rx="15" ry="12" fill="${PI}"/>` + teeth(20, 9) : k === 'z' ? teeth(25, 12) + teeth(39, 12) : teeth(24, 10) + `<rect x="24" y="34" width="52" height="7" rx="3" fill="${PI}"/>` + teeth(41, 10);
  return `<svg aria-hidden="true" viewBox="0 0 100 74"><ellipse cx="50" cy="38" rx="36" ry="28" fill="${CO}"/><ellipse cx="50" cy="38" rx="28" ry="20" fill="${INK}"/><clipPath id="c${k}"><ellipse cx="50" cy="38" rx="28" ry="20"/></clipPath><g clip-path="url(#c${k})">${inner}</g>${k !== 'z' ? `<path d="M10 24 q-6 12 0 24 M90 24 q6 12 0 24" fill="none" stroke="${CO}" stroke-width="4" stroke-linecap="round"/>` : ''}${k !== 'r' ? `<path d="M4 58 h12 M84 58 h12 M8 66 h10 M82 66 h10" stroke="${TE}" stroke-width="4" stroke-linecap="round"/>` : ''}</svg>`; };
const word = t => t.replace(/ř/gi, m => `<mark>${m}</mark>`);

// ---------- mikrofon ----------
let ac, stream, node, src, ear, onStep, tape = [], token = 0;
async function micOn(step) {
  const my = ++token;
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  ac.resume();
  if (!stream) {
    const st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } });
    if (my !== token) { st.getTracks().forEach(t => t.stop()); return false; }
    stream = st; src = ac.createMediaStreamSource(st); node = ac.createScriptProcessor(1024, 1, 1);
    node.onaudioprocess = e => { if (!onStep) return; const b = e.inputBuffer.getChannelData(0); tape.push(b.slice()); for (const s of ear.push(b)) if (onStep) onStep(s); };
    src.connect(node); node.connect(ac.destination);
  }
  tape = []; ear = new Ear(ac.sampleRate, S.cal || {}); onStep = step; return true;
}
function micOff() { token++; onStep = null; if (stream) { stream.getTracks().forEach(t => t.stop()); src.disconnect(); node.disconnect(); stream = null; } }
const micErr = e => e && e.name === 'NotFoundError' ? ['Mikrofon nenalezen', 'Připoj ho a zkus to znovu.'] : ['Mikrofon je vypnutý', 'Povol ho v nastavení stránky. Pokud jsi odkaz otevřel v Messengeru nebo Instagramu, otevři ho v Chromu nebo Safari.'];
let playing;
function replay() {
  if (!tape.length || !ac) return; ac.resume(); if (playing) try { playing.stop(); } catch {}
  const n = tape.reduce((s, b) => s + b.length, 0), buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0); let o = 0, m = .01;
  for (const b of tape) { d.set(b, o); o += b.length; } for (const v of d) m = Math.max(m, Math.abs(v)); for (let i = 0; i < n; i++) d[i] *= Math.min(.9 / m, 12);
  playing = ac.createBufferSource(); playing.buffer = buf; playing.connect(ac.destination); playing.start();
}
// Vzor čte český hlas zařízení. Zkusí všechny české hlasy, nejdřív ty uložené v zařízení. Jiným jazykem Ř nečte.
const TTS = window.speechSynthesis, isCs = v => /^(cs|ces|cze)([-_]|$)/i.test(v.lang);
if (TTS) TTS.getVoices(); // prohlížeč začne hlasy načítat už teď
let sayId = 0, sayEnd = null;
function hush() { sayId++; if (TTS) TTS.cancel(); if (sayEnd) { sayEnd(); sayEnd = null; } }
function say(t, onEnd, onFail) {
  const busy = TTS && (TTS.speaking || TTS.pending); hush();
  const id = sayId, all = TTS ? TTS.getVoices() : [], cs = all.filter(isCs).sort((a, b) => b.localService - a.localService);
  // prázdný seznam neznamená, že hlas chybí (některé mobily ho nehlásí), tak se zkusí aspoň podle jazyka
  const queue = cs.length ? cs : TTS && !all.length ? [null] : [];
  if (!queue.length) return onFail('hlas');
  sayEnd = onEnd;
  const attempt = () => {
    if (id !== sayId) return;
    if (!queue.length) { hush(); return onFail('ticho'); }
    const v = queue.shift(), u = say.u = new SpeechSynthesisUtterance(t); let over = false; // say.u: Chrome jinak hlášku smaže z paměti a události nepřijdou
    const bad = () => { if (over || id !== sayId) return; over = true; clearTimeout(timer); TTS.cancel(); setTimeout(attempt, 120); };
    const timer = setTimeout(bad, 4000);
    if (v) u.voice = v; u.lang = v ? v.lang.replace('_', '-') : 'cs-CZ'; u.rate = .75;
    u.onstart = () => clearTimeout(timer); u.onerror = bad;
    u.onend = () => { if (over || id !== sayId) return; over = true; clearTimeout(timer); sayEnd = null; onEnd(); };
    TTS.resume(); TTS.speak(u);
  };
  // hned po cancel() Chrome novou hlášku někdy zahodí; jinak se mluví rovnou, protože iOS to chce přímo po ťuknutí
  if (busy) setTimeout(attempt, 120); else attempt();
}

// ---------- obrazovky ----------
const V = {
  uvod() {
    app.innerHTML = `<h1 style="font-size:46px">Ladička<br>na Ř</h1><div class="land" style="flex:1 1 340px;height:auto;min-height:320px"><svg width="600" height="560" viewBox="-105 0 600 560" aria-hidden="true"><circle cx="195" cy="650" r="330" fill="${INK}"/><circle cx="195" cy="662" r="330" fill="${TE}"/><path d="M20 200 Q60 60 172 72" fill="none" stroke="${PI}" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/><ellipse cx="200" cy="342" rx="92" ry="12" fill="${INK}"/><text x="195" y="340" text-anchor="middle" font-family="Bagel Fat One,sans-serif" font-size="210" fill="${CR}" stroke="${INK}" stroke-width="12" paint-order="stroke">R</text><g transform="translate(160 34) rotate(-12 60 45) scale(1.1)">${hacekIn('oh')}</g></svg></div>
<p class="over" style="font-size:19px;font-weight:700;text-align:center">R už umíš. Tenhle Háček se ztratil ve vesmíru a přistane, jen když řekneš správné Ř.</p><a class="big" href="#${S.cal ? 'mapa' : 'navod'}">Navést Háčka</a>${S.cal ? '<a class="link" href="#navod">Znovu naladit na můj hlas</a>' : '<a class="link" href="#mapa">Rovnou na mapu</a>'}`;
  },
  navod() {
    const C = [['r', 'Zavrč Rrrr', 'Jazyk kmitá nahoře za zuby. To už umíš z domova.'], ['z', 'Zabzuč Žžžž', 'Zuby skoro u sebe, mezi nimi fučí vzduch.'], ['x', 'Obojí naráz', 'Nech zuby u sebe jako u Ž a rozkmitej jazyk jako u R.']];
    app.innerHTML = back('uvod', 'Zpět na úvod', 'Příprava ke startu') + `<h1>Ř jsou dva zvuky v jedné raketě</h1>${C.map(c => `<div class="card" id="k-${c[0]}">${mouth(c[0])}<div><h2>${c[1]}</h2><p>${c[2]}</p></div></div>`).join('')}<div class="hold" aria-hidden="true"><i id="pruh"></i></div><div class="msg" aria-live="polite"><p class="d" id="head">Nejdřív naladím dalekohled na tvůj hlas</p><p id="tip">Řekneš dlouhé R a dlouhé Ž, každé asi vteřinu.</p></div><div class="grow"></div><button class="big" id="go">${mic}<span>Začít ladit</span></button><a class="link" href="#mapa">Přeskočit</a>`;
    const T = (a, b) => { $('#head').textContent = a; $('#tip').textContent = b; }, go = $('#go');
    const measure = (k, ok) => new Promise(res => { const hs = [], ts = []; let n = 0; ['r', 'z', 'x'].forEach(j => $('#k-' + j).classList.toggle('on', j === k)); $('#pruh').style.width = 0;
      onStep = s => { n++; if (s.active && ok(s)) { hs.push(s.hiss); ts.push(s.trill); } $('#pruh').style.width = Math.min(100, hs.length * 2) + '%'; if (hs.length >= 50 || n > 450) { onStep = null; const mid = a => a.sort((x, y) => x - y)[a.length >> 1]; res(hs.length >= 50 ? { hiss: mid(hs), trill: mid(ts) } : null); } }; });
    go.onclick = async () => {
      go.disabled = true; T('Teď ty: Rrrrr', 'Drž ho, dokud se pruh nenaplní.');
      const old = S.cal; S.cal = null;
      try { if (!await micOn(() => {})) return; } catch (e) { S.cal = old; go.disabled = false; T(...micErr(e)); return; }
      S.cal = old;
      const my = token, end = (a, b) => { micOff(); go.disabled = false; go.querySelector('span').textContent = 'Zkusit znovu'; T(a, b); };
      const r = await measure('r', s => s.trill >= 2); if (my !== token) return;
      if (!r) return end('Kmitání jsem neslyšel', 'Zkus R víc rozkmitat nebo mluvit blíž k mikrofonu.');
      $('#k-r').classList.add('ok'); T('Paráda. Teď Žžžžž', 'Stejně dlouho, jazyk nech v klidu.');
      ear.env = []; const z = await measure('z', s => s.trill < 2 && s.hiss > r.hiss + 5); if (my !== token) return;
      if (!z) return end('Ž jsem nezachytil', 'Přibliž zuby k sobě a pořádně zabzuč. Pomůže i tišší místnost.');
      $('#k-z').classList.add('ok');
      S.cal = { hiss: r.hiss + .45 * (z.hiss - r.hiss), trill: Math.min(3.2, Math.max(1.7, r.trill * .42)), r: r.hiss, z: z.hiss }; save(); micOff();
      $('#k-z').classList.remove('on'); $('#k-x').classList.add('on'); T('Naladěno na tvůj hlas', 'A teď to hlavní: obojí naráz.');
      const a = document.createElement('a'); a.className = 'big'; a.href = '#hlaska'; a.textContent = 'Zkusit Ř'; go.replaceWith(a); a.focus();
    };
  },
  mapa() {
    const P = [[40, 480], [40, 308], [40, 136], [210, 222], [210, 480]].map(([x, y]) => [x, y + 76]).concat([[44, 62], [196, 62]]), cur = ORDER.find(l => !done(l));
    const lit = i => done(ORDER[i]) ? `stroke="${CR}" stroke-width="5"` : `stroke="${PI}" stroke-width="4" stroke-dasharray="1 12"`;
    app.innerHTML = back('uvod', 'Zpět na úvod', '<a href="#atlas" style="display:flex;align-items:center;min-height:44px">Hvězdářský atlas</a>') + `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><div><h1>Souhvězdí Ř</h1><p>Rozsvěcuj ho hvězdu po hvězdě.</p></div><div style="flex:none;padding:0 10px">${hacek(76, ORDER.every(done) ? 'ok' : 'oh', 'bob')}</div></div><div class="map"><svg viewBox="0 0 346 610" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M44 62 L120 134" ${lit(5)}/><path d="M196 62 L120 134" ${lit(6)}/><circle cx="120" cy="134" r="6" fill="${CR}"/><g transform="translate(0 76)"><path d="M40 480 V308" ${lit(0)}/><path d="M40 308 V136" ${lit(1)}/><path d="M40 136 H138 Q210 138 210 222" ${lit(2)}/><path d="M210 222 Q210 308 138 308 H40" ${lit(3)}/><path d="M134 308 L210 480" ${lit(4)}/></g></svg>${ORDER.map((l, i) => { const k = done(l), c = l === cur, r = c ? 26 : 18, q = r * .3; return `<a href="#${l}" style="${i > 2 && i !== 5 ? 'width:134px;' : ''}left:${P[i][0] - 30}px;top:${P[i][1] - 30}px${i === 1 ? ';padding-top:36px' : i === 5 ? ';padding-top:8px' : ''}"><svg aria-hidden="true" width="60" height="60" viewBox="-30 -30 60 60"><path d="M0 ${-r} L${q} ${-q} L${r} 0 L${q} ${q} L0 ${r} L${-q} ${q} L${-r} 0 L${-q} ${-q} Z" fill="${c ? CO : k ? CR : '#0f3240'}" stroke="${CR}" stroke-width="3" stroke-linejoin="round"/></svg>${LESSONS[l].name}<small>${k ? 'hotovo' : gotN(l) ? gotN(l) + ' ' + z(LESSONS[l].items.length) : c ? 'teď ladíš' : 'čeká'}</small></a>`; }).join('')}</div><div class="grow"></div><a class="big" href="#${cur || 'jazykolam'}">${cur ? 'Pokračovat' : 'Jazykolam ještě jednou'}</a>`;
  },
  slabiky() {
    let i = 0; const L = LESSONS.slabiky, nx = L.items.findIndex(x => !S.got[x.t]);
    app.innerHTML = back('mapa', 'Zpět na mapu', gotN('slabiky') + ' z ' + L.items.length + ' slabik') + `<h1>Slabiky</h1><p>Vyber si kteroukoli, nebo je projdi popořadě.</p>${SLAB.map(([h, s]) => `<h2 style="font-size:22px;margin-top:6px">${h}</h2><div class="slab">${s.map(t => `<button data-i="${i++}" class="${S.got[t] ? 'got' : ''}">${t}</button>`).join('')}</div>`).join('')}<div class="grow"></div><button class="big" data-i="${Math.max(0, nx)}">${nx < 0 ? 'Projít znovu' : 'Ladit: ' + L.items[nx].t}</button>`;
    pick('slabiky');
  },
  slova() { temata('slova', 'slov', 'Vyber téma, slova z něj chodí náhodně.'); },
  vety() { temata('vety', 'vět', 'Vyber téma, věty z něj chodí náhodně.'); },
  mista() {
    const xy = (la, lo) => [(lo - 12.08) * 50.96 + 2, (51.06 - la) * 78.95 + 3], it = PLACES, n = gotN('mista'), nx = it.findIndex(p => !S.got[p[0]]), c = it[nx < 0 ? 3 : nx], [hx, hy] = xy(c[1], c[2]);
    app.innerHTML = back('mapa', 'Zpět na mapu', n + ' z ' + it.length + ' míst') + `<h1>Česko na Ř</h1><p>Praha Ř nemá, a tak ji Háček přeletěl. Vyber, kde přistane.</p><svg class="cz" viewBox="-4 -34 356 240" role="img" aria-label="Mapka Česka s místy, která mají v názvu Ř"><path d="${CZ}" fill="${TE}" stroke="${CR}" stroke-width="2.5" stroke-linejoin="round"/>${it.map((p, i) => { const [x, y] = xy(p[1], p[2]), g = S.got[p[0]]; return `<g data-i="${i}" style="cursor:pointer"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="transparent"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${g ? 5 : 3.6}" fill="${g ? CO : CR}" stroke="${INK}" stroke-width="1.5"/></g>`; }).join('')}<g transform="translate(${hx - 21} ${hy - 33}) scale(.35)" pointer-events="none">${hacekIn(nx < 0 ? 'ok' : 'oh')}</g></svg><div class="chips">${it.map((p, i) => `<button data-i="${i}" class="${S.got[p[0]] ? 'got' : ''}">${p[0]}</button>`).join('')}</div><div class="grow"></div><button class="big" data-i="${nx < 0 ? 0 : nx}">${nx < 0 ? 'Obletět Česko znovu' : 'Přistát: ' + c[0]}</button>`;
    pick('mista');
  },
  jidlo() {
    const n = gotN('jidlo'), nx = FOOD.findIndex(f => !S.got[f[0]]);
    app.innerHTML = back('mapa', 'Zpět na mapu', n + ' ' + z(FOOD.length) + ' snědeno') + `<h1>Vesmírná jídelna</h1><p>Háček má hlad. Co správně vyslovíš, to sní.</p><div class="food">${FOOD.map((f, i) => `<button data-i="${i}" class="${S.got[f[0]] ? 'got' : ''}"><svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#fff8ea"/><g transform="translate(5 5) scale(.79)">${f[2]}</g></svg><span>${f[0]}</span></button>`).join('')}</div><div class="grow"></div><button class="big" data-i="${nx < 0 ? 0 : nx}">${nx < 0 ? 'Přidat si' : 'Ochutnat: ' + FOOD[nx][0]}</button>`;
    pick('jidlo');
  },
  atlas() {
    const n = Object.keys(STARS).filter(k => S.got[k]).length;
    app.innerHTML = back('mapa', 'Zpět na mapu', n + ' z ' + Object.keys(STARS).length + ' objevené') + `<h1>Hvězdářský atlas</h1><p>Na obloze je Ř víc, než by Slovák čekal. Co vyslovíš, to si sem zapíšeš.</p><div class="atlas">${Object.keys(STARS).map(k => `<div class="${S.got[k] ? 'got' : ''}">${con(k, S.got[k] ? CO : CR, S.got[k] ? INK : PI)}<h2>${k}</h2><p>${S.got[k] ? STARS[k][0] : 'Čeká na tvoje Ř'}</p></div>`).join('')}</div><div class="grow"></div><button class="big" id="lad">Ladit souhvězdí</button>`;
    $('#lad').onclick = () => start('slova', 'Souhvězdí');
  },
  pristani() {
    const l = V.last || 'slova', L = LESSONS[l], n = gotN(l), next = ORDER[ORDER.indexOf(l) + 1], good = n >= need(l);
    app.innerHTML = `<h1 style="font-size:42px;text-align:center;padding-top:14px">${good ? 'Háček přistál!' : 'Háček ještě krouží'}</h1><div class="land"><svg width="700" height="360" viewBox="-155 0 700 360" aria-hidden="true"><circle cx="195" cy="600" r="360" fill="${INK}"/><circle cx="195" cy="612" r="360" fill="${PI}"/><ellipse cx="195" cy="272" rx="84" ry="10" fill="${CO}"/><text x="195" y="272" text-anchor="middle" font-family="Bagel Fat One,sans-serif" font-size="190" fill="${CR}" stroke="${INK}" stroke-width="11" paint-order="stroke">R</text><path d="M330 280 V172" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M330 174 h-52 l12 17 l-12 17 h52 Z" fill="${CO}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><g transform="${good ? 'translate(137 56)' : 'translate(14 60) rotate(-20)'}">${hacekIn(good ? 'ok' : 'no')}</g></svg></div>
<p class="over" style="text-align:center;font-size:19px;font-weight:700;color:var(--ink)">${L.name}: naladěno ${n} ${z(L.items.length)}.${n < L.items.length ? ' Zbytek odletěl k Marsu, ale to se stává.' : ' Ani jeden Háček se neztratil.'}</p><div class="grow"></div>${good && next ? `<a class="big" href="#${next}">Dál: ${LESSONS[next].name}</a>` : good ? '<a class="big" href="#mapa">Podívat se na souhvězdí</a>' : `<a class="big" href="#${l}">Zkusit znovu</a>`}<a class="link" style="color:var(--ink)" href="#mapa">Zpátky na mapu</a>`;
  }
};
const TIPS = {
  ok: ['Háček přistál!', 'Tomu se říká Ř jako z hvězdárny.'], r: ['Čisté R. Háček uletěl.', 'Přibliž zuby k sobě, ať to víc šumí.'], z: ['Tohle znělo jako Ž', 'Jazyk usnul. Rozkmitej ho jako u R.'],
  rz: ['R a Ž letěly každé zvlášť', 'Nech je startovat naráz, ne za sebou.'], kratke: ['Ř proletělo moc rychle', 'Natáhni ho, ať ho v dalekohledu zachytím.'], nic: ['Vesmír mlčí', 'Nic jsem nezachytil. Zkus to hlasitěji a blíž.']
};
const pick = l => app.querySelectorAll('[data-i]').forEach(e => { e.onclick = () => { S.at[l] = +e.dataset.i; save(); location.hash = l + '-ladit'; }; });
// náhodná položka z tématu, přednostně taková, která se ještě nepovedla
const start = (l, k) => { S.topic = { ...(typeof S.topic === 'object' && S.topic), [l]: k }; S.at[l] = rnd(l, -1); save(); location.hash = l + '-ladit'; };
const rnd = (l, not) => { const I = LESSONS[l].items, k = S.topic && S.topic[l], T = I.map((x, i) => i).filter(i => i !== not && (!k || I[i].k === k)), N = T.filter(i => !S.got[I[i].t]), P = N.length ? N : T; return P[Math.random() * P.length | 0]; };
function temata(l, co, text) {
  const I = LESSONS[l].items;
  app.innerHTML = back('mapa', 'Zpět na mapu', gotN(l) + ' ' + z(I.length) + ' ' + co) + `<h1>${LESSONS[l].name}</h1><p>${text} Hvězda na mapě se rozsvítí po deseti.</p><div class="temata">${[...new Set(I.map(x => x.k))].map(k => { const all = I.filter(x => x.k === k), n = all.filter(x => S.got[x.t]).length; return `<button data-k="${k}"><span class="d">${k}</span><span style="flex:none">${n} ${z(all.length)}</span><i style="width:${n / all.length * 100}%"></i></button>`; }).join('')}</div><div class="grow"></div><button class="big" data-k="">Namíchat všechno</button>`;
  app.querySelectorAll('[data-k]').forEach(e => { e.onclick = () => start(l, e.dataset.k); });
}
function lesson(l) {
  const L = LESSONS[l]; let i = typeof S.at[l] === 'number' ? S.at[l] : 0; if (S.at[l] === 'end') i = Math.max(0, L.items.findIndex(x => !S.got[x.t])); if (i >= L.items.length) i = 0;
  const show = () => {
    const it = L.items[i], N = RN(it.t); let on = false;
    app.innerHTML = back(L.pick ? l : 'mapa', L.pick ? 'Zpět na výběr' : 'Zpět na mapu', L.items.length > 1 ? (L.rand ? `${S.topic && S.topic[l] || L.name}, hotovo ${gotN(l)}` : `${L.name}, ${i + 1}/${L.items.length}`) : L.name) + `<div style="text-align:center"><h1 style="font-size:${it.t.length > 50 ? 25 : it.t.length > 38 ? 27 : it.long ? 30 : it.t.length > 22 ? 32 : it.t.length > 11 ? 38 : 50}px;line-height:1.15">${word(it.t)}</h1><p style="margin-top:4px;font-size:16px">${it.long ? 'Čti pomalu a každé Ř kousek podrž.' : it.hint}</p></div>
<div class="scope"><svg viewBox="0 0 266 266" aria-hidden="true">${sky(24, 5, 266, 266)}<circle cx="133" cy="390" r="170" fill="${PI}"/><ellipse cx="80" cy="244" rx="15" ry="5" fill="${CO}"/><ellipse cx="196" cy="250" rx="11" ry="4" fill="${CO}"/><text x="133" y="226" text-anchor="middle" font-family="Bagel Fat One,sans-serif" font-size="150" fill="${CR}" stroke="${INK}" stroke-width="9" paint-order="stroke">R</text><g id="fly"><g transform="translate(88 50) scale(.75)">${hacekIn('oh')}</g></g></svg></div>
<div class="scale" aria-hidden="true"><svg viewBox="0 0 342 24" preserveAspectRatio="none">${Array.from({ length: 19 }, (_, j) => j + 1).map(j => `<rect x="${j * 17.1 - 1.5}" y="${j % 5 ? 8 : 0}" width="3" height="${j % 5 ? 16 : 24}" rx="1.5" fill="${j > 7 && j < 13 ? CO : CR}"/>`).join('')}</svg><i class="needle" id="n1" style="left:50%;opacity:0"></i><i class="needle" id="n2" style="left:86%;opacity:0"></i><span style="left:14%">R</span><span style="left:50%;color:var(--co)">Ř</span><span style="left:86%">Ž</span></div>
${it.hold ? '<div class="hold" aria-hidden="true"><i id="pruh"></i></div>' : ''}<div class="msg" aria-live="polite"><p class="d" id="head">Háček krouží a čeká</p><p id="tip">Ťukni na mikrofon a řekni to nahlas.</p></div><div class="grow"></div>
<div class="row"><button class="pill" id="vzor" ${it.hold ? 'hidden' : ''}>Poslechnout vzor</button><button class="pill" id="moje" hidden>Pustit sebe</button></div>
<button class="big" id="mic">${mic}<span>Mluvit</span></button><button class="link" id="dal">Přeskočit</button>`;
    const pos = (x, y, rot) => { $('#fly').style.transform = `translate(${x}px,${y}px) rotate(${rot}deg)`; $('#fly').style.transformOrigin = '133px 84px'; }, needle = (id, x, o) => { const e = $(id); e.style.opacity = o; if (x !== null) e.style.left = x + '%'; };
    pos(-6, -34, -10);
    const label = t => { $('#mic span').textContent = t; }, face = m => $('#usta').setAttribute('d', MOUTH[m]);
    const next = () => { micOffSoft(); hush(); if (L.rand || i + 1 < L.items.length) { i = L.rand ? rnd(l, i) : i + 1; S.at[l] = i; save(); show(); scrollTo(0, 0); $('#mic').focus({ preventScroll: true }); } else { S.at[l] = 'end'; save(); V.last = l; location.hash = 'pristani'; } };
    const micOffSoft = () => { onStep = null; on = false; };
    const finish = (v, n = 0) => {
      micOffSoft(); const dot = $('#mic .live'); if (dot) dot.outerHTML = mic; label('Zkusit znovu'); $('#mic').classList.toggle('cr', v === 'ok'); $('#moje').hidden = !tape.length;
      let [a, b] = TIPS[v]; if (v === 'kratke' && !it.long && !it.hold) b = 'Natáhni ho: ' + it.t.replace('ř', 'řřř');
      if (it.long && n) { b = `Zachytil jsem ${Math.min(n, N)} z ${N} Ř. V rychlé řeči mi některá utečou.`; if (v !== 'ok') a = 'Háček se blíží'; }
      if (v === 'ok') { S.got[it.t] = 1; save(); if (l === 'jidlo') b = 'Mňam. Háček si pochutnal.'; if (l === 'mista') b = it.t + (it.t === 'Ondřejov' ? ': hvězdárna hlásí úspěšné přistání.' : ' na mapě svítí.'); if (it.atlas) b = 'Nový zápis v atlasu: ' + it.t + '.'; $('#dal').textContent = L.rand || i + 1 < L.items.length ? 'Další' : 'Hotovo'; $('#dal').className = 'big'; $('#mic').className = 'pill'; $('#mic').style.flex = 'none'; $('#dal').focus({ preventScroll: true }); }
      $('#head').textContent = a; $('#tip').textContent = b; face(v === 'ok' ? 'ok' : v === 'nic' ? 'oh' : 'no');
      const F = { ok: [0, 0, 0, 50], r: [-78, -8, -32, 14], z: [78, -8, 32, 86], rz: [4, -40, 180, 14], kratke: [0, -30, 12], nic: [-6, -34, -10] }[v === 'ok' || !n ? v : 'kratke'];
      pos(...F.slice(0, 3)); needle('#n1', F[3] ?? null, F[3] ? 1 : 0); needle('#n2', 86, v === 'rz' ? 1 : 0);
    };
    $('#dal').onclick = next; $('#moje').onclick = () => { hush(); replay(); }; 
    $('#vzor').onclick = e => {
      if (on) return; const b = e.currentTarget; micOff(); if (playing) try { playing.stop(); } catch {} // se zapnutým mikrofonem mobily zvuk ztlumí
      say(it.t, () => { b.textContent = 'Poslechnout vzor'; }, why => {
        $('#head').textContent = why === 'hlas' ? 'Chybí tu český hlas' : 'Vzor se nepřehrál';
        $('#tip').textContent = why === 'hlas' ? 'Na počítači otevři apku v Microsoft Edge. Na mobilu přidej češtinu v nastavení převodu textu na řeč.' : 'Zkontroluj zvuk a zkus to znovu, případně v jiném prohlížeči.';
      });
      if (sayEnd) b.textContent = 'Přehrávám…';
    };
    $('#mic').onclick = async () => {
      if (on) return finish(...result());
      hush(); if (playing) try { playing.stop(); } catch {}
      on = true; $('#mic').className = 'big'; $('#mic').style.flex = ''; $('#dal').className = 'link'; $('#moje').hidden = true; label('Zapínám mikrofon');
      steps = []; let quiet = 0, held = 0, spoke = false;
      const lim = it.long ? 1000 : it.hold ? 600 : 300, wait = it.long ? 75 : 35;
      const cal = { ...DEF, r: -20, z: -1, ...S.cal };
      try {
        const okay = await micOn(s => {
          steps.push(s); if (s.active) { spoke = true; quiet = 0; } else quiet++;
          const t = Math.min(1, s.trill / cal.trill), h = Math.max(0, Math.min(1, .5 + (s.hiss - cal.hiss) / (cal.z - cal.r) * .9));
          const T = t >= 1 ? 1 : t * .5, vis = s.active && (s.kind === 'ok' || s.kind === 'r' || s.kind === 'z');
          if (vis) { const x = s.kind === 'ok' ? 50 : Math.max(14, Math.min(86, 50 + 36 * (h - T))); needle('#n1', x, 1); pos((x - 50) * 2.1, s.kind === 'ok' ? 0 : -14, (x - 50) * .8); face(s.kind === 'ok' ? 'ok' : 'oh'); } else needle('#n1', null, .25);
          if (it.hold) { if (s.kind === 'ok') held++; $('#pruh').style.width = Math.min(100, held * 2.5) + '%'; if (held >= 40) return finish('ok'); }
          if (steps.length >= lim || (spoke && quiet >= wait) || (!spoke && steps.length > 250)) finish(...result());
        });
        if (!okay) return;
        label('Poslouchám'); $('#mic').querySelector('svg').outerHTML = '<i class="live"></i>'; $('#head').textContent = 'Poslouchám vesmír…'; $('#tip').textContent = 'Teď mluv ty. Dalším ťuknutím ukončíš.'; needle('#n2', 86, 0);
      } catch (e) { on = false; label('Zkusit znovu'); const [a, b] = micErr(e); $('#head').textContent = a; $('#tip').textContent = b; }
    };
    let steps = [];
    const result = () => { const n = count(steps); if (it.hold) { const v = verdict(steps); return [v === 'ok' ? 'kratke' : v]; } if (it.long) return n >= N / 2 ? ['ok', n] : [n ? 'kratke' : verdict(steps), n]; return [verdict(steps)]; };
  };
  show();
}
const sky = (n, seed, w, h) => { let s = seed * 7919, o = ''; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < n; i++) o += `<circle cx="${(r() * w).toFixed(1)}" cy="${(r() * h).toFixed(1)}" r="${[1, 1, 1.4, 2][r() * 4 | 0]}" fill="${r() > .3 ? CR : PI}" opacity="${(.4 + r() * .5).toFixed(2)}"/>`; return o; };
const paintSky = () => { $('#sky').innerHTML = sky(Math.round(innerWidth * innerHeight / 6500), 3, innerWidth, innerHeight); };
const route = () => { micOff(); hush(); const h = location.hash.slice(1); const g = h.replace('-ladit', ''); LESSONS[g] && (g !== h || !LESSONS[g].pick) ? lesson(g) : (V[h] && h !== 'last' ? V[h] : V.uvod)(); scrollTo(0, 0); };
addEventListener('hashchange', route); addEventListener('resize', paintSky);
document.addEventListener('visibilitychange', () => { if (document.hidden && (stream || onStep)) route(); });
paintSky(); route();
