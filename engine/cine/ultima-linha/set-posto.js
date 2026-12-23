// set-posto.js — POSTO SERRA AZUL (carregar depois de set-cidade.js: usa window.CID). Opções com padrão; câmeras {x,y,z}.
//
// SETS.posto   exterior à noite, um mundo só: pátio com bombas (x -300..1400) e fundo da loja com os vinte (x -2100..-600).
//   o.bus      0..1  ônibus entra pela esquerda e para na ilha de trás (padrão 1) · o.lit 0..1 salão aceso (padrão .0) · o.farol (padrão: aceso só andando)
//   o.frentista {x | k, look, who}   k 0..1 = posição no vai e vem (x 330..600); look 0 = de 3/4 passando pano na bomba, 1 = parado olhando a câmera. null = sem ele
//   o.kaua     {pose, face, x} abastecendo com a mangueira (padrão null = ninguém)
//   o.crowd    {n:20, k:0..1}  figurantes atrás da loja: 0 = de costas, 1 = todos de frente (padrão {n:20,k:0}; só desenha se a câmera enxerga)
//   o.toque    0..1 clarão/vibração extra dos letreiros (padrão 0)
//   aberto {545,1160,.64} · médio {560,1230,1.05} · frentista {x do frentista,1230,2.1} (padrão 465) · Kauã no tanque {800,1130,2.4} · loja {-60,1010,1.6} · vinte {-1250,1220,.92} · rostos dos vinte {-1250,1080,1.7}
// SETS.bomba   o.litros (padrão gira com t) · o.preco (padrão litros×6,19) · o.unit '6,19' · o.fluxo 0..1 (combustível correndo; padrão 1) · o.refl 0..1 frentista no vidro (.4) · o.look 0..1
//   aberto {540,960,1} · visor {400,640,1.55} · bico no tanque {760,1080,1.7}
// SETS.janela  o.face · o.pose (Marta) · o.refl 0..1 (.42) · o.look 0..1 (o reflexo vira o rosto) · o.lit 0..1 luz do salão (.35) · o.bafo 0..1 (.5)
//   aberto {540,960,1} · rosto {500,760,1.6} · reflexo {770,760,1.8}
(() => {
  const { P, R, S, G, T, Q, clip, DEFS, glow, cone, moon, who, fog, onibus, virar, poca, papel } = window.CID;
  const LP = { dir: [-0.3, -1], rim: '#dff6ff', rimW: 7 }, LK = { dir: [0.6, -0.8], rim: '#dff6ff', rimW: 7 };
  const Z = ['z1', 'z2', 'z3', 'z4', 'z5', 'z6'];
  const fig = i => who('f' + (i % 6 + 1), Z[i % 6]);
  // pano: braço esquerdo (lado da bomba) esfregando
  const wipe = (t, l) => { const a = t * 3.4, q = 1 - l; return { ...POSES.idle, torso: 3 * q, head: 9 * q - 3 * l, uaL: lerp(16, 82 + Math.sin(a) * 15, q), faL: lerp(6, 62 + Math.cos(a) * 22, q), uaR: -10, faR: 6, thL: 5, thR: -5 }; };
  const maoL = (p, s) => { const d = v => v / 57.3, r0 = (x, y, a) => [x * Math.cos(d(a)) - y * Math.sin(d(a)), x * Math.sin(d(a)) + y * Math.cos(d(a))]; let [x, y] = r0(0, 150, p.faL); [x, y] = r0(x, y + 146, p.uaL); [x, y] = r0(x - 92, y - 270, p.torso); return [x * s, y * s]; };
  const pano = (x, y, s, t) => G(x, y, s, P(`M-44,-26 Q-10,-42 40,-24 Q56,6 40,34 L30,${Q(62 + Math.sin(t * 6) * 8)} L8,38 L-14,${Q(70 + Math.cos(t * 6) * 8)} L-34,32 Q-58,4 -44,-26 Z`, '#c96a4a', 6) + S('M-24,-8 q20,-10 44,2 M-20,14 q20,-8 40,2', '#8a3f2a', 5));
  function frentista(t, x, y, s, l, id) {
    const w = id || who('frentista', 'z2'), pose = wipe(t, l), [mx, my] = maoL(pose, s);
    let q = drawChar({ who: w, pose, face: { mouth: 0.25 * l, look: [-(1 - l), 0], turn: -(1 - sstep(0, 1, l)) }, light: LP, x, y, scale: s, t });
    return q + pano(x + mx, y + my, s * 1.05, l > 0.6 ? 0 : t);
  }
  // bomba de combustível de corpo inteiro, base em (0,0), ~600 de altura
  function bomba(t, x, y, s, o = {}) {
    let b = `<ellipse cx="0" cy="4" rx="170" ry="16" fill="#000" opacity=".4"/>` + obj(rect(-118, -600, 236, 600, 16), '#e9ecef', '#a4acb6', 14) + R(-118, -600, 236, 84, '#2458b0', 6, 14) + P('M-92,-528 L-40,-584 L-8,-552 L26,-590 L92,-528 Z', '#8fd0ff', 4) + S('M-118,-512 H118', '#f2b33a', 9);
    b += R(-96, -492, 192, 150, '#10151c', 6, 8) + R(-84, -482, 168, 56, '#8fb89a', 3, 4) + T(0, -442, o.v || '0034,72', 36, '#12301c') + R(-84, -416, 168, 56, '#8fb89a', 3, 4) + T(0, -376, o.p || '0214,91', 36, '#12301c') + P('M-96,-342 L-20,-492 H30 L-46,-342 Z', '#fff', 0, 'opacity=".13"');
    b += R(-96, -322, 90, 60, '#f2b33a', 5, 6) + T(-51, -282, 'S10', 30, '#1a1a1a') + R(6, -322, 90, 60, '#c0303a', 5, 6) + T(51, -284, 'COMUM', 20, '#fff') + `<circle cx="-60" cy="-214" r="30" fill="#fff" stroke="#c0303a" stroke-width="8"/>` + S('M-80,-194 L-40,-234', '#c0303a', 8) + R(-20, -238, 116, 48, '#f4f0dc', 4, 4) + T(38, -206, 'DESLIGUE O MOTOR', 10, '#222') + S('M-90,-150 H90 M-90,-126 H90 M-90,-102 H90', '#7d8590', 5) + P('M-60,-60 q30,-16 60,2 t50,-4', 'none', 0) + S('M-100,-30 q40,-22 90,-6 t100,-8', '#8a7a60', 8, 'opacity=".5"');
    const sd = o.lado || 1; b += R(sd > 0 ? 118 : -146, -440, 28, 90, '#30353f', 5, 6);
    if (!o.semBico) b += P(`M${sd * 128},-420 h${sd * 40} l${sd * 10},22 h${-sd * 26} v40 h${-sd * 20} Z`, '#1c1f26', 5) + S(`M${sd * 140},-362 Q${sd * 210},-60 ${sd * 150},-80 Q${sd * 118},-100 ${sd * 118},-540`, '#14161c', 13);
    return G(x, y, s, b);
  }
  const mariposa = (t, x, y, i, r = 60, s = 1) => { const a = t * (2.1 + i * 0.37) + i * 2.1, mx = x + Math.cos(a) * r * (0.7 + 0.3 * Math.sin(t * 3 + i)), my = y + Math.sin(a * 1.4) * r * 0.5, f = Math.abs(Math.sin(t * 24 + i)); return `<g transform="translate(${Q(mx)},${Q(my)}) rotate(${Q(Math.sin(a) * 40)}) scale(${s * 0.6})"><path d="M0,0 L${Q(-16 * f - 3)},-10 L${Q(-12 * f - 2)},7 Z M0,0 L${Q(16 * f + 3)},-10 L${Q(12 * f + 2)},7 Z" fill="#efe6c8" stroke="#5a4a34" stroke-width="2"/></g>`; };
  const carro = (t, x, y, s, col, o = {}) => { const bl = Math.sin(t * 9.4 + x) > 0 ? 1 : 0.1; return G(x, y, s, P('M-200,0 Q-206,-60 -170,-68 L-110,-76 L-66,-132 H60 L116,-76 L176,-66 Q206,-58 200,0 Z', col, 8) + P('M-94,-78 L-56,-120 H-8 V-78 Z M6,-120 H50 L92,-78 H6 Z', '#141a2c', 5) + (o.porta ? P('M-8,-78 L-60,-60 V20 L-8,2 Z', col, 6) : '') + `<circle cx="-118" cy="2" r="34" fill="#14151a" stroke="${INK}" stroke-width="6"/><circle cx="118" cy="2" r="34" fill="#14151a" stroke="${INK}" stroke-width="6"/>` + (o.pisca ? `<circle cx="-192" cy="-36" r="11" fill="#ffae3a" opacity="${bl}"/><circle cx="192" cy="-36" r="11" fill="#ffae3a" opacity="${bl}"/>` + glow(192, -36, 100, 'am', 0.8 * bl) + glow(-192, -36, 100, 'am', 0.8 * bl) : '')); };
  const pneus = (x, y, s, n) => G(x, y, s, [...Array(n)].map((_, i) => `<ellipse cx="${(i % 2) * 6}" cy="${-22 - i * 40}" rx="76" ry="30" fill="#1b1d24" stroke="${INK}" stroke-width="6"/>` + S(`M${-60 + (i % 2) * 6},${-20 - i * 40} q60,26 124,0`, '#3a3e4a', 5)).join('') + `<ellipse cx="0" cy="${-32 - (n - 1) * 40}" rx="36" ry="12" fill="#0a0b10"/>`);
  const cone_ = (x, y, s, r = 0) => G(x, y, s, P('M-46,0 H46 V-12 H16 L6,-104 H-6 L-16,-12 H-46 Z', '#f0702a', 6) + P('M-14,-34 L-10,-64 H10 L14,-34 Z', '#f4f0e8', 4), r);
  // geometria
  const SOLO = 1190;
  function fundoCidade(t, c) {
    let s = par(c, 0.2, sky(-3200, -900, 6600, 3000) + moon(300, 60, 56) + [[-600, 200, 420], [700, 330, 380], [1400, 120, 300], [-1700, 260, 460]].map(([x, y, w]) => `<ellipse cx="${x + t * 5}" cy="${y}" rx="${w}" ry="24" fill="#3a4680" opacity=".45"/>`).join(''));
    s += par(c, 0.35, P('M-2600,1100 V820 L-1900,700 L-1300,770 L-700,650 L-200,730 L300,600 L620,690 L1000,560 L1500,700 L2400,640 V1100 Z', '#151c3e', 5) + G(-500, 1010, 0.5, cityRow(0, 0, '#1b2550')) + [0, 1, 2, 3, 4, 5].map(j => { const p = (t * 0.06 + j / 6) % 1; return `<circle cx="${Q(1130 + p * 120)}" cy="${Q(760 - p * 380)}" r="${Q(24 + p * 80)}" fill="#3a4068" opacity="${Q((1 - p) * 50) / 100}"/>`; }).join('') + glow(1130, 780, 130, 'fi', 0.6 + 0.15 * Math.sin(t * 9), 70));
    // viaduto do Anel com carros largados
    let v = S([...Array(9)].map((_, i) => `M${-2300 + i * 520},760 V560 q0,-22 26,-22 h44`).join(' '), '#141828', 13) + [...Array(9)].map((_, i) => i % 3 === 1 ? glow(-2226 + i * 520, 548, 170, 'am', 0.75) : '').join('');
    v += carro(t, -1950, 806, 0.62, '#6a3a44', { pisca: 1 }) + carro(t, -1600, 806, 0.62, '#4a5a7a', { porta: 1 }) + carro(t, -1180, 806, 0.66, '#8a8c94') + carro(t, -640, 806, 0.62, '#4a5a7a', { porta: 1 }) + carro(t, -290, 806, 0.66, '#7a3a40') + carro(t, 150, 806, 0.62, '#9a9ca4', { pisca: 1 }) + carro(t, 520, 806, 0.62, '#3f6a5a') + G(980, 806, 1, P('M-190,0 V-150 H70 V0 Z', '#7a7468', 7) + P('M76,0 V-112 H130 L170,-62 V0 Z', '#a04a34', 7) + P('M92,-98 H124 L148,-62 H92 Z', '#141a2c', 4) + `<circle cx="-120" cy="2" r="24" fill="#14151a" stroke="${INK}" stroke-width="5"/><circle cx="110" cy="2" r="24" fill="#14151a" stroke="${INK}" stroke-width="5"/>`) + carro(t, 1330, 806, 0.62, '#8a7a4a', { pisca: 1, porta: 1 }) + carro(t, 1680, 806, 0.62, '#4a5a7a');
    v += P('M-2700,796 H2700 V836 H-2700 Z', '#5a607a', 6) + P('M-2700,836 H2700 V900 H-2700 Z', '#3a405a', 6) + S('M-2700,806 H2700', '#8a92b0', 4) + [...Array(9)].map((_, i) => P(`M${-2420 + i * 560},900 h120 l-22,34 v400 h-76 v-400 Z`, '#343a54', 6)).join('') + G(700, 870, 1, S('M-60,8 q14,-34 34,0 t30,0 q20,-30 30,2 t34,-6', '#7a5a8a', 7));
    s += par(c, 0.72, v);
    return s + fog(t, 1080, 7, 19, 0.6, 5200, -2600, 100);
  }
  function loja(t, fk, tq) { // x -560..330, base SOLO
    const nb = (Math.sin(t * 27) > 0.55 && Math.sin(t * 2.3) > 0.2) ? 0.25 : 1; let s = '';
    s += obj('M-560,770 H330 V1190 H-560 Z', '#5a6a94', '#3a4668', 16) + P('M-580,752 H350 V800 H-580 Z', '#2a3a6a', 6) + S('M-560,1120 H-300 M220,1120 H330', '#c0303a', 14);
    s += R(-330, 846, 560, 330, '#cfeee6', 7) + R(-330, 846, 560, 330, '#8fd6cc', 0, 0, `opacity="${0.35 + 0.35 * (1 - fk)}"`);
    // prateleiras e balcão
    const pr = ['#c0503a', '#e0b050', '#3f7a8a', '#7a4a7a', '#5a8a5a', '#d98a6a']; for (let j = 0; j < 3; j++) { s += S(`M-318,${936 + j * 66} H18`, '#5a7a80', 7); for (let i = 0; i < 13; i++) if ((i * 7 + j * 3) % 11 > 1) s += R(-312 + i * 25, 906 + j * 66 - (i % 3) * 5, 19, 28 + (i % 3) * 5, pr[(i * 5 + j) % 6], 2.5, 2); }
    s += R(-318, 1090, 150, 84, '#7a5a3a', 5) + P('M-150,1174 l20,-40 h70 l24,40 Z', '#e8dcc0', 4) + [0, 1, 2, 3].map(i => R(-130 + i * 34, 1140 + (i % 2) * 10, 20, 28, pr[i], 3, 3)).join('');
    s += S('M-330,1010 H20 M-160,846 V1176', '#33405e', 7) + R(30, 846, 200, 330, '#a8dcd4', 7) + S('M130,846 V1176', INK, 7) + S('M112,990 v60 M148,990 v60', '#33405e', 8) + R(46, 920, 74, 46, '#f4f0e8', 4) + T(83, 951, 'ABERTO', 16, '#c0303a');
    s += P('M-320,1176 L-120,846 H-60 L-260,1176 Z M50,1176 L170,846 H200 L80,1176 Z', '#fff', 0, 'opacity=".16"') + S('M-250,870 l30,60 l-24,30 l40,50 M-220,930 l60,10 M-196,1010 l50,-20', '#f4ffff', 4, 'opacity=".8"');
    // letreiro neon
    s += R(-300, 690, 500, 92, '#141a34', 6, 14) + T(-50, 754, 'CONVENIÊNCIA', 50, '#2a1a34') + `<g opacity="${nb}">` + T(-50, 754, 'CONVENIÊNCIA', 50, '#ff8ac6', `stroke="#ff4fa0" stroke-width="3" paint-order="stroke"`) + glow(-50, 738, 420, 'pk', 0.45 + 0.2 * tq, 130) + '</g>' + G(268, 734, 1, `<circle r="42" fill="#141a34" stroke="#4fe0ff" stroke-width="7"/>` + T(0, 13, '24H', 32, '#aef2ff') + glow(0, 0, 100, 'cy', 0.5));
    // luz da vitrine no chão
    s += cone('M-330,1190 H230 L330,1420 H-460 Z', 'wh', 0.3);
    // geladeira de gelo, botijões, compressor, pneus
    s += G(-440, 1200, 1, obj(rect(-86, -200, 172, 200, 8), '#e4eef4', '#9fb0c0', 10) + R(-74, -188, 148, 56, '#2f7ac0', 4, 5) + T(0, -146, 'GELO', 42, '#fff', 'letter-spacing="4"') + R(-72, -120, 66, 104, '#bfe4f4', 5, 4) + R(6, -120, 66, 104, '#bfe4f4', 5, 4) + S('M-60,-30 l20,-60 M20,-30 l20,-60', '#fff', 5) + S('M-14,-90 v40 M14,-90 v40', '#5a6a7a', 6));
    s += pneus(408, 1208, 0.86, 4) + G(520, 1206, 1, R(-38, -150, 76, 150, '#c0303a', 6, 8) + `<circle cx="0" cy="-112" r="24" fill="#f4f0e8" stroke="${INK}" stroke-width="5"/>` + S('M0,-112 l12,-12', '#c0303a', 5) + T(0, -56, 'AR', 34, '#fff') + S('M38,-80 q50,20 26,62 q-20,24 -40,2 q-8,-26 20,-30', '#14161c', 9));
    return s;
  }
  function totem(t, fk) { // placa de preços
    let b = R(-14, -20, 28, 860, '#3a4058', 6) + obj(rect(-140, -330, 280, 470, 16), '#2458b0', '#173a78', 12) + P('M-112,-222 L-44,-300 L-6,-258 L36,-306 L112,-222 Z', '#8fd0ff', 6) + S('M-60,-282 l16,-18 l14,16 M20,-288 l16,-18 l20,22', '#fff', 7) + T(0, -178, 'SERRA AZUL', 38, '#fff');
    [['DIESEL', '6,19'], ['GASOLINA', '6,48'], ['ETANOL', '4,37']].forEach(([a, p], i) => { const on = i === 1 && fk < 0.5 ? 0.3 : 1; b += R(-122, -156 + i * 96, 244, 84, '#0c1220', 5, 6) + `<text x="-110" y="${-128 + i * 96}" font-family="M9" font-size="20" fill="#cfe0ff">${a}</text>` + `<text x="112" y="${-86 + i * 96}" text-anchor="end" font-family="M9" font-size="50" fill="#ffb02e" opacity="${on}">${p}</text>`; });
    return b + glow(0, -60, 330, 'cy', 0.22);
  }
  // os vinte: posições fixas em 4 fileiras
  const VINTE = (() => { const r = rng(91); r(); const a = []; [[5, 1330, 0.36], [5, 1410, 0.43], [5, 1520, 0.52], [5, 1670, 0.64]].forEach(([n, y, s], f) => { for (let i = 0; i < n; i++) { const w = 1010 + f * 60; a.push({ x: -1250 + (i - (n - 1) / 2 + (f % 2 ? 0.25 : -0.25)) * w / n + (r() - 0.5) * 40, y: y + (r() - 0.5) * 24, s: s * (0.94 + r() * 0.12), f, d: r(), hd: (r() - 0.5) * 14 }); } }); const ord = [17, 12, 7, 2, 16, 18, 11, 13, 6, 8, 1, 3, 15, 19, 10, 14, 5, 9, 0, 4]; ord.forEach((q, i) => { a[q].o = i; }); return a; })();
  function quintal(t, c, o) {
    const cr = o.crowd || {}, n = cr.n ?? 20, k = cr.k ?? 0, lz = Math.sin(t * 19) > 0.8 && Math.sin(t * 1.9) > 0 ? 0.55 : 1; let s = '';
    // muro, grade, fundo da loja, caixa d'água
    s += obj('M-2300,960 H-640 V1230 H-2300 Z', '#4a5270', '#323850', 12) + S('M-2300,1010 H-640 M-2300,1070 H-640 M-2300,1130 H-640 M-2300,1180 H-640', '#3a4060', 4) + P('M-2310,944 H-630 V968 H-2310 Z', '#6a7294', 5) + S([...Array(26)].map((_, i) => `M${-2290 + i * 64},944 v-90 l-22,-22`).join(' '), '#20263c', 7) + S([...Array(3)].map((_, i) => `M-2300,${922 - i * 32} H-640`).join(' ') + ' M-2320,834 H-660', '#59628a', 3) + T(-1640, 1110, 'PROIBIDO', 54, '#8a92b4', 'opacity=".5" letter-spacing="6"') + T(-1640, 1160, 'JOGAR LIXO', 40, '#8a92b4', 'opacity=".5" letter-spacing="4"');
    s += G(-2020, 1240, 1, S('M-90,0 L-60,-520 M90,0 L60,-520 M-84,-120 L72,-300 M84,-120 L-72,-300 M-78,-200 H78 M-68,-380 H68', '#2a304a', 16) + obj('M-120,-520 V-700 Q0,-760 120,-700 V-520 Z', '#4a78b0', '#2c4c78', 14) + S('M-120,-640 Q0,-610 120,-640', '#8fb8e0', 5));
    s += obj('M-900,770 H-548 V1236 H-900 Z', '#4a5880', '#2f3a58', 14) + P('M-916,752 H-540 V796 H-916 Z', '#2a3a6a', 6) + R(-800, 930, 150, 300, '#7a4a3a', 7) + S('M-780,1080 h14', '#d9b24a', 10) + T(-725, 1000, 'SÓ FUNC.', 24, '#e8d8c0') + R(-880, 850, 64, 46, '#8a92a8', 5, 4) + S('M-872,862 h48 M-872,874 h48 M-872,886 h48', '#4a5268', 4);
    // luminária do fundo
    s += S('M-725,900 v-26 q0,-20 -24,-20', '#1a1e2c', 10) + P('M-790,850 h70 l-12,30 h-46 Z', '#2a2f40', 5) + glow(-755, 884, 230, 'am', 0.9 * lz) + cone('M-775,880 H-735 L-420,1500 H-1180 Z', 'am', 0.34 * lz) + [0, 1, 2, 3].map(i => mariposa(t, -755, 890, i, 66, 0.9)).join('');
    // chão do fundo: brita, caçamba, tambores, botijões
    s += glow(-1100, 1560, 760, 'am', 0.2 * lz, 190) + S('M-1900,1400 h60 M-1700,1500 h40 M-1500,1360 h50 M-1040,1720 h70 M-1450,1800 h60 M-800,1500 h50 M-1800,1700 h80', '#4a5270', 6);
    s += G(-1830, 1330, 1, obj('M-170,-150 H170 L146,0 H-146 Z', '#3f7a5a', '#26503a', 12) + P('M-186,-172 H186 V-144 H-186 Z', '#2f5f46', 6) + P('M-120,-172 q20,-60 70,-50 q30,-34 70,0 q50,-6 60,50 Z', '#1a1c26', 6)) + G(-960, 1262, 1, [0, 1, 2].map(i => R(-90 + i * 58, -104, 50, 104, '#5a90b8', 5, 14) + R(-78 + i * 58, -118, 26, 18, '#8a94a0', 4, 4)).join('') + S('M-104,0 V-140 H92 V0 M-104,-70 H92', '#2a304a', 6));
    s += poca(-1330, 1850, 330, 44, S('M-1250,1800 V1900', '#ffc861', 44, `opacity="${0.55 * lz}"`)) + poca(-820, 1990, 230, 36, '') + S([...Array(9)].map((_, i) => `M${-1720 + i * 118},1740 l-8,-${26 + (i * 13) % 22} M${-1712 + i * 118},1740 l8,-${20 + (i * 7) % 20}`).join(' '), '#3a5a4a', 6);
    if (n > 0) { const L = { dir: [0.7, -0.7], rim: '#ffd89a', rimW: 8 }; VINTE.map((p, i) => ({ ...p, i })).filter(p => p.o < n && Math.abs(p.x - c.x) < 540 / c.z + 170 * p.s).sort((a, b) => a.y - b.y).forEach(p => { const kk = clamp(k * 1.12 - p.d * 0.12), sw = Math.sin(t * 1.1 + p.i) * 1.6; s += virar({ who: fig(p.i), pose: { ...POSES.idle, torso: sw, head: p.hd * (1 - kk) + 5, uaL: 5, faL: -2, uaR: -5, faR: 2 }, face: { mouth: 0.28 * kk }, light: L, x: p.x, y: p.y - p.s * 445, scale: p.s, t }, sstep(0, 1, kk), p.i % 2 ? 1 : -1); if (p.i % 5 === 4) s += fog(t, p.y - 10, 3, 60 + p.i, 0.45, 1900, -2200, 44); }); }
    return s;
  }
  function posto(t, c, o = {}) {
    const vx = 540 / c.z + 60, x0 = c.x - vx, x1 = c.x + vx, tq = o.toque ?? 0, bk = o.bus ?? 1, f = o.frentista === undefined ? {} : o.frentista;
    const fk = Math.sin(t * 31) > 0.3 && Math.sin(t * 1.7) > 0.35 ? 0.25 : (Math.sin(t * 53) > 0.9 ? 0.6 : 1), patio = x1 > -420;
    let s = DEFS + fundoCidade(t, c);
    // piso
    s += P('M-3000,1186 H3000 V3400 H-3000 Z', '#272d44', 5) + S('M-3000,1206 H3000', '#4a5272', 5) + S('M-520,1190 L-1100,2600 M330,1190 L500,2600 M860,1190 L1500,2600 M-100,1190 L-300,2600 M-3000,1450 H3000 M-3000,1800 H3000', '#1e2338', 6);
    if (x0 < -560) s += quintal(t, c, o);
    if (!patio) return s + par(c, 1.2, fog(t, 1900, 6, 44, 0.55, 5200, -2700, 130));
    s += loja(t, fk, tq);
    s += G(1246, 640, 0.96, totem(t, fk)) + R(1180, 1090, 900, 110, '#4a5270', 6) + S('M1180,1112 H2080', '#6a7294', 5) + P('M1560,1190 q-60,-120 20,-190 q80,-60 140,20 q110,-10 110,90 q10,60 -30,80 Z', '#1f4038', 6);
    // pilares de trás + forro da cobertura com luminárias
    for (const px of [610, 1010]) s += obj(rect(px - 20, 640, 40, 690), '#dfe6ee', '#939eae', 8) + R(px - 20, 1190, 40, 60, '#f2b33a', 5) + S(`M${px - 18},1240 l36,-36`, INK, 8);
    s += P('M-420,520 H1070 L1000,668 H40 Z', '#8a98b8', 7) + P('M-420,520 H1070 L1060,544 H-376 Z', '#3a4666', 0) + S('M160,520 L290,668 M540,520 L570,668 M860,520 L820,668 M-280,592 H1034', '#5f6c8e', 5);
    const LUM = [[-60, 560, 1], [330, 560, fk], [720, 560, 1], [970, 560, 0.12], [200, 628, 1], [470, 628, 1], [740, 628, fk], [930, 628, 1]];
    for (const [lx, ly, a] of LUM) { const w = ly < 600 ? 74 : 54, h = ly < 600 ? 13 : 9; s += P(`M${lx - w},${ly - h} H${lx + w} L${lx + w - 14},${ly + h} H${lx - w + 14} Z`, '#4a5470', 5) + `<path d="M${lx - w + 14},${ly - h + 5} H${lx + w - 14} L${lx + w - 24},${ly + h - 4} H${lx - w + 24} Z" fill="#f4fff8" opacity="${a}"/>` + glow(lx, ly, w * 2.6, 'wh', 0.6 * a, 70); }
    s += cone('M-120,580 H20 L190,1720 H-330 Z', 'wh', 0.12) + cone('M270,580 H400 L640,1720 H90 Z', 'wh', 0.17 * fk) + cone('M660,580 H790 L1080,1720 H470 Z', 'wh', 0.15);
    // luz no chão e poças
    s += glow(420, 1560, 760, 'wh', 0.2, 150) + glow(860, 1370, 560, 'wh', 0.2, 60);
    // ilha de trás, ônibus, bomba de trás e Kauã
    const e = 1 - Math.pow(1 - clamp(bk), 2.4), bx = lerp(-1500, 1050, e), mov = bk > 0 && bk < 1;
    if (bk > 0) { s += onibus(t, bx, 1186 + (mov ? Math.sin(t * 23) * 1.6 : 0), 0.62, { lit: o.lit ?? 0, farol: o.farol ?? (mov ? 1 : 0), tampa: !!o.kaua, roll: bx + 1500 }); }
    s += `<path d="M540,1372 Q540,1350 566,1350 H1330 Q1356,1350 1356,1372 V1394 H540 Z" fill="#8a93ac" stroke="${INK}" stroke-width="6"/>` + S('M556,1360 H1340', '#c4cce0', 5) + S([...Array(13)].map((_, i) => `M${560 + i * 62},1392 l22,-24`).join(' '), '#f2b33a', 9);
    const kx = (o.kaua && o.kaua.x) || 812;
    s += bomba(t, 650, 1356, 0.6, { v: '0034,72', semBico: !!o.kaua }) + bomba(t, 1250, 1356, 0.6, { v: '0000,00', p: '0000,00', lado: -1 });
    if (o.kaua) { const pose = o.kaua.pose || { ...POSES.idle, torso: 3, head: 6 + Math.sin(t * 1.4) * 2, uaL: 14, faL: -28, uaR: -38 + Math.sin(t * 1.4), faR: -46, thL: 5, thR: -5 }; const d = v => v / 57.3, ks = 0.36, ky = 1378 - 445 * ks; let vx_ = -Math.sin(d(pose.faR)) * 150, vy = Math.cos(d(pose.faR)) * 150 + 146, q = d(pose.uaR), ax = vx_ * Math.cos(q) - vy * Math.sin(q) + 92, ay = vx_ * Math.sin(q) + vy * Math.cos(q) - 270; q = d(pose.torso || 0); const hx = kx + (ax * Math.cos(q) - ay * Math.sin(q)) * ks, hy = ky + (ax * Math.sin(q) + ay * Math.cos(q)) * ks, tx = 1050 - 200 * 0.62, ty = 1186 + 76 * 0.62;
      s += S(`M686,1110 Q720,1420 ${Q(lerp(686, hx, 0.6))},1390 Q${Q(hx - 14)},1360 ${Q(hx)},${Q(hy)}`, INK, 13) + S(`M686,1110 Q720,1420 ${Q(lerp(686, hx, 0.6))},1390 Q${Q(hx - 14)},1360 ${Q(hx)},${Q(hy)}`, '#3a3f4c', 7);
      s += S(`M${Q(hx)},${Q(hy)} L${tx},${ty}`, INK, 15) + S(`M${Q(hx)},${Q(hy)} L${tx},${ty}`, '#aab4c0', 8);
      s += drawChar({ who: 'kaua', pose, face: o.kaua.face || { brow: 'worry', look: [0.7, 0.4], turn: 0.4, blink: blinkAt(t) }, light: LK, x: kx, y: ky, scale: ks, t }) + G(hx, hy, 0.36, P('M-34,-30 H30 L60,-16 V14 L20,20 L8,60 H-20 L-22,20 H-34 Z', '#c0303a', 7)); }
    // testeira da cobertura e pilares da frente
    s += obj('M-440,330 H1086 V524 H-440 Z', '#e4eaf2', '#a8b2c4', 18) + P('M-440,478 H1086 V524 H-440 Z', '#2458b0', 6) + S('M-440,470 H1086', '#f2b33a', 10) + S('M-440,342 H1086', '#fff', 6) + S('M-300,360 q10,60 -4,100 M880,356 q-8,50 4,90 M1040,360 q8,70 0,100', '#a08a70', 6, 'opacity=".5"');
    const nz = Math.sin(t * 41) > 0.2 && Math.sin(t * 1.3 + 2) > 0.55 ? 0.12 : 1;
    s += P('M-20,454 L36,376 L66,412 L104,362 L166,454 Z', '#2458b0', 6) + S('M20,398 l16,-20 l14,16 M90,384 l14,-20 l18,28', '#fff', 7);
    s += `<text x="186" y="438" font-family="M9" font-size="70" letter-spacing="2" fill="#1c4a9a" stroke="${INK}" stroke-width="4" paint-order="stroke">POSTO SERRA <tspan fill="${nz < 0.5 ? '#5a6a90' : '#2f8fff'}">AZUL</tspan></text>` + glow(870, 414, 260, 'cy', 0.4 * nz, 110) + glow(440, 414, 420, 'bl', 0.3, 110);
    s += [0, 1, 2, 3, 4].map(i => mariposa(t, 330, 590, i, 90, 1.1)).join('');
    // ilha da frente: bomba grande, balde, frentista
    s += `<path d="M-420,1700 Q-420,1660 -380,1660 H640 Q684,1660 684,1700 V1738 H-420 Z" fill="#9aa3bc" stroke="${INK}" stroke-width="8"/>` + S('M-400,1674 H660', '#d4dcee', 7) + S([...Array(12)].map((_, i) => `M${-390 + i * 92},1734 l40,-44`).join(' '), '#f2b33a', 16);
    s += G(-250, 0, 1, obj(rect(-31, 520, 62, 1150), '#e6ecf4', '#98a4b6', 12) + R(-31, 1440, 62, 110, '#f2b33a', 6) + S('M-26,1540 l54,-54 M-26,1490 l40,-40', INK, 14) + R(-23, 1250, 46, 120, '#c0303a', 5, 10) + S('M0,1250 v-26 h26', '#1a1a1a', 8));
    s += bomba(t, 150, 1672, 0.98, { v: '0000,00', p: '0000,00', lado: -1 });
    s += G(660, 1672, 1, P('M-52,-96 H52 L40,0 H-40 Z', '#3a8ac0', 7) + `<ellipse cx="0" cy="-96" rx="52" ry="15" fill="#8ab4c8" stroke="${INK}" stroke-width="6"/>` + S('M-52,-98 Q0,-170 52,-98', '#c4ccd8', 7) + P('M20,-104 Q60,-110 58,-70 L66,-30 L44,-40 L34,-80 Z', '#d9d4c4', 5));
    if (f) { const l = clamp(f.look ?? 0), fx = f.x ?? lerp(395, 500, f.k ?? (0.5 - 0.5 * Math.cos(t * 0.8))); s += frentista(t, fx, 1690 - 445 * 0.62, 0.62, l, f.who && CAST[f.who] ? f.who : null); }
    // poças, cones, óleo
    const rf = S('M250,1820 V1960', '#eafaff', 40, `opacity="${0.5 * fk}"`) + S('M360,1820 V1960', '#ff7ab8', 26, 'opacity=".45"') + S('M130,1820 V1960', '#4fa0ff', 34, 'opacity=".4"');
    s += poca(240, 1880, 330, 46, rf) + poca(880, 1520, 210, 26, S('M880,1490 V1550', '#eafaff', 30, 'opacity=".5"') + S('M960,1490 V1550', '#ffb02e', 22, 'opacity=".4"')) + poca(860, 2100, 280, 48, S('M820,2050 V2150', '#eafaff', 60, `opacity="${0.35 * fk}"`) + S('M940,2050 V2150', '#4fa0ff', 34, 'opacity=".4"'));
    s += `<ellipse cx="560" cy="2010" rx="120" ry="24" fill="#171b2c"/>` + S('M500,2008 q40,-12 90,2', '#7a5aa0', 5, 'opacity=".6"') + S('M640,1610 q50,-10 90,4', '#171b2c', 9) + P('M700,1780 H980 V1764 L1050,1794 L980,1824 V1808 H700 Z', '#e8e0b0', 0, 'opacity=".28"');
    s += cone_(1010, 1660, 1.05) + cone_(1130, 1720, 1.1) + cone_(920, 1760, 1.05, 82) + papel(t, 5, -300, 1840, 1700) + papel(t, 12, -300, 1950, 1700);
    return s + par(c, 1.2, fog(t, 2080, 5, 44, 0.45, 3400, -1300, 130));
  }

  // =====================================================================
  const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  const SP = { a: [8, 0, 1], g: [8, 46, 1], d: [8, 92, 1], f: [0, 8, 0], b: [48, 8, 0], e: [0, 54, 0], c: [48, 54, 0] };
  const segd = (x, y, h) => h ? `M${x},${y + 5} l6,-6 h28 l6,6 l-6,6 h-28 Z` : `M${x + 5},${y} l6,6 v26 l-6,6 l-6,-6 v-26 Z`;
  function visor(txt, x, y, s, cor) { let on = '', off = '', cx = 0; for (const ch of txt) { if (ch === ',') { on += `M${cx - 10},94 h13 v13 l-8,16 h-7 l4,-16 h-2 Z`; cx += 12; continue; } for (const g in SP) { const [px, py, h] = SP[g], d = segd(cx + px, py, h); if (ch !== ' ' && SEG[ch].includes(g)) on += d; else off += d; } cx += 78; } return G(x, y, s, `<path d="${off}" fill="${cor}" opacity=".08"/><path d="${on}" fill="${cor}"/>`); }
  const fmt = (v, n) => { const [a, b] = Math.max(0, v).toFixed(2).split('.'); return a.padStart(n, ' ') + ',' + b; };
  function bombaClose(t, c, o = {}) {
    const lt = o.litros ?? t * 1.3, pr = o.preco ?? lt * 6.19, fx = o.fluxo ?? 1, l = clamp(o.look ?? 0), rf = o.refl ?? 0.4, K = CAST.kaua, tr = fx * Math.sin(t * 34) * 1.6;
    let s = DEFS + par(c, 0.4, sky(-900, -900, 3000, 2600) + P('M-900,200 H2200 V330 H-900 Z', '#e4eaf2', 8) + P('M-900,296 H2200 V330 H-900 Z', '#2458b0', 0) + glow(760, 380, 420, 'wh', 0.5, 140));
    // lateral do ônibus
    s += par(c, 0.92, P('M600,420 H2200 V2600 H520 Z', '#dfe3e8', 9) + P('M600,420 H700 L640,2600 H520 Z', '#a9b0b8', 0) + R(760, 200, 560, 420, '#0e1c2b', 10, 26) + P('M800,600 L960,220 H1030 L870,600 Z', '#cfe6ff', 0, 'opacity=".14"') + P('M588,900 H2200 V1300 H570 Z', '#2f6fd0', 8) + S('M590,916 H2200', '#6fa0ea', 8) + S('M572,1340 H2200', '#f2b33a', 26) + S('M700,680 H2200 M900,1370 V2300', '#aeb6bf', 6) + `<g fill="#8b939c">${[...Array(8)].map((_, i) => `<circle cx="${740 + i * 90}" cy="700" r="7"/>`).join('')}</g>` + S('M620,1560 q120,-50 260,-10 t300,-20 M600,1720 q160,-40 280,10', '#9a927c', 14, 'opacity=".45"'));
    // bocal do tanque com portinhola
    s += par(c, 0.92, P('M700,930 H1010 V1230 H700 Z', '#0c1420', 9) + P('M1010,930 L1190,890 V1200 L1010,1230 Z', '#2a62b8', 9) + S('M1030,960 L1160,930', '#6fa0ea', 6) + T(1098, 1080, 'DIESEL', 30, '#fff', 'transform="rotate(-8 1098 1080)"') + `<circle cx="850" cy="1080" r="104" fill="#565e6a" stroke="${INK}" stroke-width="9"/><circle cx="850" cy="1080" r="74" fill="#12151b" stroke="#8a94a2" stroke-width="10"/>` + S('M944,1140 q50,60 20,130', '#14161c', 9) + G(966, 1296, 1, `<circle r="44" fill="#30343c" stroke="${INK}" stroke-width="8"/>` + S('M-22,0 H22', '#6a7280', 12), Math.sin(t * 1.7) * 8));
    // ---- painel da bomba
    s += obj('M-300,250 H690 Q716,250 716,280 V2400 H-300 Z', '#e9ecef', '#a4acb6', 26) + P('M-300,250 H690 Q716,250 716,280 V392 H-300 Z', '#2458b0', 9) + P('M60,376 L130,286 L170,330 L216,276 L300,376 Z', '#8fd0ff', 6) + S('M112,310 l18,-22 l18,20 M202,296 l14,-18 l20,24', '#fff', 8) + T(480, 350, 'SERRA AZUL', 52, '#fff') + S('M-300,402 H716', '#f2b33a', 14);
    let v = R(40, 430, 640, 480, '#0d1219', 0);
    const cor = '#1b3a24', lcd = '#a6c9a2', fl = 0.93 + 0.07 * Math.sin(t * 47) * (Math.sin(t * 2.1) > 0.7 ? 1 : 0);
    v += `<g opacity="${Q(fl * 100) / 100}">` + R(64, 476, 592, 136, lcd, 5, 10) + R(64, 652, 592, 136, lcd, 5, 10) + '</g>' + `<text x="68" y="466" font-family="M9" font-size="28" fill="#dfe8f4" letter-spacing="4">TOTAL A PAGAR · R$</text><text x="68" y="642" font-family="M9" font-size="28" fill="#dfe8f4" letter-spacing="4">LITROS</text>`;
    // reflexo do frentista no vidro
    if (rf > 0) v += `<g opacity="${rf}">${frentista(t, 440, 1130, 0.94, l)}</g>` + `<g opacity="${rf * 0.8}">` + P('M40,430 H680 V456 L40,476 Z', '#eafaff', 0) + '</g>';
    v += visor(fmt(pr, 4), 122, 492, 1.0, cor) + visor(fmt(lt, 4), 122, 668, 1.0, cor) + R(64, 822, 270, 70, lcd, 4, 8) + `<text x="80" y="868" font-family="M9" font-size="24" fill="${cor}">R$/L</text><text x="320" y="874" text-anchor="end" font-family="M9" font-size="46" fill="${cor}">${o.unit || '6,19'}</text>` + R(356, 822, 300, 70, '#f2b33a', 4, 8) + T(506, 870, 'DIESEL S10', 38, '#1a1a1a');
    v += P('M40,910 L300,430 H400 L140,910 Z M440,910 L680,470 V560 L490,910 Z', '#fff', 0, 'opacity=".08"') + S('M560,440 q10,40 -4,80 M100,440 q-6,50 6,110', '#fff', 5, 'opacity=".18"') + [...Array(16)].map((_, i) => { const r = rng(i * 17 + 3); r(); return `<circle cx="${Q(50 + r() * 620)}" cy="${Q(440 + r() * 460)}" r="${Q(2 + r() * 4)}" fill="#dff0ff" opacity=".4"/>`; }).join('');
    s += clip(rect(40, 430, 640, 480, 22), v) + `<path d="${rect(40, 430, 640, 480, 22)}" fill="none" stroke="#59616e" stroke-width="22"/><path d="${rect(28, 418, 664, 504, 30)}" fill="none" stroke="${INK}" stroke-width="7"/>`;
    // adesivos
    s += G(130, 1040, 1, `<circle r="70" fill="#fff" stroke="${INK}" stroke-width="16"/><circle r="66" fill="none" stroke="#c0303a" stroke-width="16"/>` + R(-36, -8, 56, 16, '#f4f0e8', 4) + R(20, -8, 14, 16, '#f0702a', 4) + S('M30,-16 q10,-12 0,-24', '#8a8a8a', 5) + S('M-46,-46 L46,46', '#c0303a', 15), -5) + G(330, 1036, 1, P('M0,-74 L84,70 H-84 Z', '#f2b33a', 9) + P('M0,-20 q24,24 20,46 q-6,24 -20,24 q-20,0 -22,-26 q0,-16 12,-22 q2,10 8,12 q4,-16 2,-34 Z', '#1a1a1a', 0), 3) + G(530, 1030, 1, R(-90, -62, 180, 116, '#f4f0dc', 6, 8) + T(0, -22, 'DESLIGUE', 30, '#c0303a') + T(0, 8, 'O MOTOR', 30, '#1a1a1a') + T(0, 38, 'E O CELULAR', 21, '#1a1a1a'), 4) + G(560, 1190, 1, R(-104, -40, 208, 74, '#3f8a5a', 5, 6) + T(0, -6, 'SORRIA', 28, '#fff') + T(0, 22, 'VOLTE SEMPRE', 20, '#d8f0d8'), -3);
    s += S('M-300,1290 H716 M-300,1330 H716', '#8a93a0', 7) + S('M40,1420 H560 M40,1470 H560 M40,1520 H560 M40,1570 H560', '#6d7683', 13) + R(600, 1380, 90, 250, '#30353f', 8, 12) + S('M60,1700 q160,-50 340,-6 t280,-30', '#8a7a60', 16, 'opacity=".4"');
    // ---- mangueira, bico e mão do Kauã
    const hx = 742, hy = 1230, MG = `M650,1500 Q700,2050 ${880},1800 Q${1010},1600 ${hx + 60},${hy + 110}`;
    s += `<g transform="translate(${Q(tr * 0.4)},${Q(tr)})">` + S(MG, INK, 56) + S(MG, '#2a2e38', 42) + S(MG, '#565e70', 8, 'transform="translate(-10,-6)"');
    s += S('M790,1200 Q800,1130 846,1086', INK, 50) + S('M790,1200 Q800,1130 846,1086', '#aeb8c4', 36) + S('M780,1190 Q790,1130 836,1086', '#eef4fa', 7);
    s += part('M700,1190 L770,1150 L850,1190 L860,1270 L880,1390 L790,1420 L760,1290 L700,1270 Z', ['#c0303a', '#7d1a22'], { dir: [-0.5, -0.9], rim: '#ff9a8a', rimW: 8 }, 0, 16) + S('M700,1270 Q650,1350 760,1420', INK, 26) + S('M700,1270 Q650,1350 760,1420', '#3a3f4a', 14);
    // mão: antebraço de baixo à direita, dedos fechados no punho
    const LL = { dir: [-0.4, -0.9], rim: '#dff6ff', rimW: 8 };
    s += part('M930,1440 Q1010,1400 1070,1450 L1700,1900 L1500,2300 L900,1640 Q880,1510 930,1440 Z', K.top, LL, 0, 26) + S('M930,1590 Q980,1500 1060,1462 M960,1640 Q1016,1550 1100,1506', K.topIn, 13);
    s += part('M790,1330 Q800,1240 890,1230 Q980,1230 1030,1330 Q1070,1420 1010,1490 Q940,1570 870,1520 Q800,1460 790,1330 Z', K.skin, LL, 0, 22, S('M946,1290 q40,50 30,110', K.skin[1], 7));
    s += [0, 1, 2, 3].map(i => G(726 + i * 9, 1262 + i * 54, 1, part('M0,-28 H110 Q150,-26 150,2 Q148,30 110,30 H0 Q-32,28 -32,0 Q-32,-26 0,-28 Z', K.skin, LL, 0, 10, `<path d="M-24,-14 Q-6,-20 4,-12 Q8,2 2,14 Q-12,20 -24,12 Z" fill="#d9a88c" stroke="${K.skin[1]}" stroke-width="3"/>` + S('M46,-18 q10,18 0,36', K.skin[1], 5)), 7)).join('') + part('M900,1262 Q860,1200 800,1176 Q764,1168 756,1192 Q752,1220 796,1236 Q840,1262 860,1310 Z', K.skin, LL, 0, 10, '<path d="M764,1184 Q784,1172 802,1186 Q804,1206 790,1212 Q768,1208 764,1184 Z" fill="#d9a88c"/>');
    s += '</g>' + (fx > 0 ? [0, 1, 2].map(i => { const p = (t * 0.7 + i / 3) % 1; return `<circle cx="${Q(860 + Math.sin(p * 9 + i) * 16)}" cy="${Q(1040 - p * 170)}" r="${Q(14 + p * 40)}" fill="#dff0ff" opacity="${Q((1 - p) * 0.16 * fx * 100) / 100}"/>`; }).join('') : '');
    s += cone('M-300,250 H1400 V1900 H-300 Z', 'wh', 0.1) + mariposa(t, 590, 270, 1, 90, 2.2) + mariposa(t, 420, 240, 3, 70, 1.8);
    return s;
  }

  // =====================================================================
  const GOTAS = (() => { const r = rng(133); r(); return [...Array(120)].map(() => { const a = r(), b = r(), m = Math.hypot((a - 0.42) / 0.36, (b - 0.42) / 0.4); return { x: 110 + a * 860, y: 270 + b * 880, r: 2.5 + r() * r() * 10, m, v: r() }; }).filter(g => g.m > 0.85); })();
  function janela(t, c, o = {}) {
    const lit = o.lit ?? 0.35, rf = o.refl ?? 0.42, l = clamp(o.look ?? 0), bafo = o.bafo ?? 0.5, W0 = [100, 260, 880, 900];
    let s = DEFS + R(-900, -900, 2900, 3900, '#dfe3e8', 0);
    // vizinhas, teto, faixa
    s += P('M-900,-900 H2000 V60 H-900 Z', '#c4cad1', 8) + S('M-900,40 H2000 M-900,130 H2000', '#9aa2ab', 8) + `<g fill="#8b939c">${[...Array(16)].map((_, i) => `<circle cx="${-300 + i * 110}" cy="96" r="8"/>`).join('')}</g>`;
    for (const x of [-860, 1060]) s += R(x, 260, 880, 900, '#0e1c2b', 12, 44) + P(`M${x + 80},1140 L${x + 420},280 H${x + 560} L${x + 220},1140 Z`, '#cfe6ff', 0, 'opacity=".12"');
    // interior
    const [wx, wy, ww, wh] = W0; let v = R(wx, wy, ww, wh, '#12303a', 0) + R(wx, wy, ww, wh, '#7fe0d0', 0, 0, `opacity="${lit * 0.5}"`);
    v += par(c, 0.85, P('M60,230 H1020 V420 H60 Z', '#1c4652', 7) + R(180, 330, 720, 34, '#dffaf4', 5, 10, `opacity="${0.25 + lit * 0.7}"`) + glow(540, 350, 520, 'wh', 0.6 * lit, 130) + R(150, 480, 330, 440, '#0a1626', 7, 24) + R(600, 480, 330, 440, '#0a1626', 7, 24) + glow(330, 620, 120, 'am', 0.4) + S('M540,300 V1200 M80,452 H1000', '#f2b33a', 22) + S('M534,300 V1200', '#ffdf9a', 5) + [250, 420, 700, 860].map((x, i) => S(`M${x},452 q-16,40 0,70 q-26,10 -20,46 h40 q6,-36 -20,-46`, '#cfd6de', 8, `transform="rotate(${Q(Math.sin(t * 0.9 + i) * 3)} ${x} 452)"`)).join(''));
    v += G(560, 1290, 1, obj('M-280,-520 Q-280,-590 -210,-590 H210 Q280,-590 280,-520 V200 H-280 Z', '#2e5aa0', '#1d3c70', 20) + S('M-220,-548 H220', '#6f9be0', 9));
    const br = Math.sin(t * 1.5) * 4;
    v += drawChar({ who: 'marta', pose: o.pose || { ...POSES.idle, torso: -2, head: -5 + Math.sin(t * 0.8) * 2, uaL: 20, faL: -150, uaR: -16, faR: 20 }, face: o.face || { brow: 'worry', look: [0.8, 0.1], turn: 0.35, wide: 0.25, blink: blinkAt(t) }, light: { dir: [0.6, -0.6], rim: '#c8fff4', rimW: 7 }, x: 470, y: 1290 + br, scale: 1.28, legs: false, t });
    v += R(wx, wy, ww, wh, '#0a2030', 0, 0, `opacity="${0.12 * (1 - lit)}"`);
    // reflexo: posto e frentista passando pano (espelhado no vidro)
    if (rf > 0) { const fx = 790 + Math.sin(t * 0.8) * 46; v += `<g opacity="${rf}">` + P('M80,290 H1000 V340 L80,400 Z', '#eafaff', 0, 'opacity=".5"') + P('M80,400 L1000,340 V372 L80,436 Z', '#2f7aff', 0, 'opacity=".6"') + glow(870, 460, 260, 'pk', 0.5, 90) + R(890, 640, 130, 560, '#dfe8f4', 5, 10, 'opacity=".55"') + R(906, 690, 100, 100, '#8fb89a', 4, 6, 'opacity=".7"') + `<g transform="translate(${Q(fx * 2)},0) scale(-1,1)">${frentista(t, fx, 1190, 0.86, l)}</g></g>`; }
    // bafo e orvalho
    const bf = bafo * (0.55 + 0.45 * Math.sin(t * 1.5)); v += glow(500, 1010, 250, 'wh', 0.5 * bf, 120);
    v += S('M110,300 q200,60 180,300 q-40,260 40,560 M970,300 q-60,80 -40,240', '#dff0ff', 40, 'opacity=".05"') + GOTAS.map(g => { const y = g.v > 0.86 ? 260 + ((g.y - 260 + t * (16 + g.v * 20)) % 890) : g.y; return `<ellipse cx="${Q(g.x)}" cy="${Q(y)}" rx="${Q(g.r)}" ry="${Q(g.r * 1.2)}" fill="#cfe8f4" opacity=".42"/><circle cx="${Q(g.x - g.r * 0.3)}" cy="${Q(y - g.r * 0.4)}" r="${Q(g.r * 0.32)}" fill="#fff" opacity=".9"/>` + (g.v > 0.86 ? S(`M${Q(g.x)},${Q(y - 8)} V${Q(Math.max(270, y - 150))}`, '#cfe8f4', 4, 'opacity=".25"') : ''); }).join('');
    v += P('M140,1150 L420,270 H560 L280,1150 Z M640,1150 L920,270 H960 L680,1150 Z', '#fff', 0, 'opacity=".07"');
    s += clip(rect(wx, wy, ww, wh, 44), v);
    s += `<path d="${rect(wx, wy, ww, wh, 44)}" fill="none" stroke="${INK}" stroke-width="46"/><path d="${rect(wx, wy, ww, wh, 44)}" fill="none" stroke="#2a2f38" stroke-width="32"/><path d="${rect(wx - 14, wy - 14, ww + 28, wh + 28, 54)}" fill="none" stroke="#5a6270" stroke-width="5"/>` + R(wx + 12, 414, ww - 24, 20, '#2a2f38', 5) + R(500, 440, 80, 30, '#59616e', 5, 6);
    // lataria
    s += R(300, 1186, 480, 0.1, 'none', 0) + S('M-900,1240 H2000', '#b4bbc4', 8) + `<g fill="#8b939c">${[...Array(16)].map((_, i) => `<circle cx="${-300 + i * 110}" cy="1270" r="8"/>`).join('')}</g>` + P('M-900,1440 H2000 V1800 H-900 Z', '#2f6fd0', 9) + S('M-900,1458 H2000', '#6fa0ea', 9) + S('M-900,1836 H2000', '#f2b33a', 28) + T(540, 1690, '1040', 190, '#fff', 'letter-spacing="8"') + P('M-900,1880 H2000 V2600 H-900 Z', '#c4cad1', 0) + S('M-900,1880 H2000 M200,1880 V2500 M900,1880 V2500', '#9aa2ab', 7);
    s += G(850, 1356, 1, R(-120, -34, 240, 62, '#c0303a', 5, 6) + T(0, 8, 'SAÍDA DE EMERGÊNCIA', 18, '#fff'));
    s += [...Array(26)].map((_, i) => { const r = rng(i * 23 + 9); r(); return `<ellipse cx="${Q(r() * 1080)}" cy="${Q(1210 + r() * 640)}" rx="${Q(3 + r() * 6)}" ry="${Q(5 + r() * 8)}" fill="#fff" opacity=".5"/>`; }).join('') + S('M200,1190 V1300 M420,1190 V1250 M910,1190 V1330', '#a4abb4', 6);
    return s + `<rect x="-900" y="-900" width="2900" height="3900" fill="#14224a" opacity=".2"/>` + clip(rect(wx, wy, ww, wh, 44), glow(480, 720, 420, 'wh', 0.1)) + cone('M-900,-200 H2000 V1500 H-900 Z', 'wh', 0.08);
  }

  SETS.posto = { draw: posto, ref: { x: 540, y: 1130 }, grade: '#14264a' };
  SETS.bomba = { draw: bombaClose, ref: { x: 540, y: 960 }, grade: '#1a2c4a' };
  SETS.janela = { draw: janela, ref: { x: 540, y: 960 }, grade: '#16304a' };
})();
