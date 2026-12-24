// ÚLTIMA LINHA — EP. 18 "Quarenta minutos" (fim do arco 2). Zélia conta o tempo → costura → faca → rádio no ônibus 1988 → sobe sozinha → porta trancada → o 1040 liga → o grupo → portão → Válter → retrovisor: o xale vermelho → pergunta.
// Cenários próprios: SETS.banco, SETS.costura, SETS.radio88, SETS.porta88, SETS.partida, SETS.dentro, SETS.saida18, SETS.patrao, SETS.espelho. Prontos: SETS.patio, SETS.onibus.
EP.n = '18'; EP.tag = 'Episódio 18';
keywords(['quarenta', 'minutos', 'jaqueta', 'faca', 'radio', 'novela', 'sozinha', 'trancassem', 'porta', 'bento', 'kaua', 'marta', 'nina', 'tiao', 'pastel', 'portao', 'valter', 'xale', 'vermelho', 'parado']);
// Tião: igual ao do EP. 12
CAST.tiao = { ...CAST.valter, skin: ['#a96f4c', '#7a4c32'], hair: ['#b9b6b0', '#7e7a74'], hairHi: '#e8e5df', brow: '#8e8a84', top: ['#3f5a66', '#283c46'], topIn: '#c9a05a', seam: '#6f8f9c', pants: ['#3f5a66', '#283c46'], shoe: ['#4a3424', '#2a1c12'], eye: '#1a0e08', eye2: '#6a4426',
  hairStyle: 'cap', capColor: ['#7a4a2e', '#52301c'], capUp: 10, goatee: null, mustache: true, gray: '#dcd8d0', stubble: true, scowl: 0, lid: .26, wrinkles: 2, outfit: 'macacao', badge: false, build: 1.08 };

function anchors() {
  A.zelia = Wt('zelia'); A.sabia = Wt('sabia'); A.contar = Wt('contar'); A.quarenta = Wt('quarenta'); A.minutos = Wt('minutos'); A.ninguem = Wt('ninguem'); A.usou = Wt('usou');
  A.costurou = Wt('costurou'); A.jaqueta = Wt('jaqueta'); A.rasgada = Wt('rasgada'); A.deu = Wt('deu'); A.faca = Wt('faca'); A.kaua = Wt('kaua'); A.pediu = Wt('pediu');
  A.nina = Wt('nina'); A.radio = Wt('radio'); A.vazio = Wt('vazio'); A.novela = Wt('novela'); A.seis = Wt('seis');
  A.ela = Wt('ela'); A.entrou = Wt('entrou'); A.sozinha = Wt('sozinha'); A.pediu2 = Wt('pediu', 1, A.sozinha); A.trancassem = Wt('trancassem'); A.porta = Wt('porta');
  A.ainda = Wt('ainda'); A.madrugada = Wt('madrugada'); A.ligou = Wt('ligou'); A.mil = Wt('mil'); A.blindado = Wt('blindado');
  A.com = Wt('com', 1, A.blindado); A.kaua2 = Wt('kaua', 1, A.blindado); A.marta = Wt('marta'); A.nina2 = Wt('nina', 1, A.blindado); A.tiao = Wt('tiao'); A.pastel = Wt('pastel');
  A.atravessou = Wt('atravessou'); A.portao = Wt('portao'); A.enquanto = Wt('enquanto'); A.valter = Wt('valter'); A.gritava = Wt('gritava');
  A.pelo = Wt('pelo'); A.retrovisor = Wt('retrovisor'); A.ultima = Wt('ultima'); A.viu = Wt('viu'); A.xale = Wt('xale'); A.vermelho = Wt('vermelho'); A.janela = Wt('janela'); A.parado = Wt('parado');
  A.pergunta = Wt('voce'); A.saido = Wt('saido'); A.end = WORDS[WORDS.length - 1][2];
}

// ---------- peças comuns ----------
const br = (L, R2) => ({ ...RIG.arm('L', ...L), ...RIG.arm('R', ...R2) });
const resp = (nome, t, f = 0, x = {}) => { const p = POSES[nome]; return { ...p, torso: p.torso + Math.sin(t * 1.5 + f) * 1.2, head: p.head + Math.sin(t * 0.9 + f) * 2.2, ...x }; };
const LL = { dir: [0.7, -0.5], rim: '#cfe0ff', rimW: 9 }, LE = { dir: [-0.8, -0.4], rim: '#ffd9a0', rimW: 9 }, LR = { dir: [-0.8, -0.4], rim: '#ff8a70', rimW: 9 };
const boneco = (who, t, o) => drawChar({ who, t, legs: true, light: LL, ...o, face: { blink: blinkAt(t, o.off || 0), ...(o.face || {}) } });
const caixote = (x, y, w, h) => { const { R, S } = window.CID; return R(x - w / 2, y, w, h, '#7f6a4c', 8, 8) + S(`M${x - w / 2 + 12},${y + 14} L${x + w / 2 - 12},${y + h - 14} M${x + w / 2 - 12},${y + 14} L${x - w / 2 + 12},${y + h - 14}`, '#5a4a34', 12) + R(x - w / 2, y, w, 24, '#a08a64', 6, 4); };
const patioBase = (t, c, o = {}) => SETS.patio.draw(t, c, { hora: 'noite', onibus: false, galpao: 0.5, texto: false, ...o });
// relógio dos quarenta minutos (mostrador com o setor de 40 min)
const mostrador = (t, x, y, k, frac) => { const { R, S, T, G } = window.CID; const a = frac * 40 / 60 * Math.PI * 2, r = 118;
  let s = `<circle r="150" fill="#f4f0e2" stroke="${INK}" stroke-width="14"/>`;
  if (a > 0.01) s += `<path d="M0,0 L0,${-r} A${r},${r} 0 ${a > Math.PI ? 1 : 0} 1 ${(Math.sin(a) * r).toFixed(1)},${(-Math.cos(a) * r).toFixed(1)} Z" fill="#c0303a" opacity=".85"/>`;
  s += [...Array(12)].map((_, i) => S(`M${(Math.sin(i / 12 * 6.283) * 126).toFixed(1)},${(-Math.cos(i / 12 * 6.283) * 126).toFixed(1)} L${(Math.sin(i / 12 * 6.283) * 140).toFixed(1)},${(-Math.cos(i / 12 * 6.283) * 140).toFixed(1)}`, INK, 8)).join('');
  s += S(`M0,0 L${(Math.sin(a) * 108).toFixed(1)},${(-Math.cos(a) * 108).toFixed(1)}`, INK, 14) + `<circle r="14" fill="${INK}"/>` + R(-92, 40, 184, 68, '#10202c', 5, 10) + T(0, 90, String(Math.round(frac * 40)).padStart(2, '0') + ' MIN', 46, '#ffb02e');
  return G(x, y, k, s); };

// ---------- 1. Zélia conta os minutos ----------
SETS.banco = { ref: { x: 540, y: 960 }, grade: '#16204a', draw: (t, c, o) => {
  const { S, R, G, T, glow } = window.CID;
  const conta = sstep(A.contar - 0.2, A.contar + 0.3, t), fim = sstep(A.usou - 0.2, A.usou + 0.3, t);
  let s = patioBase(t, c) + glow(420, 900, 460, 'am', 0.45, 420);
  const pose = mix(resp('idle', t, 0, { head: 8, ...br([-42, -150], [34, -112]), front: 1 }), resp('idle', t, 0, { head: -2, ...br([-60, -110], [40, -110]), front: 1 }), fim);
  s += boneco('zelia', t, { x: 450, y: 1150, scale: 1.0, off: 0.3, frio: 1, light: LE, pose, face: { look: [lerp(-0.45, 0, fim), lerp(0.75, 0, fim)], brow: 'neutral', mouth: conta > 0.5 && fim < 0.5 ? 0.08 + 0.14 * Math.abs(Math.sin(t * 7)) : 0.02, smile: 0.12 * fim } });
  // relógio de pulso no braço esquerdo
  if (fim < 0.5) s += R(392, 990, 62, 50, '#d8dade', 6, 16) + `<circle cx="423" cy="1015" r="16" fill="#f4f0e2" stroke="${INK}" stroke-width="4"/>` + S(`M423,1015 l${(Math.sin(t * 6.283) * 12).toFixed(1)},${(-Math.cos(t * 6.283) * 12).toFixed(1)}`, '#c0303a', 4);
  const k = pop(A.quarenta - 0.1, t);
  if (k > 0) s += mostrador(t, 810, 640, k, sstep(A.quarenta - 0.1, A.minutos + 0.4, t));
  return s; } };

// ---------- 2. a jaqueta do Bento, vista de cima ----------
const mao18 = (who, x, y, ang, k = 1, manga) => { const sk = CAST[who].skin, tp = manga || CAST[who].top; return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${k})"><path d="M-62,190 L-84,900 H92 L66,190 Z" fill="${tp[0]}" stroke="${INK}" stroke-width="10"/><path d="M-66,190 H70 V250 H-68 Z" fill="${tp[1]}" stroke="${INK}" stroke-width="8"/><path d="M-56,200 C-66,130 -60,80 -40,56 L-34,10 Q-30,-14 -14,-10 Q4,-6 0,20 L-4,56 L18,6 Q28,-12 44,-4 Q58,6 50,28 L30,70 L56,46 Q74,34 84,50 Q92,66 74,84 L52,118 Q70,150 58,200 Z" fill="${sk[0]}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M-30,120 Q-4,142 30,126" fill="none" stroke="${sk[1]}" stroke-width="9" stroke-linecap="round"/></g>`; };
SETS.costura = { ref: { x: 540, y: 960 }, grade: '#3a2418', draw: (t, c, o) => {
  const { P, R, S, T, G, DEFS, glow } = window.CID, J = CAST.bento.jacket, k = o.k || 0;
  let s = DEFS + R(-900, -900, 2900, 3900, '#4a3f36', 0) + S([...Array(18)].map((_, i) => `M-900,${-100 + i * 150} H2000`).join(' '), '#3b322b', 10);
  // jaqueta aberta em cima do pano de saia da Zélia
  s += P('M-100,480 L1180,420 L1300,1500 L-220,1560 Z', CAST.zelia.skirt ? CAST.zelia.skirt[0] : '#5a4668', 9);
  s += P('M230,520 Q380,450 450,455 L540,560 L630,455 Q720,450 860,520 L1040,780 L940,860 L850,760 L870,1330 Q540,1400 210,1330 L230,760 L140,860 L40,780 Z', J[0], 11) + P('M450,455 L540,560 L630,455 L600,440 L540,500 L480,440 Z', J[1], 8) + S('M540,560 V1350', J[1], 14) + R(300, 700, 150, 56, '#f4f0e2', 5, 8) + T(375, 740, 'BENTO', 34, '#22304a') + S('M230,1120 H520 M560,1120 H860', '#dfe7ee', 34, 'opacity=".85"');
  // rasgo e pontos vermelhos
  const X = u => 590 + u * 250, Y = u => 700 + u * 280 + Math.sin(u * 9) * 14, N = 9;
  s += S('M' + [...Array(21)].map((_, i) => `${X(i / 20).toFixed(1)},${Y(i / 20).toFixed(1)}`).join(' L'), '#14151c', 30) + S('M' + [...Array(21)].map((_, i) => `${X(i / 20).toFixed(1)},${(Y(i / 20) - 2).toFixed(1)}`).join(' L'), '#c9d4dc', 6, 'stroke-dasharray="10 26" opacity=".5"');
  const q = clamp(k) * N;
  for (let i = 0; i < Math.floor(q); i++) { const u = (i + 0.5) / N, x = X(u), y = Y(u); s += S(`M${x - 4},${y - 4} L${x + 4},${y + 4}`, J[0], 34) + S(`M${x + 24},${y - 30} L${x - 24},${y + 30}`, INK, 17) + S(`M${x + 24},${y - 30} L${x - 24},${y + 30}`, '#e0404a', 9); }
  const u = clamp(k), nx = X(u), ny = Y(u), vai = Math.sin(t * 8), ax = nx + 40 + vai * 36, ay = ny - 40 - Math.abs(vai) * 30;
  s += S(`M${nx},${ny} Q${ax + 90},${ay - 120} ${ax},${ay}`, '#e0404a', 7) + S(`M${ax - 62},${ay + 74} L${ax + 22},${ay - 26}`, INK, 16) + S(`M${ax - 62},${ay + 74} L${ax + 22},${ay - 26}`, '#e8eef4', 8);
  s += mao18('zelia', ax + 40, ay - 20, 48, 0.95) + mao18('zelia', 450 + u * 90, 920 + u * 90, -52, 0.95);
  s += glow(720, 800, 620, 'am', 0.4, 620);
  return s; } };

// ---------- o ônibus 1988 (o mesmo na porta, no retrovisor) ----------
// chão em y=1330; corpo x 0..1180; porta x 700..960. o: porta 0..1 aberta, dentro (svg na porta, atrás das folhas), janela (Zélia na janela 2), vidro (svg no vidro da porta)
function bus88(t, o = {}) {
  const { P, R, S, T, G, clip, glow, cone } = window.CID;
  let s = `<ellipse cx="590" cy="1332" rx="660" ry="34" fill="#000" opacity=".5"/>`;
  s += obj('M0,1270 V520 Q4,470 60,470 H1130 Q1180,476 1182,540 L1190,1270 Q1180,1286 1150,1286 H30 Q4,1284 0,1270 Z', '#d9dde2', '#99a2ad', 20);
  s += R(440, 484, 300, 74, '#0d0e13', 6, 10) + T(590, 537, '1988', 52, '#ffb02e', 'letter-spacing="8"');
  const jan = [[40, 230], [250, 440], [460, 650]];
  jan.forEach(([x0, x1], i) => { const d = rect(x0, 620, x1 - x0, 320, 16); let v = R(x0, 620, x1 - x0, 320, '#3a3a34', 0) + glow((x0 + x1) / 2, 700, 170, 'am', 0.8, 200);
    if (i === 1 && o.janela) v += o.janela;
    v += P(`M${x0 + 10},940 L${x0 + 70},620 h24 L${x0 + 34},940 Z`, '#fff', 0, 'opacity=".1"'); s += clip(d, v) + P(d, 'none', 10); });
  s += P('M0,990 H690 V1070 H0 Z M970,990 H1188 V1070 H970 Z', '#2f6fd0', 7) + S('M0,1084 H690', '#f2b33a', 12) + T(350, 1046, 'VIAÇÃO SERRA DO CURRAL', 36, '#fff');
  for (const x of [170, 520, 1090]) s += `<circle cx="${x}" cy="1262" r="88" fill="#17181e" stroke="${INK}" stroke-width="9"/><circle cx="${x}" cy="1262" r="42" fill="#8a92a0" stroke="${INK}" stroke-width="7"/>`;
  // porta
  const ab = o.porta ?? 0, d = rect(712, 600, 236, 680, 10);
  let v = R(712, 600, 236, 680, '#6a5a3c', 0) + glow(830, 800, 260, 'am', 0.85, 360) + R(712, 1180, 236, 40, '#3a3128', 4) + R(712, 1232, 236, 50, '#2c251e', 4) + (o.dentro || '');
  const f = 118 * (1 - ab) + 12 * ab;
  for (const x of [712, 948 - f]) v += R(x, 600, f, 680, ab > 0.6 ? '#8a94a8' : 'none', 8) + (ab > 0.6 ? '' : R(x, 600, f, 680, '#9fc8d8', 0, 0, 'opacity=".16"') + R(x, 1070, f, 210, '#aab2bd', 7) + S(`M${x + 12},960 L${x + f - 20},660`, '#fff', 10, 'opacity=".14"'));
  s += R(696, 584, 268, 710, '#2a3446', 8, 10) + clip(d, v) + P(d, 'none', 9) + (ab < 0.4 ? S('M830,604 V1278', INK, 11) : '');
  return s;
}
// o xale pendurado no peitoril da janela, com franja
const xale = (x, y, k, t) => { const { P, S } = window.CID; const b = Math.sin(t * 2.4) * 7; return `<g transform="translate(${x},${y}) scale(${k})">` + P(`M-100,-14 Q-40,6 0,-4 Q50,-16 100,-8 Q${108 + b},50 ${82 + b},104 Q${40 + b},86 ${6 + b},112 Q${-30 + b},90 ${-62 + b},122 Q${-110 + b},60 -100,-14 Z`, '#c0303a', 8) + S(`M-62,4 Q${-50 + b},60 ${-60 + b},108 M40,0 Q${56 + b},44 ${44 + b},90`, '#7d1a22', 9) + S([...Array(12)].map((_, i) => `M${-60 + i * 13 + b},${106 - (i % 3) * 6} l${b * 0.3},30`).join(' '), '#c0303a', 6) + '</g>'; };

// ---------- 5/6. a porta do 1988 ----------
SETS.porta88 = { ref: { x: 540, y: 960 }, grade: '#16204a', draw: (t, c, o) => {
  const { S, R, P } = window.CID;
  return patioBase(t, c, { fila: true }) + P('M-900,1180 H2000 V3200 H-900 Z', '#31374f', 7) + bus88(t, o) + (o.frente || ''); } };

// ---------- 4. o rádio no ônibus vazio ----------
SETS.radio88 = { ref: { x: 540, y: 960 }, grade: '#3a2418', draw: (t, c, o) => {
  const { P, R, S, T, G, DEFS, glow } = window.CID, on = o.on || 0, v = on * (0.4 + 0.6 * Math.abs(Math.sin(t * 9)));
  let s = DEFS + R(-900, -900, 2900, 3900, '#232c40', 0);
  // janelas e bancos vazios ao fundo
  for (let i = 0; i < 3; i++) s += R(-120 + i * 440, 330, 390, 420, '#141c3a', 9, 24) + S(`M${-60 + i * 440},750 L${60 + i * 440},340`, '#fff', 20, 'opacity=".05"');
  for (let i = 0; i < 4; i++) s += obj(rect(-60 + i * 300, 700, 220, 420, 40), '#2e5aa0', '#1d3c70', 14) + S(`M${-30 + i * 300},740 h160`, '#6f9be0', 9, 'opacity=".6"');
  s += S('M-900,300 H2000', '#f2b33a', 22) + S('M-20,-100 V1200', '#f2b33a', 24);
  s += o.gente || '';
  // painel
  s += P('M-900,1090 Q540,1030 2000,1090 V3200 H-900 Z', '#1b1e28', 10) + S('M-900,1130 Q540,1070 2000,1130', '#39415c', 10);
  // rádio
  s += (on ? glow(720, 960, 360, 'am', 0.5 * on, 260) : '');
  let rd = R(-230, -130, 460, 260, '#8a5c3a', 10, 40) + R(-200, -100, 250, 110, on > 0.5 ? '#ffd98a' : '#5a4a30', 7, 12) + S('M-185,-45 H35', '#5a3a22', 5) + S(`M${lerp(-170, -30, o.dial || 0)},-90 V0`, '#c0303a', 9) + T(-75, -62, 'AM  1988', 30, '#3a2614');
  rd += [...Array(5)].map((_, i) => S(`M80,${-90 + i * 30} H196`, '#3a2614', 12)).join('') + `<circle cx="-140" cy="66" r="36" fill="#e8d8b8" stroke="${INK}" stroke-width="7"/><path d="M-140,66 l${(Math.sin((o.dial || 0) * 3) * 28).toFixed(1)},${(-Math.cos((o.dial || 0) * 3) * 28).toFixed(1)}" stroke="${INK}" stroke-width="8"/><circle cx="0" cy="66" r="26" fill="#e8d8b8" stroke="${INK}" stroke-width="7"/>` + S('M180,-130 L300,-370', '#c3cad2', 10);
  // volante e mostradores (ônibus vazio: ninguém ao volante)
  s += R(120, 1190, 250, 90, '#10141f', 7, 40) + [180, 310].map(x => `<circle cx="${x}" cy="1235" r="32" fill="#2a3048" stroke="${INK}" stroke-width="6"/>` + S(`M${x},1235 l-18,-16`, '#ffb02e', 6)).join('') + `<ellipse cx="330" cy="1450" rx="330" ry="140" fill="none" stroke="#3a4258" stroke-width="48"/><ellipse cx="330" cy="1450" rx="354" ry="164" fill="none" stroke="${INK}" stroke-width="7"/>` + S('M20,1450 H640 M330,1450 V1600', '#3a4258', 36) + [0, 1, 2].map(i => `<circle cx="${720 + i * 90}" cy="1200" r="22" fill="${i ? '#3a4258' : '#c0303a'}" stroke="${INK}" stroke-width="6"/>`).join('');
  s += G(720, 970, 1, rd);
  if (on > 0) { for (let i = 0; i < 4; i++) { const q = (t * 0.45 + i / 4) % 1; s += `<text x="${(560 + i * 90 + Math.sin(q * 7 + i) * 40).toFixed(1)}" y="${(820 - q * 340).toFixed(1)}" font-size="${56 + i * 6}" fill="#ffd98a" stroke="${INK}" stroke-width="6" paint-order="stroke" opacity="${(on * Math.sin(q * Math.PI)).toFixed(2)}">${i % 2 ? '♪' : '♫'}</text>`; } }
  s += glow(300, 500, 500, 'am', 0.2, 420);
  return s; } };

// ---------- 7. o 1040 blindado liga ----------
SETS.partida = { ref: { x: 540, y: 960 }, grade: '#14204a', draw: (t, c, o) => {
  const { S, R, T, G, glow } = window.CID, on = o.on || 0, tr = on * Math.sin(t * 47) * 2.5;
  let s = patioBase(t, c, { fila: true });
  s += window.GAR.frente(t, 540 + tr, 1420, 1.05, { led: 'ÚLTIMA LINHA', farol: on, lit: 0.45 * on, quem: 'bento', blindado: true, braco: false, face: { look: [0, 0.1], brow: 'worry', blink: blinkAt(t, 0.4), mouth: 0.05 } });
  for (let i = 0; i < 7; i++) { if (!on) break; const q = (t * 0.6 + i / 7) % 1; s += `<circle cx="${(i % 2 ? 930 : 150) + Math.sin(i + q * 5) * 30 + (i % 2 ? 1 : -1) * q * 160}" cy="${1400 - q * 180}" r="${30 + q * 90}" fill="#9aa4b8" opacity="${(0.3 * (1 - q) * on).toFixed(2)}"/>`; }
  return s; } };

// ---------- 8. quem vai no 1040 (de fora, pelas janelas grandes) ----------
SETS.dentro = { ref: { x: 540, y: 960 }, grade: '#16204a', draw: (t, c, o) => {
  const { P, R, S, T, G, DEFS, glow, clip } = window.CID;
  let s = DEFS + R(-900, -900, 3900, 3900, '#2a3448', 0);
  s += S('M-900,520 H3000', '#e8ffff', 18, 'opacity=".5"');
  const gente = [['kaua', 200, A.kaua2], ['marta', 540, A.marta], ['nina', 880, A.nina2], ['tiao', 1220, A.tiao]];
  gente.forEach(([who, x, q], i) => { const vez = sstep(q - 0.2, q + 0.1, t);
    s += R(x - 160, 600, 320, 520, '#141c3a', 9, 30) + S(`M${x - 120},1100 L${x + 40},620`, '#fff', 26, 'opacity=".05"');
    s += obj(rect(x - 125, 840, 250, 500, 50), '#2e5aa0', '#1d3c70', 14);
    s += glow(x, 900, 270, 'am', 0.55 * vez, 340);
    const poses = { kaua: resp('idle', t, i, { head: 5 * Math.sin(t * 7), ...br([-30, -120], [46, -190]), front: 1 }), marta: resp('idle', t, i, { ...br([52, -90], [-50, -80]), front: 1 }), nina: resp('idle', t, i, { head: -4, ...br([-55, -100], [62, -200]), front: 1 }), tiao: resp('idle', t, i, { ...br([46, -130], [-46, -115]), front: 1 }) };
    const faces = { kaua: { look: [Math.sin(t * 5) * 0.9, 0], brow: 'worry', mouth: 0.15, turn: Math.sin(t * 2.4) * 0.3 }, marta: { look: [-0.3 + 0.6 * vez, 0], brow: 'neutral', lid: 0.25 }, nina: { look: [0.6, 0.05], brow: 'worry', turn: 0.25, mouth: 0.05 }, tiao: { look: [-0.7, 0], brow: 'neutral', turn: -0.2, smile: 0.1 } };
    s += boneco(who, t, { x, y: 1190, scale: 0.62, off: i * 0.7, legs: false, light: vez > 0.5 ? LE : LL, pose: poses[who], face: faces[who] }); });
  // Pastel no último banco
  const vp = sstep(A.pastel - 0.2, A.pastel + 0.1, t);
  s += R(1400, 600, 340, 520, '#141c3a', 9, 30) + glow(1560, 950, 280, 'am', 0.6 * vp, 320) + obj(rect(1430, 940, 270, 400, 50), '#2e5aa0', '#1d3c70', 14) + window.PASTEL.draw({ x: 1565, y: 1140, scale: 0.95, pose: 'sentado', t, lenco: true, rabo: 0.4 + vp, face: { alerta: 0.3 + 0.7 * vp, look: [-0.4, -0.2], inclina: -0.4 * vp } });
  s += R(-900, 1140, 3900, 90, '#d9dde2', 9) + R(-900, 1230, 3900, 1900, '#1b2030', 0) + R(-900, 1230, 3900, 80, '#2f6fd0', 7) + S('M-900,1332 H3000', '#f2b33a', 14);
  s += S([...Array(40)].map((_, i) => `M${-800 + i * 95},585 V1135`).join(' '), '#8a909c', 5, 'opacity=".35"');
  return s; } };

// ---------- 9. atravessa o portão ----------
SETS.saida18 = { ref: { x: 540, y: 960 }, grade: '#16204a', draw: (t, c, o) => {
  const { S, glow, cone } = window.CID, k = o.k || 0;
  let s = patioBase(t, c, { vista: 'portao', portao: o.portao || 0 });
  const sc = lerp(0.82, 0.42, k), y = lerp(1560, 1190, k);
  s += cone(`M${600 - 200 * sc},${y - 250 * sc} L${600 + 200 * sc},${y - 250 * sc} L850,820 H350 Z`, 'am', 0.16);
  const yb = y + Math.sin(t * 17) * 2;
  s += window.GAR.tras(t, 600, yb, sc, { lit: 0.4, freio: 0.2 });
  const grade = [-200, -135, -70, 0, 70, 135, 200].map(x => `M${x},-674 V-432`).join(' ') + ' M-254,-600 H254 M-254,-515 H254';
  s += window.CID.G(600, yb, sc, S(grade, INK, 15) + S(grade, '#8d97ac', 7));
  return s; } };

// ---------- 10. o Válter fica gritando ----------
SETS.patrao = { ref: { x: 540, y: 960 }, grade: '#2a1c3a', draw: (t, c, o) => {
  const { S, glow, R, T } = window.CID;
  let s = patioBase(t, c, { fila: true }) + glow(540, 1250, 700, 'rd', 0.32 + 0.06 * Math.sin(t * 11), 500);
  const grita = 0.45 + 0.5 * Math.abs(Math.sin((t - A.enquanto) * 8.5)), corre = Math.sin(t * 10);
  const k = sstep(A.enquanto - 0.2, A.pelo, t);
  const pose = mix(POSES.walkA, POSES.walkB, (corre + 1) / 2);
  s += boneco('valter', t, { x: 540 + 14 * corre, y: 1100 - Math.abs(corre) * 14, scale: lerp(0.84, 0.72, k), off: 0.5, frio: 1, light: LR, pose: { ...pose, torso: 9, head: -5, ...br([-150, -250], [165, -390 + 40 * Math.sin(t * 9)]) }, face: { brow: 'angry', look: [0, 0], mouth: grita, wide: 0.5, sweat: 0.4 } });
  for (let i = 0; i < 9; i++) { const q = (t * 0.9 + i / 9) % 1; s += `<circle cx="${120 + i * 105 + Math.sin(i * 7) * 30}" cy="${1500 - q * 220}" r="${20 + q * 70}" fill="#8a92ac" opacity="${(0.28 * (1 - q)).toFixed(2)}"/>`; }
  return s; } };

// ---------- 11. retrovisor ----------
SETS.espelho = { ref: { x: 540, y: 960 }, grade: '#14204a', draw: (t, c, o) => {
  const { P, R, S, T, G, DEFS, glow, clip, moon } = window.CID, k = o.k || 0;
  let s = DEFS + R(-900, -900, 2900, 3900, '#10162c', 0);
  // estrada passando fora do espelho
  s += [...Array(12)].map((_, i) => { const q = (i / 12 + t * 0.9) % 1; return S(`M${1040 + q * 420},${250 + i * 130} h${40 + q * 260}`, '#ffcf7a', 6 + q * 8, `opacity="${(0.6 * Math.sin(q * Math.PI)).toFixed(2)}"`); }).join('');
  const d = 'M150,360 H880 Q960,370 964,460 L950,1060 Q940,1130 870,1134 H170 Q100,1130 96,1060 L86,460 Q90,370 150,360 Z';
  // o que o espelho mostra: pátio e o 1988 parado, ficando pra trás
  let v = R(0, 300, 1100, 560, '#1c2756', 0) + moon(240, 470, 34) + G(-200, 800, 0.4, cityRow(t, 0, '#202a58')) + R(0, 800, 1100, 90, '#5c6488', 6) + R(0, 880, 1100, 300, '#2c3249', 5);
  const sc = lerp(0.98, 0.64, k), bx = 525 - 345 * sc, by = lerp(790, 780, k) - 780 * sc;
  const zq = sstep(A.janela - 0.4, A.janela + 0.6, t);
  const zel = boneco('zelia', t, { x: 345, y: 1000, scale: 0.62, off: 1.2, legs: false, light: { dir: [0, -1], rim: '#ffe2b0', rimW: 8 }, pose: { ...POSES.idle, head: lerp(6, -2, zq), ...br([-40, -90], [lerp(30, 100, zq), lerp(-90, -230 + 8 * Math.sin(t * 3), zq)]), front: 1 }, face: { look: [0, 0], brow: 'neutral', smile: 0.3 } });
  v += G(bx, by, sc, bus88(t, { janela: zel + window.CID.R(250, 846, 190, 14, '#b9c0c9', 5, 4) + `<g style="filter:brightness(1.3) saturate(1.25)">${xale(345, 857, 0.62, t)}</g>` }));
  // névoa e riscos do escapamento
  for (let i = 0; i < 8; i++) { const q = (t * 0.35 + i / 8) % 1; v += `<circle cx="${525 + (i % 2 ? 1 : -1) * (60 + q * 400)}" cy="${1090 - q * 60}" r="${30 + q * 80}" fill="#9aa4b8" opacity="${(0.26 * Math.sin(q * Math.PI)).toFixed(2)}"/>`; }
  s += clip(d, v) + P(d, 'none', 46, 'style="stroke:#2a2d33"') + P(d, 'none', 9) + S('M140,420 L330,400 L130,700', '#fff', 18, 'opacity=".09"');
  s += S('M900,1120 Q1040,1200 1300,1190', '#14151c', 70) + P('M-900,1420 Q300,1360 700,1500 L900,3200 H-900 Z', '#10121a', 8);
  return s; } };

function buildShots() {
  const { S, R, G, T, P: F, glow } = window.CID;
  const vai = (a, b, t) => sstep(a, b, t);
  const T2 = A.costurou - 0.15, T3 = A.deu - 0.12, T4 = A.pediu - 0.1, T5 = A.ela - 0.2, T6 = A.pediu2 - 0.1, T7 = A.ainda - 0.15, T8 = A.com - 0.12, T9 = A.atravessou - 0.1, T10 = A.enquanto - 0.1, T11 = A.pelo - 0.2, T12 = A.xale - 0.25, T13 = A.pergunta - 0.18;
  SHOTS = [
    { id: 'conta', t0: 0, set: 'banco', dis: 0, cam: t => camKeys([[0, 455, 850, 1.75], [A.contar, 470, 850, 1.62], [A.quarenta, 590, 880, 1.22], [A.usou, 580, 890, 1.2], [T2 + 0.4, 520, 870, 1.4]], t), labels: [[0.3, 'MORDIDA']] },
    { id: 'costura', t0: T2, set: 'costura', dis: 0.45, cam: t => camKeys([[T2, 650, 950, 1.5], [A.jaqueta, 630, 960, 1.35], [T3 + 0.3, 560, 1030, 1.12]], t), o: t => ({ k: lerp(0.12, 1, clamp((t - T2) / (T3 - T2 - 0.1))) }) },
    // 3 — a faca vai de cabo pro Kauã
    { id: 'faca', t0: T3, set: 'patio', dis: 0.45, cam: t => camKeys([[T3, 540, 910, 1.3], [A.faca, 540, 940, 1.5], [A.kaua, 580, 920, 1.45], [T4 + 0.4, 600, 910, 1.48]], t), o: () => ({ hora: 'noite', onibus: false, galpao: 0.5, texto: false }),
      over: t => { const k = vai(A.deu - 0.05, A.faca + 0.1, t), pega = vai(A.kaua - 0.2, A.kaua + 0.15, t), dele = pega > 0.5;
        // a faca é adereço da mão: primeiro na da Zélia (braço esticado até o Kauã), depois na do Kauã
        let s = boneco('zelia', t, { x: 315, y: 1140, scale: 0.72, off: 0.3, frio: 1, light: LE, prop: dele ? null : propFaca(), propRot: lerp(0, 90, k), pose: resp('idle', t, 0, { head: 4, torso: 4 * k, ...br([-55, -70], [lerp(60, 300, k), lerp(-90, -235, k)]) }), face: { look: [0.8, -0.3], turn: 0.4, brow: 'neutral', smile: 0.15, mouth: 0.04 } });
        s += boneco('kaua', t, { x: 775, y: 1140, scale: 0.72, off: 1.7, frio: 1, light: LL, propL: dele ? propFaca() : null, propLRot: 90, pose: resp('idle', t, 1, { head: lerp(8, 2, pega), ...br([lerp(-60, -290, pega), lerp(-70, -235, pega)], [55, -70]) }), face: { look: [-0.7, lerp(0.7, -0.2, pega)], turn: -0.4, brow: 'worry', wide: 0.35, mouth: 0.14 } });
        return s; }, labels: [] },
    // 4 — o rádio no ônibus vazio
    { id: 'radio', t0: T4, set: 'radio88', dis: 0.5, cam: t => camKeys([[T4, 500, 900, 1.12], [A.radio, 590, 965, 1.4], [A.vazio, 530, 910, 1.14], [A.novela, 560, 955, 1.34], [T5 + 0.45, 570, 960, 1.4]], t),
      o: t => { const gira = vai(A.radio - 0.25, A.radio + 0.5, t), on = vai(A.radio, A.radio + 0.35, t), sai = vai(A.novela - 0.3, A.novela + 0.4, t);
        return { on, dial: gira * 0.8 + 0.03 * Math.sin(t * 3) * on, gente: boneco('nina', t, { x: lerp(330, 300, sai), y: 1140, scale: 0.84, off: 0.9, legs: false, light: LE, pose: resp('idle', t, 0, { torso: lerp(9, -2, sai), head: lerp(8, -4, sai), ...br([-55, -70], [lerp(245, 55, sai), lerp(-160, -80, sai)]) }), face: { look: [lerp(0.8, -0.1, sai), lerp(0.5, -0.1, sai)], turn: lerp(0.35, 0, sai), brow: 'worry', mouth: 0.04, smile: 0.15 * sai } }) }; },
      labels: [[A.novela, 'NOVELA DAS SEIS']] },
    // 5 — sobe sozinha
    { id: 'sobe', t0: T5, set: 'porta88', dis: 0.6, cam: t => camKeys([[T5, 720, 960, 1.05], [A.entrou, 780, 970, 1.2], [A.sozinha + 0.3, 820, 940, 1.55], [T6 + 0.4, 825, 935, 1.62]], t),
      o: t => { const k = vai(A.ela - 0.1, A.sozinha + 0.3, t), anda = 1 - vai(A.sozinha, A.sozinha + 0.3, t), passo = mix(POSES.walkA, POSES.walkB, (Math.sin(t * 7) + 1) / 2);
        const sc = lerp(0.62, 0.5, k), y = lerp(1190, 1055, k);
        const z = boneco('zelia', t, { x: lerp(700, 830, vai(A.ela - 0.1, A.entrou + 0.2, t)), y: y - Math.abs(Math.sin(t * 7)) * 6 * anda, scale: sc, off: 0.3, back: true, light: LE, pose: { ...mix(resp('idle', t, 0, { head: 8 }), passo, anda * 0.6), back: 1 } });
        return { porta: 1, frente: z }; } },
    // 6 — tranquem
    { id: 'tranca', t0: T6, set: 'porta88', dis: 0, cam: t => camKeys([[T6, 830, 920, 1.9], [A.trancassem, 830, 1030, 1.75], [T7 + 0.45, 830, 1035, 1.82]], t),
      o: t => { const fecha = vai(T6, A.trancassem, t), cor = vai(A.trancassem - 0.05, A.porta - 0.05, t);
        const z = boneco('zelia', t, { x: 830, y: 1060, scale: 0.52, off: 2.1, light: LE, pose: resp('idle', t, 0, { head: -2, ...br([-40, -80], [lerp(30, 58, fecha), lerp(-90, -215, vai(A.trancassem, A.porta, t))]) }), face: { look: [0, 0.05], brow: 'neutral', smile: 0.25 + 0.15 * vai(A.porta - 0.2, A.porta + 0.2, t), mouth: t > A.pediu2 && t < A.trancassem ? 0.1 * Math.abs(Math.sin(t * 9)) : 0 } });
        let fr = '';
        if (cor > 0) { const n = Math.round(15 * cor); for (let i = 0; i <= n; i++) { const u = i / 15, x = 726 + u * 208, y = 1052 + Math.sin(u * Math.PI) * 30; fr += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${i % 2 ? 7 : 14}" ry="${i % 2 ? 12 : 8}" fill="none" stroke="${INK}" stroke-width="8"/><ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${i % 2 ? 7 : 14}" ry="${i % 2 ? 12 : 8}" fill="none" stroke="#c3cad6" stroke-width="3.5"/>`; } }
        if (t > A.porta - 0.08) fr += window.PATIO.cadeado(830, 1098, pop(A.porta - 0.08, t));
        return { porta: 1 - fecha, dentro: z, frente: fr }; } },
    // 7 — madrugada: o 1040 liga
    { id: 'liga', t0: T7, set: 'partida', dis: 0.6, cam: t => camKeys([[T7, 540, 960, 1.02], [A.ligou, 560, 1000, 1.12], [A.mil, 650, 990, 1.75], [A.blindado, 540, 960, 1.14], [T8 + 0.3, 540, 970, 1.18]], t), o: t => ({ on: vai(A.ligou - 0.05, A.ligou + 0.12, t) }), labels: [[A.madrugada, 'MADRUGADA'], [A.blindado, '1040 BLINDADO']] },
    // 8 — quem vai
    { id: 'quem', t0: T8, set: 'dentro', dis: 0.45, cam: t => camKeys([[T8, 260, 900, 1.6], [A.kaua2 + 0.2, 230, 900, 1.68], [A.marta + 0.1, 530, 900, 1.68], [A.nina2 + 0.1, 870, 900, 1.68], [A.tiao + 0.1, 1220, 900, 1.68], [A.pastel + 0.05, 1540, 940, 1.7], [T9 + 0.4, 1550, 945, 1.76]], t) },
    // 9 — atravessa o portão
    { id: 'portao', t0: T9, set: 'saida18', dis: 0.45, cam: t => camKeys([[T9, 560, 1000, 1.06], [T10 + 0.4, 590, 960, 1.3]], t), o: t => ({ portao: vai(T9 - 0.2, A.portao, t), k: vai(T9, T10 + 0.5, t) }), labels: [] },
    // 10 — o Válter gritando
    { id: 'valter', t0: T10, set: 'patrao', dis: 0.45, cam: t => camKeys([[T10, 540, 830, 1.62], [A.gritava, 540, 850, 1.45], [T11 + 0.4, 540, 900, 1.08]], t) },
    // 11 — retrovisor
    { id: 'retrovisor', t0: T11, set: 'espelho', dis: 0.55, cam: t => camKeys([[T11, 560, 900, 1.0], [A.ultima, 545, 880, 1.06], [T12 + 0.5, 535, 850, 1.18]], t), o: t => ({ k: vai(T11, T13, t) }), labels: [] },
    // 12 — o xale vermelho na janela
    { id: 'xale', t0: T12, set: 'espelho', dis: 0.5, cam: t => camKeys([[T12, 535, 850, 1.18], [A.vermelho, 525, 830, 1.45], [A.parado, 525, 830, 1.5], [T13 + 0.5, 535, 845, 1.28]], t), o: t => ({ k: vai(T11, T13, t) }) },
    // 13 — a pergunta
    { id: 'pergunta', t0: T13, set: 'onibus', dis: 0.6, still: true, cam: t => camKeys([[T13, 705, 1215, 1.42], [A.saido, 728, 1250, 1.56], [A.end + 0.9, 738, 1262, 1.62]], t),
      o: t => ({ moving: false, lights: 0.4, flicker: false, noPoles: true, catraca: false, led: 'ÚLTIMA LINHA', bento: { light: { dir: [-0.6, -0.6], rim: '#ffcf7a', rimW: 9 }, pose: resp('idle', t, 0, { uaL: 30, faL: -60, uaR: -30, faR: 60 }), face: { look: [0, 0], turn: lerp(0.3, 0, vai(T13, A.pergunta + 0.3, t)), brow: 'worry', wide: 0.15, mouth: speaking(t), blink: blinkAt(t) } },
        pax: { zelia: { hide: true }, kaua: { hide: true }, nina: { hide: true }, marta: { hide: true } } }) },
  ];
  EP.thumb = { shot: 'conta', t: A.minutos + 1.0, cam: { x: 590, y: 735, z: 1.2, r: 0 }, l1: 'SÓ 40', l2: 'MINUTOS' };
}
