// ÚLTIMA LINHA — EP. 11 "Três riscos". Abre onde o 10 parou (braço do Kauã com três riscos retos) → 40 minutos de vigia → a Marta explica → o ar solta → Válter abre o 1040 → crachás.
// Continuidade: risco descoberto às 22:15, 40 min de vigia → relógio em 22:55. Arranhão = três retas paralelas, NUNCA arco de dentes.
EP.n = '11';
keywords(['kaua', 'jurou', 'arranhado', 'escova', 'quarenta', 'ninguem', 'olhos', 'marta', 'temperatura', 'batimentos', 'mordida', 'dente', 'corte', 'reto', 'plastico', 'hora', 'fome', 'bateria', 'ar', 'valter', 'portas', 'cracha', 'funcao', 'caneta', 'bento', 'lavar', 'onibus', 'regras', 'seguro']);

function anchors() {
  A.kaua = Wt('kaua'); A.jurou = Wt('jurou'); A.arranhado = Wt('arranhado'); A.na = Wt('na'); A.escova = Wt('escova'); A.lava = Wt('lava-jato'); A.quarenta = Wt('quarenta'); A.ninguem = Wt('ninguem'); A.onibus = Wt('onibus'); A.tirou = Wt('tirou'); A.olhos = Wt('olhos');
  A.marta = Wt('marta'); A.mediu = Wt('mediu'); A.temperatura = Wt('temperatura'); A.cada = Wt('cada'); A.cinco = Wt('cinco'); A.contou = Wt('contou'); A.batimentos = Wt('batimentos'); A.explicou = Wt('explicou'); A.baixinho = Wt('baixinho'); A.mordida = Wt('mordida'); A.dente = Wt('dente'); A.aquilo = Wt('aquilo'); A.corte = Wt('corte'); A.reto = Wt('reto'); A.plastico = Wt('plastico');
  A.quando = Wt('quando'); A.relogio = Wt('relogio'); A.hora = Wt('hora'); A.passou = Wt('passou'); A.continuava = Wt('continuava'); A.fome = Wt('fome'); A.reclamando = Wt('reclamando'); A.bateria = Wt('bateria'); A.celular = Wt('celular'); A.grupo = Wt('grupo'); A.soltou = Wt('soltou'); A.tempo = Wt('tempo');
  A.valter = Wt('valter'); A.abriu = Wt('abriu'); A.portas = Wt('portas'); A.entregou = Wt('entregou'); A.cracha = Wt('cracha'); A.funcao = Wt('funcao'); A.escrita = Wt('escrita'); A.caneta = Wt('caneta'); A.cracha2 = Wt('cracha', 1, A.caneta); A.bento = Wt('bento', 1, A.caneta); A.escrito = Wt('escrito'); A.lavar = Wt('lavar'); A.onibus2 = Wt('onibus', 1, A.lavar);
  A.pergunta = Wt('voce', 1, A.onibus2); A.aceitaria = Wt('aceitaria'); A.regras = Wt('regras'); A.seguro = Wt('seguro'); A.end = WORDS[WORDS.length - 1][2];
}

// boca mexendo nas palavras entre a e b
const fala = (t, a, b) => { for (const w of WORDS) { if (w[1] < a - 0.01 || w[2] > b + 0.01) continue; if (t >= w[1] && t <= w[2]) { const d = w[2] - w[1]; return 0.2 + 0.65 * Math.abs(Math.sin((t - w[1]) / Math.max(0.08, d) * Math.PI * Math.max(1, Math.round(d / 0.15)))); } } return 0; };
const PARADO = { moving: false, lights: 0.7, flicker: false, noPoles: true, catraca: false, led: 'QUARENTENA' };
const TODOS = { zelia: { hide: true }, kaua: { hide: true }, nina: { hide: true }, marta: { hide: true } };
// fundo: o interior do ônibus vazio, escurecido
const fundoBus = (t, c, k = 0.45) => SETS.onibus.draw(t, c, { ...PARADO, pax: TODOS }) + `<rect x="-900" y="-700" width="2900" height="3600" fill="#0a1024" opacity="${k}"/>`;
const riscos3 = (S, x, y, dx, dy, gap, q = 1, w = 1) => [0, 1, 2].map(i => { const k = clamp(q * 3 - i); if (k <= 0) return ''; const d = `M${x + i * gap * 0.3},${y + i * gap} l${dx * k},${dy * k}`; return S(d, '#e8706a', 17 * w, 'opacity=".45"') + S(d, '#c0242c', 9 * w) + S(d, '#ff9a8a', 2.5 * w); }).join('');

// ---------- o braço do Kauã (mesmo desenho do fim do ep. 10) ----------
SETS.pulso = { ref: { x: 540, y: 960 }, grade: '#0e2a2e', draw: (t, c, o) => {
  const { R, S, G, Q, DEFS, glow } = window.CID, g = o.regua || 0, K = CAST.kaua, M = CAST.marta;
  let s = DEFS + R(-900, -900, 2900, 3900, '#141c2c', 0) + R(60, 260, 960, 620, '#1e2c44', 8, 30) + glow(540, 420, 520, 'wh', 0.16, 320) + S('M540,260 V880', '#0c1220', 14) + [180, 420, 760, 940].map((x, i) => `<circle cx="${x}" cy="${330 + (i % 2) * 40}" r="${30 + i * 4}" fill="#ffd98a" opacity=".16"/>`).join('');
  const PM = { ...POSES.idle, ...RIG.arm('R', 198, -21) }, rad = Math.PI / 180, u = PM.uaR * rad, v = u + PM.faR * rad, bx = 92 - Math.sin(u) * 146 - Math.sin(v) * 150, by = -270 + Math.cos(u) * 146 + Math.cos(v) * 150;
  const mx0 = 245 + 0.9 * (bx * Math.cos(6 * rad) - by * Math.sin(6 * rad)), my0 = 1085 + 0.9 * (bx * Math.sin(6 * rad) + by * Math.cos(6 * rad));
  s += drawChar({ who: 'marta', pose: { ...PM, torso: 6, head: 10 + Math.sin(t * 1.4) * 2 }, face: { brow: 'worry', look: [0.7, 0.7], turn: 0.3, mouth: o.falaM || 0, blink: blinkAt(t, 0.4) }, light: LFLUO, x: 245, y: 1085, scale: 0.9, legs: false, t });
  s += drawChar({ who: 'kaua', pose: { ...POSES.idle, torso: -5, head: -6 + Math.sin(t * 6.5) * (o.nervoso || 0) * 4 }, face: { brow: 'worry', wide: 0.3, look: [-0.6, 0.5], turn: -0.35, mouth: o.falaK || 0.1, smile: -0.4, sweat: 0.5, blink: blinkAt(t, 1.3) }, light: LFLUO, x: 845, y: 1095, scale: 0.88, legs: false, t });
  let a = '';
  a += obj('M250,-78 C420,-106 640,-118 800,-108 L800,108 C640,118 420,100 250,70 Z', K.skin[0], K.skin[1], 30);
  a += obj('M262,-72 C200,-96 120,-92 60,-66 Q20,-46 40,-30 L96,-42 Q40,-10 46,8 Q62,24 130,-4 Q70,34 90,48 Q112,56 170,24 Q130,62 154,70 Q196,74 262,62 Z', K.skin[0], K.skin[1], 18) + S('M110,-44 L190,-52 M128,-4 L200,-20 M164,30 L214,14', K.skin[1], 7);
  a += riscos3(S, 446, -62, 196, 30, 46);
  // guias retas tracejadas: corte reto, paralelo (não é arco)
  if (g > 0) a += [0, 1, 2].map(i => { const q = clamp(g * 2 - i * 0.35); return q > 0 ? S(`M${420 + i * 14},${-66 + i * 46} l${250 * q},${38.3 * q}`, '#fff', 5, 'stroke-dasharray="16 12" opacity=".95"') : ''; }).join('');
  a += obj('M690,-124 C780,-150 900,-160 1200,-170 V180 C900,170 780,144 690,122 Q666,0 690,-124 Z', K.top[0], K.top[1], 32) + obj('M660,-128 H724 Q702,0 724,126 H660 Q636,0 660,-128 Z', K.top[1], K.topIn, 10) + S('M770,-90 q60,40 40,100 M880,-130 q-30,80 20,170', K.top[1], 9);
  s += G(150, 1050, 1, a, 6);
  const cap = (x, y0, y1, w) => `M${x - w},${y0} V${y1} Q${x - w},${y1 - w * 1.3} ${x},${y1 - w * 1.3} Q${x + w},${y1 - w * 1.3} ${x + w},${y1} V${y0} Z`;
  let h = obj('M-80,70 Q0,40 92,64 Q104,130 50,160 Q-30,176 -74,140 Z', M.skin[0], M.skin[1], 12);
  h += [[-58, -52], [-18, -74], [22, -70], [62, -44]].map(([x, top]) => obj(cap(x, 92, top, 19), M.skin[0], M.skin[1], 8) + S(`M${x - 10},${top + 34} h20`, M.skin[1], 4)).join('');
  s += G(mx0, my0 - 25, 1, h, -4);
  return s; } };

// ---------- quatro pares de olhos, todos no Kauã ----------
SETS.olhos = { ref: { x: 540, y: 960 }, grade: '#0e2a2e', draw: (t, c, o) => {
  const { R, S, DEFS } = window.CID, k = o.k || [1, 1, 1, 1];
  let s = DEFS + R(-900, -900, 2900, 3900, '#07090f', 0);
  [['bento', 1, 0.2], ['zelia', 1, -0.1], ['marta', 1, 0.15], ['nina', -1, 0.1]].forEach(([who, dir, ly], i) => {
    const y0 = 330 + i * 225, h = 212, q = clamp(k[i]);
    if (q <= 0) return;
    const sc = 1.75, x = 540 + (1 - q) * 240 * (i % 2 ? 1 : -1);
    s += `<clipPath id="cOl${i}"><rect x="60" y="${y0}" width="960" height="${h}" rx="10"/></clipPath><g clip-path="url(#cOl${i})" opacity="${q}">` + R(60, y0, 960, h, ['#1c2b44', '#2a2140', '#16323a', '#31203a'][i], 0)
      + drawChar({ who, pose: { ...POSES.idle, head: Math.sin(t * 0.8 + i) * 1.5 }, face: { brow: i === 1 ? 'angry' : 'worry', look: [0.8 * dir * sstep(0, 0.35, t - o.t0 - i * 0.12), ly], turn: 0.18 * dir, blink: blinkAt(t, i * 0.9 + 0.4) }, light: { dir: [dir * 0.8, -0.5], rim: '#a8fff0', rimW: 8 }, x, y: y0 + h / 2 + 408 * sc, scale: sc, legs: false, t }) + `</g>`;
    s += `<rect x="60" y="${y0}" width="960" height="${h}" rx="10" fill="none" stroke="${INK}" stroke-width="10"/>`;
  });
  return s; } };

// ---------- Marta mede a temperatura e conta os batimentos ----------
SETS.consulta = { ref: { x: 540, y: 960 }, grade: '#0e2a2e', draw: (t, c, o) => {
  const { R, S, G, T, Q } = window.CID, p = o.pulso || 0, M = CAST.marta;
  let s = fundoBus(t, c);
  const MX = 330, KX = 770, Y = 1450, sc = 0.95;
  const loc = (cx, x, y) => [(x - cx) / sc, (y - Y) / sc];
  const hm = [lerp(560, 512, p), lerp(1040, 1225, p)];
  const hk = [lerp(880, 545, p), lerp(1350, 1215, p)];
  s += drawChar({ who: 'kaua', pose: { ...POSES.idle, torso: -3, head: -3 + Math.sin(t * 7) * 1.5, ...RIG.arm('L', ...loc(KX, ...hk)) }, face: { brow: 'worry', wide: 0.35, look: [-0.7, lerp(-0.1, 0.7, p)], turn: -0.35, mouth: 0.08, smile: -0.4, sweat: 0.7, blink: blinkAt(t, 1.3) }, light: LFLUO, x: KX, y: Y, scale: sc, legs: false, t });
  s += drawChar({ who: 'marta', pose: { ...POSES.idle, torso: 4, head: lerp(3, 14, p) + Math.sin(t * 1.3), ...RIG.arm('R', ...loc(MX, ...hm)) }, face: { brow: 'neutral', look: [0.8, lerp(0, 0.8, p)], turn: 0.35, mouth: 0, blink: blinkAt(t, 0.4) }, light: LFLUO, x: MX, y: Y, scale: sc, legs: false, t });
  // termômetro de testa na mão dela
  if (p < 0.5) s += `<g opacity="${Q(1 - p * 2)}">` + G(hm[0], hm[1], 1, obj(rect(-20, -34, 118, 52, 18), '#eef2f4', '#b9c2c8', 8) + obj(rect(-12, 4, 36, 86, 12), '#eef2f4', '#b9c2c8', 8) + R(14, -24, 46, 28, '#123d26', 4, 5) + `<circle cx="102" cy="-8" r="13" fill="#ff5a3a" stroke="${INK}" stroke-width="5"/>` + S('M118,-8 H150', '#ff8a6a', 6, 'stroke-dasharray="8 8" opacity=".8"'), -6) + '</g>';
  else s += G(hm[0] + 22, hm[1] + 8, 1, [0, 1].map(i => obj(rect(-6, -34 + i * 36, 78, 28, 14), M.skin[0], M.skin[1], 6)).join(''), -8);
  // cartão: temperatura (leituras a cada 5 min) → batimentos
  if (p < 0.5) { const q = (o.lido || 0) * 3;
    let v = obj(rect(-290, -150, 580, 300, 26), '#10202c', '#0a141c', 10) + T(0, -102, 'TEMPERATURA', 38, '#9fdcff', 'letter-spacing="6"');
    [['22:20', '36,6°'], ['22:25', '36,7°'], ['22:30', '36,6°']].forEach(([h, g], i) => { const k = clamp(q - i); if (k > 0) v += `<g opacity="${Q(k)}">` + T(-120, -30 + i * 68, h, 46, '#cfe4ff') + T(120, -30 + i * 68, g, 56, '#5dff9a') + '</g>'; });
    s += `<g opacity="${Q(1 - p * 2)}">` + G(540, 640, 1, v, -2) + '</g>'; }
  else { const n = Math.round(lerp(96, 88, clamp(o.conta || 0))), bt = Math.pow(Math.max(0, Math.sin(t * Math.PI * 2 * 1.5)), 8);
    let d = 'M-260,40'; for (let i = 0; i < 4; i++) { const x = -260 + i * 130 - ((t * 190) % 130) + 130; d += ` L${Q(x - 60)},40 l16,-22 l14,50 l18,-96 l16,68`; }
    let v = obj(rect(-290, -150, 580, 300, 26), '#1a1018', '#10090f', 10) + T(-70, -86, 'BATIMENTOS', 38, '#ff9a9a', 'letter-spacing="6"') + G(195, -100, 1 + 0.25 * bt, '<path d="M0,24 C-52,-8 -30,-48 0,-20 C30,-48 52,-8 0,24 Z" fill="#ff4a5a"/>') + `<clipPath id="cEcg"><rect x="-260" y="-64" width="520" height="140"/></clipPath><g clip-path="url(#cEcg)">${S(d, '#ff6a6a', 8)}</g>` + T(0, 128, n + ' BPM', 58, '#fff');
    s += `<g opacity="${Q((p - 0.5) * 2)}">` + G(540, 700, 1, v, 2) + '</g>'; }
  return s; } };

// ---------- a explicação: marca de dente (arco) × o que está no braço (reta) ----------
SETS.explica = { ref: { x: 540, y: 960 }, grade: '#0e2a2e', draw: (t, c, o) => {
  const { R, S, G, T, Q } = window.CID, k = o.k || 0, M = CAST.marta;
  let s = fundoBus(t, c, 0.55);
  const sc = 1.12, X = 330, Y = 1400, hand = [735, 1215];
  s += drawChar({ who: 'marta', pose: { ...POSES.idle, torso: 5 + Math.sin(t * 1.4), head: 6 + Math.sin(t * 2.1) * 2.5, ...RIG.arm('R', (hand[0] - X) / sc, (hand[1] - Y) / sc), ...RIG.arm('L', -70, -90) }, face: { brow: 'neutral', look: [0.6, 0.15], turn: 0.3, mouth: fala(t, A.explicou, A.dente + 0.6) * 0.55, blink: blinkAt(t, 0.4) }, light: LFLUO, x: X, y: Y, scale: sc, legs: false, t });
  // cartão que ela segura
  let v = obj(rect(-215, -250, 430, 500, 20), '#f4efe0', '#cfc6ac', 12) + T(0, -176, 'MORDIDA', 56, '#22304a', 'letter-spacing="3"');
  for (let i = 0; i < 16; i++) { const q = clamp(k * 18 - i); if (q <= 0) continue; const top = i < 8, j = i % 8, a = (top ? Math.PI : 0) + (j + 0.5) / 8 * Math.PI, x = Math.cos(a) * 128, y = (top ? 0 : 36) + Math.sin(a) * 100;
    v += G(x, y, q * (1 + 0.3 * (1 - q)), R(-13, -18, 26, 36, '#8a3a4a', 4, 11), Math.atan2(Math.cos(a) * 128 * 0.6, -Math.sin(a) * 100) * 180 / Math.PI); }
  v += `<g opacity="${Q(sstep(0.7, 1, k))}">` + T(0, 204, 'EM ARCO', 44, '#8a3a4a', 'letter-spacing="4"') + '</g>';
  s += G(785, 900, pop(A.mordida - 0.25, t), v, 3 + Math.sin(t * 1.1));
  s += G(hand[0] - 8, hand[1] - 66, 1, [0, 1, 2].map(i => obj(rect(-22 + i * 26, -18, 24, 66, 12), M.skin[0], M.skin[1], 6)).join(''), -6);
  return s; } };

// ---------- crachás com função escrita a caneta ----------
const cracha = (nome, func, q, cor = '#3f6fa8') => { const { R, T, S, G } = window.CID, id = 'cCr' + nome + Math.round(q * 1000);
  let s = obj(rect(-205, -125, 410, 250, 22), '#f7f3e8', '#d6ceb4', 14) + R(-205, -125, 410, 62, cor, 6, 20) + T(0, -82, 'GARAGEM SÃO GABRIEL', 28, '#fff', 'letter-spacing="2"') + R(-42, -148, 84, 34, '#b9c0cc', 5, 10) + T(0, -10, nome, 52, '#1d2a3a') + S('M-170,82 H170', '#b9b19a', 4);
  if (q > 0 && func) s += `<clipPath id="${id}"><rect x="-200" y="10" width="${400 * q}" height="100"/></clipPath><g clip-path="url(#${id})"><text x="0" y="68" text-anchor="middle" font-family="M9" font-size="${func.length > 10 ? 44 : 50}" fill="#1f46c0" transform="rotate(-2 0 60)">${func}</text></g>`;
  if (q > 0 && q < 1) s += G(-180 + 360 * q, 50 + Math.sin(q * 60) * 10, 1, obj('M0,0 L14,-30 L96,-128 L122,-106 L36,-16 Z', '#2f6fd0', '#1d3c70', 8), 0);
  return s; };
SETS.crachas = { ref: { x: 540, y: 960 }, grade: '#2a2014', draw: (t, c, o) => {
  const { R, S, G, T, Q, DEFS, glow } = window.CID;
  let s = DEFS + R(-900, -900, 2900, 3900, '#4a3424', 0) + S([...Array(16)].map((_, i) => `M-600,${-200 + i * 170} q600,${30 - (i % 3) * 30} 1100,0 t1200,10`).join(' '), '#5c432f', 9) + glow(360, 420, 800, 'am', 0.5, 640);
  [['MARTA', 'ENFERMARIA', 305, 420, -4], ['ZÉLIA', 'COZINHA', 775, 440, 3], ['KAUÃ', 'ENTREGAS', 295, 700, 3], ['NINA', 'SOM', 780, 715, -3]].forEach(([n, f, x, y, r], i) => {
    const e = o.entra[i]; if (e <= 0) return; const p = easeOut(e);
    s += G(x, y + (1 - p) * 420, 1, cracha(n, f, o.escreve[i]), r + (1 - p) * 14); });
  // o do Bento chega virado pra baixo
  const b = easeOut(o.entra[4]);
  if (o.entra[4] > 0) s += G(540, 975 + (1 - b) * 420, 1, obj(rect(-205, -125, 410, 250, 22), '#d6ceb4', '#aca48c', 14) + R(-42, -148, 84, 34, '#b9c0cc', 5, 10) + T(0, 24, 'BENTO', 56, '#6a6250'), -2);
  // mão do Válter distribuindo
  const sk = CAST.valter.skin, m = o.mao;
  s += G(m.x, m.y, 1, obj('M40,60 L360,430 L190,540 L-40,130 Z', '#c3d3e2', '#8fa3b6', 18) + obj('M-70,-30 Q-90,40 -40,100 Q30,150 90,90 Q120,40 70,-10 L20,-20 Q10,-90 -20,-92 Q-46,-90 -36,-30 Z', sk[0], sk[1], 10) + S('M-30,36 q40,20 92,-10 M-24,66 q36,18 82,-14', sk[1], 6));
  return s; } };

function buildShots() {
  const { S, G, R, T, Q, glow, DEFS } = window.CID;
  const vai = (a, b, t) => sstep(a, b, t);
  const P = (nome, t, f = 0, x = {}) => { const p = POSES[nome]; return { ...p, torso: p.torso + Math.sin(t * 1.5 + f) * 1.2, head: p.head + Math.sin(t * 0.9 + f) * 2.4, ...x }; };
  const LH = { dir: [0.5, -0.85], rim: '#eafaff', rimW: 8 }, LA = { dir: [-0.7, -0.5], rim: '#ffcf7a', rimW: 9 };
  const vol = { uaL: 30, faL: -60, uaR: -30, faR: 60 };
  const RK = ONIBUS.rosto('kaua');
  const bafoForte = (x, y, s, k) => k <= 0 || k >= 1 ? '' : [...Array(5)].map((_, i) => { const q = clamp(k * 1.3 - i * 0.06); return q > 0 && q < 1 ? `<circle cx="${Q(x + (i - 2) * 34 * s * q)}" cy="${Q(y + (30 + 90 * q + (i % 2) * 26) * s)}" r="${Q((18 + 56 * q) * s)}" fill="#eaf6ff" opacity="${Q(0.42 * Math.sin(q * Math.PI))}"/>` : ''; }).join('');
  const pastel = (t, x, y, s, o = {}) => window.PASTEL ? PASTEL.draw({ x, y, scale: s, pose: 'sentado', t, lenco: true, rabo: 0.2, ...o }) : '';

  const T2 = A.na - 0.08, T3 = A.quarenta - 0.2, T4 = A.tirou - 0.3, T5 = A.marta - 0.15, T6 = A.explicou - 0.15, T7 = A.aquilo - 0.12, T8 = A.quando - 0.1,
    T9 = A.continuava - 0.45, T10 = A.grupo - 0.35, T11 = A.valter - 0.12, T12 = A.entregou + 0.17, T13 = A.cracha2 - 0.1, T14 = A.pergunta - 0.15;

  // Kauã no banco, abraçando o braço / jurando
  const juraK = t => { const j = vai(A.jurou - 0.2, A.jurou + 0.1, t), a = P('idle', t, 2, { torso: -2 });
    return mix({ ...a, ...RIG.arm('L', 40, -120), ...RIG.arm('R', 30, -80), front: 1 }, { ...a, ...RIG.arm('L', 40, -130), ...RIG.arm('R', 205 + Math.sin(t * 17) * 9 * vai(A.jurou, A.jurou + 0.3, t), -430), front: 1 }, j); };
  const vigiado = t => ({ ...PARADO, bento: { light: LH, pose: P('idle', t, 0, { ...vol, torso: -5, head: -5 }), face: { look: [-0.85, -0.45], turn: -0.55, brow: 'worry', blink: blinkAt(t, 0.1) } },
    pax: { zelia: { pose: P('idle', t, 1.7, { torso: 7, head: 8, ...RIG.arm('L', 30, -110), ...RIG.arm('R', -30, -100), front: 1 }), face: { look: [0.85, -0.35], turn: 0.45, brow: 'angry', blink: blinkAt(t, 0.5) } },
      nina: { pose: P('idle', t, 3.3, { torso: 3, head: -6 }), face: { look: [-0.2, 0.7], turn: 0.1, brow: 'worry', mouth: 0.12, blink: blinkAt(t, 2.1) } },
      marta: { pose: P('idle', t, 0.9, { torso: 8, head: 9 }), face: { look: [0.8, 0.35], turn: 0.4, brow: 'neutral', blink: blinkAt(t, 0.9) } },
      kaua: { pose: P('hug', t, 4, { head: 4 + Math.sin(t * 8) * 2 }), face: { look: [Math.sin(t * 3.4) * 0.85, 0.2], turn: Math.sin(t * 3.4) * 0.3, brow: 'fear', wide: 0.55, smile: -0.5, sweat: 0.7, blink: blinkAt(t, 1.2) } } } });

  SHOTS = [
    // 1 — o juramento
    { id: 'jurou', t0: 0, set: 'onibus', dis: 0, still: true, cam: t => camKeys([[0, RK.x - 5, RK.y + 95, 2.7], [A.jurou + 0.1, RK.x, RK.y + 75, 2.95], [T2 + 0.4, RK.x, RK.y + 62, 3.15]], t),
      o: t => ({ ...PARADO, pax: { marta: { face: { look: [0.8, 0.3], turn: 0.4, brow: 'worry', blink: blinkAt(t, 0.9) } }, nina: { face: { look: [-0.2, 0.7], brow: 'worry', blink: blinkAt(t, 2.1) } },
        kaua: { pose: juraK(t), face: { look: [-0.45 + 0.25 * Math.sin(t * 5), 0.05], turn: -0.2, brow: 'fear', wide: 0.55, smile: -0.4, sweat: 0.7, mouth: fala(t, A.kaua, A.arranhado + 0.6), blink: blinkAt(t, 1.2) } } } }) },
    // 2 — lembrança: passando rente à escova
    { id: 'escova', t0: T2, set: 'tunel', dis: 0.45, cam: t => camKeys([[T2, 430, 900, 1.45], [A.escova, 360, 880, 1.7], [A.lava, 330, 870, 1.85], [T3 + 0.4, 340, 875, 1.92]], t),
      o: t => { const k = clamp((t - T2) / (T3 + 0.3 - T2)), bate = vai(A.escova - 0.05, A.escova + 0.2, t), x = lerp(560, 300, ease(clamp(k * 1.5)));
        return { giro: 0.7, sol: 0.55, luz: 0.8, onibus: false, gente: { kaua: { x, y: 1400, s: 0.78, pose: { ...mix(POSES.walkA, POSES.walkB, (Math.sin(t * 7) + 1) / 2), ...RIG.arm('L', lerp(-120, -230, bate), lerp(-160, -235, bate)), head: 5 }, face: { look: [lerp(0.4, -0.8, bate), 0.2], turn: lerp(0.2, -0.3, bate), brow: bate > 0.5 ? 'fear' : 'neutral', wide: 0.5 * bate, mouth: 0.35 * bate, blink: blinkAt(t, 1.2) } } } }; },
      over: t => { const bate = vai(A.escova, A.escova + 0.45, t), x = lerp(560, 300, ease(clamp(clamp((t - T2) / (T3 + 0.3 - T2)) * 1.5)));
        return `<g>${riscos3(window.CID.S, x - 160, 858, 70, 6, 20, bate, 0.8)}</g>` + `<rect x="-900" y="-700" width="2900" height="3600" fill="#ffd9a0" opacity=".13" style="mix-blend-mode:screen"/>`; },
      hud: () => `<rect x="24" y="24" width="1032" height="1872" rx="46" fill="none" stroke="#f4ead0" stroke-width="14" opacity=".5"/>`, labels: [[T2 + 0.15, 'LAVA-JATO']] },
    // 3 — quarenta minutos: o ônibus inteiro olhando
    { id: 'vigia', t0: T3, set: 'onibus', dis: 0.5, still: true, cam: t => camKeys([[T3, 540, 1185, 1.1], [A.ninguem, 560, 1170, 1.17], [T4 + 0.3, 600, 1140, 1.3]], t), o: vigiado, over: t => pastel(t, 455, 1455, 0.62, { rabo: 0 }), labels: [[A.quarenta, '40 MIN']] },
    // 4 — os olhos
    { id: 'olhos', t0: T4, set: 'olhos', dis: 0.25, cam: t => camKeys([[T4, 540, 960, 1.0], [T5 + 0.3, 540, 930, 1.06]], t), o: t => ({ t0: T4, k: [0, 1, 2, 3].map(i => vai(T4 - 0.1 + i * 0.16, T4 + 0.22 + i * 0.16, t)) }) },
    // 5 — temperatura e batimentos
    { id: 'consulta', t0: T5, set: 'consulta', dis: 0.5, cam: t => camKeys([[T5, 540, 1000, 1.06], [A.temperatura, 545, 970, 1.16], [A.contou - 0.2, 545, 970, 1.18], [A.batimentos + 0.2, 540, 1070, 1.24], [T6 + 0.4, 540, 1075, 1.3]], t),
      o: t => ({ pulso: vai(A.contou - 0.35, A.contou + 0.15, t), lido: clamp((t - A.temperatura + 0.1) / (A.cinco + 0.2 - A.temperatura)), conta: clamp((t - A.batimentos) / 1) }), labels: [[A.cada, 'A CADA 5 MIN']] },
    // 6 — explica baixinho
    { id: 'explica', t0: T6, set: 'explica', dis: 0.45, cam: t => camKeys([[T6, 440, 950, 1.3], [A.mordida - 0.2, 530, 960, 1.1], [A.dente, 570, 955, 1.14], [T7 + 0.4, 600, 945, 1.2]], t), o: t => ({ k: clamp((t - A.mordida + 0.05) / (A.dente + 0.3 - A.mordida)) }) },
    // 7 — corte reto, de plástico
    { id: 'reto', t0: T7, set: 'pulso', dis: 0.45, still: true, cam: t => camKeys([[T7, 560, 990, 1.25], [A.corte, 620, 1020, 1.45], [A.reto + 0.2, 620, 1025, 1.5], [A.plastico, 630, 1010, 1.45], [T8 + 0.4, 655, 1000, 1.4]], t),
      o: t => ({ regua: clamp((t - A.corte + 0.05) / 0.8), falaM: fala(t, A.aquilo, A.plastico + 0.7) * 0.5, nervoso: 0.3 }),
      over: t => { const k = pop(A.plastico - 0.15, t); if (k <= 0) return ''; // cerda de plástico quebrada da escova
        return G(850, 965, 0.62 * k, obj(rect(-130, -100, 260, 200, 22), '#10202c', '#0a141c', 8) + S('M-95,40 L70,-30 M-90,62 L60,26 M-70,6 L30,-58', '#e8413a', 15) + S('M70,-30 l22,-18 M60,26 l26,4 M30,-58 l20,-20', '#ff9a8a', 7) + T(0, -62, 'PLÁSTICO', 30, '#fff', 'letter-spacing="3"'), 6); }, labels: [[A.reto - 0.05, 'CORTE RETO']] },
    // 8 — o relógio
    { id: 'relogio', t0: T8, set: 'painel', dis: 0.5, still: true, cam: t => camKeys([[T8, 360, 1070, 1.55], [A.relogio + 0.1, 260, 1120, 2.3], [A.hora, 210, 1070, 2.85], [T9 + 0.4, 205, 1068, 3.0]], t), o: t => ({ clock: t < A.passou ? '22:35' : t < A.hora ? '22:45' : '22:55', moving: false, tank: 0.45, temp: '14°C' }), labelRight: true, labels: [[A.hora, 'QUARENTENA: + DE 1 H']] },
    // 9 — ele continua ali: fome e bateria
    { id: 'fome', t0: T9, set: 'onibus', dis: 0.5, still: true, cam: t => camKeys([[T9, RK.x, RK.y + 90, 2.6], [A.fome, RK.x, RK.y + 130, 2.75], [A.reclamando + 0.1, RK.x - 5, RK.y + 120, 2.6], [A.celular, RK.x - 20, RK.y + 130, 2.95], [T10 + 0.4, RK.x - 22, RK.y + 132, 3.05]], t),
      o: t => { const f = vai(A.fome - 0.3, A.fome, t), c = vai(A.reclamando - 0.15, A.reclamando + 0.2, t), a = P('idle', t, 2, { torso: 6 * f * (1 - c), head: 4 });
        const barriga = { ...a, ...RIG.arm('L', 50, -70), ...RIG.arm('R', -45 + Math.sin(t * 6) * 18, -75), front: 1 }, cel = { ...a, ...RIG.arm('L', -70, -90), ...RIG.arm('R', 40, -215), front: 1 };
        return { ...PARADO, pax: { marta: { face: { look: [0.8, 0.25], turn: 0.4, smile: 0.2, blink: blinkAt(t, 0.9) } }, nina: { face: { look: [-0.2, 0.6], smile: 0.15, blink: blinkAt(t, 2.1) } },
          kaua: { pose: mix(mix(a, barriga, f), cel, c), face: { look: c > 0.5 ? [-0.25, 0.85] : [-0.6, 0.1], turn: -0.2, brow: 'worry', smile: -0.6, mouth: fala(t, A.fome - 0.1, A.celular + 0.6) * 0.8, blink: blinkAt(t, 1.2) } } } }; },
      over: t => { const k = pop(A.bateria - 0.2, t); if (k <= 0) return ''; const pisca = 0.6 + 0.4 * Math.sin(t * 11);
        // celular na mão, tela apagada com a bateria vazia
        return G(RK.x + 6, 1158, 0.62 * k, obj(rect(-58, -102, 116, 204, 20), '#3a3f4c', '#1d2029', 8) + R(-46, -88, 92, 176, '#05070c', 0, 10) + `<rect x="-30" y="-24" width="54" height="30" rx="6" fill="none" stroke="#e8edf4" stroke-width="6"/><rect x="24" y="-16" width="8" height="14" fill="#e8edf4"/><rect x="-23" y="-17" width="7" height="16" fill="#ff4a3a" opacity="${Q(pisca)}"/>` + T(-2, 46, '1%', 34, '#ff6a5a') + [0, 1, 2].map(i => `<ellipse cx="-50" cy="${16 + i * 30}" rx="20" ry="13" fill="${CAST.kaua.skin[0]}" stroke="${INK}" stroke-width="5"/>`).join(''), -8); } },
    // 10 — o grupo solta o ar
    { id: 'alivio', t0: T10, set: 'onibus', dis: 0.45, still: true, cam: t => camKeys([[T10, 560, 1160, 1.22], [A.soltou, 545, 1180, 1.1], [T11 + 0.4, 540, 1190, 1.06]], t),
      o: t => { const e = vai(A.soltou - 0.1, A.soltou + 0.5, t), ar = Math.sin(vai(A.soltou - 0.35, A.soltou + 0.7, t) * Math.PI);
        const q = (who, f, look, turn, bl) => ({ pose: mix(P('idle', t, f, { torso: 0, head: -5 }), P('idle', t, f, { torso: 6, head: 9, headY: 14 }), e), face: { look, turn, brow: e > 0.5 ? 'neutral' : 'worry', smile: -0.3 + 0.8 * e, mouth: 0.4 * ar, blink: e > 0.4 && ar > 0.6 ? 0.95 : blinkAt(t, bl) } });
        return { ...PARADO, bento: { light: LH, pose: P('idle', t, 0, { ...vol, torso: -4 + 6 * e, head: -4 + 12 * e }), face: { look: [-0.7, -0.3 + 0.5 * e], turn: -0.45, brow: 'neutral', smile: 0.35 * e, mouth: 0.35 * ar, blink: ar > 0.7 ? 0.95 : blinkAt(t) } },
          pax: { zelia: q('zelia', 1.7, [0.7, -0.1], 0.3, 0.5), nina: q('nina', 3.3, [-0.3, 0.3], -0.1, 2.1), marta: q('marta', 0.9, [0.7, 0.2], 0.3, 0.9), kaua: q('kaua', 2, [-0.5, 0.1], -0.2, 1.2) } }; },
      over: t => { const k = clamp((t - A.soltou + 0.05) / 1.2), r = id => ONIBUS.rosto(id);
        return pastel(t, 455, 1455, 0.62, { rabo: 0.9 }) + bafoForte(250, r('zelia').y, 1, k) + bafoForte(RK.x, RK.y, 0.75, k) + bafoForte(680, r('nina').y, 0.6, k) + bafoForte(445, r('marta').y, 0.5, k) + bafoForte(800, 1320, 1.4, k); } },
    // 11 — o Válter abre
    { id: 'portas', t0: T11, set: 'patio', dis: 0.55, cam: t => camKeys([[T11, 760, 1110, 1.75], [A.abriu, 720, 1100, 1.62], [A.portas + 0.2, 640, 1085, 1.32], [T12 + 0.4, 630, 1080, 1.26]], t),
      o: t => ({ onibus: { x: 470, y: 1330, s: 0.92, selado: 1 - vai(A.abriu - 0.15, A.portas + 0.35, t) }, texto: false }),
      over: t => { const a = vai(A.abriu - 0.2, A.portas + 0.2, t); return drawChar({ who: 'valter', x: 975, y: 1105, scale: 0.6, t, light: LA, legs: true, pose: { ...P('idle', t, 0), ...RIG.arm('L', lerp(-215, -150, a) + Math.sin(t * 9) * 8 * (1 - a), lerp(-250, -70, a)), ...RIG.arm('R', 80, -45) }, face: { brow: 'angry', turn: -0.35, look: [-0.7, lerp(0.2, -0.1, a)], blink: blinkAt(t, 0.3) } }); }, labels: [[A.valter, 'VÁLTER']] },
    // 12 — um crachá pra cada um
    { id: 'crachas', t0: T12, set: 'crachas', dis: 0.45, cam: t => camKeys([[T12, 500, 610, 1.3], [A.cracha, 540, 660, 1.18], [A.funcao, 540, 750, 1.04], [T13 + 0.4, 540, 790, 1.06]], t),
      o: t => { const t0 = [T12 + 0.1, A.cracha - 0.15, A.cracha + 0.4, A.cracha + 0.95, A.funcao + 0.9], e = t0.map(x => clamp((t - x) / 0.35));
        const pos = [[305, 420], [775, 440], [295, 700], [780, 715], [540, 975]];
        const m = camKeys([...t0.map((x, i) => [x + 0.3, pos[i][0] + 150, pos[i][1] + 90, 1]), [A.caneta + 0.4, 1150, 1400, 1]], t);
        return { entra: e, escreve: [0, 1, 2, 3].map(i => clamp((t - (A.funcao - 0.15 + i * 0.3)) / 0.55)), mao: { x: m.x, y: m.y } }; } },
    // 13 — o do Bento
    { id: 'bento', t0: T13, set: 'patio', dis: 0.45, cam: t => camKeys([[T13, 540, 930, 1.3], [A.bento, 540, 990, 1.2], [A.lavar - 0.05, 540, 1090, 1.3], [A.onibus2 + 0.2, 540, 1105, 1.36], [T14 + 0.4, 540, 1030, 1.28]], t),
      o: t => ({ onibus: { x: 640, y: 1330, s: 1, selado: 0, gente: false }, texto: false }),
      over: t => { const vira = vai(A.escrito - 0.3, A.escrito + 0.05, t), sx = Math.abs(Math.cos(vira * Math.PI)) * 0.96 + 0.04, lido = vai(A.lavar - 0.05, A.onibus2 + 0.25, t), sobe = vai(A.onibus2 + 0.25, A.onibus2 + 0.6, t);
        const X = 540, Y = 1215, sc = 1.05, cy = 1085, loc = (x, y) => [(x - X) / sc, (y - Y) / sc];
        let s = `<rect x="-900" y="-700" width="2900" height="3600" fill="#0a1024" opacity=".35"/>`;
        s += drawChar({ who: 'bento', x: X, y: Y, scale: sc, t, light: LA, legs: true, pose: { ...P('idle', t, 0, { head: lerp(11, -1, sobe) }), ...RIG.arm('L', ...loc(X - 205, cy + 40)), ...RIG.arm('R', ...loc(X + 205, cy + 40)), front: 1 }, face: { look: [0, lerp(0.85, 0.05, sobe)], brow: lido > 0.6 ? 'worry' : 'neutral', smile: -0.35 * lido, blink: blinkAt(t) } });
        const card = vira < 0.5 ? obj(rect(-205, -125, 410, 250, 22), '#d6ceb4', '#aca48c', 14) + T(0, 24, 'BENTO', 56, '#6a6250') : cracha('BENTO', 'LAVAR ÔNIBUS', lido);
        s += `<g transform="translate(${X},${cy}) scale(${Q(sx * 0.86)},0.86)">${card}</g>`;
        s += [-1, 1].map(d => G(X + d * 214 * sx, cy + 40, 1, [0, 1, 2].map(i => obj(rect(d < 0 ? -34 : -26, -44 + i * 34, 60, 30, 15), CAST.bento.skin[0], CAST.bento.skin[1], 6)).join(''))).join('');
        return s; } },
    // 14 — a pergunta: no volante, crachá no peito, porta aberta
    { id: 'pergunta', t0: T14, set: 'onibus', dis: 0.55, still: true, cam: t => camKeys([[T14, 705, 1225, 1.42], [A.seguro, 728, 1250, 1.56], [A.end + 0.9, 738, 1262, 1.62]], t),
      o: t => ({ ...PARADO, lights: 0.55, door: 1, pax: TODOS, bento: { light: LH, pose: P('idle', t, 0, { ...RIG.arm('L', -205, -105), ...RIG.arm('R', 150, -105), front: 1, head: 2 * Math.sin((t - T14) * 2) }), face: { look: [0, 0], turn: lerp(-0.25, 0, vai(T14, T14 + 0.45, t)), brow: 'worry', wide: 0.15, smile: -0.2, mouth: speaking(t), blink: blinkAt(t) } } }),
      over: t => S('M800,1448 L850,1505 L900,1448', '#1d3557', 10) + G(850, 1552 + Math.sin(t * 1.6) * 3, 0.36, cracha('BENTO', 'LAVAR ÔNIBUS', 1), -4 + Math.sin(t * 1.2) * 1.5)
        // mãos por cima do aro (o volante do cenário é desenhado depois do boneco)
        + [[612, 1620, -34], [972, 1630, 32]].map(([x, y, a]) => G(x, y, 1, [0, 1, 2, 3].map(i => obj(rect(-44 + i * 22, -30, 24, 62, 12), CAST.bento.skin[0], CAST.bento.skin[1], 6)).join('') + obj(rect(-50, 14, 100, 34, 17), CAST.bento.skin[0], CAST.bento.skin[1], 8), a + Math.sin(t * 0.9) * 2)).join('') },
  ];
  EP.thumb = { shot: 'reto', t: A.corte - 0.1, cam: { x: 555, y: 875, z: 1.3, r: 0 }, l1: 'TRÊS RISCOS', l2: 'OU MORDIDA?' };
}
