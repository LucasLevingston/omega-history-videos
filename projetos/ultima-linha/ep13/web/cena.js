// ÚLTIMA LINHA — EP. 13 "Oito graus". Noite: Bento ia pro 1040, Marta chama no portão → caderno e repetidores do lado de fora → termômetro de geladeira
CAST.z1 = { ...CAST.z1, hairStyle: 'bald' }; // não confundir com o Kauã
// → 15° / 10° / 8° → Kauã lembra o frigorífico (2 km, −18°) → o plano → Válter: o Bento vai junto → pergunta.
// Cenários prontos: SETS.patio, SETS.onibus. Próprios: rua13 (calçada do lado de fora do muro), caderno, termo, frigo, camara.
EP.n = '13';
keywords(['1040', 'mil', 'quarenta', 'marta', 'portao', 'temperatura', 'velocidade', 'repetidores', 'termometro', 'geladeira', 'quinze', 'lentos', 'dez', 'oito', 'estatuas', 'kaua', 'quilometros', 'frigorifico', 'dezoito', 'comida', 'plano', 'valter', 'condicao', 'bento', 'junto', 'camara', 'fria']);

function anchors() {
  A.pegou = Wt('pegou'); A.mil = Wt('mil'); A.naquela = Wt('naquela'); A.porque = Wt('porque'); A.marta = Wt('marta'); A.chamou = Wt('chamou'); A.portao = Wt('portao');
  A.ela = Wt('ela'); A.horas = Wt('horas'); A.anotando = Wt('anotando'); A.temperatura = Wt('temperatura'); A.velocidade = Wt('velocidade'); A.repetidores = Wt('repetidores'); A.andavam = Wt('andavam'); A.muro = Wt('muro');
  A.com = Wt('com', 1, A.muro); A.termometro = Wt('termometro'); A.geladeira = Wt('geladeira'); A.preso = Wt('preso');
  A.quinze = Wt('quinze'); A.lentos = Wt('lentos'); A.dez = Wt('dez'); A.pe = Wt('pe', 1, A.dez); A.oito = Wt('oito'); A.vez = Wt('vez'); A.empe = Wt('pe', 1, A.vez); A.estatuas = Wt('estatuas');
  A.kaua = Wt('kaua'); A.lembrou = Wt('lembrou'); A.quilometros = Wt('quilometros'); A.havia = Wt('havia'); A.frigorifico = Wt('frigorifico'); A.camaras = Wt('camaras'); A.menos = Wt('menos'); A.cheias = Wt('cheias'); A.comida = Wt('comida');
  A.plano = Wt('plano'); A.saiu = Wt('saiu'); A.hora = Wt('hora'); A.valter = Wt('valter'); A.aprovou = Wt('aprovou'); A.condicao = Wt('condicao'); A.bento2 = Wt('bento', 1, A.condicao); A.junto = Wt('junto');
  A.pergunta = Wt('voce'); A.camara = Wt('camara', 1, A.pergunta); A.cheia = Wt('cheia', 1, A.pergunta); A.reps = Wt('repetidores', 1, A.pergunta); A.end = WORDS[WORDS.length - 1][2];
}

// ---------- desenho ----------
const P13 = (d, f, w = 6, x = '') => `<path d="${d}" fill="${f}" ${w ? `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"` : ''} ${x}/>`;
const L13 = (d, c, w = 6, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const G13 = (x, y, s, inner, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})">${inner}</g>`;
const T13 = (x, y, txt, size, fill, ex = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="M9" font-size="${size}" fill="${fill}" ${ex}>${txt}</text>`;
const bafo = (t, x, y, ph = 0, s = 1) => { const k = (t * 0.45 + ph) % 1; if (k > 0.55) return ''; const q = k / 0.55; return `<g opacity="${(0.3 * Math.sin(q * Math.PI)).toFixed(2)}" fill="#e6f4ff"><circle cx="${x + 40 * s * q}" cy="${y - 18 * s * q}" r="${(12 + 30 * q) * s}"/><circle cx="${x + (26 + 56 * q) * s}" cy="${y - 34 * s * q}" r="${(8 + 20 * q) * s}"/></g>`; };
const geada = (t, x, y, k, seed, n = 30, rx = 200, ry = 300) => { if (k <= 0) return ''; const r = rng(seed); r(); let d = ''; for (let i = 0; i < n; i++) { const px = x + (r() - .5) * 2 * rx, py = y + (r() - .5) * 2 * ry, s = (3 + r() * 7) * clamp(k * 2 - r()); if (s > 0) d += `M${(px - s).toFixed(1)},${py.toFixed(1)} h${(2 * s).toFixed(1)} M${px.toFixed(1)},${(py - s).toFixed(1)} v${(2 * s).toFixed(1)} M${(px - s * .7).toFixed(1)},${(py - s * .7).toFixed(1)} l${(s * 1.4).toFixed(1)},${(s * 1.4).toFixed(1)} M${(px + s * .7).toFixed(1)},${(py - s * .7).toFixed(1)} l${(-s * 1.4).toFixed(1)},${(s * 1.4).toFixed(1)} `; } return L13(d, '#eaf8ff', 3, 'opacity=".85"'); };
// termômetro de geladeira (origem no centro)
const termometro = (x, y, s, temp, t) => { const h = clamp((temp + 20) / 50) * 190; return G13(x, y, s,
  obj(rect(-88, -190, 176, 380, 44), '#f6f3ea', '#c6c1b2', 14) + `<rect x="-58" y="-166" width="116" height="84" rx="12" fill="#a9d4b4" stroke="${INK}" stroke-width="6"/>` + T13(0, -104, temp + '°', 58, '#10301c')
  + `<rect x="-16" y="-62" width="32" height="200" rx="16" fill="#dfe8ee" stroke="${INK}" stroke-width="5"/><rect x="-8" y="${130 - h}" width="16" height="${h}" fill="#d8352a"/><circle cy="140" r="26" fill="#d8352a" stroke="${INK}" stroke-width="5"/>`
  + L13([...Array(9)].map((_, i) => `M26,${-46 + i * 20} h${i % 2 ? 14 : 26}`).join(' '), INK, 4) + T13(-50, -20, 'FRIO', 18, '#2f5fb0') + L13('M-62,10 h24 M-50,-2 v24 M-58,2 l16,16 M-42,2 l-16,16', '#2f9ad8', 5)) + ''; };

// ---------- calçada do lado de fora do muro ----------
SETS.rua13 = { ref: { x: 540, y: 960 }, grade: '#14204a', draw: (t, c, o) => {
  let s = par(c, 0.2, sky(-1800, -1100, 4800, 3200) + `<circle cx="860" cy="330" r="48" fill="#eef3ff"/><circle cx="860" cy="330" r="120" fill="#cfe0ff" opacity=".13"/>`);
  s += par(c, 0.45, G13(-500, 790, 0.5, cityRow(t, 0, '#1d2850')));
  s += P13('M-1600,640 H2800 V1330 H-1600 Z', '#6b7396', 7) + P13('M-1600,640 H2800 V668 H-1600 Z', '#a3adcc', 5) + P13('M-1600,1150 H2800 V1330 H-1600 Z', '#2f5fb0', 5) + L13('M-1600,1140 H2800', '#f2b33a', 11);
  s += window.GAR.arame(-1600, 2800, 640) + L13([...Array(15)].map((_, i) => `M${-1400 + i * 300},668 V1138`).join(' '), '#5a6488', 10);
  s += T13(540, 960, 'VIAÇÃO SERRA DO CURRAL', 62, '#c9d2ee', 'opacity=".5" letter-spacing="4"') + T13(540, 1050, 'GARAGEM SÃO GABRIEL', 46, '#c9d2ee', 'opacity=".4" letter-spacing="8"');
  // poste
  s += L13('M80,240 V1330', INK, 34) + L13('M80,240 V1330', '#2a2f42', 20) + P13('M70,240 H210 L190,290 H90 Z', '#16181f', 5) + `<path d="M100,295 H190 L520,1500 H-220 Z" fill="url(#gSod)" opacity=".35" style="mix-blend-mode:screen"/>`;
  s += P13('M-1600,1330 H2800 V1610 H-1600 Z', '#5a617c', 6) + L13([...Array(18)].map((_, i) => `M${-1500 + i * 230},1334 l-50,272`).join(' '), '#474d66', 6) + P13('M-1600,1610 H2800 V3400 H-1600 Z', '#232838', 8);
  // repetidores: o.fase = distância andada (px), o.anda 0..1 = amplitude do passo
  const fase = o.fase ?? 0, anda = o.anda ?? 1, fr = o.gelo ?? 0;
  [[150, 1420, 0.54, 'z2', 0.0], [760, 1400, 0.5, 'z3', 2.1], [455, 1500, 0.66, 'z1', 4.0], [1100, 1470, 0.6, 'z4', 1.2], [-200, 1490, 0.62, 'z6', 3.1]].forEach(([x0, chao, sc, who, ph], i) => {
    const x = x0 + fase, q = fase / 24 + ph, k = (Math.sin(q) + 1) / 2, w = mix(POSES.walkA, POSES.walkB, k);
    const pose = { ...w, thL: w.thL * anda, thR: w.thR * anda, shL: w.shL * anda, shR: w.shR * anda, uaL: -14 - 10 * Math.sin(q) * anda, faL: -14, uaR: -20 + 10 * Math.sin(q) * anda, faR: -10, torso: 7, head: 17 + (i % 2) * 6 };
    s += drawChar({ who, pose, face: { mouth: 0.28, blink: fr > 0.5 ? 0 : blinkAt(t, i) }, light: { dir: [-0.7, -0.6], rim: fr > 0.5 ? '#cdefff' : '#ffcf7a', rimW: 9 }, x, y: chao - 420 * sc, scale: sc, detail: true, t });
    if (fr > 0) s += geada(t, x, chao - 400 * sc, fr, 40 + i, 34, 130 * sc * 1.6, 420 * sc);
    else s += bafo(t, x + 40, chao - 780 * sc, i * 0.23, sc);
  });
  if (fr > 0) s += `<rect x="-1600" y="1330" width="4400" height="280" fill="#cdefff" opacity="${0.16 * fr}"/>`;
  // folha de jornal: o tempo continua passando
  const u = (t * 0.17) % 1; s += G13(-300 + u * 1800, 1545 - Math.abs(Math.sin(u * 17)) * 60, 1, P13('M-34,-18 L30,-26 L38,18 L-24,24 Z', '#d8d4c4', 4) + L13('M-18,-6 h34 M-16,6 h38', '#6a675c', 3), u * 900);
  return s; } };

// ---------- o caderno da Marta ----------
SETS.caderno = { ref: { x: 540, y: 960 }, grade: '#24203a', draw: (t, c, o) => {
  const k = o.k ?? 1;
  let s = `<rect x="-900" y="-900" width="2900" height="3900" fill="#2c2a3c"/>` + L13([...Array(14)].map((_, i) => `M-900,${i * 180} H2000`).join(' '), '#23212f', 10) + `<circle cx="300" cy="600" r="620" fill="#ffcf7a" opacity=".16" style="mix-blend-mode:screen"/>`;
  s += obj(rect(150, 420, 780, 760, 26), '#3f5a7a', '#283b52', 18) + `<rect x="190" y="455" width="700" height="700" rx="10" fill="#f4efdf" stroke="${INK}" stroke-width="7"/>`;
  s += L13([...Array(9)].map((_, i) => `M215,${610 + i * 64} H865`).join(' '), '#b9c8d8', 3) + L13('M380,520 V1130 M640,520 V1130', '#d8948a', 4);
  s += [...Array(11)].map((_, i) => `<circle cx="${230 + i * 62}" cy="450" r="13" fill="#9aa0ae" stroke="${INK}" stroke-width="5"/>`).join('');
  s += T13(285, 575, 'HORA', 40, '#1d2740') + T13(510, 575, 'TEMP.', 40, '#1d2740') + T13(755, 575, 'PASSOS', 40, '#1d2740');
  const rows = [['19:00', '?', 10], ['20:00', '?', 8], ['21:00', '?', 6], ['22:00', '?', 4], ['23:00', '?', 2]];
  let pena = [285, 650];
  rows.forEach(([h, , n], i) => { const y = 660 + i * 94, q = clamp(k * 5.4 - i); if (q <= 0) return;
    s += T13(285, y, h, 40, '#2a3a6a', `opacity="${clamp(q * 3)}"`);
    if (q > 0.35) s += L13(`M450,${y - 14} q30,-18 60,0 t60,0`, '#2a3a6a', 6) ;
    if (q > 0.55) { const m = Math.ceil(n * clamp((q - 0.55) / 0.4)); s += L13([...Array(m)].map((_, j) => `M${668 + j * 18},${y - 30} l-6,34`).join(' '), '#c0303a', 7); }
    pena = [q < 0.35 ? 285 : q < 0.55 ? 510 : 700, y]; });
  // mão com caneta
  const [px, py] = pena, wx = Math.sin(t * 19) * 9, wy = Math.cos(t * 23) * 5;
  s += G13(px + wx + 20, py + wy, 1, L13('M4,-4 L104,-104', INK, 30) + L13('M4,-4 L104,-104', '#2f6fd0', 18) + P13('M-6,6 L14,-4 L4,-14 Z', INK, 3) + P13('M50,-34 Q88,-78 128,-52 Q170,-20 160,34 L250,210 L160,250 L84,96 Q40,80 40,34 Q40,-6 50,-34 Z', '#f0c09a', 8) + L13('M62,0 q26,-4 40,14 M58,34 q28,-6 44,12', '#c48e70', 6) + P13('M152,210 L256,166 L520,720 L330,780 Z', '#eef2f4', 9));
  s += G13(850, 1120, 1, obj('M-60,-20 H60 V150 H-60 Z', '#b8433a', '#7c2a24', 8) + L13('M60,20 q50,0 46,44 q-4,40 -46,34', INK, 18) + [0, 1].map(i => { const q = (t * 0.4 + i / 2) % 1; return L13(`M${-18 + i * 36},${-30 - q * 80} q20,-24 0,-48 q-20,-24 0,-48`, '#fff', 8, `opacity="${0.35 * Math.sin(q * Math.PI)}"`); }).join(''));
  return s; } };

// ---------- o termômetro de geladeira preso no portão ----------
SETS.termo = { ref: { x: 540, y: 960 }, grade: '#14204a', draw: (t, c, o) => {
  let s = `<rect x="-900" y="-900" width="2900" height="3900" fill="#4d5872"/>`;
  s += [...Array(17)].map((_, i) => obj(rect(-460 + i * 124, -700, 92, 3200, 8), '#7f8ca4', '#5a6680', 8)).join('');
  s += obj(rect(-900, 250, 2900, 110), '#66728c', '#4d5872', 12) + obj(rect(-900, 1420, 2900, 110), '#66728c', '#4d5872', 12) + L13('M120,300 q30,200 -10,420 M960,420 q20,160 0,300', '#8a5a3c', 16, 'opacity=".55"');
  s += [200, 330, 700, 850].map(x => `<circle cx="${x}" cy="305" r="17" fill="#8a94a8" stroke="${INK}" stroke-width="6"/>`).join('');
  if (!o.capa) s += T13(470, 350, 'SILÊNCIO', 84, '#e8604a', 'opacity=".7" letter-spacing="8"');
  s += `<ellipse cx="560" cy="870" rx="210" ry="420" fill="#000" opacity=".3"/>` + termometro(540, 830, 1.65, o.temp ?? 15, t);
  // fita e arame
  const f = (x, y, r) => G13(x, y, 1, `<rect x="-120" y="-32" width="240" height="64" fill="#c9b47a" stroke="${INK}" stroke-width="5" opacity=".96"/>` + L13('M-104,-8 h180 M-90,12 h150', '#a8935c', 4), r);
  s += f(420, 520, -24) + f(668, 1140, -18) + L13(`M376,900 Q540,${950 + Math.sin(t * 2) * 6} 706,892`, INK, 14) + L13(`M376,900 Q540,${950 + Math.sin(t * 2) * 6} 706,892`, '#c3cad2', 7);
  s += `<circle cx="${540 + Math.sin(t * 1.3) * 40}" cy="${770 + Math.cos(t * 1.1) * 40}" r="430" fill="#fff0b8" opacity=".17" style="mix-blend-mode:screen"/>`;
  return s + dustQ(t, [[0, 300], [1080, 300], [1080, 1600], [0, 1600]], 30, 9); } };

// ---------- frigorífico, fachada de carga ----------
SETS.frigo = { ref: { x: 540, y: 960 }, grade: '#10204a', draw: (t, c, o) => {
  let s = par(c, 0.2, sky(-1800, -1100, 4800, 3200) + `<circle cx="180" cy="330" r="54" fill="#eef3ff"/><circle cx="180" cy="330" r="130" fill="#cfe0ff" opacity=".13"/>`);
  s += par(c, 0.45, G13(-500, 940, 0.45, cityRow(t, 0, '#1d2850')));
  s += obj('M-60,590 H1140 V1300 H-60 Z', '#c3cfdc', '#8494a8', 26) + L13([...Array(20)].map((_, i) => `M${-20 + i * 62},610 V1280`).join(' '), '#a6b4c6', 6);
  s += obj('M-90,540 H1170 V600 H-90 Z', '#5f6a86', '#434c66', 8) + [120, 330, 760].map((x, i) => obj(rect(x, 440, 160, 104, 12), '#8a94ac', '#5c6688', 10) + `<circle cx="${x + 80}" cy="492" r="38" fill="#2a3044" stroke="${INK}" stroke-width="5"/>` + G13(x + 80, 492, 1, L13('M-30,0 H30 M0,-30 V30', '#9aa3b8', 10), t * (i ? 40 : 90))).join('');
  s += `<rect x="150" y="640" width="780" height="180" rx="12" fill="#14336a" stroke="${INK}" stroke-width="9"/>` + T13(540, 718, 'FRIGORÍFICO', 76, '#fff', 'letter-spacing="3"') + T13(540, 792, 'SERRA FRIA', 54, '#9fe0ff', 'letter-spacing="10"') + L13('M196,730 h56 M224,702 v56 M204,710 l40,40 M244,710 l-40,40', '#9fe0ff', 8);
  for (const [i, x] of [110, 450, 790].entries()) { s += obj(rect(x - 24, 870, 248, 400, 8), '#f2c230', '#b3861a', 8) + obj(rect(x, 896, 200, 374), '#6b7690', '#48526a', 10) + L13([...Array(9)].map((_, j) => `M${x + 8},${930 + j * 38} H${x + 192}`).join(' '), '#3c455c', 8) + T13(x + 100, 862, 'DOCA ' + (i + 1), 30, '#1d2740'); }
  s += P13('M-200,1270 H1280 V1330 H-200 Z', '#59617e', 7) + P13('M-1600,1330 H2800 V3400 H-1600 Z', '#2b3148', 7) + L13('M200,1330 L40,1900 M880,1330 L1040,1900', '#d8c98a', 12, 'opacity=".5"');
  // caminhão baú parado
  s += G13(120, 1420, 1, obj(rect(-230, -200, 330, 200, 10), '#e9ecef', '#a3abb5', 14) + obj('M110,-140 H190 L240,-70 V0 H110 Z', '#3f7fd0', '#274f8c', 10) + [-160, -60, 170].map(x => `<circle cx="${x}" cy="0" r="40" fill="#17181e" stroke="${INK}" stroke-width="7"/>`).join(''));
  for (let i = 0; i < 9; i++) { const q = (t * 0.22 + i / 9) % 1; s += `<circle cx="${[200, 410, 840][i % 3] + q * 90}" cy="${430 - q * 220}" r="${24 + q * 70}" fill="#dff0ff" opacity="${0.24 * Math.sin(q * Math.PI)}"/>`; }
  return s; } };

// ---------- câmara fria por dentro ----------
SETS.camara = { ref: { x: 540, y: 960 }, grade: '#0e2a44', draw: (t, c, o) => {
  let s = `<rect x="-900" y="-900" width="2900" height="3900" fill="#35536e"/>` + P13('M-600,-300 L280,520 V1060 L-600,2300 Z', '#4a6a86', 8) + P13('M1680,-300 L800,520 V1060 L1680,2300 Z', '#44627e', 8) + P13('M-600,-300 L280,520 H800 L1680,-300 Z', '#5b7c98', 8) + P13('M-600,2300 L280,1060 H800 L1680,2300 Z', '#7a98b0', 8);
  s += obj(rect(360, 560, 360, 500, 8), '#8fb0c8', '#5f7f98', 12) + L13('M540,560 V1060', INK, 8) + T13(540, 640, 'CÂMARA 2', 40, '#14304a', 'letter-spacing="4"');
  const caixa = (x, y, w, h, tx, c1, c2) => obj(rect(x, y, w, h, 8), c1, c2, 10) + L13(`M${x + w * .38},${y} v${h * .22} h${w * .24} v${-h * .22}`, '#e8dcc0', 7) + T13(x + w / 2, y + h * .7, tx, Math.min(40, w / (tx.length * .66)), '#1a1a22');
  for (const [lado, x] of [[0, 20], [1, 760]]) { s += L13(`M${x},420 V1420 M${x + 300},420 V1420`, INK, 26) + L13(`M${x},420 V1420 M${x + 300},420 V1420`, '#8a94a8', 14);
    for (let j = 0; j < 4; j++) { const y = 520 + j * 260; s += obj(rect(x - 16, y + 170, 332, 30), '#9aa6bc', '#66728c', 6);
      for (let k = 0; k < 2; k++) { const leite = (j + k + lado) % 2; s += caixa(x + 8 + k * 148, y + (j % 2 ? 26 : 8), 136, j % 2 ? 142 : 160, leite ? 'LEITE EM PÓ' : 'CARNE', leite ? '#d9c38a' : '#b8875a', leite ? '#a8905a' : '#84603c'); } } }
  // carne pendurada ao fundo e pilha no chão
  for (const [i, x] of [[0, 400], [1, 680]]) { const a = Math.sin(t * 1.3 + i * 2) * 3; s += G13(x, 200, 1, L13('M0,0 V190', '#c3cad2', 10) + P13('M-6,180 Q-66,220 -56,330 Q-52,420 -14,440 Q-10,390 10,390 Q14,440 40,430 Q70,330 50,240 Q36,190 6,180 Z', '#c4605a', 9) + L13('M-30,250 q26,40 6,120 M24,240 q10,60 -6,120', '#f2d8d0', 12), a); }
  s += caixa(300, 1180, 240, 190, 'CARNE', '#b8875a', '#84603c') + caixa(548, 1200, 230, 170, 'LEITE EM PÓ', '#d9c38a', '#a8905a') + caixa(410, 1040, 230, 140, 'CARNE', '#b8875a', '#84603c');
  // visor
  s += `<g transform="translate(540,450)"><rect x="-170" y="-76" width="340" height="140" rx="18" fill="#0b0f16" stroke="${INK}" stroke-width="10"/>${T13(0, 28, '−18 °C', 78, '#6ff0ff')}</g>` + `<circle cx="540" cy="444" r="${260 + 14 * Math.sin(t * 4)}" fill="#6ff0ff" opacity=".12" style="mix-blend-mode:screen"/>`;
  s += geada(t, 540, 800, 1, 71, 90, 620, 700);
  for (let i = 0; i < 12; i++) { const r = rng(i * 31 + 4); r(); const x = ((r() * 1600 + t * (30 + r() * 40)) % 1600) - 260; s += `<ellipse cx="${x}" cy="${1330 + r() * 260}" rx="${180 + r() * 120}" ry="${60 + r() * 40}" fill="#eaf8ff" opacity=".18"/>`; }
  return s + dustQ(t, [[0, 200], [1080, 200], [1080, 1600], [0, 1600]], 70, 12); } };

function buildShots() {
  const vai = (a, b, t) => sstep(a, b, t);
  const P = (nome, t, f = 0, x = {}) => { const p = POSES[nome]; return { ...p, torso: p.torso + Math.sin(t * 1.5 + f) * 1.2, head: p.head + Math.sin(t * 0.9 + f) * 2.4, ...x }; };
  const bra = (x, y, x2, y2) => ({ ...RIG.arm('L', x, y), ...RIG.arm('R', x2, y2) });
  const LM = { dir: [0.7, -0.6], rim: '#ffcf7a', rimW: 9 }, LM2 = { dir: [-0.7, -0.6], rim: '#ffcf7a', rimW: 9 }, LF = { dir: [-0.5, -0.7], rim: '#bfe0ff', rimW: 9 };
  const pes = 420;   // quadril → sola
  // gente em pé, pés em 'chao'
  const ch = (who, t, x, chao, s, o = {}) => drawChar({ who, x, y: chao - pes * s, scale: s, t, light: o.light || LM, flip: o.flip, prop: o.prop, propL: o.propL, pose: o.pose || P('idle', t, x * 0.01), face: { brow: 'neutral', blink: blinkAt(t, (x % 97) * 0.02), ...(o.face || {}) } }) + (o.semBafo ? '' : bafo(t, x + (o.flip ? -30 : 30), chao - (pes + 350) * s, (x % 13) / 13, s));
  const chaveiro = () => `<g data-h="0,0,0,1"><circle cy="10" r="18" fill="none" stroke="${INK}" stroke-width="12"/><circle cy="10" r="18" fill="none" stroke="#e8c25a" stroke-width="6"/>${L13('M0,28 V84 M0,66 h18 M0,82 h14', INK, 18)}${L13('M0,28 V84 M0,66 h18 M0,82 h14', '#e8c25a', 9)}</g>`;
  const prancheta = () => propPrancheta({ titulo: 'TEMP.' });
  const noite = { hora: 'noite', texto: false };

  const T1 = A.porque - 0.12, T2 = A.ela - 0.15, T3 = A.repetidores - 0.2, T4 = A.com - 0.15, T5 = A.quinze - 0.35, T6 = A.dez - 0.35, T7 = A.oito - 0.45,
    T8 = A.kaua - 0.3, T9 = A.havia - 0.2, T10 = A.menos - 0.3, T11 = A.plano - 0.25, T12 = A.valter - 0.2, T13_ = A.pergunta - 0.18;

  SHOTS = [
    // 1 — chave na mão, a caminho do 1040 com grade; a voz da Marta o faz parar
    { id: 'chave', t0: 0, set: 'patio', dis: 0, cam: t => camKeys([[0, 700, 990, 1.75], [A.mil, 620, 1010, 1.34], [T1 + 0.4, 690, 990, 1.5]], t), o: () => ({ ...noite, semPoste: true, onibus: { x: 430, y: 1330, s: 0.95, grade: true, gente: false, lit: 0.25 } }),
      over: t => { const olha = vai(T1 - 0.75, T1 - 0.35, t), anda = 1 - vai(A.pegou + 0.2, A.mil + 0.5, t), k = (Math.sin(t * 7) + 1) / 2, w = mix(POSES.walkA, POSES.walkB, k);
        const pose = { ...mix(P('idle', t, 0), w, anda), ...RIG.arm('R', lerp(150, 60, olha), lerp(-190, -60, olha)), head: lerp(3, -5, olha) };
        return ch('bento', t, lerp(900, 800, vai(0, A.mil + 0.5, t)), 1440, 0.62, { light: LM2, prop: chaveiro(), pose, face: { turn: lerp(-0.45, 0.4, olha), look: [lerp(-0.8, 0.8, olha), 0], brow: olha > 0.5 ? 'worry' : 'neutral', mouth: 0.15 * olha } }); }, labels: [[A.naquela, '23:40']] },
    // 2 — todo mundo no portão
    { id: 'chama', t0: T1, set: 'patio', dis: 0.5, cam: t => camKeys([[T1, 420, 940, 1.5], [A.chamou, 540, 1000, 1.14], [A.portao, 540, 1010, 1.05], [T2 + 0.4, 520, 990, 1.12]], t), o: () => ({ ...noite, vista: 'portao', portao: 0 }),
      over: t => { const acena = vai(A.marta - 0.1, A.marta + 0.2, t) * (1 - vai(A.portao + 0.1, A.portao + 0.45, t)), ac = Math.sin(t * 11) * 34 * acena, k = vai(A.chamou - 0.2, A.portao + 0.2, t);
        const vem = (t, who, x0, x1, chao, s, o) => { const andando = k > 0.02 && k < 0.98, q = (Math.sin(t * 8 + x1) + 1) / 2; return ch(who, t, lerp(x0, x1, k), chao, s, { ...o, pose: andando ? { ...mix(POSES.walkA, POSES.walkB, q), head: 2 } : o.pose }); };
        return ch('marta', t, 545, 1290, 0.6, { light: LF, prop: prancheta(), pose: { ...P('idle', t, 1), ...RIG.arm('L', lerp(-90, -190, acena) + ac, lerp(-60, -400, acena)), ...RIG.arm('R', 70, -110) }, face: { brow: 'worry', mouth: 0.45 * acena * Math.abs(Math.sin(t * 13)), look: [-0.2, 0] } })
          + vem(t, 'zelia', -40, 195, 1400, 0.56, { light: LM, pose: P('idle', t, 2, bra(40, -130, -40, -110)), face: { turn: 0.4, look: [0.7, -0.1], smile: -0.25 } })
          + vem(t, 'kaua', 1280, 840, 1390, 0.58, { light: LM2, flip: false, pose: P('idle', t, 3, bra(-110, -40, 60, -190)), face: { turn: -0.45, look: [-0.8, 0], brow: 'worry', wide: 0.3 } })
          + vem(t, 'nina', 1400, 1015, 1450, 0.6, { light: LM2, pose: P('idle', t, 4), face: { turn: -0.5, look: [-0.8, 0.1] } })
          + vem(t, 'bento', -200, 40, 1490, 0.62, { light: LM, pose: P('idle', t, 0), face: { turn: 0.5, look: [0.7, -0.1], brow: 'worry' } })
          + (window.PASTEL ? PASTEL.draw({ x: lerp(-120, 370, k), y: 1470, scale: 0.55, pose: 'sentado', t, lenco: true, rabo: 0.9 }) : ''); } },
    // 3 — horas anotando
    { id: 'caderno', t0: T2, set: 'caderno', dis: 0.5, cam: t => camKeys([[T2, 540, 960, 1.28, -3], [A.horas, 500, 900, 1.2, -2], [A.temperatura, 520, 850, 1.36, -1], [A.velocidade, 640, 930, 1.34, 0], [T3 + 0.4, 650, 940, 1.4, 1]], t),
      o: t => ({ k: clamp((t - T2 - 0.1) / (A.velocidade + 0.35 - T2)) }) },
    // 4 — os repetidores do lado de fora
    { id: 'fora', t0: T3, set: 'rua13', dis: 0.45, cam: t => camKeys([[T3, 380, 1070, 1.28], [A.andavam + 0.3, 500, 1040, 1.02], [T4 + 0.4, 620, 1030, 1.08]], t), o: t => ({ fase: 120 * (t - T3) }) },
    // 5 — o termômetro de geladeira
    { id: 'termo', t0: T4, set: 'termo', dis: 0.5, cam: t => camKeys([[T4, 540, 960, 1.02], [A.termometro, 540, 900, 1.18], [A.geladeira + 0.3, 540, 800, 1.5], [A.preso + 0.2, 540, 920, 1.12], [T5 + 0.4, 540, 915, 1.16]], t), o: () => ({ temp: 15 }) },
    // 6 — 15°: lentos
    { id: 'quinze', t0: T5, set: 'rua13', dis: 0.5, cam: t => camKeys([[T5, 560, 1090, 1.18], [A.lentos, 520, 1070, 1.3], [T6 + 0.4, 510, 1060, 1.36]], t), o: t => ({ fase: 46 * (t - T5), anda: 0.65 }), labels: [[A.quinze, '15 °C']] },
    // 7 — 10°: os pés quase não saem do chão
    { id: 'dez', t0: T6, set: 'rua13', dis: 0.45, cam: t => camKeys([[T6, 520, 1210, 2.0], [A.pe, 500, 1440, 2.6], [T7 + 0.45, 500, 1450, 2.72]], t), o: t => ({ fase: 14 * (t - T6), anda: 0.28, gelo: 0 }), labels: [[A.dez, '10 °C']] },
    // 8 — 8°: estátuas
    { id: 'oito', t0: T7, set: 'rua13', dis: 0.45, cam: t => camKeys([[T7, 600, 1060, 1.04], [A.vez, 520, 1060, 1.2], [A.estatuas, 470, 1000, 1.62], [T8 + 0.5, 465, 985, 1.74]], t),
      o: t => { const D = A.vez - T7, u = clamp(t - T7, 0, D); return { fase: 30 * (u - u * u / (2 * D)), anda: 0.2, gelo: clamp((t - A.vez + 0.1) / 1.6) }; }, labels: [[A.oito, '8 °C']] },
    // 9 — Kauã lembra
    { id: 'kaua', t0: T8, set: 'patio', dis: 0.6, cam: t => camKeys([[T8, 540, 1000, 1.35], [A.lembrou, 540, 940, 1.7], [A.quilometros + 0.2, 590, 950, 1.52], [T9 + 0.4, 610, 945, 1.56]], t), o: () => ({ ...noite, vista: 'portao', portao: 0 }),
      over: t => { const ideia = vai(A.kaua + 0.05, A.lembrou + 0.1, t), aponta = vai(A.quilometros - 0.45, A.quilometros - 0.05, t), treme = Math.sin(t * 14) * 9 * ideia;
        const pose = { ...mix(P('idle', t, 3, { head: 10 }), P('idle', t, 3, { head: -5, ...bra(-80, -200, 110, -470) }), ideia), ...(aponta > 0 ? RIG.arm('R', lerp(110, 280, aponta) + treme, lerp(-470, -290, aponta)) : {}) };
        return ch('marta', t, 215, 1440, 0.6, { light: LF, prop: prancheta(), pose: P('idle', t, 1, bra(-90, -120, 70, -110)), face: { turn: 0.55, look: [0.8, 0], brow: ideia > 0.5 ? 'worry' : 'neutral' } })
          + ch('nina', t, 960, 1420, 0.56, { light: LM2, face: { turn: -0.55, look: [-0.8, 0], smile: 0.3 * aponta } })
          + ch('kaua', t, 560, 1350, 0.72, { light: LM, pose, face: { turn: lerp(-0.2, 0.25, aponta), look: [lerp(0, 0.7, aponta), lerp(0.6, -0.1, ideia)], brow: ideia > 0.3 ? 'worry' : 'neutral', wide: 0.55 * ideia, mouth: 0.15 + 0.3 * ideia * Math.abs(Math.sin(t * 12)), smile: 0.3 * aponta } }); }, labels: [[A.quilometros, '2 KM']] },
    // 10 — o frigorífico
    { id: 'frigo', t0: T9, set: 'frigo', dis: 0.5, cam: t => camKeys([[T9, 540, 1060, 1.02], [A.frigorifico, 540, 900, 1.2], [T10 + 0.4, 500, 860, 1.42]], t) },
    // 11 — a câmara a −18, cheia de comida
    { id: 'camara', t0: T10, set: 'camara', dis: 0.55, cam: t => camKeys([[T10, 540, 720, 1.55], [A.menos + 0.5, 540, 740, 1.45], [A.cheias, 540, 990, 1.02], [T11 + 0.45, 540, 1000, 1.12]], t) },
    // 12 — o plano, na mesma hora
    { id: 'plano', t0: T11, set: 'patio', dis: 0.5, cam: t => camKeys([[T11, 540, 1090, 1.45], [A.saiu, 540, 1000, 1.22], [T12 + 0.4, 540, 985, 1.32]], t), o: () => ({ ...noite, galpao: 0.8 }),
      over: t => { const k = vai(A.plano, A.hora + 0.1, t), mx = lerp(390, 690, k), my = 1070 - Math.sin(k * Math.PI) * 50;
        let s = ch('zelia', t, 190, 1330, 0.6, { light: LM, pose: P('idle', t, 2, bra(40, -130, -40, -110)), face: { turn: 0.5, look: [0.6, 0.6], brow: 'worry' } })
          + ch('nina', t, 900, 1330, 0.6, { light: LM2, pose: P('idle', t, 4, { head: 9 }), face: { turn: -0.5, look: [-0.6, 0.6], smile: 0.25 * k } })
          + ch('marta', t, 700, 1270, 0.6, { light: LF, prop: prancheta(), pose: P('idle', t, 1, { head: 8, ...bra(-60, -100, 60, -110) }), face: { turn: -0.25, look: [-0.2, 0.7] } })
          + ch('kaua', t, 385, 1290, 0.6, { light: LM, pose: P('idle', t, 3, { torso: 7, head: 9, ...bra(-90, -40, (mx - 385) / 0.6 - 40, (my - 1038) / 0.6 - 20) }), face: { turn: 0.4, look: [0.4, 0.7], mouth: 0.25 * Math.abs(Math.sin(t * 11)) } });
        s += L13('M330,1180 L300,1420 M750,1180 L780,1420', INK, 26) + obj('M290,1010 H790 L850,1170 H230 Z', '#f0e4c4', '#cdbd94', 8) + obj(rect(228, 1170, 624, 30), '#8a6238', '#5c3f22', 6);
        s += L13('M330,1052 H760 M300,1125 H800 M450,1022 L420,1160 M640,1022 L668,1160', '#c9a16a', 5);
        s += L13('M390,1100 Q500,1010 560,1085 T690,1062', '#d8352a', 9, `pathLength="1" stroke-dasharray="${k} 2"`) + `<circle cx="390" cy="1100" r="13" fill="#fff" stroke="#2f5fb0" stroke-width="7"/>` + T13(390, 1150, 'GARAGEM', 24, '#1d2740');
        if (k > 0.85) s += L13('M668,1040 l44,44 M712,1040 l-44,44', '#d8352a', 11) + T13(700, 1150, 'FRIGORÍFICO', 24, '#1d2740');
        s += G13(mx, my, 1, L13('M0,0 L-34,-54', INK, 22) + L13('M0,0 L-34,-54', '#d8352a', 12) + `<circle cx="-30" cy="-44" r="21" fill="#8c5a3c" stroke="${INK}" stroke-width="6"/>`);
        return s; }, labels: [[A.hora, '2 KM']] },
    // 13 — a condição do Válter
    { id: 'valter', t0: T12, set: 'patio', dis: 0.45, cam: t => camKeys([[T12, 390, 940, 1.55], [A.condicao, 400, 915, 1.75], [A.bento2 - 0.35, 500, 960, 1.22], [A.bento2 + 0.15, 700, 930, 1.6], [T13_ + 0.4, 725, 920, 1.82]], t), o: () => ({ ...noite, galpao: 0.8 }),
      over: t => { const um = vai(A.condicao - 0.25, A.condicao, t), ap = vai(A.bento2 - 0.25, A.bento2, t), sim = Math.sin(vai(A.aprovou - 0.05, A.aprovou + 0.35, t) * Math.PI);
        const pose = P('idle', t, 1.4, { head: -3 + 10 * sim, ...RIG.arm('L', -50, -110), ...RIG.arm('R', lerp(lerp(40, 130, um), 260, ap), lerp(lerp(-90, -380, um), -250, ap)) });
        return ch('valter', t, 370, 1360, 0.76, { light: LM, propL: prancheta(), pose, face: { brow: 'angry', turn: lerp(0.1, 0.5, ap), look: [lerp(0, 0.8, ap), 0], mouth: 0.1 + 0.3 * Math.abs(Math.sin(t * 10)) * (1 - vai(A.junto + 0.2, A.junto + 0.4, t)), smile: -0.35 } })
          + ch('bento', t, 750, 1390, 0.74, { light: LM2, pose: mix(P('idle', t, 0), P('idle', t, 0, { head: 10, torso: 2, ...bra(-70, -30, 40, -150) }), vai(A.junto, A.junto + 0.3, t)), face: { turn: -0.45, look: [-0.8, lerp(0, 0.5, vai(A.junto + 0.1, A.junto + 0.35, t))], brow: 'worry', wide: 0.55 * ap * (1 - vai(A.junto, A.junto + 0.35, t)), mouth: 0.22 * ap } }); } },
    // 14 — pergunta, ao volante
    { id: 'pergunta', t0: T13_, set: 'onibus', dis: 0.5, still: true, cam: t => camKeys([[T13_, 705, 1215, 1.42], [A.camara, 728, 1250, 1.55], [A.end + 0.9, 738, 1262, 1.64]], t),
      o: t => ({ moving: false, lights: 0.4, flicker: false, noPoles: true, catraca: false, led: 'ÚLTIMA LINHA', bento: { light: LF, face: { look: [0, 0], turn: lerp(0.3, 0, vai(T13_, A.pergunta + 0.3, t)), brow: 'worry', wide: 0.2 * vai(A.cheia, A.reps, t), mouth: speaking(t), blink: blinkAt(t) } },
        pax: { zelia: { hide: true }, kaua: { hide: true }, nina: { hide: true }, marta: { hide: true } } }) },
  ];
  EP.thumb = { shot: 'termo', t: A.geladeira, cam: { x: 540, y: 720, z: 1.05, r: 0 }, l1: 'O TERMÔMETRO', l2: 'DA MARTA', o: t => ({ ...(SHOTS.find(s => s.id === 'termo').o?.(t) || {}), capa: true }) };
}
