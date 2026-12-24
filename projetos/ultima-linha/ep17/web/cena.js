// ÚLTIMA LINHA — EP. 17 "O xale vermelho". Seis blindados → o buraco do muro fechado → Nina no telhado com a caixa de som → a horda vai atrás → Pastel do lado errado → Zélia passa por baixo do para-choque → volta com o xale rasgado.
// Noite, chuva (continuação do EP. 16). Cenários próprios: SETS.fila, SETS.brecha, SETS.telhado, SETS.rua17, SETS.fora, SETS.dentro. Prontos: SETS.onibus.
EP.n = '17'; EP.tag = 'Episódio 17';
keywords(['tiao', 'seis', 'blindados', 'buraco', 'para-choque', 'nina', 'telhado', 'som', 'volume', 'horda', 'silencio', 'pastel', 'errado', 'latindo', 'zelia', 'baixo', 'cachorro', 'colo', 'xale', 'rasgado', 'ombro']);

CAST.tiao = { ...CAST.valter, skin: ['#a96f4c', '#7a4c32'], hair: ['#b9b6b0', '#7e7a74'], hairHi: '#e8e5df', brow: '#8e8a84', top: ['#3f5a66', '#283c46'], topIn: '#c9a05a', seam: '#6f8f9c', pants: ['#3f5a66', '#283c46'], shoe: ['#4a3424', '#2a1c12'], eye: '#1a0e08', eye2: '#6a4426',
  hairStyle: 'cap', capColor: ['#7a4a2e', '#52301c'], capUp: 10, goatee: null, mustache: true, gray: '#dcd8d0', stubble: true, scowl: 0, lid: .26, wrinkles: 2, outfit: 'macacao', badge: false, build: 1.08 };

// horda própria do episódio: gente sem nome, sem os penteados, acessórios ou roupas do elenco
[['short', ['#8d8f86', '#5c5e57'], 'jaqueta', '#3a3a34'], ['bald', ['#9a7b4f', '#665032'], 'suspensorio', '#2a2420'], ['messy', ['#55606b', '#353d46'], null, '#4a3a2a'],
  ['bald', ['#77694f', '#4e4432'], 'blazer', '#1c1a18'], ['short', ['#6d4b45', '#46302c'], null, '#8a8a84'], ['messy', ['#9aa0a6', '#666c72'], 'jaqueta', '#7a5a34']].forEach(([hairStyle, top, outfit, h], i) => {
  CAST['z' + (i + 1)] = { skin: ['#9fb08c', '#6c7d5e'], hair: [h, '#141412'], top, topIn: '#33332e', pants: ['#3c3f44', '#25272b'], shoe: ['#2a2420', '#120e0c'], eye: '#fff', hairStyle, outfit, build: [1, 1.12, .94, 1.06, .96, 1.02][i], zombie: true };
});

function anchors() {
  A.tiao = Wt('tiao'); A.ligou = Wt('ligou'); A.seis = Wt('seis'); A.blindados = Wt('blindados'); A.fechou = Wt('fechou'); A.buraco = Wt('buraco'); A.muro = Wt('muro');
  A.parachoque = Wt('para-choque'); A.contra = Wt('contra'); A.parachoque2 = Wt('para-choque', 2); A.enquanto = Wt('enquanto'); A.nina = Wt('nina'); A.subia = Wt('subia'); A.telhado = Wt('telhado'); A.caixa = Wt('caixa');
  A.tocava = Wt('tocava'); A.musica = Wt('musica'); A.volume = Wt('volume'); A.outro = Wt('outro'); A.patio = Wt('patio');
  A.horda = Wt('horda'); A.mudou = Wt('mudou'); A.atras = Wt('atras'); A.garagem = Wt('garagem'); A.quase = Wt('quase'); A.silencio = Wt('silencio'); A.novo = Wt('novo');
  A.foi = Wt('foi', 1, A.novo); A.pastel = Wt('pastel'); A.preso = Wt('preso'); A.errado = Wt('errado'); A.latindo = Wt('latindo');
  A.dona = Wt('dona'); A.zelia = Wt('zelia'); A.passou = Wt('passou'); A.baixo = Wt('baixo'); A.buscar = Wt('buscar'); A.cachorro = Wt('cachorro');
  A.ela = Wt('ela', 1, A.cachorro); A.voltou = Wt('voltou'); A.colo = Wt('colo'); A.xale = Wt('xale'); A.vermelho = Wt('vermelho'); A.rasgado = Wt('rasgado'); A.ombro = Wt('ombro');
  A.pergunta = Wt('voce'); A.teria = Wt('teria'); A.buscar2 = Wt('buscar', 1, A.pergunta); A.end = WORDS[WORDS.length - 1][2];
}

// chuva em coordenadas de tela (por cima de tudo, fora da câmera)
const chuva = (t, op = 0.3, n = 110) => { const r = rng(91); r(); let a = '', b = ''; for (let i = 0; i < n; i++) { const x0 = r() * 1300 - 100, y0 = r() * 2100, v = 1700 + r() * 900, y = (y0 + t * v) % 2100 - 100, x = x0 - y * 0.12, l = 34 + r() * 46; const d = `M${x.toFixed(0)},${y.toFixed(0)} l${(-l * 0.12).toFixed(0)},${l.toFixed(0)} `; if (i % 3) a += d; else b += d; }
  return `<path d="${a}" stroke="#bcd4ff" stroke-width="2.5" fill="none" opacity="${op}"/><path d="${b}" stroke="#e8f2ff" stroke-width="4" fill="none" opacity="${op * 1.2}"/>`; };
const respingos = (t, y0, y1, n = 26, x0 = -300, w = 1700) => { let d = ''; for (let i = 0; i < n; i++) { const r = rng(i * 53 + 7); r(); const k = (t * (1.6 + r()) + r()) % 1, x = x0 + r() * w, y = lerp(y0, y1, r()); d += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(4 + 26 * k).toFixed(1)}" ry="${(1.5 + 7 * k).toFixed(1)}" fill="none" stroke="#cfe2ff" stroke-width="3" opacity="${(0.5 * (1 - k)).toFixed(2)}"/>`; } return d; };
const PORNUM = ['1040', '1077', '2041', '2203', '2217', '1988'];
// blindado de lado (o mesmo 1040 do pátio) com trilho do Tião nas duas pontas e número próprio
const blind = (t, x, y, s, i, lit = 0.25) => { const { R, S, T, G } = window.CID;
  let b = R(150, -212, 130, 60, '#2f6fd0', 0) + T(214, -164, PORNUM[i % 6], 52, '#fff', 'letter-spacing="4"');
  for (const [x0, w] of [[-556, 70], [488, 70]]) b += R(x0, -150, w, 40, '#8a5a44', 7, 8) + R(x0, -94, w, 34, '#5c3a2c', 7, 8);
  return window.PATIO.lado(t, x, y, s, { gente: false, grade: true, lit }) + G(x, y, s, b); };
const horda = (t, i, x, y, s, o = {}) => { const k = (Math.sin(t * 5 + i * 1.7) + 1) / 2;
  return drawChar({ who: 'z' + (i % 6 + 1), x, y, scale: s, t, legs: true, flip: o.flip, back: o.back, light: o.light || { dir: [0.5, -0.8], rim: '#bcd4ff', rimW: 8 }, detail: o.detail,
    pose: { ...mix(POSES.walkA, POSES.walkB, k), uaL: -18 + 14 * k, faL: -20, uaR: 18 - 14 * k, faR: 20, head: 14 + 6 * Math.sin(t * 2 + i) }, face: { mouth: 0.3, look: o.look || [0, 0.1] } }); };

// ---------- 1. os seis blindados na fila, Tião na chave ----------
SETS.fila = { ref: { x: 540, y: 960 }, grade: '#16204a', draw: (t, c, o) => {
  const { P, R, S, G, T, DEFS, glow, cone, moon } = window.CID;
  let s = DEFS + R(-900, -900, 2900, 2400, '#141b38', 0) + G(-200, 800, 0.6, cityRow(t, 0, '#1d2850'));
  s += R(-900, 700, 2900, 330, '#4f587a', 7) + window.GAR.arame(-900, 2000, 702) + P('M-900,1030 H2000 V3200 H-900 Z', '#2c3248', 7);
  const on = o.on || [];
  const f = (i, x, y, z, extra = {}) => window.GAR.frente(t, x + Math.sin(t * 47 + i) * 2 * (on[i] || 0), y, z, { led: 'GARAGEM', id: PORNUM[i], placa: 'SCG ' + PORNUM[i], blindado: true, braco: false, farol: on[i] || 0, aceso: (on[i] || 0) > 0.5, ...extra });
  s += f(1, 130, 1100, 0.4) + f(2, 540, 1085, 0.4) + f(3, 950, 1100, 0.4) + f(4, 30, 1260, 0.56) + f(5, 1050, 1260, 0.56) + f(0, 540, 1420, 0.9, { quem: 'tiao', face: o.face });
  s += respingos(t, 1100, 1800);
  return s; } };

// ---------- 2 e 6. o muro caído fechado com os ônibus ----------
SETS.brecha = { ref: { x: 540, y: 960 }, grade: '#14204a', draw: (t, c, o) => {
  const { P, R, S, G, T, DEFS, glow, cone, fog } = window.CID, k = o.k ?? 1;
  let s = DEFS + R(-2000, -1400, 5000, 2900, '#151d3c', 0) + G(-700, 830, 0.55, cityRow(t, 0, '#1d2850')) + G(1100, 830, 0.55, cityRow(t + 3, 0, '#1d2850'));
  // rua lá fora e a horda atrás do buraco
  s += R(-2000, 820, 5000, 280, '#232a44', 0);
  if (o.gente !== false) for (let i = 0; i < 16; i++) { const x = -800 + i * 180 + Math.sin(t * 0.7 + i) * 20; s += horda(t, i, x, 885 + (i % 3) * 18, 0.27 + (i % 3) * 0.015, { detail: false }); }
  // pontas do muro que sobraram e o entulho
  s += P('M-2000,720 H-1470 L-1430,790 L-1490,860 L-1420,940 L-1450,1100 H-2000 Z', '#6b7396', 8) + P('M3000,720 H2540 L2500,800 L2560,880 L2490,960 L2530,1100 H3000 Z', '#6b7396', 8);
  // tocos do muro que ficaram de pé, com o arame arrebentado
  for (const [x, h] of [[-520, 520], [130, 640], [950, 600], [1610, 540]]) s += P(`M${x - 85},1100 V${h + 50} l38,-48 l30,34 l44,-58 l30,52 l28,-16 V1100 Z`, '#6b7396', 8) + S(`M${x - 80},${h + 150} h160 M${x - 80},${h + 260} h160 M${x - 20},${h + 150} v110 M${x + 30},${h + 260} v110`, '#525a7c', 5) + S(`M${x - 60},${h + 10} q-30,-60 20,-70 q50,-6 20,40 q-20,34 60,46`, '#8d97ac', 6);
  s += P('M-2000,1090 H3000 V3200 H-2000 Z', '#31374f', 7) + S('M-2000,1420 H3000 M-2000,1800 H3000', '#242a40', 6);
  for (let i = 0; i < 70; i++) { const r = rng(i * 29 + 5); r(); const x = -1500 + r() * 4100, y = 1090 + r() * 150, w = 30 + r() * 60; s += `<g transform="translate(${x.toFixed(0)},${y.toFixed(0)}) rotate(${(r() * 50 - 25).toFixed(0)})">${R(-w / 2, -16, w, 32, r() > 0.5 ? '#8a93b4' : '#6b7396', 5, 4)}</g>`; }
  // seis ônibus, para-choque contra para-choque (emenda do meio em x=540)
  for (let i = 0; i < 6; i++) { const xf = 540 + (i - 2.5) * 694, from = i < 3 ? -430 - (2 - i) * 80 : 430 + (i - 3) * 80, q = clamp(k * 1.5 - Math.abs(i - 2.5) * 0.12); s += blind(t, xf + from * (1 - ease(q)), 1130, 0.64, i); }
  s += respingos(t, 1180, 1750, 40, -900, 2900) + fog(t, 1140, 6, 23, 0.3, 2900, -900, 60);
  return s; } };

// ---------- 3/4. telhado do escritório ----------
SETS.telhado = { ref: { x: 540, y: 960 }, grade: '#14204a', draw: (t, c, o) => {
  const { P, R, S, G, T, DEFS, glow, cone, moon } = window.CID;
  let s = DEFS + R(-1400, -1200, 3900, 3400, '#161e42', 0) + [[200, 180, 420], [860, 90, 360], [500, 380, 300]].map(([x, y, w]) => `<ellipse cx="${x + t * 14}" cy="${y}" rx="${w}" ry="56" fill="#2b3666" opacity=".6"/>`).join('');
  s += G(-500, 850, 0.5, cityRow(t, 0, '#202a58'));
  // pátio lá embaixo, com a barreira de ônibus do outro lado
  s += R(-1400, 830, 3900, 1900, '#2c324a', 0) + R(-1400, 800, 3900, 40, '#4f587a', 6);
  for (let i = 0; i < 6; i++) s += blind(t, -520 + i * 190, 920, 0.17, i, 0.6);
  s += glow(-40, 860, 300, 'am', 0.35, 90);
  // prédio e telhado
  s += R(330, 1060, 1100, 900, '#59618a', 9) + R(420, 1180, 190, 200, '#14182a', 8) + R(680, 1180, 190, 200, '#e8c25a', 8, 0, 'opacity=".75"') + T(640, 1140, 'ESCRITÓRIO', 46, '#e6ebf6', 'letter-spacing="8"');
  s += R(300, 990, 1180, 80, '#8a94b4', 9, 10) + S('M300,1012 H1480', '#b6c2dc', 8);
  // escada de marinheiro
  s += S('M235,1000 V1900 M345,1000 V1900', INK, 24) + S('M235,1000 V1900 M345,1000 V1900', '#9aa4b8', 12) + S([...Array(12)].map((_, i) => `M235,${1030 + i * 72} H345`).join(' '), INK, 18) + S([...Array(12)].map((_, i) => `M235,${1030 + i * 72} H345`).join(' '), '#9aa4b8', 8);
  return s; } };

// ---------- 5. a horda do lado de fora ----------
SETS.rua17 = { ref: { x: 540, y: 960 }, grade: '#14204a', draw: (t, c, o) => {
  const { P, R, S, G, T, DEFS, glow, cone } = window.CID;
  let s = DEFS + R(-1200, -900, 3400, 2400, '#161e42', 0) + G(-300, 760, 0.55, cityRow(t, 0, '#1d2850'));
  s += P('M-1200,900 H2200 V3200 H-1200 Z', '#262c44', 7) + S('M-1200,1350 H2200', '#3a4262', 8);
  for (const [i, x] of [[3, -1150], [1, -30], [2, 1100], [4, 2230]]) s += blind(t, x, 1060, 1.0, i, 0.3);
  // o som vem de longe, à direita
  for (let i = 0; i < 4; i++) { const q = (t * 0.9 + i / 4) % 1, r = 60 + q * 520; s += `<path d="M${1120 - r * 0.8},${430 - r * 0.45} Q${1120 - r * 1.25},${480 + r * 0.1} ${1120 - r * 0.7},${520 + r * 0.55}" fill="none" stroke="#39ff9c" stroke-width="10" stroke-linecap="round" opacity="${(0.75 * (1 - q) * (o.som ?? 1)).toFixed(2)}"/>`; }
  s += respingos(t, 1000, 1800, 34, -200, 1500);
  return s; } };

// ---------- 7. Pastel do lado errado ----------
SETS.fora = { ref: { x: 540, y: 960 }, grade: '#14204a', draw: (t, c, o) => {
  const { P, R, S, G, T, DEFS, glow, cone } = window.CID;
  let s = DEFS + R(-1200, -900, 3400, 2400, '#151d3c', 0) + G(-300, 520, 0.55, cityRow(t, 0, '#1d2850'));
  s += P('M-1200,1060 H2200 V3200 H-1200 Z', '#2a3048', 7);
  s += blind(t, -160, 1100, 1.25, 0, 0.35) + blind(t, 1250, 1100, 1.25, 3, 0.35);
  s += glow(540, 1150, 420, 'am', 0.4, 170) + respingos(t, 1120, 1750, 40, -100, 1300);
  return s; } };

// ---------- 8/10/11. lado de dentro da barreira (perto) ----------
SETS.dentro = { ref: { x: 540, y: 960 }, grade: '#16204a', draw: (t, c, o) => {
  const { P, R, S, G, T, DEFS, glow, cone } = window.CID;
  let s = DEFS + R(-1200, -900, 3400, 2400, '#161e42', 0) + G(-300, 560, 0.55, cityRow(t, 0, '#1d2850'));
  s += P('M-1200,1120 H2200 V3200 H-1200 Z', '#2c324a', 7) + S('M-1200,1520 H2200', '#242a40', 6);
  s += blind(t, -200, 1160, 1.05, 2, 0.45) + blind(t, 940, 1160, 1.05, 4, 0.45);
  s += cone('M960,-100 H1100 L900,1600 H180 Z', 'wh', 0.1) + glow(980, 200, 380, 'wh', 0.45, 300) + respingos(t, 1200, 1800, 30, -100, 1300);
  return s; } };

function buildShots() {
  const { S, G, R, T, P: F, Q, glow, DEFS, cone } = window.CID;
  const vai = (a, b, t) => sstep(a, b, t);
  const P = (nome, t, f = 0, x = {}) => { const p = POSES[nome]; return { ...p, torso: p.torso + Math.sin(t * 1.5 + f) * 1.2, head: p.head + Math.sin(t * 0.9 + f) * 2.4, ...x }; };
  const braco = (L, R2) => ({ ...RIG.arm('L', ...L), ...RIG.arm('R', ...R2) });
  const LL = { dir: [0.7, -0.5], rim: '#cfe0ff', rimW: 9 }, LR = { dir: [-0.8, -0.4], rim: '#cfe0ff', rimW: 9 }, LE = { dir: [-0.8, -0.4], rim: '#ffd9a0', rimW: 9 }, LM = { dir: [0.6, -0.6], rim: '#8dffb8', rimW: 10 };
  const bic = (who, t, o) => drawChar({ who, t, legs: true, frio: 1, light: o.light || LL, ...o, face: { blink: blinkAt(t, o.off || 0), ...(o.face || {}) } });
  const mao2 = (x, y, s, sk) => `<ellipse cx="${x}" cy="${y}" rx="${30 * s}" ry="${24 * s}" fill="${sk}" stroke="${INK}" stroke-width="${6 * s + 2}"/>`;
  // o rasgo no ombro (origem = quadril do boneco); tecido aberto e fios soltos, sem ferida
  const rasgo = (t, x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><g transform="translate(92,-262) scale(1.25) translate(-92,262)"><path d="M52,-296 L76,-272 L70,-262 L98,-250 L90,-240 L124,-214 L118,-252 L130,-258 L104,-278 L108,-290 L78,-288 Z" fill="#35223f" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M70,-280 L84,-268 M88,-264 L104,-252 M104,-246 L118,-234" stroke="#6b4a7a" stroke-width="7" stroke-linecap="round" fill="none"/>`
    + [[58, -292, 24], [78, -270, 34], [98, -250, 44], [120, -218, 38], [112, -284, 20]].map(([a, b, l], i) => `<path d="M${a},${b} q${(i % 2 ? 9 : -9) + 4 * Math.sin(t * 3 + i)},${l * 0.6} ${4 * Math.sin(t * 2.4 + i)},${l}" stroke="#d8404a" stroke-width="4.5" fill="none" stroke-linecap="round"/>`).join('')
    + `<path d="M52,-296 L76,-272 L70,-262 L98,-250 L90,-240 L124,-214" stroke="#e8707a" stroke-width="4" fill="none" stroke-linejoin="round"/></g></g>`;
  // Zélia com o Pastel no colo (x,y = quadril)
  const zeliaColo = (t, x, y, s, o = {}) => { const sk = CAST.zelia.skin[0];
    let v = bic('zelia', t, { x, y, scale: s, off: 0.3, light: o.light || LE, legs: o.legs ?? true, pose: { ...P('idle', t, 1, { head: o.head ?? 6, torso: 0 }), ...braco([-66, -112], [66, -112]), front: 1 }, face: o.face });
    v += rasgo(t, x, y, s);
    v += window.PASTEL.colo({ x: x - 8 * s, y: y - 92 * s, scale: s * 0.8, t, lenco: true, light: LE, rabo: 1.2, face: { alerta: 0.3, ofega: 0.6, look: o.look || [0.4, -0.5], inclina: 0.2 * Math.sin(t * 2) } });
    return v + mao2(x - 68 * s, y - 92 * s, s, sk) + mao2(x + 68 * s, y - 92 * s, s, sk); };

  const T2 = A.fechou - 0.04, T3 = A.enquanto - 0.06, T4 = A.tocava - 0.1, T5 = A.horda - 0.2, T6 = A.garagem - 0.45, T7 = A.foi - 0.08, T8 = A.dona - 0.6, T9 = A.baixo + 0.3, T10 = A.ela - 0.25, T11 = A.xale - 0.55, T12 = A.pergunta - 0.14;

  SHOTS = [
    // 1 — Tião dá a partida; os seis acendem
    { id: 'tiao', t0: 0, set: 'fila', dis: 0, cam: t => camKeys([[0, 690, 975, 2.5], [A.ligou, 680, 975, 2.3], [A.blindados + 0.1, 540, 1010, 1.04], [T2 + 0.4, 540, 1010, 1.0]], t),
      o: t => ({ on: [0, 1, 2, 3, 4, 5].map(i => i === 0 ? vai(A.ligou - 0.05, A.ligou + 0.15, t) : vai(A.seis - 0.05 + (i - 1) * 0.11, A.seis + 0.1 + (i - 1) * 0.11, t)), face: { brow: 'worry', look: [lerp(0.7, 0, vai(A.ligou, A.seis, t)), lerp(0.5, 0, vai(A.ligou, A.seis, t))], mouth: 0.2 * vai(A.ligou, A.ligou + 0.2, t), blink: blinkAt(t, 0.4) } }),
      hud: t => chuva(t, 0.3), labels: [] },
    // 2 — fecham o buraco, para-choque contra para-choque
    { id: 'muro', t0: T2, set: 'brecha', dis: 0.45, cam: t => camKeys([[T2, 300, 940, 0.95], [A.buraco, 420, 930, 1.0], [A.parachoque - 0.35, 540, 950, 1.05], [A.parachoque + 0.25, 540, 1010, 1.9], [A.parachoque2 + 0.2, 540, 1025, 2.05], [T3 + 0.45, 540, 1025, 2.12]], t),
      o: t => ({ k: clamp((t - T2) / (A.parachoque + 0.1 - T2)) }),
      over: t => { const d = t - (A.parachoque + 0.15), d2 = t - (A.parachoque2 + 0.1); const fa = q => q < 0 || q > 0.5 ? '' : [...Array(9)].map((_, i) => { const a = -Math.PI * (i / 8), r = 30 + q * 220; return S(`M${540 + Math.cos(a) * r},${1062 + Math.sin(a) * r * 0.8 + q * q * 200} l${Math.cos(a) * 26},${Math.sin(a) * 26}`, '#ffe0a0', 6, `opacity="${1 - q * 2}"`); }).join('') + glow(540, 1060, 160, 'am', 1 - q * 2); return fa(d) + fa(d2); },
      hud: t => chuva(t, 0.3), labels: [[A.muro, 'MURO DE TRÁS']] },
    // 3 — Nina sobe no telhado com a caixa de som
    { id: 'telhado', t0: T3, set: 'telhado', dis: 0.55, cam: t => camKeys([[T3, 420, 1100, 1.25], [A.subia, 400, 1060, 1.35], [A.telhado + 0.2, 440, 900, 1.3], [A.caixa, 460, 830, 1.45], [T4 + 0.4, 470, 800, 1.5]], t),
      over: t => { const k = vai(T3, A.telhado + 0.3, t), sobe = 1 - vai(A.telhado, A.telhado + 0.35, t), w = Math.sin(t * 9) * sobe, anda = vai(A.telhado + 0.1, A.caixa, t);
        const x = lerp(292, 500, anda), y = lerp(1330, 690, k) - Math.abs(w) * 12;
        const pose = { ...P('idle', t, 2, { head: 4 }), uaL: lerp(12, 150 + 22 * w, sobe), faL: lerp(-8, 30 - 30 * w, sobe), uaR: -26, faR: -20, thL: 3 + 26 * Math.max(0, w), shL: -40 * Math.max(0, w), thR: -3 - 26 * Math.max(0, -w), shR: 40 * Math.max(0, -w) };
        return bic('nina', t, { x, y, scale: 0.72, off: 1.9, light: LL, pose, prop: propCaixaSom(t, { on: 0 }), propS: 0.72, face: { look: [lerp(0, -0.7, anda), lerp(-0.7, 0.2, k)], brow: 'worry', mouth: 0.15, turn: lerp(0, -0.3, anda) } }); },
      hud: t => chuva(t, 0.34), labels: [[A.telhado, 'TELHADO']] },
    // 4 — volume máximo
    { id: 'musica', t0: T4, set: 'telhado', dis: 0, cam: t => camKeys([[T4, 560, 500, 2.1], [A.volume, 560, 505, 2.3], [A.outro - 0.15, 560, 520, 2.2], [A.patio, 360, 700, 1.15], [T5 + 0.45, 330, 720, 1.08]], t),
      over: t => { const on = vai(A.tocava, A.tocava + 0.15, t), max = vai(A.volume - 0.1, A.volume + 0.3, t), b = Math.sin(t * 12.5) * on;
        let v = bic('nina', t, { x: 520, y: 690 - Math.abs(b) * 5, scale: 0.72, off: 1.9, light: LM, pose: { ...P('idle', t, 2, { head: -4 + 5 * b, torso: 2 * b }), ...braco([-60, -100], [176, -318]), front: 1 }, face: { look: [-0.8, 0.1], turn: -0.35, brow: 'neutral', mouth: 0.2 + 0.2 * max * Math.abs(b) } });
        const cx = 686, cy = 394;
        v += `<g transform="translate(${cx},${cy}) rotate(${-6 + 2 * b}) scale(${0.72 + 0.05 * Math.abs(b) * max})">${propCaixaSom(t, { on })}</g>` + mao2(650, 455, 0.72, CAST.nina.skin[0]);
        if (on > 0) { for (let i = 0; i < 4; i++) { const q = (t * 1.7 + i / 4) % 1, r = 90 + q * (240 + 460 * max); v += `<path d="M${cx - r * 0.75},${cy - r * 0.66} Q${cx - r * 1.35},${cy} ${cx - r * 0.75},${cy + r * 0.66}" fill="none" stroke="#39ff9c" stroke-width="${9 + 6 * max}" stroke-linecap="round" opacity="${(on * (1 - q) * 0.85).toFixed(2)}"/>`; }
          for (let i = 0; i < 6; i++) { const q = (t * 0.6 + i / 6) % 1; v += `<text x="${cx - 60 - q * 420 + Math.sin(q * 7 + i) * 30}" y="${cy - 40 - q * 220 + (i % 3) * 90}" font-family="serif" font-size="${54 + 30 * max}" fill="${['#39ff9c', '#ffd02e', '#ff5fb4'][i % 3]}" stroke="${INK}" stroke-width="6" paint-order="stroke" opacity="${Math.sin(q * Math.PI).toFixed(2)}">${i % 2 ? '♪' : '♫'}</text>`; } }
        if (max > 0.02) { v += `<g transform="translate(660,262)" opacity="${max}">` + R(-92, -30, 184, 52, '#0d0a12', 4, 10) + [...Array(8)].map((_, i) => R(-80 + i * 20, -16, 14, 26, i < 8 * max ? ['#39ff9c', '#39ff9c', '#39ff9c', '#39ff9c', '#ffd02e', '#ffd02e', '#ff4a3a', '#ff4a3a'][i] : '#2f3342', 0)).join('') + '</g>'; }
        return v; },
      hud: t => chuva(t, 0.34), labels: [[A.volume, 'VOLUME MÁXIMO']] },
    // 5 — a horda muda de direção
    { id: 'horda', t0: T5, set: 'rua17', dis: 0.5, cam: t => camKeys([[T5, 500, 1000, 1.28], [A.mudou, 520, 990, 1.22], [A.atras + 0.2, 600, 960, 1.12], [T6 + 0.5, 690, 950, 1.1]], t),
      o: t => ({ som: vai(T5, A.mudou, t) }),
      over: t => { let v = ''; 
        // [x, pés, escala]: a mais alta (0.38) ainda fica abaixo do teto dos ônibus
        const L = [[120, 1085, .24], [330, 1095, .25], [560, 1080, .24], [800, 1100, .25], [980, 1085, .24], [30, 1150, .29], [300, 1165, .3], [620, 1145, .29], [900, 1175, .3], [150, 1270, .37], [520, 1290, .38], [860, 1275, .37]];
        L.forEach(([x, y, z], i) => { const tv = A.mudou + (i * 37 % 11) * 0.06, vira = t > tv, x2 = x + (vira ? (t - tv) * (80 + z * 180) : 0);
          v += horda(t, i, x2, y - 405 * z + (vira ? 0 : -(t - T5) * 4), z, { back: !vira, look: vira ? [0.9, -0.3] : [0, 0], light: vira ? LM : LL }); });
        return v; }, hud: t => chuva(t, 0.3), labels: [[A.horda + 0.05, 'LADO DE FORA']] },
    // 6 — a garagem quase em silêncio
    { id: 'silencio', t0: T6, set: 'brecha', dis: 0.6, cam: t => camKeys([[T6, 545, 1080, 1.18], [A.silencio, 540, 1085, 1.27], [T7, 535, 1090, 1.36]], t), o: () => ({ k: 1, gente: false }),
      over: t => { const alivio = vai(A.quase, A.silencio + 0.4, t), vira = vai(A.silencio + 0.3, A.novo + 0.2, t); let v = '';
        v += bic('tiao', t, { x: 150, y: 1300, scale: 0.64, off: 0.7, light: LE, pose: { ...P('idle', t, 0, { torso: lerp(2, 9, alivio), head: lerp(-4, 8, alivio) }) }, face: { look: [lerp(0.6, 0.2, alivio), lerp(0, 0.5, alivio)], brow: 'neutral', mouth: 0.25 + 0.15 * Math.sin(t * 4) } });
        v += bic('kaua', t, { x: 410, y: 1320, scale: 0.6, off: 1.3, light: LL, pose: P('idle', t, 1, { head: 9 * Math.sin((t - T6) * 3.2) * (1 - alivio) }), face: { look: [lerp(-0.8, 0.8, vai(T6, A.quase, t)), -0.1], brow: 'worry', wide: 0.35, mouth: 0.2, turn: lerp(-0.4, 0.3, vai(T6, A.quase, t)) } });
        v += bic('bento', t, { x: 660, y: 1300, scale: 0.64, off: 2.2, light: LL, pose: P('idle', t, 2, { head: lerp(-3, 4, alivio) }), face: { look: [lerp(0.2, 0.9, vira), 0], turn: 0.4 * vira, brow: 'neutral', closed: t > A.silencio - 0.05 && t < A.silencio + 0.35 } });
        v += bic('marta', t, { x: 915, y: 1310, scale: 0.6, off: 0.9, light: LE, pose: { ...P('idle', t, 3, { head: 5 }), ...braco([-30, -90], [20, -150]), front: 1 }, face: { look: [-0.6, 0.1], brow: 'worry', mouth: 0.05 } });
        for (let i = 0; i < 3; i++) { const q = (t * 0.45 + i / 3) % 1; v += `<text x="${960 + Math.sin(q * 5 + i) * 30}" y="${720 - q * 240}" font-family="serif" font-size="46" fill="#39ff9c" opacity="${(Math.sin(q * Math.PI) * lerp(0.8, 0.15, alivio)).toFixed(2)}">♪</text>`; }
        return v; }, hud: t => chuva(t, 0.24), labels: [] },
    // 7 — Pastel preso do lado errado (corte seco)
    { id: 'pastel', t0: T7, set: 'fora', dis: 0, cam: t => camKeys([[T7, 540, 990, 1.65], [A.preso, 545, 985, 1.5], [A.errado + 0.2, 540, 950, 1.06], [A.latindo - 0.1, 540, 950, 1.06], [A.latindo + 0.25, 545, 985, 1.45], [T8 + 0.4, 545, 980, 1.55]], t),
      over: t => { let v = ''; const vem = vai(A.latindo, T8 + 0.4, t), m = t > A.latindo - 0.05 ? Math.max(0, Math.sin((t - A.latindo) * 17)) : (t > A.pastel && t < A.pastel + 0.3 ? Math.sin((t - A.pastel) * 10) : 0);
        v += horda(t, 1, lerp(-110, 40, vem), 1040, 0.48, { look: [0.9, 0.2] }) + horda(t, 4, lerp(1220, 1060, vem), 1032, 0.5, { flip: true, look: [0.9, 0.2] });
        const olha = vai(A.preso, A.errado, t), x = lerp(470, 560, vai(T7, A.preso, t));
        v += window.PASTEL.draw({ x, y: 1170 - m * 14, scale: 1.25, t, lenco: true, flip: t > A.errado - 0.1 && t < A.latindo - 0.2, pose: t < A.preso ? 'correndo' : 'em pe', rabo: 0, vel: 0.9, light: LL, riscos: false, face: { alerta: 1, mouth: m, ofega: 0.5 * (1 - m), triste: 0.5 * olha, look: [0.3, -0.3], nod: -12 * m } });
        if (m > 0.3) v += S(`M${x + 210},${830} l60,-34 M${x + 222},${880} l72,-4 M${x + 208},${930} l58,30`, '#fff4e0', 10);
        return v; }, hud: t => chuva(t, 0.34), labels: [[A.errado, 'LADO DE FORA']] },
    // 8 — Dona Zélia decide
    { id: 'zelia', t0: T8, set: 'dentro', dis: 0.45, cam: t => camKeys([[T8, 540, 940, 1.42], [A.zelia + 0.15, 540, 950, 1.5], [A.passou, 540, 990, 1.4], [T9 + 0.3, 540, 1050, 1.3]], t),
      over: t => { const olha = vai(T8, A.dona + 0.2, t), vai_ = vai(A.passou - 0.05, T9 + 0.1, t);
        return bic('zelia', t, { x: 540, y: 975 + 102 * vai_, scale: 0.65, off: 0.3, light: LE, pose: { ...mix(P('idle', t, 1, { head: -2 }), { ...P('idle', t, 1, { torso: 14, head: 10 }), ...braco([-90, -40], [90, -40]), thL: 55, shL: -105, thR: -55, shR: 105 }, vai_), front: 1 }, face: { look: [lerp(-0.9, 0, vai(A.zelia, A.zelia + 0.3, t)) - 0.6 * vai_, 0.1 + 0.5 * vai_], turn: lerp(-0.4, 0, vai(A.zelia, A.zelia + 0.3, t)), brow: olha > 0.5 ? 'worry' : 'neutral', lid: 0.25, mouth: 0.05 } }); },
      hud: t => chuva(t, 0.28), labels: [] },
    // 9 — por baixo do para-choque (vista do lado do cachorro)
    { id: 'baixo', t0: T9, set: 'fora', dis: 0.45, cam: t => camKeys([[T9, 520, 1060, 1.1], [A.buscar, 500, 1065, 1.14], [A.cachorro + 0.3, 465, 1070, 1.22], [T10 + 0.4, 460, 1070, 1.24]], t),
      over: t => { const sai = vai(T9 - 0.1, A.cachorro - 0.2, t), pega = vai(A.buscar - 0.1, A.cachorro + 0.1, t);
        // traseira de um blindado e frente do outro, enormes; embaixo, o vão
        let v = R(-500, 700, 2100, 520, '#0b1024', 0) + glow(540, 1070, 330, 'am', 0.55, 160);
        for (const x0 of [-520, 546]) v += R(x0, -200, 1060, 910, '#e9ecef', 12, 46) + R(x0 + (x0 < 0 ? 560 : 120), 150, 370, 290, '#101c2c', 10, 24) + S([1, 2, 3, 4].map(i => `M${x0 + (x0 < 0 ? 560 : 120) + i * 74},150 v290`).join(' '), INK, 18) + S([1, 2, 3, 4].map(i => `M${x0 + (x0 < 0 ? 560 : 120) + i * 74},150 v290`).join(' '), '#8a909c', 9) + R(x0, 500, 1060, 90, '#2f6fd0', 7) + S(`M${x0},612 h1060`, '#f2b33a', 14);
        v += [[240, '2041'], [850, '1040']].map(([x, n]) => T(x, 566, n, 62, '#fff', 'letter-spacing="6"')).join('');
        for (const x of [-60, 1140]) v += `<circle cx="${x}" cy="1010" r="170" fill="#17181e" stroke="${INK}" stroke-width="12"/><circle cx="${x}" cy="1010" r="80" fill="#8a92a0" stroke="${INK}" stroke-width="10"/>`;
        // de quatro, de lado: tronco quase deitado, coxas e braços no chão, rosto erguido pro cachorro
        const zs = 0.68, x = lerp(790, 655, sai), chao = 1225, y = chao - 232 * zs, passo = Math.sin(t * 7) * (1 - sai), TR = -78;
        const rasteja = { ...P('idle', t, 1), torso: TR, head: 68 + 2 * Math.sin(t * 2), thL: 10 - TR + 14 * passo, shL: -100, thR: 4 - TR - 14 * passo, shR: -94,
          uaL: lerp(-TR - 8 * passo, -TR + 62, pega), faL: lerp(0, 18, pega), haL: 0, uaR: -TR - 6 + 8 * passo, faR: 0, lado: 1, front: 1 };
        v += bic('zelia', t, { x, y, scale: zs, off: 0.3, light: LE, pose: rasteja, face: { look: [-0.8, 0.1], turn: -0.55, brow: 'worry', mouth: 0.15 + 0.2 * Math.abs(Math.sin(t * 7)) * pega } });
        // para-choques de trilho (soldados pelo Tião), emendados no meio
        for (const x0 of [-520, 556]) v += R(x0, 640, 1044, 80, '#8a5a44', 10, 16) + R(x0, 732, 1044, 46, '#5c3a2c', 9, 12) + [...Array(10)].map((_, i) => `<circle cx="${x0 + 60 + i * 102}" cy="680" r="13" fill="#c3cad2" stroke="${INK}" stroke-width="5"/>`).join('');
        v += window.PASTEL.draw({ x: lerp(150, 190, pega), y: 1225, scale: 0.85, t, lenco: true, pose: 'em pe', rabo: lerp(0.3, 2, pega), light: LL, face: { alerta: lerp(1, 0.3, pega), ofega: 0.6, look: [0.8, 0], mouth: t < A.buscar ? Math.max(0, Math.sin((t - T9) * 14)) * 0.8 : 0 } });
        return v; }, hud: t => chuva(t, 0.3), labels: [] },
    // 10 — ela volta com o Pastel no colo
    { id: 'voltou', t0: T10, set: 'dentro', dis: 0.45, cam: t => camKeys([[T10, 540, 1000, 1.08], [A.voltou, 540, 970, 1.2], [A.colo + 0.1, 540, 930, 1.5], [T11 + 0.4, 540, 915, 1.6]], t),
      over: t => { const k = vai(T10, A.voltou + 0.3, t), alivio = vai(A.voltou, A.colo, t), passo = Math.abs(Math.sin(t * 8)) * 12 * (1 - k);
        let v = bic('kaua', t, { x: lerp(120, 205, k), y: 1150, scale: 0.6, off: 1.3, light: LL, pose: P('idle', t, 1, { torso: 3, head: -3 }), face: { look: [0.9, 0.1], turn: 0.4, brow: 'worry', wide: 0.3, mouth: 0.25 * (1 - alivio), smile: 0.4 * alivio } });
        v += bic('bento', t, { x: lerp(980, 890, k), y: 1145, scale: 0.62, off: 2.2, light: LR, pose: P('idle', t, 2, { head: 6 * alivio }), face: { look: [-0.9, 0.2], turn: -0.4, brow: 'neutral', smile: 0.25 * alivio } });
        return v + zeliaColo(t, 540, lerp(1170, 1220, k) - passo, lerp(0.6, 0.74, k), { head: 4 + 8 * alivio, face: { look: [0, 0.5 * alivio], brow: 'neutral', smile: 0.45 * alivio, mouth: 0.15 * (1 - alivio) } }); },
      hud: t => chuva(t, 0.26), labels: [] },
    // 11 — o xale rasgado no ombro
    { id: 'xale', t0: T11, set: 'dentro', dis: 0.4, cam: t => camKeys([[T11, 560, 840, 1.25], [A.xale + 0.1, 585, 850, 1.5], [A.rasgado, 635, 945, 2.05], [A.ombro + 0.3, 650, 950, 2.2], [T12 + 0.5, 655, 952, 2.26]], t),
      over: t => zeliaColo(t, 540, 1190, 1.1, { head: lerp(10, 2, vai(A.vermelho, A.rasgado + 0.3, t)), look: [0.5, -0.8], face: { look: [lerp(0, 0.8, vai(A.rasgado, A.ombro, t)), lerp(0.6, 0.1, vai(A.xale, A.rasgado, t))], turn: 0.25 * vai(A.rasgado, A.ombro + 0.2, t), brow: t > A.rasgado ? 'worry' : 'neutral', smile: 0.3 * (1 - vai(A.xale, A.vermelho, t)), mouth: 0 } }),
      hud: t => chuva(t, 0.22), labels: [] },
    // 12 — a pergunta
    { id: 'pergunta', t0: T12, set: 'onibus', dis: 0.5, still: true, cam: t => camKeys([[T12, 705, 1215, 1.42], [A.buscar2, 728, 1250, 1.56], [A.end + 0.9, 738, 1262, 1.62]], t),
      o: t => ({ moving: false, lights: 0.4, flicker: false, noPoles: true, catraca: false, led: 'GARAGEM', bento: { light: { dir: [-0.6, -0.6], rim: '#ffcf7a', rimW: 9 }, pose: P('idle', t, 0, { uaL: 30, faL: -60, uaR: -30, faR: 60, head: 2 * Math.sin((t - T12) * 2) }), face: { look: [0, 0], turn: lerp(0.3, 0, vai(T12, A.pergunta + 0.3, t)), brow: 'worry', wide: 0.15, mouth: speaking(t), blink: blinkAt(t) } },
        pax: { zelia: { hide: true }, kaua: { hide: true }, nina: { hide: true }, marta: { hide: true } } }) },
  ];
  EP.thumb = { shot: 'pastel', t: A.latindo + 0.1, cam: { x: 545, y: 900, z: 1.3, r: 0 }, l1: 'DO LADO', l2: 'ERRADO' };
}
