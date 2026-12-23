// ÚLTIMA LINHA — EP. 08 "A voz no rádio". Túnel em penumbra; a faixa de sol é o relógio (anda da esquerda pra direita) e depois é a linha que divide o grupo.
// Só UMA escova gira (a vermelha), e só a partir de A.comecou. O painel de comando fica do lado de FORA da porta (cenário FORA, logo abaixo).
EP.n = '08';
keywords(['cachorro', 'pastel', 'lenco', 'azul', 'devagar', 'trinta', 'graus', 'repetidores', 'correndo', 'parar', 'radio', 'chiados', 'voz', 'mulher', 'mesmas', 'dez', 'minutos', 'sobreviventes', 'represa', 'manso', 'dividiu', 'perto', 'segura', 'longe', 'incerta', 'filha', 'escovas', 'girar', 'sozinha', 'encostado', 'comando', 'ouro', 'preto']);

function anchors() {
  A.pastel = Wt('pastel'); A.lenco = Wt('lenco'); A.azul = Wt('azul'); A.zelia = WtEnd('zelia'); A.dia = Wt('dia'); A.tunel = Wt('tunel'); A.devagar = Wt('devagar'); A.trinta = Wt('trinta'); A.repetidores = Wt('repetidores'); A.correndo = Wt('correndo'); A.pararEnd = WtEnd('parar');
  A.radio = Wt('radio'); A.entre = Wt('entre'); A.chiados = Wt('chiados'); A.voz = Wt('voz'); A.mulher = Wt('mulher'); A.repetia = Wt('repetia'); A.mesmas = Wt('mesmas'); A.coord = Wt('coordenadas'); A.dez = Wt('dez'); A.minutosEnd = WtEnd('minutos'); A.chamando = Wt('chamando'); A.represa = Wt('represa'); A.mansoEnd = WtEnd('manso');
  A.grupo = Wt('grupo'); A.dividiu = Wt('dividiu'); A.horaEnd = WtEnd('hora'); A.represa2 = Wt('represa', 2); A.perto = Wt('perto'); A.seguraEnd = WtEnd('segura'); A.ouro = Wt('ouro'); A.longe = Wt('longe'); A.incertaEnd = WtEnd('incerta'); A.mas = Wt('mas'); A.filha = Wt('filha'); A.bentoEnd = WtEnd('bento');
  A.discussao = Wt('discussao'); A.parou = Wt('parou'); A.uma = Wt('uma', 1, A.parou); A.escovas = Wt('escovas'); A.comecou = Wt('comecou'); A.girar = Wt('girar'); A.sozinhaEnd = WtEnd('sozinha'); A.porque = Wt('porque', 1, A.girar); A.repetidor = Wt('repetidor'); A.encostado = Wt('encostado'); A.painel = Wt('painel'); A.comandoEnd = WtEnd('comando');
  A.pergunta = Wt('e', 1, A.comandoEnd); A.voce = Wt('voce'); A.q_represa = Wt('represa', 1, A.voce); A.q_ouro = Wt('ouro', 1, A.voce); A.end = WORDS[WORDS.length - 1][2];
}

function buildShots() {
  const { S, G, R, P: F, T, glow, clip, DEFS } = window.CID;
  const vai = (a, b, t) => sstep(a, b, t);
  const P = (nome, t, f = 0, x = {}) => { const p = POSES[nome]; return { ...p, torso: p.torso + Math.sin(t * 1.5 + f) * 1.2, head: p.head + Math.sin(t * 0.9 + f) * 2.4, ...x }; };
  const treme = (c, t, t0, a) => { const d = t - t0, k = d > 0 ? a * Math.exp(-d * 6) : 0; return { ...c, x: c.x + Math.sin(t * 83) * k, y: c.y + Math.sin(t * 71) * k }; };
  // suor: gotas na testa e na bochecha de quem está em (x, chão y, escala s); k = quanto suou
  const suor = (t, x, y, s, k, ph = 0) => { const fy = y - 836 * s; let q = ''; [[-62, -50, 0], [58, -34, 0.4], [-74, 20, 0.7]].forEach(([dx, dy, o], i) => { const u = (t * 0.45 + o + ph) % 1, a = clamp(k * 3 - i) * Math.sin(u * Math.PI); if (a > 0.02) q += G(x + dx * s, fy + (dy + u * 70) * s, s * 1.6, F('M0,-17 C9,-3 12,4 12,9 A12,12 0 0 1 -12,9 C-12,4 -9,-3 0,-17 Z', '#bfeaff', 4) + S('M-5,8 q0,5 5,6', '#ffffff', 3), 0).replace('<g ', `<g opacity="${a.toFixed(2)}" `); }); return q; };
  const pano = (t, k) => G(0, 0, 1, F(`M-52,-16 Q0,8 52,-16 Q${58 + 6 * Math.sin(t * 6)},30 14,84 Q0,92 -12,80 Q-60,28 -52,-16 Z`, '#2a6fe0', 6) + S('M-30,8 h0 M0,18 h0 M30,8 h0 M-14,40 h0 M16,42 h0 M0,64 h0', '#f2f7ff', 8), 8 * k);

  const T2 = A.dia - 0.4, T3 = A.trinta - 0.3, T4 = A.radio - 0.35, T5 = A.voz - 0.12, T6 = A.coord - 0.3, T7 = A.chamando - 0.25, T8 = A.grupo - 0.3, T9 = A.represa2 - 0.45, T10 = A.mas - 0.2, T11 = A.bentoEnd - 0.1, T12 = A.uma - 0.05, T13 = A.porque - 0.05, T14 = A.pergunta - 0.3;

  // ---------- escova vermelha: a única que gira ----------
  const giro = t => { const u = t - A.comecou; return u <= 0 ? 0 : 430 * (u < 0.9 ? u * u / 1.8 : u - 0.45); };
  const vEsc = t => clamp((t - A.comecou) / 0.9);
  const escovaUma = t => { const v = vEsc(t); if (v <= 0) return ''; let d = ''; const r = rng(77);
    for (let i = 0; i < 34; i++) { const u = (t * (1.3 + r() * 0.8) + r()) % 1, y0 = 400 + r() * 760, L = 120 + r() * 420, dy = (r() - 0.6) * 160; d += `M${(230 + L * u).toFixed(0)},${(y0 + dy * u + 260 * u * u).toFixed(0)} l${(20 + 26 * (1 - u)).toFixed(0)},${(dy * 0.08 + 26 * u).toFixed(0)} `; }
    return LAVAJATO.escova(118 + Math.sin(t * 41) * 2 * v, 330, 1176, 138, ['#e23b34', '#9a1f24', '#ff9a8a'], giro(t), 7) + S(d, '#d9f6ff', 8, `opacity="${(0.85 * v).toFixed(2)}"`) + glow(250, 800, 300, 'wh', 0.25 * v, 520); };

  // ---------- FORA: painel de comando na parede de fora, ao lado da porta de aço, sob o sol ----------
  const fora = t => { const on = t >= A.encostado, j = on ? Math.sin(t * 60) * 2.5 : 0;
    let s = R(-900, -900, 2900, 3800, '#57b4ea', 0) + glow(160, 60, 620, 'am', 0.8) + F('M560,40 q40,-70 120,-40 q60,-60 130,0 q80,-10 70,50 z', '#ffffff', 0, 'opacity=".9"');
    s += R(-900, 210, 2900, 1360, '#f0dcb4', 6) + R(-900, 1190, 2900, 380, '#2f8fb8', 6) + F('M-900,150 H2000 V232 H-900 Z', '#b3563a', 6) + S([...Array(34)].map((_, i) => `M${-880 + i * 84},156 v70`).join(' '), '#7a3424', 7) + F('M-900,232 H2000 V284 H-900 Z', '#6a5a5a', 0, 'opacity=".45"');
    s += S('M700,300 l30,70 l-20,60 M1010,1170 l-30,-60', '#c2a878', 6);
    // porta de aço fechada
    s += `<g transform="translate(${j.toFixed(1)},0)">` + R(-260, 330, 640, 1240, '#20262f', 8) + [...Array(17)].map((_, i) => R(-236, 352 + i * 71, 592, 71, i % 2 ? '#8b97a6' : '#97a3b2', 4) + S(`M-230,${360 + i * 71} H350`, '#c9d3de', 5)).join('') + R(-240, 1530, 600, 40, '#4a5462', 6) + '</g>';
    s += T(160, 520, 'ENTRADA', 66, '#1f5fc4', 'letter-spacing="5"') + F('M130,550 h60 v50 h34 l-64,62 l-64,-62 h34 Z', '#1f5fc4', 0);
    // calçada, sol duro e água escorrendo por baixo da porta
    s += R(-900, 1570, 2900, 1400, '#d8cdb6', 7) + S([...Array(40)].map((_, i) => `M${-900 + i * 74},1640 q18,-26 37,0 t37,0`).join(' '), '#8a8478', 8, 'opacity=".7"') + S('M-900,1720 H2000', '#8a8478', 8);
    const ag = on ? clamp((t - A.encostado) / 1.4) : 0; if (ag) s += F(`M-200,1572 H330 Q${360 + 60 * ag},${1600 + 50 * ag} ${250 + 40 * ag},${1590 + 90 * ag} Q60,${1600 + 130 * ag} -200,${1590 + 80 * ag} Z`, '#a9e2f4', 5, 'opacity=".85"');
    return s + `<path d="M-900,232 L700,232 L1500,1900 H-900 Z" fill="#fff2c0" opacity=".2"/>`; };
  SETS.fora = { ref: SETS.comando.ref, grade: '#c98a4a', draw: (t, c, o) => { const b = SETS.comando.draw(t, c, o), m = '<path d="M720,-900 V300 M800,-900 V300"', i = b.indexOf(m); if (i < 0) console.log('FORA: marca não achada');
    return (b.slice(0, Math.max(0, i)) + fora(t) + b.slice(Math.max(0, i))).replace(/fill="#4a5c7c" opacity="0\.5"/, 'fill="#ffd9a0" opacity="0.35"'); } };

  // ---------- ônibus no túnel de dia: janelas em penumbra, com frestas de sol (no lugar da noite do set) ----------
  const jan = (lado, u, f) => { const ys = [700 - 460 * u, 800 + 600 * u]; return `${(lado < 0 ? 400 - 1000 * u : 680 + 1000 * u).toFixed(0)},${lerp(ys[0], ys[1], f).toFixed(0)}`; };
  const fresta = (lado, u, w) => `<path d="M${jan(lado, u, 0.05)} L${jan(lado, u + w, 0.05)} L${jan(lado, u + w * 0.45, 0.95)} L${jan(lado, u - w * 0.55, 0.95)} Z" fill="#ffe2a0" opacity=".92"/>`;
  SETS.onibustunel = { ...SETS.onibus, draw: (t, c, o) => { let n = 0; return SETS.onibus.draw(t, c, o)
    .replace(/fill="#0f1830"([^>]*>)/g, (m, r) => { const lado = n++ ? 1 : -1; return 'fill="#2b261f"' + r + [[0.07, 0.014], [0.14, 0.024], [0.255, 0.038]].map(([u, w]) => fresta(lado, u, w)).join(''); })
    .replace(/<path d="[^"]*" fill="#ffb347" opacity="[^"]*"\s*\/>/g, '')
    .replace(/(<g clip-path="url\(#onBack\)">)[\s\S]*?(<rect x="400" y="660" width="280" height="190" rx="14" fill="none")/, '$1<rect x="380" y="640" width="320" height="230" fill="#2b261f"/><path d="M596,640 h22 l-70,230 h-12 Z" fill="#ffd98a" opacity=".75"/></g>$2'); } };

  // ---------- gente no túnel ----------
  const LZ = { dir: [0.2, -0.9], rim: '#ffd894', rimW: 8 };
  const dogT = x => ({ lenco: true, ...x });
  // horas: o grupo vai murchando com o calor
  const horas = t => { const h = clamp((t - T2) / (T3 - T2 + 0.4)), k = vai(0.25, 0.9, h), ab = Math.sin(t * 9) * 14; return { sol: lerp(0.12, 0.88, h), luz: lerp(0.5, 0.72, Math.sin(h * Math.PI)), bento: false, pastel: dogT({ pose: 'deitado', x: 560, y: 1590, s: 0.8, rabo: 0.3, face: { ofega: 0.5 + 0.5 * k, sono: 0.25 * k, alerta: 0.3, blink: blinkAt(t, 0.8) } }), gente: {
    marta: { x: 150, y: 1400, s: 0.7, pose: mix(P('idle', t, 0.4), P('finger', t, 0.4, { uaR: -14, faR: -150 }), k), face: { look: [0.6, lerp(-0.1, 0.6, k)], turn: 0.3, brow: 'worry', mouth: 0.12 * k, blink: blinkAt(t, 0.9) } },
    zelia: { x: 385, y: 1440, s: 0.72, pose: P('idle', t, 1.7, { uaR: -14, faR: -148 + ab * 0.6 * k, head: 6 * k }), face: { look: [0.2, 0.7], brow: 'neutral', blink: blinkAt(t, 0.3) } },
    bento: { x: 640, y: 1380, s: 0.68, pose: P('idle', t, 2.6, { head: 9 * k, torso: 4 * k }), face: { look: [lerp(-0.6, 0.6, h), 0.2], turn: lerp(-0.3, 0.3, h), brow: 'worry', mouth: 0.1 * k, blink: blinkAt(t, 1.4) } },
    nina: { x: 775, y: 1305, s: 0.54, pose: P('idle', t, 3.3, { head: 9 * k, torso: 4 * k }), face: { look: [-0.3, 0.4 * k], turn: -0.15, brow: 'worry', mouth: 0.2 * k, blink: blinkAt(t, 2.1) } },
    kaua: { x: 905, y: 1420, s: 0.74, pose: P('idle', t, 4.4, { uaR: -34, faR: -128 + ab * 1.6, uaL: 14, faL: -20, head: -8 * k }), face: { look: [-0.4, -0.6 * k], turn: -0.25, brow: 'worry', mouth: 0.3 * k, blink: blinkAt(t, 0.1) } } } }; };
  const suados = t => { const k = vai(0.2, 0.95, (t - T2) / (T3 - T2 + 0.4)); return suor(t, 150, 1400, 0.7, k) + suor(t, 385, 1440, 0.72, k, 0.3) + suor(t, 640, 1380, 0.68, k, 0.6) + suor(t, 905, 1420, 0.74, k, 0.15) + suor(t, 775, 1305, 0.54, k, 0.8); };

  // dois lados: d = 0 juntos → 1 separados pela faixa de sol. br = quanto discutem; st = susto (todos viram pra escova, à esquerda)
  const lados = (t, d, br, st = 0) => { const g = Math.sin(t * 7.5), L = (a, b) => lerp(a, b, d), sL = (v, w) => lerp(v, w, st), fear = st > 0.4;
    const fc = (lx, tu, ph, m, brow) => ({ look: [sL(lx, -1), 0], turn: sL(tu, -0.6), brow: fear ? 'fear' : brow, wide: 0.7 * st, smile: -0.85 * st, mouth: lerp(m * br * Math.abs(Math.sin(t * 11 + ph)), 0.3, st), blink: st > 0.2 ? 0 : blinkAt(t, ph) });
    return { marta: { x: L(250, 125), y: 1400, s: 0.74, pose: mix(P('idle', t, 0.4), P('point', t, 0.4, { uaR: -52 + g * 8 * br, faR: -34, head: -3 }), d * (1 - st)), face: fc(0.9, 0.5, 0.9, 0.5, 'worry') },
      zelia: { x: L(420, 300), y: 1470, s: 0.76, pose: P('hug', t, 1.7), face: fc(0.9, 0.45, 0.3, 0.12, 'neutral') },
      nina: { x: L(560, 497), y: L(1360, 1290), s: L(0.62, 0.52), pose: P('idle', t, 3.3), face: fc(Math.sin(t * 2.1) > 0 ? 0.9 : -0.9, Math.sin(t * 2.1) * 0.4, 2.1, 0, 'worry') },
      kaua: { x: L(690, 632), y: L(1385, 1300), s: L(0.66, 0.54), pose: mix(P('idle', t, 4.4), P('scared', t * 1.6, 4.4), 0.5 * d), face: fc(Math.sin(t * 2.9 + 1) > 0 ? 0.8 : -0.9, 0.3 * Math.sin(t * 2.9 + 1), 0.1, 0.45, 'fear') },
      bento: { x: L(850, 890), y: 1470, s: L(0.78, 0.86), pose: mix(P('idle', t, 2.6), P('idle', t, 2.6, { uaL: 34, faL: -84 - g * 6 * br, head: 3 }), d * (1 - st)), face: fc(-0.9, -0.5, 1.4, 0.35, 'worry') } }; };

  // ---------- mapa: dois destinos ----------
  const RR = 'M268,452 Q180,540 150,700 Q132,780 128,850';          // BH → Represa do Rio Manso
  const etiq = (t, t0, x, y, a, b, cor) => { const k = pop(t0, t); if (k <= 0) return ''; const w = Math.max(a.length, b.length) * 33 + 50; return `<g transform="translate(${x},${y}) rotate(-2) scale(${k.toFixed(3)})">` + R(-w / 2 + 8, -58, w, 128, '#000', 0, 10, 'opacity=".4"') + R(-w / 2, -66, w, 128, cor, 7, 10) + T(0, -12, a, 48, '#fff') + T(0, 42, b, 48, '#fff') + '</g>'; };
  const rotas = t => { const k = vai(A.represa2 - 0.2, A.perto + 0.1, t), lk = pop(A.represa2, t);
    return '<g transform="rotate(-3 540 760)">' + `<path d="${RR}" pathLength="100" fill="none" stroke="#0d3a24" stroke-width="16" stroke-linecap="round" stroke-dasharray="${(k * 100).toFixed(1)} 300"/><path d="${RR}" pathLength="100" fill="none" stroke="#35c46a" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(k * 100).toFixed(1)} 300"/>`
      + (lk > 0 ? G(128, 890, lk, F('M-62,0 Q-70,-34 -24,-36 Q6,-52 40,-34 Q74,-24 62,8 Q46,38 0,30 Q-46,38 -62,0 Z', '#3f9ad0', 6) + S('M-34,-6 q12,-10 24,0 t24,0 M-16,14 q12,-10 24,0 t24,0', '#d6f0ff', 5) + `<text y="72" x="42" text-anchor="middle" font-family="M9" font-size="36" fill="#14402a" stroke="#ead9b0" stroke-width="8" paint-order="stroke">RIO MANSO</text>`) : '')
      + (t > A.ouro + 0.95 ? `<ellipse cx="614" cy="1096" rx="188" ry="48" fill="none" stroke="#e0242e" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="${(104 * vai(A.ouro + 0.95, A.ouro + 1.15, t)).toFixed(1)} 300"/>` : '') + etiq(t, A.perto, 330, 640, 'PERTO', 'E SEGURA', '#1f8a4a') + etiq(t, A.longe, 690, 830, 'LONGE', 'E INCERTA', '#c0303a') + '</g>'; };

  const ink = (d, f, w = 5) => F(d, f, w), txt = (x, y, a, z, f) => T(x, y, a, z, f);
  const foto = (x, y, rot, s) => { const who = CAST.julia ? 'julia' : 'marta';
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-104,-124 H112 V150 H-104 Z" fill="#000" opacity=".35"/>${ink(rect(-110, -132, 220, 276, 4), '#f6f1e4', 6)}<clipPath id="e8Foto"><rect x="-94" y="-116" width="188" height="196"/></clipPath><g clip-path="url(#e8Foto)"><rect x="-94" y="-116" width="188" height="196" fill="#8fd0ee"/><path d="M-94,20 Q-40,-20 10,14 T94,4 V80 H-94 Z" fill="#5a9a54"/><path d="M-94,-6 l30,-24 l30,24 v40 h-60 Z M40,-10 l24,-20 l30,22 v40 h-54 Z" fill="#f4ead0" stroke="${INK}" stroke-width="3"/><path d="M-98,-4 l34,-28 l34,28 M36,-8 l28,-24 l34,24" stroke="#c0503a" stroke-width="7" fill="none"/>${drawChar({ who, pose: { ...POSES.idle, head: 5 }, face: { smile: 1, look: [0, 0] }, light: { dir: [-0.5, -0.8], rim: '#fff0c0', rimW: 6 }, x: 0, y: 146, scale: 0.42, legs: false, t: 0 })}</g><rect x="-94" y="-116" width="188" height="196" fill="none" stroke="${INK}" stroke-width="4"/>${txt(0, 122, 'JÚLIA', 32, '#3f6fa8', 'transform="rotate(-3)"')}<path d="M-50,-150 L52,-158 L56,-116 L-46,-108 Z" fill="#f2e6b0" opacity=".8" stroke="#a89a62" stroke-width="3"/></g>`; };
  const fotoJ = () => foto(650, 150, 5, 0.72);   // a mesma foto da Júlia do painel (o rádio trazia outra)

  // ---------- ônibus parado no túnel, luz baixa ----------
  const parado = { moving: false, lights: 0.8, flicker: false, noPoles: true, catraca: false, cold: false };
  const AMB = { dir: [0.3, 0.9], rim: '#ffb347', rimW: 9 };

  SHOTS = [
    { id: 'lenco', t0: 0, set: 'fresta', dis: 0, cam: t => camKeys([[0, 545, 1150, 1.22], [A.lenco - 0.2, 530, 1190, 1.42], [A.azul + 0.2, 525, 1215, 1.6], [T2 + 0.6, 535, 1200, 1.48]], t),
      o: t => ({ k: 0.85, vel: 1.7, n: 9 }), labels: [[A.pastel, 'PASTEL']],
      over: t => { const no = t >= A.lenco + 0.12, ch = vai(A.lenco - 0.55, A.lenco + 0.08, t), ok = vai(A.azul + 0.05, A.azul + 0.5, t), fel = vai(A.pastel - 0.1, A.pastel + 0.5, t);
        const mR = [lerp(150, 268, ch) + 5 * Math.sin(t * 14) * (no ? 1 - ok : 0), lerp(-70, -232, ch), 1], mL = [lerp(-60, 196, ch), lerp(0, -196, ch), 1];
        const cao = PASTEL.draw({ x: 380, y: 1560, scale: 1.5, pose: 'sentado', t, lenco: no, rabo: 0.5 + 1.4 * fel, light: { dir: [0.5, -0.8], rim: '#ffd98a', rimW: 9 }, face: { alerta: 0.5 + 0.5 * fel, look: [lerp(0.8, 0, ok), lerp(-0.4, 0, ok)], turn: lerp(0.35, 0, ok), inclina: 0.7 * vai(A.pastel - 0.1, A.pastel + 0.25, t) * (1 - ok) - 0.35 * ok, ofega: 0.5 + 0.5 * fel, blink: blinkAt(t, 0.4) } });
        const ze = drawChar({ who: 'zelia', x: 800, y: 1560, scale: 1.12, legs: false, flip: true, t, pose: { ...P('idle', t, 1.2), torso: 5, head: 7, ...RIG.arm('R', ...mR), ...RIG.arm('L', ...mL), front: 1 }, face: { look: [-0.85, 0.35], turn: 0.4, smile: 0.35 + 0.4 * ok, brow: 'neutral', blink: blinkAt(t, 1.3) }, prop: no ? null : pano(t, Math.sin(t * 5)), light: { dir: [-0.4, -0.9], rim: '#ffd98a', rimW: 9 } });
        return cao + ze; } },
    { id: 'horas', t0: T2, set: 'tunel', dis: 0.55, cam: t => camKeys([[T2, 520, 990, 1.06], [T3 + 0.4, 535, 960, 1.18]], t), o: horas, over: suados, labels: [[A.dia + 0.1, '11:00'], [A.devagar, '15:00']] },
    { id: 'rua', t0: T3, set: 'ruadia', dis: 0.45, cam: t => camKeys([[T3, 850, 860, 1.75], [A.repetidores - 0.5, 800, 880, 1.6], [A.correndo, 560, 1080, 1.2], [T4 + 0.5, 520, 1100, 1.3]], t), o: t => ({ hora: 0, vel: 1, n: 9, temp: 31 }) },
    { id: 'radio', t0: T4, set: 'radio', dis: 0.55, cam: t => camKeys([[T4, 560, 760, 1.05], [A.entre, 560, 720, 1.3], [T5 + 0.2, 520, 722, 1.42]], t),
      o: t => ({ mao: false, luz: 0.12, nota: 0, voz: 0.12 + 0.12 * Math.abs(Math.sin(t * 13)) + 0.76 * vai(A.voz - 0.35, A.voz, t), freq: camKeys([[A.radio, 0.2, 0, 0], [A.entre, 0.47, 0, 0], [A.chiados, 0.8, 0, 0], [A.voz - 0.2, 0.62, 0, 0]], t).x }), over: (t, c) => c.capa ? R(-900, -900, 2900, 1218, '#04060d', 0, 0, 'opacity=".88"') + R(-900, 955, 2900, 2000, '#04060d', 0, 0, 'opacity=".86"') + glow(540, 486, 760, 'am', 0.75, 330) + glow(330, 748, 330, 'am', 0.5) : fotoJ() },
    { id: 'escuta', t0: T5, set: 'onibustunel', dis: 0.4, still: true, cam: t => camKeys([[T5, 690, 1200, 1.4], [T6 + 0.4, 725, 1235, 1.62]], t),
      o: t => { const e = vai(A.voz, A.mulher, t); return { ...parado, bento: { light: AMB, pose: P('idle', t, 0, { uaL: 30, faL: -60, uaR: -30, faR: 60, head: 8 }), face: { look: [0.7 - 0.3 * e, 0.9], turn: 0.3, brow: 'worry', wide: 0.35 * e, blink: blinkAt(t) } }, pax: {
        zelia: { light: AMB, pose: P('idle', t, 1.7, { head: 5 }), face: { look: [0.9, 0.3], turn: 0.45, brow: 'worry', wide: 0.2 * e, blink: blinkAt(t, 0.5) } }, kaua: { light: AMB, pose: P('idle', t, 4, { torso: 5 * e, head: -4 }), face: { look: [0.3, 0.6], brow: 'worry', wide: 0.7 * e, mouth: 0.25 * e, blink: blinkAt(t, 1.1) } },
        nina: { light: AMB, face: { look: [0.3, 0.5], brow: 'worry', wide: 0.4 * e, blink: blinkAt(t, 1.9) } }, marta: { light: AMB, face: { look: [0.6, 0.4], brow: 'worry', wide: 0.4 * e, blink: blinkAt(t, 0.2) } } } }; },
      over: t => DEFS + glow(900, 1650, 760, 'am', 0.5 + 0.18 * Math.sin(t * 9) * Math.sin(t * 5.3)) },
    { id: 'nota', t0: T6, set: 'radio', dis: 0.4, cam: t => camKeys([[T6, 540, 1090, 1.05], [A.dez, 520, 1290, 1.24], [T7 + 0.5, 515, 1300, 1.32]], t), o: t => ({ freq: 0.62, voz: 0.95, luz: 0.3, nota: clamp((t - T6 - 0.1) / (A.minutosEnd - 0.2 - T6)) * 0.999 }), over: fotoJ },
    { id: 'represa', t0: T7, set: 'represa', dis: 0.65, cam: t => camKeys([[T7, 560, 1040, 1.0], [A.mansoEnd + 0.5, 470, 950, 1.4]], t), o: t => ({ luz: 1, k: vai(A.chamando, A.represa + 0.2, t), sonho: 0.55 }), labels: [[A.represa, 'REPRESA DO RIO MANSO']] },
    { id: 'divide', t0: T8, set: 'tunel', dis: 0.55, cam: t => camKeys([[T8, 540, 960, 1.28], [A.dividiu, 540, 970, 1.16], [T9 + 0.5, 540, 975, 1.04]], t),
      o: t => ({ sol: 0.5, luz: 0.62, bento: false, gente: lados(t, vai(A.dividiu - 0.15, A.dividiu + 0.45, t), vai(A.dividiu, A.dividiu + 0.3, t)) }) },
    { id: 'mapa', t0: T9, set: 'mapa', dis: 0.5, still: true, cam: t => camKeys([[T9, 385, 748, 1.32], [A.seguraEnd - 0.2, 395, 752, 1.4], [A.seguraEnd + 0.25, 545, 992, 1.14], [A.incertaEnd + 0.3, 570, 998, 1.22]], t), o: t => ({ k: t < A.ouro - 0.35 ? 0 : Math.min(0.87, (t - A.ouro + 0.35) / 1.5), hand: false }), over: rotas },
    { id: 'foto', t0: T10, set: 'painel', dis: 0.6, still: true, cam: t => camKeys([[T10, 215, 866, 2.2], [A.filha, 165, 866, 2.7], [T11 + 0.4, 160, 890, 2.95]], t), o: t => ({ fuel: 0, tank: 0.45, clock: '15:10', temp: 31, speed: 0, moving: false, radio: 0.4, wheel: 0 }), over: t => glow(160, 800, 520, 'am', 0.34 * vai(A.mas, A.filha, t)) },
    { id: 'discussao', t0: T11, set: 'tunel', dis: 0.4, cam: t => camKeys([[T11, 540, 960, 1.06], [T12, 520, 945, 1.16]], t),
      o: t => ({ sol: 0.5, luz: 0.6, bento: false, gente: lados(t, 1, 1 - 0.9 * vai(A.parou, A.parou + 0.25, t)) }) },
    { id: 'escova', t0: T12, set: 'tunel', dis: 0, cam: t => treme(camKeys([[T12, 235, 790, 1.72], [A.comecou - 0.05, 225, 790, 1.85], [A.comecou + 0.35, 330, 850, 1.36], [T13, 380, 880, 1.22]], t), t, A.comecou + 0.05, 16),
      o: t => { const st = vai(A.escovas - 0.1, A.escovas + 0.25, t), g = lados(t, 1, 0, st), at = vai(A.comecou, A.comecou + 0.4, t);
        return { sol: 0.5, luz: 0.58, bento: false, gente: { zelia: { ...g.zelia, x: 440 + 34 * at, y: 1450, s: 0.8, pose: mix(P('idle', t, 1.7), P('hug', t, 1.7), at) }, bento: { ...g.bento, x: 690 + 20 * at, y: 1430, s: 0.8, pose: mix(P('idle', t, 2.6), P('shrink', t, 2.6), 0.4 * at) }, kaua: { ...g.kaua, x: 930, y: 1400, s: 0.72, pose: mix(P('idle', t, 4), P('scared', t, 4), at) } } }; }, over: escovaUma },
    { id: 'fora', t0: T13, set: 'fora', dis: 0, cam: t => camKeys([[T13, 480, 970, 1.02], [A.encostado, 450, 935, 1.14], [A.encostado + 0.45, 510, 800, 1.32], [T14 + 0.45, 530, 790, 1.42]], t), o: t => ({ k: t < A.encostado ? 0.499 * lerp(0.3, 1, clamp((t - T13) / (A.encostado - T13))) : 0.5 + 0.5 * clamp((t - A.encostado) / 0.5) }), labels: [[A.porque + 0.15, 'LADO DE FORA']] },
    { id: 'pergunta', t0: T14, set: 'onibustunel', dis: 0.5, still: true, cam: t => camKeys([[T14, 810, 1390, 1.55], [A.end + 0.8, 818, 1370, 1.8]], t),
      o: t => { const ol = 1 - sstep(A.pergunta - 0.15, A.pergunta + 0.12, t), a = vai(A.q_represa - 0.1, A.q_represa + 0.25, t), b = vai(A.q_ouro - 0.15, A.q_ouro + 0.2, t);
        return { ...parado, bento: { light: AMB, pose: P('idle', t, 0, { uaL: 30, faL: -60, uaR: -30, faR: 60, head: -5 * ol - 4 * a + 8 * b }), face: { look: [-0.9 * ol, 0], turn: -0.5 * ol - 0.12 * a + 0.24 * b, brow: 'worry', wide: 0.2 + 0.2 * b, smile: -0.45, mouth: speaking(t) * 0.55, blink: blinkAt(t) } }, pax: { zelia: { face: { look: [0.8, 0], turn: 0.4, brow: 'worry', blink: blinkAt(t, 0.5) } }, kaua: { face: { look: [-0.8, 0.2], turn: -0.4, brow: 'fear', wide: 0.4, blink: blinkAt(t, 1.2) } } } }; } },
  ];
  EP.thumb = { shot: 'radio', t: A.voz + 0.1, cam: { x: 540, y: 600, z: 0.98, r: 0, capa: true }, l1: 'ALGUÉM ESTÁ', l2: 'CHAMANDO', o: t => ({ mao: false, luz: 0, nota: 0, voz: 1, freq: 0.62 }) };
}
