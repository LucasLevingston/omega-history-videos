// ÚLTIMA LINHA — EP. 12. Manhã: Bento lava o ônibus e conta o que a garagem tem (41 ônibus, 12.000 L, o Tião) → pede o blindado → Válter nega → à noite o 1040 com grade nova.
// Cenários prontos: SETS.patio, SETS.mapa, SETS.onibus. Próprios deste arquivo: SETS.frota (41 ônibus + tanque em corte) e SETS.oficina (galpão por dentro). Tião é definido aqui (CAST.tiao).
EP.n = '12';
keywords(['lavava', 'garagem', 'quarenta', 'onibus', 'doze', 'litros', 'diesel', 'tiao', 'mecanico', 'grade', 'aco', 'trilho', 'trem', 'ouro', 'preto', 'blindado', 'quatrocentos', 'filha', 'valter', 'patrimonio', 'vivo', 'nenhum', 'noite', 'galpao', 'mil', 'janelas', 'escondido']);

CAST.tiao = { ...CAST.valter, skin: ['#a96f4c', '#7a4c32'], hair: ['#b9b6b0', '#7e7a74'], hairHi: '#e8e5df', brow: '#8e8a84', top: ['#3f5a66', '#283c46'], topIn: '#c9a05a', seam: '#6f8f9c', pants: ['#3f5a66', '#283c46'], shoe: ['#4a3424', '#2a1c12'], eye: '#1a0e08', eye2: '#6a4426',
  hairStyle: 'cap', capColor: ['#7a4a2e', '#52301c'], capUp: 10, goatee: null, mustache: true, gray: '#dcd8d0', stubble: true, scowl: 0, lid: .26, wrinkles: 2, outfit: 'macacao', badge: false, build: 1.08 };

function anchors() {
  A.enquanto = Wt('enquanto'); A.lavava = Wt('lavava'); A.fila = Wt('fila'); A.contou = Wt('contou'); A.garagem = Wt('garagem'); A.tinha = Wt('tinha');
  A.quarenta = Wt('quarenta'); A.onibus = Wt('onibus', 1, A.quarenta); A.doze = Wt('doze'); A.litros = Wt('litros'); A.diesel = Wt('diesel'); A.dieselEnd = WtEnd('diesel');
  A.tiao = Wt('tiao'); A.mecanico = Wt('mecanico'); A.sessenta = Wt('sessenta'); A.soldava = Wt('soldava'); A.grade = Wt('grade'); A.aco = Wt('aco'); A.janelas = Wt('janelas');
  A.parachoque = Wt('para-choque'); A.trilho = Wt('trilho'); A.trem = Wt('trem'); A.frente = Wt('frente');
  A.viu = Wt('viu'); A.caminho = Wt('caminho'); A.ouro = Wt('ouro'); A.preto = Wt('preto'); A.pediu = Wt('pediu'); A.blindado = Wt('blindado'); A.quatrocentos = Wt('quatrocentos'); A.buscar = Wt('buscar'); A.filha = Wt('filha');
  A.valter = Wt('valter'); A.respondeu = Wt('respondeu'); A.mundo = Wt('mundo'); A.patrimonio = Wt('patrimonio'); A.empresa = Wt('empresa'); A.enquanto2 = Wt('enquanto', 1, A.empresa); A.vivo = Wt('vivo'); A.nenhum = Wt('nenhum'); A.saia = Wt('saia'); A.patio = Wt('patio');
  A.naquela = Wt('naquela'); A.noite = Wt('noite'); A.chamou = Wt('chamou'); A.galpao = Wt('galpao'); A.mostrou = Wt('mostrou'); A.mil = Wt('mil', 1, A.mostrou); A.grade2 = Wt('grade', 1, A.mil); A.janelas2 = Wt('janelas', 1, A.mil);
  A.pergunta = Wt('voce'); A.pegaria = Wt('pegaria'); A.escondido = Wt('escondido'); A.end = WORDS[WORDS.length - 1][2];
}

// ---------- objetos próprios ----------
const esponja = () => `<g data-h="0,0,0,1">${obj(rect(-46, -30, 92, 60, 16), '#f2c230', '#b3861a', 8)}<circle cx="-30" cy="-34" r="18" fill="#f4fbff" stroke="${INK}" stroke-width="4"/><circle cx="2" cy="-40" r="23" fill="#f4fbff" stroke="${INK}" stroke-width="4"/><circle cx="32" cy="-32" r="15" fill="#f4fbff" stroke="${INK}" stroke-width="4"/></g>`;
const espuma = (t, x, y, k, seed, n = 26, rx = 190, ry = 110) => { const r = rng(seed); r(); let s = ''; for (let i = 0; i < n; i++) { const a = r() * 6.28, d = Math.sqrt(r()), q = clamp(k * (n + 4) - i); if (q <= 0) continue; const rad = (12 + r() * 30) * q; s += `<circle cx="${(x + Math.cos(a) * d * rx).toFixed(1)}" cy="${(y + Math.sin(a) * d * ry + ((t * (6 + r() * 14)) % 40)).toFixed(1)}" r="${rad.toFixed(1)}" fill="#f4fbff" opacity=".85" stroke="#9cc6e0" stroke-width="3"/>`; } return s; };
const faiscas = (t, x, y, k = 1, n = 30, R0 = 260) => { if (k <= 0) return ''; let d = ''; for (let i = 0; i < n; i++) { const r = rng(i * 41 + 9); r(); const q = (t * (1.3 + r()) + r()) % 1, a = -Math.PI * (0.05 + r() * 0.9); const px = x + Math.cos(a) * q * R0, py = y + Math.sin(a) * q * R0 * 0.7 + q * q * R0; d += `M${px.toFixed(1)},${py.toFixed(1)} l${(Math.cos(a) * 22 * (1 - q)).toFixed(1)},${(8 * q + 6).toFixed(1)} `; }
  const fl = (0.6 + 0.4 * Math.abs(Math.sin(t * 37))) * k; return `<g style="mix-blend-mode:screen"><circle cx="${x}" cy="${y}" r="${150 * fl}" fill="#8fd8ff" opacity=".22"/><circle cx="${x}" cy="${y}" r="${58 * fl}" fill="#e8fbff" opacity=".6"/></g><path d="${d}" fill="none" stroke="#ffd36b" stroke-width="7" stroke-linecap="round" opacity="${k}"/><circle cx="${x}" cy="${y}" r="${18 * fl}" fill="#fff"/>`; };
// trilho de trem (perfil em I visto de frente), centro em (x,y)
const trilho = (x, y, w) => `<g transform="translate(${x},${y})">${obj(rect(-w / 2, -50, w, 34, 8), '#a9745a', '#704634', 8)}${obj(rect(-w / 2 + 14, -20, w - 28, 40, 2), '#7a4e3c', '#52321f', 6)}${obj(rect(-w / 2 - 8, 16, w + 16, 30, 6), '#8a5a44', '#5c3a2c', 7)}<path d="M${-w / 2 + 14},-42 H${w / 2 - 14}" stroke="#e8d8cc" stroke-width="7" stroke-linecap="round"/>` + [-0.42, -0.2, 0.2, 0.42].map(u => `<circle cx="${u * w}" cy="0" r="11" fill="#c9ced6" stroke="${INK}" stroke-width="5"/>`).join('') + '</g>';
// foto da Júlia (polaroide)
const foto = (t, x, y, s, k) => k <= 0 ? '' : `<g transform="translate(${x},${y}) rotate(-6) scale(${s * (0.6 + 0.4 * easeOut(k))})" opacity="${clamp(k * 2)}"><rect x="-130" y="-160" width="260" height="330" rx="8" fill="#fbf7ec" stroke="${INK}" stroke-width="8"/><clipPath id="cFoto"><rect x="-108" y="-138" width="216" height="236"/></clipPath><g clip-path="url(#cFoto)"><rect x="-108" y="-138" width="216" height="236" fill="#ffd9a0"/>${drawChar({ who: 'julia', pose: { ...POSES.idle, head: 5 }, face: { smile: 0.9, look: [0, 0], brow: 'neutral' }, light: { dir: [-0.5, -0.7], rim: '#fff0d0', rimW: 8 }, x: 0, y: 232, scale: 0.78, legs: false, t })}</g><rect x="-108" y="-138" width="216" height="236" fill="none" stroke="${INK}" stroke-width="5"/><text y="145" text-anchor="middle" font-family="M9" font-size="38" fill="#22304a">JÚLIA</text></g>`;

// ---------- a frota vista do alto, com o tanque subterrâneo em corte ----------
SETS.frota = { ref: { x: 540, y: 960 }, grade: '#2a3048', draw: (t, c, o) => {
  const { P, R, S, G, T, Q, glow } = window.CID; const n = o.n ?? 41;
  let s = `<linearGradient id="frSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f9fd8"/><stop offset=".6" stop-color="#bcd6ee"/><stop offset="1" stop-color="#ffd9a8"/></linearGradient>`;
  s += R(-900, -900, 2900, 1400, 'url(#frSky)', 0) + glow(900, 250, 380, 'am', 0.8) + G(-300, 430, 0.4, cityRow(t, 0, '#7d8fb0'));
  s += R(-900, 390, 2900, 110, '#aab3cc', 6) + window.GAR.arame(-900, 2000, 392, 18, 3) + R(-900, 495, 2900, 1185, '#8d91a4', 6);
  // 41 ônibus em 5 fileiras (7+8+8+9+9), do fundo pra frente
  const filas = [[560, 0.14, 7], [700, 0.165, 8], [860, 0.19, 8], [1040, 0.205, 9], [1250, 0.225, 9]]; let i = 0;
  for (const [y, sc, num] of filas) { const dx = Math.min(sc * 700, 1180 / num); for (let k = 0; k < num; k++, i++) { const x = 540 + (k - (num - 1) / 2) * dx, on = clamp(n - i);
    s += window.GAR.frente(t, x, y, sc * 0.93, { led: 'GARAGEM', id: String(1040 + ((i * 37) % 900)), braco: false, aceso: on > 0.5 });
    if (on > 0 && on < 1) s += glow(x, y - sc * 380, 120, 'am', 0.8, 120); } }
  // chão em corte: terra e o tanque
  s += R(-900, 1680, 2900, 2400, '#5a4030', 0) + S('M-900,1680 H2000', INK, 14) + R(-900, 1687, 2900, 40, '#6b6f80', 4) + S('M-900,1850 q500,40 1100,0 t1800,10 M-900,2160 q600,-50 1200,0 t1700,0 M-900,2500 H2000', '#46301f', 12);
  const cheio = clamp(o.cheio ?? 1);
  s += S('M800,1680 V1860', INK, 46) + S('M800,1680 V1860', '#8a94a8', 28) + obj(rect(752, 1636, 96, 48, 10), '#c8322a', '#84201b', 8);
  const tq = rect(150, 1850, 780, 420, 190);
  s += P(tq, '#8a94a8', 12) + `<clipPath id="cTq"><path d="${rect(176, 1876, 728, 368, 166)}"/></clipPath><g clip-path="url(#cTq)"><rect x="150" y="1850" width="780" height="420" fill="#242836"/><path d="M150,${2250 - 340 * cheio} q100,${18 * Math.sin(t * 3)} 195,0 t195,0 t195,0 t195,0 V2300 H150 Z" fill="#d8a02a"/>` + [...Array(14)].map((_, j) => { const r = rng(j * 31 + 5); r(); const k = (t * (0.12 + r() * 0.2) + r()) % 1; return `<circle cx="${200 + r() * 680}" cy="${2240 - k * 300 * cheio}" r="${5 + r() * 12}" fill="#ffd97a" opacity=".7"/>`; }).join('') + '</g>' + P(rect(176, 1876, 728, 368, 166), 'none', 8);
  if (cheio > 0.05) s += T(540, 2090, '12.000 L', 130, '#fff', `stroke="${INK}" stroke-width="16" paint-order="stroke" opacity="${clamp(cheio * 3)}"`) + T(540, 2170, 'DIESEL', 56, '#fff', `stroke="${INK}" stroke-width="12" paint-order="stroke" letter-spacing="12" opacity="${clamp(cheio * 3)}"`);
  return s; } };

// ---------- galpão do Tião por dentro ----------
SETS.oficina = { ref: { x: 540, y: 960 }, grade: '#3a2418', draw: (t, c, o) => {
  const { P, R, S, G, T, Q, DEFS, glow, cone } = window.CID, dia = !o.noite, lz = o.luz ?? 1;
  let s = DEFS + R(-900, -900, 2900, 3900, dia ? '#6a5a5a' : '#2b2a3c', 0);
  s += S([...Array(24)].map((_, i) => `M-900,${80 + i * 70} H2000`).join(' '), dia ? '#57484a' : '#211f30', 6) + S([...Array(120)].map((_, i) => `M${-880 + (i % 15) * 200 + (Math.floor(i / 15) % 2) * 100},${80 + Math.floor(i / 15) * 140} v70`).join(' '), dia ? '#57484a' : '#211f30', 6);
  // portão do galpão, telhado, ferramentas
  s += R(-900, -100, 2900, 230, '#2c2a34', 6) + S([...Array(9)].map((_, i) => `M${-800 + i * 330},-100 l165,230 l165,-230`).join(' '), '#14131b', 14);
  if (o.quadro !== false) { s += obj(rect(40, 420, 420, 330, 14), '#a8713e', '#734a26', 14);
    s += G(110, 480, 1, S('M0,0 V170', INK, 30) + S('M0,0 V170', '#c3cad2', 18) + `<circle cy="0" r="30" fill="#c3cad2" stroke="${INK}" stroke-width="7"/><circle cy="0" r="12" fill="#734a26"/>`) + G(200, 470, 1, S('M0,30 V200', INK, 28) + S('M0,30 V200', '#d8a860', 16) + obj(rect(-55, -10, 110, 46, 6), '#59627c', '#3a4156', 6)) + G(330, 500, 1, `<path d="M0,0 L110,0 L110,70 L0,150 Z" fill="#c3cad2" stroke="${INK}" stroke-width="7"/>` + obj(rect(100, -10, 40, 96, 10), '#c8322a', '#84201b', 6)); }
  // cilindros de solda
  for (const [x, col, cd] of [[960, '#2f5fb0', '#1d3c70'], [1070, '#c8322a', '#84201b']]) s += obj(`M${x - 50},1300 V840 Q${x - 50},780 ${x},776 Q${x + 50},780 ${x + 50},840 V1300 Z`, col, cd, 14) + R(x - 14, 736, 28, 44, '#c3cad2', 5) + S(`M${x},740 q-70,-70 -130,20 t-90,260`, '#14151c', 10);
  // lâmpada
  s += S('M540,-100 V250', INK, 10) + obj('M450,330 Q460,246 540,244 Q620,246 630,330 Z', '#3f7a5a', '#27503a', 8) + `<circle cx="540" cy="336" r="30" fill="${lz > 0.4 ? '#fff6d0' : '#55524a'}" stroke="${INK}" stroke-width="5"/>`;
  if (lz > 0.02) s += cone('M470,330 H610 L1150,1500 H-70 Z', 'am', 0.22 * lz) + glow(540, 360, 420, 'am', 0.7 * lz, 320);
  s += P('M-900,1300 H2000 V3200 H-900 Z', dia ? '#77707a' : '#322f42', 7) + S('M-900,1470 H2000 M-900,1800 H2000', dia ? '#655f69' : '#282536', 6);
  return s; } };

function buildShots() {
  const { S, G, R, T, P: F, Q, glow, DEFS } = window.CID;
  const vai = (a, b, t) => sstep(a, b, t);
  const P = (nome, t, f = 0, x = {}) => { const p = POSES[nome]; return { ...p, torso: p.torso + Math.sin(t * 1.5 + f) * 1.2, head: p.head + Math.sin(t * 0.9 + f) * 2.4, ...x }; };
  const fala = (t, a, b) => { for (const w of WORDS) { if (w[1] < a - 0.01 || w[2] > b + 0.01) continue; if (t >= w[1] && t <= w[2]) { const d = w[2] - w[1]; return 0.2 + 0.65 * Math.abs(Math.sin((t - w[1]) / Math.max(0.08, d) * Math.PI * Math.max(1, Math.round(d / 0.15)))); } } return 0; };
  const LM = { dir: [0.8, -0.5], rim: '#ffd9a0', rimW: 9 }, LM2 = { dir: [-0.8, -0.5], rim: '#ffd9a0', rimW: 9 }, LO = { dir: [0.1, -1], rim: '#ffcf7a', rimW: 9 }, LS = { dir: [0.7, -0.2], rim: '#cdf0ff', rimW: 11 }, LN = { dir: [-0.6, -0.6], rim: '#ffcf7a', rimW: 9 };
  const dia = { hora: 'manha', onibus: false, texto: false };

  const T2 = A.contou - 0.12, T3 = A.tiao - 0.45, T4 = A.soldava - 0.3, T5 = A.parachoque - 0.25, T6 = A.viu - 0.45, T7 = A.pediu - 0.2, T8 = A.valter - 0.15,
    T9 = A.enquanto2 - 0.2, T10 = A.naquela - 0.2, T11 = A.mostrou - 0.15, T12 = A.pergunta - 0.18;

  // Bento em pé
  const bento = (t, x, y, s, o = {}) => drawChar({ who: 'bento', x, y, scale: s, t, light: o.light || LM, legs: o.legs ?? true, prop: o.prop, propL: o.propL, flip: o.flip, pose: o.pose || P('idle', t, 0), face: { brow: 'neutral', blink: blinkAt(t, 0.1), ...(o.face || {}) } });
  const valter = (t, x, y, s, o = {}) => drawChar({ who: 'valter', x, y, scale: s, t, light: o.light || LM2, legs: o.legs ?? true, propL: o.propL, pose: o.pose || P('idle', t, 1.4), face: { brow: 'angry', blink: blinkAt(t, 0.7), ...(o.face || {}) } });
  const tiao = (t, x, y, s, o = {}) => drawChar({ who: 'tiao', x, y, scale: s, t, light: o.light || LO, legs: o.legs ?? true, prop: o.prop, propL: o.propL, flip: o.flip, pose: o.pose || P('idle', t, 2.6), face: { brow: 'neutral', blink: blinkAt(t, 1.6), ...(o.face || {}) } });
  const prancheta = () => propPrancheta({ titulo: 'FROTA' });
  const macarico = () => `<g data-h="0,0,0,1">${S('M-20,10 H70', INK, 30)}${S('M-20,10 H70', '#c3cad2', 18)}${S('M70,10 L112,-4', INK, 18)}${S('M70,10 L112,-4', '#c9803a', 9)}${obj(rect(-30, -6, 44, 60, 10), '#2a2d35', '#15171c', 5)}</g>`;
  // máscara de solda: k 0 = levantada sobre o boné, 1 = no rosto. (x,y) = quadril do Tião
  const mascara = (x, y, s, k) => `<g transform="translate(${x},${y + lerp(-562, -420, k) * s}) scale(${s}) rotate(${lerp(-14, 0, k)})">${obj('M-112,-96 Q0,-130 112,-96 L96,' + lerp(10, 92, k) + ' Q0,' + lerp(34, 128, k) + ' -96,' + lerp(10, 92, k) + ' Z', '#3a3f4c', '#23262f', 14)}<rect x="-62" y="${lerp(-70, -34, k)}" width="124" height="44" rx="8" fill="#10161c" stroke="${INK}" stroke-width="6"/><path d="M-48,${lerp(-62, -26, k)} l30,0" stroke="#8fe0ff" stroke-width="7" stroke-linecap="round" opacity=".8"/></g>`;

  // 1 — Bento ensaboa o primeiro ônibus da fila
  const lavando = t => { const ang = t * 7.2, olha = vai(A.contou - 0.75, A.contou - 0.35, t), mx = 232 + Math.cos(ang) * 46, my = -330 + Math.sin(ang) * 58;
    let s = window.GAR.frente(t, 735, 1500, 1.12, { led: 'GARAGEM', id: '2203', placa: 'SCG 2203', braco: false });
    s += espuma(t, 560, 940, clamp(0.35 + (t / 2.6) * 0.65), 17, 30, 170, 150);
    s += bento(t, 285, 1235, 0.74, { prop: esponja(), pose: { ...P('idle', t, 0, { torso: 6 + Math.sin(ang) * 2, head: lerp(8, -3, olha) }), ...RIG.arm('R', mx, my), ...RIG.arm('L', -80, -40) }, face: { look: [lerp(0.8, -0.15, olha), lerp(-0.2, 0.05, olha)], turn: lerp(0.45, -0.1, olha), brow: olha > 0.5 ? 'worry' : 'neutral', mouth: 0.1 + 0.12 * Math.max(0, Math.sin(t * 5)), sweat: 0.3 } });
    s += `<ellipse cx="135" cy="1600" rx="95" ry="18" fill="#000" opacity=".3"/>` + G(135, 1510, 1.25, propBalde({ agua: '#bfe4f2' }).replace(/ data-h="[^"]*"/, '')) + espuma(t, 135, 1445, 1, 5, 12, 80, 18);
    return s; };

  SHOTS = [
    { id: 'lavando', t0: 0, set: 'patio', dis: 0, cam: t => camKeys([[0, 475, 990, 1.55], [A.fila - 0.5, 540, 1090, 1.12], [T2 + 0.5, 520, 1080, 1.18]], t), o: () => ({ ...dia }), over: lavando, labels: [[A.lavava, 'MANHÃ']] },
    { id: 'frota', t0: T2, set: 'frota', dis: 0.5, cam: t => camKeys([[T2, 540, 1010, 1.5], [A.garagem, 540, 1010, 1.2], [A.quarenta, 540, 1070, 1.02], [A.doze - 0.55, 540, 1090, 1.06], [A.doze + 0.25, 540, 2150, 1.0], [T3 + 0.45, 540, 2180, 1.08]], t),
      o: t => ({ n: 41 * clamp((t - A.quarenta + 0.1) / (A.onibus - A.quarenta + 0.3)), cheio: vai(A.doze - 0.15, A.diesel + 0.1, t) }), labels: [[A.quarenta, '41 ÔNIBUS']] },
    { id: 'tiao', t0: T3, set: 'oficina', dis: 0.5, cam: t => camKeys([[T3, 540, 900, 1.12], [A.mecanico, 545, 870, 1.45], [A.sessenta, 545, 815, 1.85], [T4 + 0.4, 545, 800, 2.0]], t),
      o: () => ({}), over: t => { const sobe = vai(A.tiao + 0.15, A.tiao + 0.6, t), ri = vai(A.sessenta - 0.1, A.sessenta + 0.4, t);
        const s = 0.8, x = 545, y = 1180;
        return tiao(t, x, y, s, { prop: macarico(), pose: { ...P('idle', t, 0, { head: lerp(9, -3, sobe) }), ...RIG.arm('R', 150, -90), ...RIG.arm('L', lerp(-95, -60, ri), lerp(-440, -30, ri)) }, face: { look: [0, lerp(0.5, 0, sobe)], turn: lerp(-0.25, 0.05, sobe), smile: 0.45 * ri, brow: 'neutral' } }) + mascara(x, y, s, 1 - sobe); }, labels: [[A.tiao, 'TIÃO · 61 ANOS']] },
    { id: 'solda', t0: T4, set: 'oficina', dis: 0.45, cam: t => camKeys([[T4, 610, 950, 1.25], [A.aco, 620, 900, 1.48], [A.janelas + 0.1, 580, 910, 1.3], [T5 + 0.4, 575, 915, 1.27]], t), o: () => ({ quadro: false, luz: 0.6 }),
      over: t => { const nb = clamp((t - A.soldava) / (A.janelas - A.soldava)) * 6, i = Math.min(5, Math.floor(nb)), px = 535 + i * 82, py = 720 + (i % 2) * 330;
        let w = obj('M430,640 H1100 V1140 H430 Z', '#e9ecef', '#a3abb5', 18) + R(484, 694, 560, 392, '#22364c', 8, 26) + F('M520,1086 L680,694 H730 L570,1086 Z', '#cfe6ff', 0, 'opacity=".14"') + F('M430,1140 H1100 V1200 H430 Z', '#2f6fd0', 7);
        for (let k = 0; k < 6; k++) { const q = clamp(nb - k + 0.25); if (q <= 0) continue; const x = 535 + k * 82; w += S(`M${x},694 v${392 * q}`, INK, 30) + S(`M${x},694 v${392 * q}`, '#8a909c', 17); }
        const h = vai(A.grade, A.aco + 0.2, t); w += S(`M484,810 h${560 * h} M484,970 h${560 * h}`, INK, 30) + S(`M484,810 h${560 * h} M484,970 h${560 * h}`, '#8a909c', 17);
        const tx = 535 + clamp(nb / 6) * 410, ty = 810 + 160 * vai(A.aco, A.aco + 0.45, t);
        const x = 330, y = 1235, s = 0.82, hx = (tx - 92 - x) / s, hy = (ty + 8 - y) / s;
        return w + tiao(t, x, y, s, { light: LS, prop: macarico(), pose: { ...P('idle', t, 0, { torso: 7, head: 8 }), ...RIG.arm('R', hx, hy), ...RIG.arm('L', -70, -60) }, face: { turn: 0.55, look: [0.8, 0] } }) + mascara(x + 14, y, s, 1) + faiscas(t, tx, ty, vai(A.soldava - 0.12, A.soldava, t), 34, 250); }, labels: [[A.grade, 'GRADE DE AÇO']] },
    { id: 'trilho', t0: T5, set: 'patio', dis: 0.45, cam: t => camKeys([[T5, 540, 1150, 1.18], [A.trilho, 540, 1180, 1.14], [A.frente, 540, 1090, 1.08], [T6 + 0.45, 540, 1075, 1.04]], t), o: () => ({ ...dia, fila: true }),
      over: t => { const k = vai(A.parachoque, A.trem + 0.05, t), bate = t > A.trem + 0.05 ? Math.sin((t - A.trem) * 45) * 8 * Math.exp(-(t - A.trem - 0.05) * 7) : 0;
        let s = window.GAR.frente(t, 540, 1420, 0.98, { led: 'GARAGEM', id: '2203', placa: 'SCG 2203', braco: false });
        const ty = lerp(1060, 1318, k) + bate;
        s += S(`M360,300 L300,${ty - 40} M720,300 L780,${ty - 40}`, INK, 12) + S(`M360,300 L300,${ty - 40} M720,300 L780,${ty - 40}`, '#8a909c', 5) + trilho(540, ty, 700);
        if (t > A.trem + 0.05) s += faiscas(t, 830, 1320, clamp(1 - (t - A.trem - 0.8) * 2), 16, 130);
        const bate2 = Math.max(0, Math.sin(t * 9));
        s += tiao(t, 195, 1320, 0.62, { light: LM, pose: { ...P('idle', t, 0, { torso: 5 }), ...RIG.arm('R', lerp(200, 225, k), lerp(-330, -150, k)), ...RIG.arm('L', -90, -20) }, face: { turn: 0.5, look: [0.7, -0.3 + 0.6 * k], smile: 0.4 * vai(A.trem, A.frente, t), mouth: 0.1 * bate2 } });
        s += bento(t, 895, 1320, 0.62, { light: LM2, pose: mix(P('idle', t, 1), P('idle', t, 1, { ...RIG.arm('L', -40, -190), front: 1, head: -6 }), vai(A.trem, A.frente + 0.1, t)), face: { turn: -0.5, look: [-0.7, 0.3], brow: 'worry', wide: 0.4 * vai(A.trilho, A.trem, t), mouth: 0.25 * vai(A.trem, A.frente, t) } });
        return s; }, labels: [[A.trilho, 'TRILHO DE TREM']] },
    { id: 'caminho', t0: T6, set: 'mapa', dis: 0.55, still: true, cam: t => camKeys([[T6, 420, 640, 1.5], [A.caminho, 500, 720, 1.3], [A.preto, 640, 900, 1.45], [T7 + 0.45, 660, 940, 1.6]], t), o: t => ({ k: clamp((t - A.viu) / (A.preto + 0.35 - A.viu)) }), labels: [[A.ouro, '98 KM']] },
    { id: 'pede', t0: T7, set: 'patio', dis: 0.5, cam: t => camKeys([[T7, 540, 1010, 1.18], [A.blindado, 540, 980, 1.26], [A.quatrocentos + 0.3, 510, 950, 1.38], [A.buscar, 500, 960, 1.45], [A.filha + 0.1, 455, 975, 1.95], [T8 + 0.4, 460, 975, 2.02]], t), o: () => ({ ...dia }),
      over: t => { const pede = vai(A.pediu - 0.05, A.pediu + 0.35, t), pega = vai(A.buscar - 0.2, A.filha - 0.05, t);
        const pm = mix(P('idle', t, 0), P('idle', t, 0, { ...RIG.arm('L', -200, -190), ...RIG.arm('R', 190, -200), head: -3, torso: 4 }), pede);
        const pose = mix(pm, P('idle', t, 0, { ...RIG.arm('L', -70, -20), ...RIG.arm('R', 215, -235), head: 9, front: 0 }), pega);
        return window.GAR.frente(t, 560, 1270, 0.62, { led: 'GARAGEM', id: '2203', braco: false, blindado: true }) +
          valter(t, 765, 1250, 0.72, { propL: prancheta(), pose: { ...P('idle', t, 1.4, { head: -4 }), ...RIG.arm('L', -60, -110), ...RIG.arm('R', 40, -40) }, face: { turn: -0.5, look: [-0.8, 0.1] } }) +
          bento(t, 330, 1255, 0.76, { light: LM, pose, face: { turn: lerp(0.45, 0.15, pega), look: [lerp(0.8, 0.5, pega), lerp(-0.05, 0.6, pega)], brow: pega > 0.5 ? 'sad' : 'worry', mouth: fala(t, A.pediu, A.filha + 0.6) } }) +
          foto(t, 535, 992, 0.62, clamp((t - A.filha + 0.28) / 0.3)); }, labels: [[A.blindado, 'BLINDADO'], [A.quatrocentos, '400 LITROS']] },
    { id: 'valter', t0: T8, set: 'patio', dis: 0.45, cam: t => camKeys([[T8, 540, 1080, 1.05], [A.respondeu, 530, 1050, 1.12], [A.mundo, 540, 1080, 1.04], [A.patrimonio + 0.2, 500, 1010, 1.34], [T9 + 0.4, 490, 995, 1.42]], t), o: () => ({ ...dia, gente: 17 }),
      over: t => { const ap = vai(A.patrimonio - 0.3, A.patrimonio + 0.15, t), bate = Math.sin(vai(A.empresa - 0.15, A.empresa + 0.25, t) * Math.PI);
        return valter(t, 355, 1270, 0.82, { propL: prancheta(), pose: { ...P('idle', t, 1.4, { torso: -2, head: -3 + 6 * bate }), ...RIG.arm('L', -50, -120), ...RIG.arm('R', lerp(100, 150, ap) + 10 * bate, lerp(-40, -330, ap) + 34 * bate) }, face: { turn: lerp(0.45, 0.05, ap), look: [lerp(0.8, 0, ap), 0], mouth: fala(t, A.respondeu, A.empresa + 0.6), smile: -0.3 } }) +
          bento(t, 785, 1340, 0.74, { light: LM2, pose: mix(P('idle', t, 0), P('slump', t, 0, { torso: 3, head: 13, headY: 9 }), vai(A.patrimonio, A.empresa, t)), face: { turn: -0.55, look: [-0.8, lerp(-0.1, 0.5, vai(A.empresa, A.empresa + 0.4, t))], brow: 'worry', mouth: 0.1, smile: -0.4 } }); } },
    { id: 'nenhum', t0: T9, set: 'patio', dis: 0.45, cam: t => camKeys([[T9, 650, 880, 1.6], [A.vivo, 660, 860, 1.85], [A.nenhum, 600, 920, 1.45], [A.patio - 0.1, 500, 990, 1.3], [T10 + 0.4, 480, 1000, 1.36]], t), o: () => ({ ...dia, vista: 'portao', portao: 0 }),
      over: t => { const k = clamp((t - A.nenhum + 0.05) / 0.55), passa = vai(A.nenhum - 0.3, A.nenhum + 0.2, t);
        const corr = k <= 0.08 ? '' : S(`M302,975 q${150 * clamp(k * 1.6)},${60 * clamp(k * 1.6)} ${298 * clamp(k * 1.6)},${28}`, INK, 36) + S(`M302,975 q${150 * clamp(k * 1.6)},${60 * clamp(k * 1.6)} ${298 * clamp(k * 1.6)},28`, '#c3cad4', 20, 'stroke-dasharray="26 10"') + S(`M898,975 q${-150 * clamp(k * 1.6)},${60 * clamp(k * 1.6)} ${-298 * clamp(k * 1.6)},28`, INK, 36) + S(`M898,975 q${-150 * clamp(k * 1.6)},${60 * clamp(k * 1.6)} ${-298 * clamp(k * 1.6)},28`, '#c3cad4', 20, 'stroke-dasharray="26 10"') + (k > 0.6 ? window.PATIO.cadeado(600, 1012, 2.3 * (1 + 0.3 * (1 - clamp((k - 0.6) / 0.4)))) : '');
        return corr + valter(t, lerp(720, 778, passa), 1215, 0.74, { pose: { ...P('idle', t, 1.4, { head: -2 }), ...RIG.arm('L', lerp(-20, -80, passa), lerp(-150, -30, passa)), ...RIG.arm('R', 75, -40), front: 1 - passa }, face: { turn: lerp(0, -0.3, passa), look: [lerp(0, -0.5, passa), 0], mouth: fala(t, A.enquanto2, A.patio + 0.6), wide: 0.15 * vai(A.vivo - 0.1, A.vivo + 0.2, t) } }); } },
    { id: 'chamou', t0: T10, set: 'patio', dis: 0.75, cam: t => camKeys([[T10, 140, 940, 1.35], [A.chamou, 30, 975, 1.8], [A.galpao + 0.2, -20, 985, 2.05], [T11 + 0.4, -45, 990, 2.2]], t), o: t => ({ galpao: 1, solda: 1 - vai(A.chamou - 0.3, A.chamou + 0.2, t), onibus: false, texto: false, semPoste: true }),
      over: t => { const ac = Math.sin((t - A.chamou) * 9) * vai(A.chamou - 0.15, A.chamou + 0.1, t) * (1 - vai(A.galpao + 0.1, A.galpao + 0.4, t)), k = vai(A.chamou, T11 + 0.3, t), andando = t > A.chamou && t < T11 + 0.3;
        const passo = (Math.sin(t * 7) + 1) / 2;
        return tiao(t, -105, 1040, 0.4, { light: { dir: [-0.8, -0.3], rim: '#ffcf7a', rimW: 14 }, pose: { ...P('idle', t, 0), ...RIG.arm('R', 215 + ac * 45, -330 + ac * 70), ...RIG.arm('L', -80, -30) }, face: { turn: 0.5, look: [0.8, 0] } }) +
          bento(t, lerp(230, 85, k), 1075, 0.42, { flip: true, light: LN, pose: andando ? { ...mix(POSES.walkA, POSES.walkB, passo), head: 3 } : P('idle', t, 0), face: { turn: 0.6, look: [0.8, 0], brow: 'worry' } }); }, labels: [[A.naquela, 'NAQUELA NOITE']] },
    { id: 'revela', t0: T11, set: 'oficina', dis: 0.45, cam: t => camKeys([[T11, 540, 1070, 1.14], [A.mil, 540, 1065, 1.06], [A.grade2, 550, 1055, 1.22], [A.janelas2 + 0.2, 575, 1045, 1.34], [T12 + 0.45, 580, 1045, 1.37]], t), o: t => ({ noite: true, quadro: false, luz: 0.15 + 0.85 * vai(A.mil - 0.18, A.mil - 0.02, t) }),
      over: t => { const acende = vai(A.mil - 0.18, A.mil - 0.02, t), brilho = clamp((t - A.grade2) / 0.9);
        let s = window.PATIO.lado(t, 570, 1340, 0.95, { grade: true, gente: false, lit: 0.55 }) + `<rect x="-900" y="-900" width="2900" height="3900" fill="#0a0816" opacity="${(0.72 * (1 - acende)).toFixed(2)}"/>`;
        if (brilho > 0 && brilho < 1) { const gx = lerp(100, 920, brilho), gy = 1000; s += `<g transform="translate(${gx},${gy}) rotate(${brilho * 90}) scale(${Math.sin(brilho * Math.PI)})"><path d="M0,-70 L12,-12 L70,0 L12,12 L0,70 L-12,12 L-70,0 L-12,-12 Z" fill="#fff"/></g>`; }
        s += tiao(t, 245, 1300, 0.56, { light: LN, pose: { ...P('idle', t, 0), ...RIG.arm('R', lerp(120, 230, vai(A.mostrou, A.mil, t)), lerp(-60, -300, vai(A.mostrou, A.mil, t))), ...RIG.arm('L', -90, -20) }, face: { turn: 0.5, look: [0.8, -0.1], smile: 0.4 * vai(A.grade2, A.janelas2, t) } });
        s += bento(t, 925, 1500, 0.62, { light: LS, pose: mix(P('idle', t, 1), P('idle', t, 1, { head: -9, torso: -3, ...RIG.arm('R', 40, -200), front: 0 }), vai(A.mil, A.grade2, t)), face: { turn: -0.55, look: [-0.8, -0.2], brow: 'worry', wide: 0.6 * vai(A.mil, A.grade2, t), mouth: 0.3 * vai(A.grade2 - 0.2, A.grade2, t) } });
        return s; }, labels: [[A.mil, '1040']] },
    { id: 'pergunta', t0: T12, set: 'onibus', dis: 0.5, still: true, cam: t => camKeys([[T12, 705, 1215, 1.42], [A.escondido, 728, 1250, 1.56], [A.end + 0.9, 738, 1262, 1.62]], t),
      o: t => ({ moving: false, lights: 0.4, flicker: false, noPoles: true, catraca: false, led: 'ÚLTIMA LINHA', bento: { light: LN, pose: P('idle', t, 0, { uaL: 30, faL: -60, uaR: -30, faR: 60, head: 2 * Math.sin((t - T12) * 2) }), face: { look: [0, 0], turn: lerp(0.3, 0, vai(T12, A.pergunta + 0.3, t)), brow: t > A.escondido - 0.1 ? 'angry' : 'worry', wide: 0.15, mouth: speaking(t), blink: blinkAt(t) } },
        pax: { zelia: { hide: true }, kaua: { hide: true }, nina: { hide: true }, marta: { hide: true } } }) },
  ];
  EP.thumb = { shot: 'nenhum', t: A.patio, cam: { x: 660, y: 950, z: 1.55, r: 0 }, l1: 'NENHUM ÔNIBUS', l2: 'SAI DAQUI' };
}
