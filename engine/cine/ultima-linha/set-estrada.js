// set-estrada.js — cenários de estrada do EP. 06 (carregar depois de set-cidade.js: usa window.CID)
// Reaproveita CID, drawChar, PASSO. Sem filtro de blur. Todas as opções têm padrão. Tremem com o ônibus: bracoretro, vidrotras, perseguicao (o resto não).
// o.vel (perseguicao, centro) aceita número OU função t => 0..1; use a FUNÇÃO quando a velocidade muda no plano (a perna não dá salto).
//
// SETS.fuga         1040 vem do POSTO SERRA AZUL para a câmera (3/4 de frente, lado direito à vista), repetidores correndo atrás, frentista na ponta.
//   o.k 0..1 (.7) saída · o.faisca 0..1 (1) · o.vel (1) · o.farol 0..1 (1) · o.n 1..11 (11; o 1º é o frentista)
//   aberto {540,960,1} · começo (k 0–.4) {400,860,1.35} · perto (k .85) {560,900,1.3}.  Rostos em k=1: frentista 160,740 · Bento 860,690. Ponta do braço em k=1: 540,590.
// SETS.bracoretro   close do braço torto, olhando para a frente; rua, postes e carros largados vindo.
//   o.andar metros (t*17) · o.vento 0..1 (1) · o.faisca 0..1 (.8)
//   aberto {540,900,1} · braço {680,780,1.7}.  Ponta do braço 722,838 · Bento na janela da porta 70,1000 (só no aberto).
// SETS.vidrotras    Marta vista de fora pelo vidro traseiro, mão espalmada, orvalho, rua refletida.
//   o.face · o.pose · o.bafo 0..1 (.6) · o.mao (true) · o.refl 0..1 (.8) · o.lit 0..1 luz do salão (.55) · o.andar (t*15)
//   aberto {540,900,1} · médio {540,860,1.3} · rosto e mão {600,930,1.9}.  Rosto 440,950 · mão 806,880.
// SETS.perseguicao  o que ela vê: Anel Rodoviário pelo vidro traseiro.
//   o.vel 0..1 (1) · o.dist metros 10..80 (10) · o.frio 0..1 (0: vapor, azul, geada no vidro) · o.andar metros (t*16; crescente = pista foge) · o.n 1..14 (12) · o.moldura (true) · o.pista 0..1 riscos do asfalto (.3)
//   aberto {540,960,1} · sem moldura {540,860,1.5} · close dos parados (dist 80) {540,830,3}.  Rostos: y 650–730 com dist 10, y 700–730 com dist 80; o da frente em x ~370 (10) e ~500 (80).
// SETS.centro       lembrança laranja: avenida do centro em chamas, obelisco ao fundo, repetidores vindo em ondas.
//   o.vel 0..1 (1) · o.n 1..8 (8) · o.calor 0..1 (1: ar tremendo) · o.corre relógio das ondas (t)
//   aberto {540,960,1} · médio {640,880,1.5}.  Rostos passam por y 700–800.
// SETS.friocalor    diagonal: o mesmo repetidor lento no gelo e rápido no calor.
//   o.temp graus (14; termômetro de 5 a 40, a cor vira em 18) · o.who (f2) · o.velFrio (.06) · o.velCalor (1)
//   aberto {540,960,1} · médio {540,860,1.2} · lado frio {300,820,1.6}.  Rostos: frio ~330,730 · quente ~800,730 · placa dos graus 540,260 · bulbo 540,1094.
// SETS.nascente     mirante, BH às escuras, Serra do Curral, fio de luz na crista.
//   o.k 0..1 (.5) amanhecer · o.bus 0..1 posição do 1040 na estrada (padrão acompanha k; acima de .66 some atrás do ipê)
//   aberto {540,960,1} · serra {560,640,1.6}.  Fio de luz ~590,520 · ônibus ~(300..800),1310.
//
// window.ESTRADA: passo(t,vel,fase) · anda(t,{who,x,y (pés),s,vel,f,light,lado,flip,frio}) · onibus(...) = CID.onibus com o braço do retrovisor quebrado · faiscas · fumaca · chama · brasas · bafo · carroF · carroL
(() => {
  const { P, R, S, G, T, Q, clip, uid, DEFS, glow, cone, moon, who, fog, poca, papel } = window.CID;
  const D = Math.PI / 180, Z = ['z1', 'z2', 'z3', 'z4', 'z5', 'z6'];
  const fig = i => who('f' + (i % 6 + 1), Z[i % 6]);
  const pl = (a, fim = ' Z') => 'M' + a.map(p => Q(p[0]) + ',' + Q(p[1])).join(' L') + fim;
  const C0 = (a, b, k) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A1 = h(a), B1 = h(b); return '#' + A1.map((v, i) => Math.round(lerp(v, B1[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
  const gradV = (y0, y1, st) => { const id = uid(); return [`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}">${st.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}" stop-opacity="${s[2] ?? 1}"/>`).join('')}</linearGradient>`, `url(#${id})`]; };
  const quad = (a, b, d, w, h, inner) => `<g transform="matrix(${[(b[0] - a[0]) / w, (b[1] - a[1]) / w, (d[0] - a[0]) / h, (d[1] - a[1]) / h].map(n => n.toFixed(4)).join(',')},${Q(a[0])},${Q(a[1])})">${inner}</g>`;

  // ---------- passada ----------
  // Mistura dois ciclos de ritmo FIXO (arrastado e correndo): a velocidade pode mudar no meio do plano sem a perna dar tranco.
  function ciclo(t, v, f, op) {
    if (window.PASSO) { try { const p = PASSO(t, v, f, op); if (p && p.uaL != null) return p; } catch (e) { /* cai no padrão */ } }
    const a = t * lerp(3.2, 13.5, v) + f, k = (Math.sin(a) + 1) / 2, w = mix(POSES.walkA, POSES.walkB, k), sw = Math.sin(a);
    return { ...w, torso: lerp(2, 7, v) + Math.sin(a * 2) * 1.5, head: lerp(12, -2, v) + sw * 3, headY: lerp(12, 2, v), uaL: lerp(4 + sw * 5, 22 + sw * 34, v), faL: lerp(-10, -88 + sw * 22, v), uaR: lerp(-6 + sw * 5, -30 + sw * 34, v), faR: lerp(14, -72 - sw * 26, v), thL: w.thL * lerp(0.35, 1.5, v), thR: w.thR * lerp(0.35, 1.5, v), shL: w.shL * lerp(0.4, 2.1, v), shR: w.shR * lerp(0.4, 2.1, v) };
  }
  function passo(t, v, f = 0, op = {}) { if (typeof v === 'function') { if (window.PASSO) return ciclo(t, v, f, op); v = v(t); }
    v = clamp(v); if (v <= 0.1) return ciclo(t, 0.05, f, op); if (v >= 0.98) return ciclo(t, 1, f, op);
    const a = ciclo(t, 0.05, f, op), b = ciclo(t, 1, f, op), o = {}; for (const k in { ...a, ...b }) { const d = k === 'thK' ? 1 : 0; o[k] = lerp(a[k] ?? d, b[k] ?? d, (v - 0.05) / 0.95); } return o; }
  // repetidor com os pés em (x,y)
  const anda = (t, r) => drawChar({ who: r.who, pose: { ...passo(t, r.velF || r.vel, r.f || 0, { frente: !r.lado }), ...(r.pose || {}) }, face: { mouth: lerp(0.25, 0.75, r.vel), brow: 'angry', look: r.look || [0, 0.1], turn: r.turn || 0, ...(r.face || {}) }, light: r.light, x: r.x, y: r.y - 445 * r.s - (window.PASSO ? 0 : Math.abs(Math.sin(t * 13.5 / 2 + (r.f || 0))) * 26 * r.s * clamp(r.vel)), scale: r.s, flip: r.flip, detail: r.s * (r.zoom || 1) >= 0.17, frio: r.frio || 0, t });

  // ---------- partículas ----------
  function faiscas(t, x, y, e, n = 16, vx = -1) { let a = '', b = '', s = 0; for (let i = 0; i < n; i++) { const v = 1.7 + (i * 37 % 10) / 9, ph = t * v + i * 0.618, c0 = Math.floor(ph), k = ph - c0, r = rng(c0 * 131 + i * 977 + 5); r(); r(); const an = r() * 6.28, sp = 60 + r() * 150, px = Math.cos(an) * sp * 0.7 + vx * 130, py = Math.sin(an) * sp - 60, pos = q => [x + e * px * q, y + e * (py * q + 260 * q * q)], p0 = pos(k), p1 = pos(Math.max(0, k - 0.12)); const d = `M${Q(p1[0])},${Q(p1[1])} L${Q(p0[0])},${Q(p0[1])} `; if (k < 0.45) a += d; else if (k < 0.9) b += d; }
    s = 0.6 + 0.4 * Math.sin(t * 47) * Math.sin(t * 31); return glow(x, y, 130 * e, 'am', 0.85 * s) + S(b, '#ff8a2a', Math.max(1.5, 5 * e)) + S(a, '#fff0b0', Math.max(1.5, 6 * e)) + `<circle cx="${Q(x)}" cy="${Q(y)}" r="${Q(9 * e * s + 2)}" fill="#fffbe0"/>`; }
  function fumaca(t, x, y, e, n, dx, dy, c1, c2, op, v = 0.5) { let s = ''; for (let i = 0; i < n; i++) { const p = (t * v + i / n) % 1; s += `<circle cx="${Q(x + (dx * p + Math.sin(p * 7 + i * 2) * 16) * e)}" cy="${Q(y + (dy * p + Math.cos(i * 3) * 10) * e)}" r="${Q((16 + p * 66) * e)}" fill="${p < 0.25 ? c1 : c2}" opacity="${Q((1 - p) * op * 100) / 100}"/>`; } return s; }
  function chama(t, x, y, e, i = 0) { const w = q => Math.sin(t * (9 + q * 2.3) + i * 2.1 + q * 1.7), f = (m, c, sw) => { const h = 150 * m; return P(`M${Q(-60 * m)},0 C${Q(-92 * m)},${Q(-h * 0.5)} ${Q(-44 * m + w(1) * 8)},${Q(-h * 0.55)} ${Q(-46 * m + w(2) * 10)},${Q(-h * (0.95 + 0.12 * w(3)))} C${Q(-20 * m)},${Q(-h * 0.8)} ${Q(-22 * m)},${Q(-h * 0.7)} ${Q(-12 * m)},${Q(-h * 0.72)} C${Q(-16 * m)},${Q(-h)} ${Q(4 * m)},${Q(-h * 1.1)} ${Q(4 * m + w(4) * 14)},${Q(-h * (1.42 + 0.16 * w(5)))} C${Q(34 * m)},${Q(-h)} ${Q(24 * m)},${Q(-h * 0.8)} ${Q(32 * m)},${Q(-h * 0.66)} C${Q(44 * m)},${Q(-h * 0.8)} ${Q(46 * m)},${Q(-h * 0.85)} ${Q(48 * m + w(6) * 9)},${Q(-h * (0.98 + 0.1 * w(7)))} C${Q(70 * m)},${Q(-h * 0.6)} ${Q(88 * m)},${Q(-h * 0.4)} ${Q(60 * m)},0 Z`, c, sw); };
    return G(x, y, e, f(1, '#e8481a', 5) + f(0.74, '#ff8a2a', 0) + f(0.46, '#ffe08a', 0)); }
  const brasas = (t, n, seed, x0, x1, y0, y1, r1 = 5) => { const r = rng(seed); r(); let a = '', b = ''; for (let i = 0; i < n; i++) { const u = r(), v = r(), sp = 0.1 + r() * 0.22, z = r(), p = (v + t * sp) % 1, x = lerp(x0, x1, u) + Math.sin(t * 1.6 + i) * 30 + p * 90, y = lerp(y1, y0, p), q = `M${Q(x)},${Q(y)} l${Q(3 + z * r1)},${Q(-2 - z * r1)}`; if (p < 0.92) { if (i % 3) a += q; else b += q; } } return S(a, '#ff8a2a', 1 + r1) + S(b, '#ffe08a', 1.5 + r1 * 0.8); };
  const bafo = (t, x, y, s, ph, op = 0.34) => { const k = (t * 0.4 + ph) % 1; if (k > 0.8) return ''; const q = k / 0.8, o = 1.5 * op * Math.sin(q * Math.PI); return glow(x + 24 * s * q, y - 14 * s * q, (30 + 60 * q) * s, 'wh', o, (22 + 40 * q) * s) + glow(x + (34 + 50 * q) * s, y - (16 + 46 * q) * s, (18 + 44 * q) * s, 'wh', o * 0.8); };

  // ---------- 1040 sem o retrovisor direito ----------
  const RETRO = S('M724,-236 q58,-10 52,40', INK, 12) + R(762, -204, 28, 84, '#20242c', 5, 8);
  const TOCO = S('M724,-236 q40,-8 50,14 l-14,20', INK, 12) + S('M760,-204 q-16,30 4,54 M762,-206 q14,26 -2,40', '#d0443a', 4);
  const onibus = (t, x, y, s, o) => CID.onibus(t, x, y, s, o).replace(RETRO, TOCO);

  // ---------- carros de frente / de lado (base em y=0) ----------
  const carroF = (t, x, y, s, col, o = {}) => { const bl = o.pisca ? (Math.sin(t * 9.4 + x * 0) > 0 ? 1 : 0.12) : 0; return G(x, y, s, `<ellipse cy="4" rx="150" ry="14" fill="#000" opacity=".45"/>` + P('M-132,-6 h44 v-34 h-44 Z M88,-6 h44 v-34 h-44 Z', '#14161c', 5) + P('M-112,-120 L-82,-196 Q-78,-206 -64,-206 H64 Q78,-206 82,-196 L112,-120 Z', o.escuro ? '#1a1418' : col, 6) + P('M-92,-122 L-70,-188 H70 L92,-122 Z', '#121a2e', 5) + S('M-50,-126 L-24,-184 M-30,-126 L-14,-160', '#8fa6dd', 5, 'opacity=".45"') + P('M-140,-30 Q-146,-116 -112,-122 H112 Q146,-116 140,-30 Z', col, 6) + R(-58, -84, 116, 30, '#171a22', 5, 6) + S('M-50,-70 h100', '#4a5060', 4) + R(-34, -48, 68, 20, '#e8e4d8', 3, 3) + `<ellipse cx="-96" cy="-82" rx="24" ry="17" fill="${o.farol ? '#fff6d0' : '#8d97a8'}" stroke="${INK}" stroke-width="5"/><ellipse cx="96" cy="-82" rx="24" ry="17" fill="${o.farol ? '#fff6d0' : '#8d97a8'}" stroke="${INK}" stroke-width="5"/>` + (o.pisca ? `<circle cx="-126" cy="-62" r="10" fill="#ffae3a" opacity="${bl}"/><circle cx="126" cy="-62" r="10" fill="#ffae3a" opacity="${bl}"/>` + glow(-126, -62, 100, 'am', 0.7 * bl) + glow(126, -62, 100, 'am', 0.7 * bl) : '') + (o.farol ? glow(-96, -82, 120, 'am', 0.7) + glow(96, -82, 120, 'am', 0.7) : '')); };
  const carroL = (x, y, s, col, r = 0) => G(x, y, s, `<ellipse cy="6" rx="230" ry="16" fill="#000" opacity=".45"/>` + P('M-212,-34 Q-216,-92 -168,-102 L-112,-112 L-62,-178 H70 L128,-112 L186,-100 Q216,-92 210,-34 Z', col, 7) + P('M-92,-114 L-52,-164 H-6 V-114 Z M10,-164 H62 L106,-114 H10 Z', '#1a0e10', 5) + S('M2,-110 V-40 M-190,-74 H190', INK, 4, 'opacity=".5"') + [-122, 122].map(q => `<circle cx="${q}" cy="-30" r="38" fill="#14141a" stroke="${INK}" stroke-width="6"/><circle cx="${q}" cy="-30" r="16" fill="#6d727c"/>`).join(''), r);

  // =====================================================================
  // FUGA — ônibus em 3D simples: u = metros para trás da frente, w = da lateral direita para dentro, h = altura
  // =====================================================================
  function postoFundo(t, x, y, e) {
    const fk = Math.sin(t * 31) > 0.3 && Math.sin(t * 1.7) > 0.35 ? 0.3 : 1; let b = '';
    b += R(-520, -190, 430, 190, '#4a5a86', 7) + R(-470, -150, 330, 130, '#bfeee4', 6) + S('M-470,-110 h330 M-470,-68 h330', '#5a7a80', 5) + [...Array(15)].map((_, i) => R(-462 + (i % 8) * 40, (i < 8 ? -140 : -98), 26, 28, ['#c0503a', '#e0b050', '#3f7a8a', '#7a4a7a'][i % 4], 2.5)).join('') + S('M-250,-150 V-20', INK, 5) + R(-460, -238, 320, 46, '#141a34', 5, 8) + T(-300, -204, 'CONVENIÊNCIA', 34, '#ff8ac6', `opacity="${fk}"`) + glow(-300, -214, 260, 'pk', 0.45 * fk, 80);
    b += cone('M-90,-300 H540 L640,30 H-190 Z', 'wh', 0.3) + glow(230, 6, 470, 'wh', 0.4, 50);
    for (const px of [-60, 220, 500]) b += R(px - 13, -290, 26, 290, '#dfe6ee', 5) + R(px - 13, -50, 26, 40, '#f2b33a', 4);
    for (const px of [60, 340]) b += R(px, -122, 66, 122, '#e9ecef', 5, 5) + R(px, -122, 66, 22, '#2458b0', 4) + R(px + 10, -92, 46, 32, '#8fb89a', 3);
    b += obj('M-170,-392 H640 V-288 H-170 Z', '#e4eaf2', '#a8b2c4', 12) + P('M-170,-312 H640 V-288 H-170 Z', '#2458b0', 5) + S('M-170,-318 H640', '#f2b33a', 6) + P('M-146,-326 L-108,-374 L-88,-350 L-64,-382 L-26,-326 Z', '#2458b0', 4) + `<text x="-8" y="-332" font-family="M9" font-size="56" fill="#1c4a9a">POSTO SERRA <tspan fill="#2f8fff">AZUL</tspan></text>` + glow(240, -340, 460, 'bl', 0.35, 110);
    b += [0, 1, 2, 3].map(i => R(-90 + i * 180, -290, 110, 10, '#f4fff8', 3) + glow(-35 + i * 180, -282, 100, 'wh', 0.6 * (i === 2 ? fk : 1), 40)).join('');
    b += S('M-540,-10 h60 M560,-10 h200', '#8a93ac', 10) + G(720, 0, 1, R(-10, -330, 20, 330, '#3a4058', 5) + obj(rect(-86, -560, 172, 240, 12), '#2458b0', '#173a78', 10) + P('M-66,-492 L-26,-540 L-4,-514 L22,-544 L66,-492 Z', '#8fd0ff', 4) + T(0, -462, 'SERRA', 38, '#fff') + T(0, -424, 'AZUL', 38, '#fff') + R(-72, -410, 144, 40, '#0c1220', 3) + T(0, -380, 'S10 6,19', 28, '#ffb02e') + glow(0, -450, 200, 'cy', 0.3));
    return G(x, y, e, b);
  }
  const FUGIDOS = [ // [X, Z no fim, quem, fase, atraso]
    [-1.22, 4.5, 'frentista', 0, 0], [-2.55, 6.6, 1, 1.9, 0.6], [-1.12, 7.7, 4, 3.3, 0.3], [-3.3, 7.9, 2, 0.8, 1], [-2.15, 9.6, 5, 2.5, 0.4], [-3.6, 9.8, 0, 4.2, 1.2], [-2.55, 11.2, 3, 5.2, 0.8], [-4.6, 12.6, 4, 1.2, 1.5], [-3.7, 14.8, 1, 3.8, 1], [-5.6, 15.8, 5, 0.3, 1.6], [-4.4, 18, 2, 2.1, 1.2]];
  function fuga(t, c, o = {}) {
    const k = clamp(o.k ?? 0.7), e = 0.55 * k + 0.45 * k * k, F = [0.342, -0.94], f = 1150, hy = 820, ch = 1.7;
    const pj = (X, Y, z) => [430 + f * X / z, hy - f * (Y - ch) / z], tr = Math.sin(t * 23) * 0.012, al = 0.05 * Math.sin(clamp(k) * Math.PI); // traseira abaixa ao acelerar
    const X0 = lerp(-2.05, 0.74, e), Z0 = lerp(12.4, 4.7, e), B = (u, w, h) => pj(X0 - F[0] * u + 0.94 * w, h + tr + al * (0.4 - u / 11), Z0 - F[1] * u + 0.342 * w);
    let s = DEFS + par(c, 0.25, sky(-1300, -900, 3700, 2400) + moon(800, 300, 50) + [[200, 420, 330], [900, 520, 280]].map(([x, y, w]) => `<ellipse cx="${x + t * 6}" cy="${y}" rx="${w}" ry="18" fill="#3a4680" opacity=".45"/>`).join(''));
    s += par(c, 0.4, P('M-900,900 V700 L-500,620 L-200,670 L120,590 L420,650 L760,560 L1100,640 L1500,580 L2100,680 V900 Z', '#151c3e', 5) + G(-300, 850, 0.42, cityRow(t, 0, '#1b2550')));
    s += par(c, 0.55, P('M-1200,742 H2400 V772 H-1200 Z', '#4a5270', 5) + P('M-1200,772 H2400 V800 H-1200 Z', '#323850', 5) + [0, 1, 2, 3, 4].map(i => R(-560 + i * 460, 800, 50, 120, '#2c324a', 5)).join('') + S([0, 1, 2, 3, 4].map(i => `M${-420 + i * 430},742 V640 q0,-14 16,-14 h30`).join(' '), '#141828', 8) + [0, 1, 2, 3, 4].map(i => glow(-372 + i * 430, 632, 70, 'am', 0.8)).join(''));
    // asfalto
    const [gd, gu] = gradV(880, 1920, [[0, '#2f3752'], [1, '#1b2036']]);
    s += gd + `<path d="M-1600,878 H2800 V3000 H-1600 Z" fill="${gu}" stroke="${INK}" stroke-width="5"/>`;
    s += par(c, 0.85, postoFundo(t, 350, 905, 0.86));
    s += glow(420, 960, 700, 'wh', 0.32, 80);
    const chao = (x0, z0, x1, z1, x2, z2, x3, z3, col, op) => P(pl([pj(x0, 0, z0), pj(x1, 0, z1), pj(x2, 0, z2), pj(x3, 0, z3)]), col, 0, `opacity="${op}"`);
    for (let i = 0; i < 9; i++) { const u = -4 + i * 3.4, ax = 0.35 - F[0] * u - 2.4, az = 4.4 - F[1] * u; if (az > 1.7) s += chao(ax, az, ax + 0.16, az, ax + 0.16 - F[0] * 1.7, az + 1.6, ax - F[0] * 1.7, az + 1.6, '#e8e0b0', 0.55); }
    s += S(pl([pj(-1.1, 0, 22), pj(-0.5, 0, 9), pj(0.6, 0, 3.2)], '') + pl([pj(-6, 0, 21), pj(-7, 0, 9)], ''), '#141930', 5);
    s += S('M620,1620 l60,24 l30,-10 l70,40 M120,1500 l50,14 l20,-8', '#12162a', 6);
    // poças com reflexo do letreiro
    const refl = (x, y, w) => S(`M${x - w * 0.4},${y - 50} V${y + 50}`, '#2f8fff', w * 0.12, 'opacity=".55"') + S(`M${x},${y - 50} V${y + 50}`, '#eafaff', w * 0.14, 'opacity=".45"') + S(`M${x + w * 0.4},${y - 50} V${y + 50}`, '#ff8ac6', w * 0.1, 'opacity=".5"');
    s += poca(250, 1190, 150, 17, refl(250, 1190, 150)) + poca(760, 1660, 280, 40, refl(760, 1660, 280)) + poca(170, 1740, 230, 36, refl(170, 1740, 230)) + poca(610, 1060, 90, 8, '');
    // corredores que ainda estão atrás da traseira
    const run = FUGIDOS.slice(0, o.n ?? 11).map(([x, z, w, ph, at], i) => { const q = 1 - e, zz = z + q * (6.6 + at * 2.4), xx = x - q * (2.3 + at * 0.6) , p = pj(xx, 0, zz), sc = 1.75 * f / zz / 705, id = w === 'frentista' ? who('frentista', 'z2') : fig(w); return { i, z: zz, x: xx, svg: () => anda(t, { who: id, x: p[0], y: p[1], s: sc, vel: o.vel ?? 1, f: ph, lado: true, zoom: c.z, turn: 0.45, look: [0.7, 0], light: { dir: [-0.5, -0.8], rim: i % 2 ? '#ffd39a' : '#dff6ff', rimW: 8 }, pose: i === 0 || i === 4 ? { uaR: -84 + Math.sin(t * 9) * 8, faR: -14 } : null }), tras: xx < X0 - F[0] * 11 - 0.1 || zz > Z0 + 10.2 }; }).sort((a, b) => b.z - a.z);
    s += run.filter(r => r.tras).map(r => r.svg()).join('');
    // fumaça do escapamento
    const ex = B(11.1, 0.7, 0.45), es = f / (Z0 + 10.4) / 85; s += fumaca(t, ex[0], ex[1], es * 1.9, 16, -120, -230, '#c4cad8', '#8d96b2', 0.6, 0.6);
    // ---- ônibus
    const sd = (u0, u1, h0, h1) => pl([B(u0, 0, h1), B(u1, 0, h1), B(u1, 0, h0), B(u0, 0, h0)]), fr = (w0, w1, h0, h1, u = 0) => pl([B(u, w0, h1), B(u, w1, h1), B(u, w1, h0), B(u, w0, h0)]), m = f / Z0 / 240, sw = n => Math.max(1.6, Q(n * m));
    let b = P(pl([pj(X0 - 0.2, 0, Z0), pj(X0 + 2.6, 0, Z0 + 0.9), pj(X0 - F[0] * 11 + 2.3, 0, Z0 + 11), pj(X0 - F[0] * 11 - 0.3, 0, Z0 + 10.4)]), '#05060c', 0, 'opacity=".6"');
    b += P(pl([B(0, 0, 3.15), B(0, 2.5, 3.15), B(11, 2.5, 3.15), B(11, 0, 3.15)]), '#7d858f', sw(6));
    b += P(sd(0, 11, 0.36, 3.15), '#cfd5dd', sw(9)) + P(sd(0, 11, 0.36, 0.72), '#9aa2ab', 0) + P(sd(0, 11, 0.92, 1.42), '#2f6fd0', sw(4)) + S(pl([B(0, 0, 0.82), B(11, 0, 0.82)], ''), '#f2b33a', sw(9)) + S(pl([B(0, 0, 3.02), B(11, 0, 3.02)], ''), '#f4f7fa', sw(5));
    for (let i = 0; i < 7; i++) { const u0 = 2.05 + i * 1.27, u1 = u0 + 1.12; b += P(sd(u0, u1, 1.62, 2.72), '#123040', sw(6)) + P(sd(u0 + 0.05, u1 - 0.05, 1.66, 2.68), '#8fe0d2', 0, 'opacity=".5"');
      if ([0, 2, 3, 6].includes(i)) { const p = B((u0 + u1) / 2, 0.3, 2.02), q = f / (Z0 + u0 * 0.94) * 0.15; b += `<g fill="#14202e"><circle cx="${Q(p[0])}" cy="${Q(p[1])}" r="${Q(q)}"/><path d="M${Q(p[0] - q * 1.6)},${Q(p[1] + q * 2.7)} Q${Q(p[0])},${Q(p[1] + q * 0.3)} ${Q(p[0] + q * 1.6)},${Q(p[1] + q * 2.7)} Z"/></g>`; }
      b += P(pl([B(u0 + 0.2, 0, 2.68), B(u0 + 0.45, 0, 2.68), B(u0 + 0.8, 0, 1.66), B(u0 + 0.55, 0, 1.66)]), '#fff', 0, 'opacity=".2"'); }
    b += P(sd(0.35, 1.75, 0.5, 2.78), '#15283a', sw(6)) + P(sd(0.42, 1.68, 0.58, 2.7), '#8fe0d2', 0, 'opacity=".32"') + S(pl([B(1.05, 0, 0.5), B(1.05, 0, 2.78)], ''), INK, sw(6)) + S(pl([B(0.95, 0, 1.1), B(0.95, 0, 1.7)], '') + pl([B(1.15, 0, 1.1), B(1.15, 0, 1.7)], ''), '#f2b33a', sw(6));
    b += quad(B(4.6, 0, 1.4), B(3.1, 0, 1.4), B(4.6, 0, 0.94), 300, 92, T(150, 76, '1040', 92, '#fff')) + quad(B(9.6, 0, 1.36), B(6.2, 0, 1.36), B(9.6, 0, 1), 640, 68, T(320, 54, 'ÚLTIMA LINHA', 60, '#dbe8ff', 'letter-spacing="6"'));
    for (const u of [2.9, 8.6]) { const cir = (r, h0 = 0.48, w = -0.02) => pl([...Array(18)].map((_, i) => B(u + Math.cos(i * 20 * D) * r, w, h0 + Math.sin(i * 20 * D) * r))), an = -t * 14 - e * 30; b += P(cir(0.62), '#0d1018', sw(5)) + P(cir(0.48), '#1b1b1f', sw(7)) + P(cir(0.24), '#9aa0a8', sw(5)) + S([0, 1, 2].map(j => pl([B(u + Math.cos(an + j * 2.09) * 0.22, -0.03, 0.48 + Math.sin(an + j * 2.09) * 0.22), B(u, -0.03, 0.48)], '')).join(' '), INK, sw(5));
      const p = B(u + 0.3, -0.1, 0.02), z1 = f / (Z0 + u * 0.94) / 240; for (let j = 0; j < 7; j++) { const q = (t * 1.9 + j / 7) % 1; b += `<ellipse cx="${Q(p[0] - q * 130 * z1)}" cy="${Q(p[1] - Math.sin(q * Math.PI) * 60 * z1 * (0.6 + (j % 3) * 0.3))}" rx="${Q((5 + q * 9) * z1)}" ry="${Q((7 - q * 3) * z1)}" fill="#cfe0ff" opacity="${Q((1 - q) * 80) / 100}"/>`; } }
    // frente
    b += P(fr(0, 2.5, 0.36, 3.15), '#e9ecef', sw(9)) + P(fr(0, 2.5, 0.92, 1.42), '#2f6fd0', sw(4)) + S(pl([B(0, 0, 0.82), B(0, 2.5, 0.82)], ''), '#f2b33a', sw(9)) + P(fr(0.12, 2.38, 2.76, 3.06), '#0c0d12', sw(4)) + quad(B(0, 0.12, 3.06), B(0, 2.38, 3.06), B(0, 0.12, 2.76), 640, 86, T(320, 68, '1040 ÚLTIMA LINHA', 58, '#ffb02e'));
    const vid = fr(0.14, 2.36, 1.52, 2.7), bp = B(0.3, 1.72, 1.35), bs = 0.96 * f / (Z0 + 0.9) / 420;
    b += P(vid, '#12303a', sw(7)) + clip(vid, P(vid, '#7fe0d0', 0, 'opacity=".35"') + drawChar({ who: 'bento', pose: { ...POSES.idle, torso: -3, uaL: 40, faL: -100, uaR: -40, faR: 100 }, face: { brow: 'fear', wide: 0.6, look: [-0.7, 0], turn: -0.3, blink: blinkAt(t) }, light: { dir: [-0.4, -0.8], rim: '#a8fff0', rimW: 7 }, x: bp[0], y: bp[1], scale: bs, legs: false, t }) + `<ellipse cx="${Q(bp[0])}" cy="${Q(bp[1] - 44 * bs)}" rx="${Q(150 * bs)}" ry="${Q(52 * bs)}" fill="none" stroke="#0c0d12" stroke-width="${Q(24 * bs)}"/>` + S(pl([B(0, 0.5, 1.5), B(0, 1.1, 2.1)], '') + pl([B(0, 1.5, 1.5), B(0, 2.1, 2.05)], ''), '#0c0d12', sw(7)) + P(pl([B(0, 0.3, 2.7), B(0, 0.7, 2.7), B(0, 0.45, 1.5), B(0, 0.05, 1.5)]), '#fff', 0, 'opacity=".14"'));
    b += P(fr(0.75, 1.75, 0.98, 1.36), '#20304e', sw(4)) + S([1.08, 1.17, 1.26].map(h => pl([B(0, 0.8, h), B(0, 1.7, h)], '')).join(' '), '#5f82bd', sw(3)) + P(fr(0, 2.5, 0.36, 0.72), '#8d96a2', sw(4)) + P(fr(0.95, 1.55, 0.46, 0.66), '#f4f0e8', sw(3)) + quad(B(0, 0.95, 0.66), B(0, 1.55, 0.66), B(0, 0.95, 0.46), 160, 54, T(80, 38, 'OML-1040', 27, '#1a1a1a'));
    // faróis: clarão no chão e feixe
    const lt = clamp(o.farol ?? 1); for (const w of [0.42, 2.08]) { const p = B(-0.03, w, 1.05), q = f / Z0; b += `<circle cx="${Q(p[0])}" cy="${Q(p[1])}" r="${Q(0.17 * q)}" fill="#fff8dc" stroke="${INK}" stroke-width="${sw(5)}"/>` + glow(p[0], p[1], 0.95 * q, 'am', 0.8 * lt) + glow(p[0], p[1], 0.4 * q, 'wh', 0.9 * lt); }
    const gp = pj(X0 + 1.6, 0, Math.max(2.2, Z0 - 1.6)); b += glow(gp[0], gp[1], 520 * m + 60, 'am', 0.5 * lt, 90 * m + 10);
    // retrovisor esquerdo, inteiro
    b += S(pl([B(0.1, 2.5, 2.9), B(-0.3, 2.74, 2.96), B(-0.34, 2.82, 2.74)], ''), INK, sw(16)) + P(pl([B(-0.34, 2.68, 2.76), B(-0.34, 3.0, 2.76), B(-0.34, 3.0, 2.06), B(-0.34, 2.68, 2.06)]), '#20242c', sw(6));
    // braço torto
    const a = [B(0.12, 0, 2.86), B(-0.2, -0.26, 2.98), B(-0.42, -0.5, 2.86), B(-0.4, -0.56, 2.55)], tip = a[3], dn = q => [tip[0] - (14 + 26 * q + Math.sin(t * 17 + q * 5) * 9) * m, tip[1] + (40 + 38 * q) * m];
    b += S(pl(a, ''), INK, sw(26)) + S(pl(a, ''), '#4a5160', sw(14)) + [0, 0.5, 1].map(q => { const p = dn(q); return S(`M${Q(tip[0])},${Q(tip[1])} Q${Q(tip[0] + 14 * m)},${Q(tip[1] + 30 * m)} ${Q(p[0])},${Q(p[1])}`, ['#ff5a4a', '#ffd23a', '#5aa0ff'][q * 2], sw(5)); }).join('');
    s += b; const fk = o.faisca ?? 1; if (fk > 0) s += `<g opacity="${fk}">` + faiscas(t, tip[0], tip[1] + 6 * m, 0.45 + 0.75 * m, 20) + '</g>';
    s += run.filter(r => !r.tras).map(r => r.svg()).join('');
    const cn = (x, y, z, g) => G(x, y, z, P('M-46,0 H46 V-12 H16 L6,-104 H-6 L-16,-12 H-46 Z', '#f0702a', 6) + P('M-14,-34 L-10,-64 H10 L14,-34 Z', '#f4f0e8', 4), g);
    s += S('M-80,1560 q120,-70 220,10 t210,-14 q70,-30 60,34', INK, 26) + S('M-80,1560 q120,-70 220,10 t210,-14 q70,-30 60,34', '#39404f', 15) + G(412, 1592, 0.9, P('M-34,-20 H30 L60,-8 V14 L20,20 L8,50 H-20 L-22,20 H-34 Z', '#c0303a', 7), 30) + cn(930, 1560, 1.5, 84) + cn(560, 1800, 1.9, 0);
    s += fog(t, 1010, 5, 12, 0.35, 2200, -500, 50) + papel(t, 4, -200, 1500, 1500) + par(c, 1.25, fog(t * 1.5, 1900, 5, 31, 0.6, 2600, -700, 120));
    return s;
  }

  // =====================================================================
  // BRAÇO DO RETROVISOR — olhando para a frente, rente à lateral direita
  // =====================================================================
  function bracoretro(t, c, o = {}) {
    const an = o.andar ?? t * 17, v = o.vento ?? 1, f = 1050, hy = 900, vx = 800, pj = (X, Y, z) => [vx + f * X / z, hy - f * (Y - 2.4) / z];
    let s = DEFS + par(c, 0.3, sky(-1200, -900, 3600, 2600) + moon(880, 380, 46));
    s += par(c, 0.4, P('M-900,960 V780 L-300,700 L100,760 L420,660 L700,730 L980,640 L1300,720 L2100,660 V960 Z', '#151c3e', 5) + G(300, 930, 0.42, cityRow(t, 0, '#1b2550')));
    s += P('M-1500,898 H2800 V3000 H-1500 Z', '#232a42', 5);
    const it = []; const lp = (n, gap, off, fn, ini = 1.6) => { for (let i = 0; i < n; i++) { const L = n * gap, z = ini + (((i * gap + off - an) % L) + L) % L; it.push([z, () => fn(z, i)]); } };
    s += P(pl([pj(1.2, 0, 90), pj(1.35, 0, 90), pj(1.35, 0, 1.6), pj(1.2, 0, 1.6)]), '#d8d2b0', 0, 'opacity=".5"');
    lp(9, 7, 0, z => P(pl([pj(-2.1, 0, z), pj(-1.94, 0, z), pj(-1.94, 0, z + 3), pj(-2.1, 0, z + 3)]), '#e8e0b0', 0, 'opacity=".7"'));
    lp(16, 3, 0, z => { const a = pj(2.2, 0, z), b1 = pj(2.2, 0.75, z), b2 = pj(2.2, 0.75, z + 3), k = f / z / 100; return S(pl([a, b1], ''), '#5b6480', 9 * k) + S(pl([b1, b2], ''), '#7d88a8', 14 * k); });
    lp(5, 16, 5, z => { const a = pj(3.2, 0, z), b1 = pj(3.2, 7, z), l = pj(2.1, 7.2, z), k = f / z / 100; return S(pl([a, b1, l], ''), '#10131f', 13 * k) + glow(l[0], l[1], 130 * k, 'am', 0.9) + `<ellipse cx="${Q(l[0])}" cy="${Q(l[1])}" rx="${Q(28 * k)}" ry="${Q(7 * k)}" fill="#fff0c0"/>` + cone(pl([[l[0] - 10 * k, l[1]], [l[0] + 10 * k, l[1]], pj(4.2, 0, z), pj(0.1, 0, z)]), 'am', 0.2); }, 3);
    lp(2, 46, 20, (z, i) => carroF(t, ...pj(1.75, 0, z), f / z * 1.75 / 280, i ? '#7a3a44' : '#5a6a8a', { pisca: i === 0 }), 4);
    lp(1, 85, 40, z => { const a = pj(3.4, 3.4, z), b1 = pj(6, 3.4, z), d = pj(3.4, 1.9, z), k = f / z / 100; return S(pl([pj(4.7, 0, z), pj(4.7, 2, z)], ''), '#10131f', 12 * k) + quad(a, b1, d, 420, 240, R(0, 0, 420, 240, '#1f6a3a', 8, 16) + T(210, 96, 'OURO PRETO', 54, '#fff') + T(210, 186, '98 km', 70, '#fff')); }, 5);
    s += it.sort((a, b) => b[0] - a[0]).map(q => q[1]()).join('');
    s += glow(vx, 910, 420, 'fg', 0.55, 90);
    // vento
    s += S([...Array(11)].map((_, i) => { const r = rng(i * 57 + 3); r(); const p = (t * (0.9 + r() * 0.8) + r()) % 1, a = -0.9 + r() * 2.2, q0 = 60 + p * p * 1300, q1 = q0 + 40 + p * 260; return `M${Q(vx + Math.cos(a) * q0)},${Q(880 + Math.sin(a) * q0)} L${Q(vx + Math.cos(a) * q1)},${Q(880 + Math.sin(a) * q1)}`; }).join(' '), '#dfeaff', 3, `opacity="${0.35 * v}"`);
    // ---- lateral do ônibus (à esquerda, indo para o ponto de fuga)
    const L = (y, x) => hy + (y - hy) * (vx - x) / (vx - 0), sl = (x0, x1, y0, y1) => pl([[x0, L(y0, x0)], [x1, L(y0, x1)], [x1, L(y1, x1)], [x0, L(y1, x0)]]);
    let b = P(sl(-900, 420, -250, 2300), '#dfe3e8', 10) + P(sl(-900, 420, -250, -120), '#f2f5f8', 0) + P(sl(-900, 420, 1560, 1840), '#2f6fd0', 8) + P(sl(-900, 420, 1880, 1930), '#f2b33a', 0) + P(sl(-900, 420, 2010, 2300), '#aab2bb', 6);
    // janela da porta com reflexo de postes
    const jan = sl(-420, 296, 160, 1440); b += P(jan, '#10222f', 14) + clip(jan, P(jan, '#7fe0d0', 0, 'opacity=".22"') + [0, 1, 2].map(i => { const p = ((an / 16 + i / 3) % 1), x = lerp(340, -420, p * p), w = 14 + 90 * p; return P(`M${Q(x)},0 h${Q(w)} l${Q(-60 - 80 * p)},1700 h${Q(-w)} Z`, '#ffcf7a', 0, `opacity="${Q(0.42 * Math.sin(p * Math.PI) * 100) / 100}"`); }).join('') + drawChar({ who: 'bento', pose: { ...POSES.idle, uaR: -34, faR: -80, uaL: 30, faL: -90 }, face: { brow: 'worry', look: [0.9, 0], turn: 0.6, blink: blinkAt(t) }, light: { dir: [0.6, -0.5], rim: '#a8fff0', rimW: 7 }, x: 70, y: 1420, scale: 1.12, legs: false, t }) + P(jan, '#0a1a28', 0, 'opacity=".34"') + S('M-40,1440 L200,180 M20,1440 L250,190', '#fff', 26, 'opacity=".07"'));
    b += S(pl([[-420, L(800, -420)], [296, L(800, 296)]], ''), INK, 7, 'opacity=".0"') + P(sl(312, 330, 120, 1480), '#59616e', 5) + S(sl(-420, 296, 160, 1440), '#2a2f38', 10);
    // quina e para-brisa de perfil
    b += P(pl([[420, L(-250, 420)], [470, L(-190, 420)], [486, L(1500, 470)], [470, L(2300, 420)], [420, L(2300, 420)]]), '#aeb6c0', 9) + P(pl([[438, L(150, 430)], [474, L(230, 440)], [482, L(1380, 460)], [440, L(1440, 440)]]), '#152a3a', 6);
    b += `<g fill="#8b939c" stroke="${INK}" stroke-width="3">` + [60, 1500, 1960].map(y => [360, 396].map(x => `<circle cx="${x}" cy="${Q(L(y, x))}" r="6"/>`).join('')).join('') + '</g>' + S(`M346,${Q(L(230, 346))} l34,60 l-20,40 l36,70 M352,${Q(L(480, 352))} l26,30`, '#7e8791', 6) + quad([90, L(1590, 90)], [396, L(1590, 396)], [90, L(1810, 90)], 420, 190, T(210, 158, '1040', 180, '#fff'));
    b += R(376, 1430, 26, 40, '#ff8a2a', 5, 6) + glow(388, 1450, 90, 'fi', Math.sin(t * 8) > 0 ? 0.7 : 0.1);
    b += [...Array(16)].map((_, i) => { const r = rng(i * 29 + 8); r(); const x = -100 + r() * 500; return `<ellipse cx="${Q(x)}" cy="${Q(L(-100 + r() * 1500, x))}" rx="${Q(3 + r() * 5)}" ry="${Q(5 + r() * 7)}" fill="#fff" opacity=".6"/>`; }).join('');
    s += b;
    // ---- o braço: chapa, tubo torto, junta quebrada, fios
    const sh = Math.sin(t * 31) * 3 * v, sy = Math.sin(t * 23) * 4 * v, tip = [722 + sh * 1.6, 838 + sy * 1.6];
    s += P('M352,470 L432,486 V716 L352,724 Z', '#59616e', 9) + P('M362,482 L422,494 V590 L362,592 Z', '#7a8492', 0) + [[372, 502], [412, 510], [372, 694], [412, 690]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#b9c0c8" stroke="${INK}" stroke-width="5"/>`).join('');
    const tubo = `M398,560 C470,520 560,${470 + sy} 650,${506 + sy} C${744 + sh},${545 + sy} ${676 + sh},${640 + sy} 700,${706 + sy} L${tip[0]},${tip[1] - 26}`;
    s += S(tubo, INK, 60) + S(tubo, '#30353f', 46) + S(tubo, '#6d7787', 14, 'transform="translate(-9,-11)"') + S(tubo, '#ffcf7a', 5, 'transform="translate(14,10)" opacity=".7"');
    s += S(`M404,660 C470,690 540,${650 + sy} 600,${560 + sy}`, INK, 38) + S(`M404,660 C470,690 540,${650 + sy} 600,${560 + sy}`, '#414856', 24); // mão-francesa
    s += P(`M${640},${476 + sy} l34,-6 l12,30 l-20,34 l-30,-16 Z`, '#20242c', 6) + S(`M640,${500 + sy} l34,20 M652,${484 + sy} l26,24 M664,${660 + sy} l44,-8 M668,${682 + sy} l42,-8`, '#9aa4b4', 5); // vincos
    // resto da carcaça com um caco de espelho
    s += G(tip[0], tip[1], 1, P('M-64,-44 L-20,-62 L26,-52 L66,-30 L58,14 L36,-4 L30,46 L6,18 L-14,66 L-30,20 L-60,30 Z', '#1d2129', 9) + P('M-40,-30 L18,-36 L40,-18 L20,0 L2,-4 L-12,26 L-24,2 Z', '#8fb4d8', 5) + P('M-30,-24 L4,-30 L-14,8 Z', '#eaf6ff', 0, `opacity="${Q((0.45 + 0.4 * Math.sin(an * 0.6)) * 100) / 100}"`) + S('M18,-36 L2,-4', '#fff', 3), Math.sin(t * 19) * 4 * v);
    const fio = (i, x0, y0, len, col) => { const a = lerp(80, 42, v) + i * 13, w = q => Math.sin(t * (13 + i * 2) + q * 2.4 + i) * 26 * v * q, ps = [0, 0.33, 0.66, 1].map(q => { const g = (a - q * 24 * v) * D; return [x0 + Math.cos(g) * len * q + w(q) * 0.5, y0 + Math.sin(g) * len * q + w(q)]; }), d = `M${Q(ps[0][0])},${Q(ps[0][1])} C${Q(ps[1][0])},${Q(ps[1][1])} ${Q(ps[2][0])},${Q(ps[2][1])} ${Q(ps[3][0])},${Q(ps[3][1])}`, e = ps[3]; return S(d, INK, 21) + S(d, col, 13) + S(`M${Q(e[0])},${Q(e[1])} l14,12 M${Q(e[0])},${Q(e[1])} l18,2 M${Q(e[0])},${Q(e[1])} l6,17`, '#ffb46a', 4); };
    s += fio(0, tip[0] - 8, tip[1] + 26, 250, '#e0483a') + fio(1, tip[0] + 10, tip[1] + 30, 190, '#f2c230') + fio(2, tip[0] - 22, tip[1] + 30, 220, '#4a90e8') + fio(3, tip[0] + 18, tip[1] + 6, 130, '#30353f');
    const fq = o.faisca ?? 0.8; if (fq > 0) s += `<g opacity="${fq}">` + faiscas(t, tip[0] + 6, tip[1] + 34, 1.5, 18, 1.2) + '</g>';
    s += papel(t * 2, 7, -100, 1500, 1500) + par(c, 1.25, fog(t * 3, 1880, 5, 13, 0.5, 2800, -800, 130));
    return s;
  }

  // =====================================================================
  // VIDRO TRASEIRO — Marta vista de fora
  // =====================================================================
  const GOT = (() => { const r = rng(733); r(); return [...Array(150)].map(() => { const a = r(), b = r(); return { x: 50 + a * 980, y: 300 + b * 900, r: 2.5 + r() * r() * 11, m: Math.hypot((a - 0.42) / 0.3, (b - 0.44) / 0.46), h: Math.hypot((50 + a * 980 - 800) / 120, (300 + b * 900 - 860) / 170), v: r() }; }).filter(g => g.m > 0.9 && g.h > 1); })();
  function vidrotras(t, c, o = {}) {
    const an = o.andar ?? t * 15, bf = o.bafo ?? 0.6, lit = o.lit ?? 0.55, sk = busShake(t), J = rect(40, 280, 1000, 940, 70); let s = DEFS + R(-900, -900, 2900, 4200, '#dfe3e8', 0);
    s += P('M-900,-900 H2000 V40 H-900 Z', '#c4cad1', 8) + S('M-900,20 H2000', '#9aa2ab', 8) + R(190, 90, 700, 130, '#0c0d12', 9, 14) + T(540, 177, '1040 ÚLTIMA LINHA', 54, '#ffb02e', 'letter-spacing="2"') + glow(540, 155, 420, 'am', 0.3, 100) + [70, 1010].map(x => R(x - 44, 110, 88, 44, '#d83a2a', 6, 12) + glow(x, 132, 120, 'rd', 0.5)).join('');
    // interior: corredor, luminárias, barras, bancos
    let v = R(40, 280, 1000, 940, '#163742', 0) + R(40, 280, 1000, 940, '#7fe0d0', 0, 0, `opacity="${lit * 0.4}"`);
    v += par(c, 0.85, P('M-100,200 H1180 L700,560 H380 Z', '#24505c', 6) + P('M250,260 L430,556 H452 L330,260 Z M830,260 L650,556 H628 L750,260 Z', '#eafff8', 3, `opacity="${0.4 + lit * 0.6}"`) + glow(540, 420, 520, 'wh', 0.55 * lit, 170) + P('M380,560 H700 V800 H380 Z', '#0b1524', 6) + glow(540, 640, 130, 'am', 0.35) + S('M400,680 H680 M540,560 V800', '#24505c', 7) + P('M-100,300 L330,560 V840 L-100,1100 Z M1180,300 L750,560 V840 L1180,1100 Z', '#0d1a2c', 7) + [0, 1, 2].map(i => { const p = (an / 14 + i / 3) % 1, q = p * p; return P(pl([[lerp(330, -60, q), lerp(575, 330, q)], [lerp(322, -190, q), lerp(570, 300, q)], [lerp(322, -190, q), lerp(840, 1130, q)], [lerp(330, -60, q), lerp(836, 1080, q)]]), '#ffcf7a', 0, `opacity="${Q(Math.sin(p * Math.PI) * 45) / 100}"`) + P(pl([[lerp(750, 1140, q), lerp(575, 330, q)], [lerp(758, 1270, q), lerp(570, 300, q)], [lerp(758, 1270, q), lerp(840, 1130, q)], [lerp(750, 1140, q), lerp(836, 1080, q)]]), '#ffcf7a', 0, `opacity="${Q(Math.sin(p * Math.PI) * 45) / 100}"`); }).join('')
      + [[290, 900, 0.36], [790, 900, 0.36], [150, 1010, 0.56], [930, 1010, 0.56]].map(([x, y, e]) => G(x, y, e, obj('M-150,-330 Q-150,-380 -100,-380 H100 Q150,-380 150,-330 V400 H-150 Z', '#2e5aa0', '#1d3c70', 14) + S('M-110,-344 H110', '#6f9be0', 9))).join('') + S('M250,300 V1220 M880,300 V1220', INK, 24) + S('M250,300 V1220 M880,300 V1220', '#f2b33a', 14)
      + [360, 470, 640, 745].map((x, i) => { const g = Math.sin(t * 2.2 + i) * 9; return G(x, 330, 1, S('M0,0 V70', '#3a4656', 8) + `<path d="M-24,70 H24 L16,120 H-16 Z" fill="none" stroke="#e8eef2" stroke-width="9" stroke-linejoin="round"/>`, g); }).join(''));
    // Marta + mão espalmada no vidro (a mão fica fixa, o braço acompanha)
    const H0 = [800, 880], br = Math.sin(t * 1.5) * 4, e = 1.2, mx = 440, my = 1390 + br, ang = RIG.arm ? RIG.arm('R', (H0[0] + 12 - mx) / e, (H0[1] + 44 - my) / e, 1) : { uaR: -70, faR: -90 };
    const mao = o.mao ?? true;
    v += drawChar({ who: 'marta', pose: { ...POSES.idle, torso: 0, head: -3 + Math.sin(t * 0.8) * 2, uaL: 24, faL: -60, ...(mao ? ang : {}), ...(o.pose || {}) }, face: o.face || { brow: 'worry', look: [0.15, 0.15], turn: 0.1, wide: 0.45, mouth: 0.12, blink: blinkAt(t) }, light: { dir: [0.5, -0.7], rim: '#ffd9a0', rimW: 8 }, x: mx, y: my, scale: e, legs: false, t });
    v += G(540, 1300, 1, obj('M-620,-110 Q-620,-150 -580,-150 H580 Q620,-150 620,-110 V200 H-620 Z', '#2e5aa0', '#1d3c70', 16) + S('M-580,-122 H580', '#6f9be0', 8));
    if (mao) { const K = CAST.marta, dd = (x, y, w, h, r) => G(x, y, 1, part(`M${-w / 2},0 V${-h + w / 2} A${w / 2},${w / 2} 0 0 1 ${w / 2},${-h + w / 2} V20 H${-w / 2} Z`, K.skin, { dir: [0.5, -0.7], rim: '#ffe8c8', rimW: 4 }, r, 7, `<ellipse cx="0" cy="${-h + w * 0.62}" rx="${w * 0.32}" ry="${w * 0.42}" fill="#ffe9d6" opacity=".85"/><path d="M${-w * 0.32},${-h * 0.46} q${w * 0.32},6 ${w * 0.64},0" stroke="${K.skin[1]}" stroke-width="3.5" fill="none"/>`), r);
      v += glow(H0[0], H0[1], 190, 'wh', 0.35) + `<g transform="translate(${H0[0]},${H0[1]}) rotate(6)">` + dd(-48, -34, 34, 104, -13) + dd(-17, -46, 36, 122, -3) + dd(17, -44, 35, 114, 5) + dd(47, -28, 31, 88, 15) + dd(-58, 28, 38, 92, -52) + part('M-66,-48 Q0,-66 66,-46 Q76,20 54,84 Q30,112 -26,108 Q-66,70 -70,20 Z', K.skin, { dir: [0.5, -0.7], rim: '#ffe8c8', rimW: 4 }, 0, 12, `<ellipse cx="4" cy="-26" rx="50" ry="17" fill="#ffe9d6" opacity=".8"/><ellipse cx="-34" cy="42" rx="22" ry="34" fill="#ffe9d6" opacity=".7"/>` + S('M-52,-2 Q0,-14 48,12 M-44,18 Q6,8 30,64 M-22,-20 Q-4,30 -26,90', K.skin[1], 4)) + '</g>'; }
    v += R(40, 280, 1000, 940, '#0a2036', 0, 0, `opacity="${Q((0.3 - lit * 0.3) * 100) / 100}"`);
    // reflexo da rua fugindo no vidro
    const rf = o.refl ?? 0.8; if (rf > 0) { let q = P('M40,1220 L500,800 H580 L1040,1220 Z', '#8fa6dd', 0, 'opacity=".16"'); for (let i = 0; i < 6; i++) { const z = 2.5 + ((i * 7 + an) % 42), sd = i % 2 ? 1 : -1, x = 540 + sd * 1900 / z, y = 800 - 1350 / z, r = 90 / z + 4; q += glow(x, y, r * 6, 'am', 0.8 * (1 - z / 50)) + `<circle cx="${Q(x)}" cy="${Q(y)}" r="${Q(r)}" fill="#ffe6a8" opacity="${Q((1 - z / 48) * 100) / 100}"/>` + S(`M${Q(x)},${Q(y)} L${Q(x + sd * 40 / z)},${Q(800 + 900 / z)}`, '#ffcf7a', 26 / z + 1, 'opacity=".35"'); } for (let i = 0; i < 6; i++) { const z = 2.2 + ((i * 5 + an) % 30); q += P(pl([[540 - 60 / z, 800 + 900 / z], [540 + 60 / z, 800 + 900 / z], [540 + 60 / (z + 2), 800 + 900 / (z + 2)], [540 - 60 / (z + 2), 800 + 900 / (z + 2)]]), '#fff4c8', 0, 'opacity=".5"'); } v += `<g opacity="${rf}">${q}</g>`; }
    // bafo pulsando perto da boca, orvalho, gotas escorrendo
    const pb = bf * (0.6 + 0.4 * Math.sin(t * 1.5)); v += glow(520, 1010, 210, 'wh', 0.62 * pb, 120) + glow(560, 1040, 120, 'wh', 0.4 * pb, 70);
    v += S('M56,300 q120,40 110,240 q-30,300 40,660 M1024,300 q-50,120 -40,320 q20,240 -50,580 M80,1190 H1000', '#dff0ff', 70, 'opacity=".09"');
    let g1 = '', g2 = '', g3 = ''; const cc = (x, y, r) => `M${Q(x - r)},${Q(y)} a${Q(r)},${Q(r * 1.15)} 0 1 0 ${Q(2 * r)},0 a${Q(r)},${Q(r * 1.15)} 0 1 0 ${Q(-2 * r)},0 Z `; for (const g of GOT) { const y = g.v > 0.86 ? 290 + ((g.y - 290 + t * (18 + g.v * 22)) % 920) : g.y; g1 += cc(g.x, y, g.r); g2 += cc(g.x - g.r * 0.3, y - g.r * 0.4, g.r * 0.32); if (g.v > 0.86) g3 += `M${Q(g.x)},${Q(y - 6)} V${Q(Math.max(290, y - 170))} `; }
    v += `<path d="${g1}" fill="#cfe8f4" opacity=".45"/><path d="${g2}" fill="#fff" opacity=".9"/>` + S(g3, '#cfe8f4', 4, 'opacity=".28"') + S('M700,1010 q-6,60 2,120 M758,1016 q4,40 0,90 M846,1006 q8,70 2,150', '#cfe8f4', 5, 'opacity=".4"') + P('M120,1220 L440,280 H600 L280,1220 Z M660,1220 L960,300 H1000 L710,1220 Z', '#fff', 0, 'opacity=".06"');
    s += clip(J, v) + `<path d="${J}" fill="none" stroke="${INK}" stroke-width="50"/><path d="${J}" fill="none" stroke="#2a2f38" stroke-width="36"/><path d="${rect(26, 266, 1028, 968, 80)}" fill="none" stroke="#6a7280" stroke-width="5"/>`;
    // traseira: faixa, lanternas, adesivos, placa
    s += S('M-900,1262 H2000', '#b4bbc4', 7) + P('M-900,1400 H2000 V1640 H-900 Z', '#2f6fd0', 9) + S('M-900,1416 H2000', '#6fa0ea', 8) + S('M-900,1672 H2000', '#f2b33a', 24) + T(540, 1580, '1040', 170, '#fff', 'letter-spacing="8"');
    for (const x of [70, 1010]) s += R(x - 62, 1420, 124, 200, '#1a1d24', 8, 16) + `<circle cx="${x}" cy="1474" r="40" fill="#ff4a30" stroke="${INK}" stroke-width="6"/><circle cx="${x}" cy="1568" r="36" fill="#f0902a" stroke="${INK}" stroke-width="6"/>` + glow(x, 1474, 230, 'rd', 0.75);
    s += G(270, 1322, 1, R(-190, -36, 380, 66, '#f2c230', 6, 6) + T(0, 8, 'MANTENHA DISTÂNCIA', 27, '#1a1a1a'), -1) + G(820, 1322, 1, R(-170, -36, 340, 66, '#c0303a', 5, 6) + T(0, 8, 'SAÍDA DE EMERGÊNCIA', 23, '#fff')) + G(540, 1790, 1, R(-150, -46, 300, 92, '#eef0f2', 8, 8) + P('M-150,-46 H150 V-22 H-150 Z', '#2458b0', 0) + T(0, 32, 'OML-1040', 50, '#1a1a1a')) + P('M-900,1880 H2000 V2900 H-900 Z', '#7d8791', 10) + S('M200,1730 q80,30 160,-6 M760,1740 q90,34 200,0 M160,1700 q-20,60 0,110', '#8a7a60', 9, 'opacity=".4"');
    s += [...Array(26)].map((_, i) => { const r = rng(i * 23 + 19); r(); return `<ellipse cx="${Q(r() * 1080)}" cy="${Q(1250 + r() * 560)}" rx="${Q(3 + r() * 6)}" ry="${Q(5 + r() * 8)}" fill="#fff" opacity=".5"/>`; }).join('');
    return s + `<rect x="-900" y="-900" width="2900" height="4200" fill="#14224a" opacity=".24"/>` + clip(J, glow(440, 740, 460, 'wh', 0.12));
  }

  // =====================================================================
  // PERSEGUIÇÃO — vista do vidro traseiro
  // =====================================================================
  const TURMA = [[-0.75, 0, 0], [0.95, 0.9, 3], [0.1, 2.2, 4], [-1.9, 2.5, 5], [2.1, 3, 1], [-0.9, 4.4, 2], [1.25, 5, 5], [-2.9, 5.4, 1], [0.2, 6.6, 0], [3.2, 6.4, 2], [-1.7, 7.8, 4], [2.2, 8.8, 0], [-3.5, 9.6, 3], [0.9, 10.4, 1]];
  function perseguicao(t, c, o = {}) {
    const velF = typeof o.vel === 'function' ? o.vel : null, vel = clamp(velF ? velF(t) : o.vel ?? 1), ds = o.dist ?? 10, fr = clamp(o.frio ?? 0), an = o.andar ?? t * 16, n = o.n ?? 12, f = 1500, hy = 720, ch = 1.95, pj = (X, Y, z) => [540 + f * X / z, hy - f * (Y - ch) / z];
    let s = DEFS + par(c, 0.3, sky(-1300, -900, 3700, 2500) + moon(250, 360, 48) + [[700, 470, 340], [160, 560, 260]].map(([x, y, w]) => `<ellipse cx="${x + t * 6}" cy="${y}" rx="${w}" ry="18" fill="#3a4680" opacity=".5"/>`).join(''));
    s += par(c, 0.42, P('M-900,790 V600 L-600,560 L-300,600 L-60,500 L180,560 L420,470 L640,540 L900,480 L1200,560 L1700,520 L2200,600 V790 Z', '#161d40', 5) + G(-250, 760, 0.4, cityRow(t, 0, '#1b2550')) + glow(540, 730, 700, 'am', 0.16, 90));
    const [gd, gu] = gradV(hy, 1700, [[0, C0('#39436a', '#6a86b8', fr)], [0.25, '#2c3450'], [1, '#1c2238']]);
    s += gd + P('M-1800,718 H2900 V3000 H-1800 Z', '#1a2a34', 5) + `<path d="${pl([pj(-7.5, 0, 160), pj(7.5, 0, 160), pj(7.5, 0, 1.5), pj(-7.5, 0, 1.5)])}" fill="${gu}" stroke="${INK}" stroke-width="5"/>`;
    s += [-7, 7].map(x => P(pl([pj(x - 0.09, 0, 160), pj(x + 0.09, 0, 160), pj(x + 0.09, 0, 1.6), pj(x - 0.09, 0, 1.6)]), '#e6e2cc', 0, 'opacity=".6"')).join('');
    let dz = ''; for (const x of [-2.3, 2.3]) for (let i = 0; i < 11; i++) { const z0 = 1.7 + ((i * 8 + an) % 88), z1 = z0 + 3.4; dz += pl([pj(x - 0.09, 0, z0), pj(x + 0.09, 0, z0), pj(x + 0.09, 0, z1), pj(x - 0.09, 0, z1)]) + ' '; } s += P(dz, '#f0e8c0', 0, 'opacity=".75"');
    // marcas de freada, remendos e brilho molhado que correm com a pista
    let rm = ''; for (let i = 0; i < 6; i++) { const z0 = 1.8 + ((i * 13 + an) % 78), x = [-4.6, 0.6, 3.4, -1.2, 5, -3.2][i]; rm += pl([pj(x, 0, z0), pj(x + 1.3, 0, z0), pj(x + 1.1, 0, z0 + 2.6), pj(x - 0.1, 0, z0 + 2.4)]) + ' '; } s += P(rm, '#151a2e', 0, 'opacity=".55"') + S(pl([pj(-1.2, 0, 3), pj(-1, 0, 60)], '') + pl([pj(1, 0, 3), pj(0.9, 0, 60)], ''), '#8fa6dd', 5, 'opacity=".12"');
    const it = [], lp = (m, gap, off, ini, fn) => { for (let i = 0; i < m; i++) { const z = ini + ((i * gap + off + an) % (m * gap)); it.push([z, () => { const q = clamp((m * gap + ini - z) / 12); return q < 1 ? `<g opacity="${Q(q * 100) / 100}">${fn(z, i)}</g>` : fn(z, i); }]); } };
    // guarda-corpos, postes, placas, carros, viaduto
    lp(18, 4, 0, 2, z => { const k = f / z / 100; return [-8.2, 8.2].map(x => S(pl([pj(x, 0, z), pj(x, 0.8, z)], ''), '#4a5472', 9 * k) + S(pl([pj(x, 0.78, z), pj(x, 0.78, z + 4)], ''), '#8490b4', 15 * k) + S(pl([pj(x, 0.84, z), pj(x, 0.84, z + 4)], ''), '#c0cae6', 3 * k)).join(''); });
    lp(6, 17, 3, 3, (z, i) => { const sd = i % 2 ? 1 : -1, k = f / z / 100, l = pj(sd * 6.6, 7.6, z), on = i !== 4; return S(pl([pj(sd * 9, 0, z), pj(sd * 9, 7.4, z), l], ''), '#0e1220', 13 * k) + (on ? cone(pl([[l[0] - 14 * k, l[1]], [l[0] + 14 * k, l[1]], pj(sd * 4 + 2.4, 0, z), pj(sd * 4 - 2.4, 0, z)]), 'am', 0.2) + glow(l[0], l[1], 120 * k, 'am', 0.9) + `<ellipse cx="${Q(l[0])}" cy="${Q(l[1])}" rx="${Q(30 * k)}" ry="${Q(8 * k)}" fill="#fff0c0"/>` + glow(...pj(sd * 4, 0, z), 260 * k, 'am', 0.3, 40 * k) : ''); });
    const PL = [['ANEL RODOVIÁRIO', 'BR-040', '#1f6a3a'], ['PAMPULHA', 'SAÍDA 9', '#1f6a3a'], ['REDUZA', 'RADAR 80', '#2458b0']];
    lp(3, 34, 14, 5, (z, i) => { const x = i === 1 ? -11.6 : 8.7, k = f / z / 100; return S(pl([pj(x + 1.5, 0, z), pj(x + 1.5, 3, z)], '') , '#10131f', 13 * k) + quad(pj(x, 4.9, z), pj(x + 3.2, 4.9, z), pj(x, 3, z), 420, 250, R(0, 0, 420, 250, PL[i][2], 9, 18) + R(12, 12, 396, 226, 'none', 0, 12, 'stroke="#fff" stroke-width="5"') + T(210, 104, PL[i][0], PL[i][0].length > 10 ? 34 : 58, '#fff') + T(210, 196, PL[i][1], 66, '#ffe6a0')); });
    lp(4, 23, 9, 3.5, (z, i) => { const p = pj([-5.4, 5.6, -5.9, 5][i], 0, z); return carroF(t, p[0], p[1], f / z * 1.8 / 280, ['#7a3a44', '#5a6a8a', '#8a8c94', '#3f6a5a'][i], { pisca: i === 0, farol: i === 3 }); });
    lp(1, 105, 38, 6, z => { const k = f / z / 100, a = pj(-40, 0, z)[0], b = pj(40, 0, z)[0], y = h => pj(0, h, z)[1]; return R(a, y(8.1), b - a, y(6.4) - y(8.1), '#4a5474', 6) + R(a, y(8.9), b - a, y(8.1) - y(8.9), '#6a7598', 5) + S(`M${Q(a)},${Q(y(8.7))} H${Q(b)}`, '#a4b0d4', 5 * k) + [-10, 10].map(x => { const q = pj(x, 6.4, z), w = 1.4 * f / z; return P(`M${Q(q[0] - w * 0.9)},${Q(q[1])} H${Q(q[0] + w * 0.9)} L${Q(q[0] + w * 0.5)},${Q(q[1] + w * 0.5)} V${Q(y(0))} H${Q(q[0] - w * 0.5)} V${Q(q[1] + w * 0.5)} Z`, '#3a4262', 6) + S(`M${Q(q[0] - w * 0.3)},${Q(y(1.6))} q${Q(w * 0.3)},${Q(-w * 0.4)} ${Q(w * 0.5)},0`, '#c94f7a', 9 * k); }).join('') + quad(pj(-3.4, 7.9, z), pj(3.4, 7.9, z), pj(-3.4, 6.7, z), 680, 120, T(340, 84, 'VIADUTO DO CAIÇARA', 54, '#dfe6f8', 'opacity=".75"')); });
    // repetidores
    const base = 1.4 + ds * 0.29, cl = { dir: [-0.6, -0.7], rim: C0('#ffcf7a', '#a8d8ff', fr), rimW: 8 }, vap = [];
    TURMA.slice(0, n).forEach(([x, dzz, id], i) => { const z = base + dzz * (1 + fr * 0.35) * (0.8 + ds * 0.006) + Math.sin(t * 0.7 + i) * 0.12 * vel, p = pj(x + Math.sin(t * 0.5 + i * 1.7) * 0.1, 0, z), sc = 1.75 * f / z / 705, vv = clamp(vel + (i % 3 - 1) * 0.06 * (vel > 0.1 && vel < 0.9 ? 1 : 0)); if (z < 2.2) return;
      it.push([z, () => (fr > 0.05 && sc > 0.12 ? glow(p[0], p[1] - 10 * sc, 260 * sc, 'wh', 0.4 * fr, 50 * sc) : '') + anda(t, { who: fig(id), x: p[0], y: p[1], s: sc, vel: vv, velF, zoom: c.z, frio: fr, f: i * 1.37, light: i % 2 ? cl : { ...cl, dir: [0.6, -0.7] }, turn: clamp(-x * 0.12, -0.4, 0.4), pose: null }) + (fr > 0.05 ? bafo(t * (0.5 + vel), p[0], p[1] - 768 * sc, 1.9 * sc, i * 0.31, 0.6 * fr) + bafo(t * (0.5 + vel), p[0], p[1] - 768 * sc, 1.9 * sc, i * 0.31 + 0.5, 0.6 * fr) : '')]); });
    if (fr > 0) for (let j = 0; j < 4; j++) { const z = base + j * 3.2 - 0.4; it.push([z, () => glow(540 + Math.sin(t * 0.4 + j * 2) * 160, pj(0, 0.1, z)[1], 900, 'fg', 0.6 * fr, 60 + 190 / z)]); }
    s += it.sort((a, b) => b[0] - a[0]).map(q => q[1]()).join('');
    if (fr > 0) s += `<rect x="-1600" y="-900" width="4300" height="3600" fill="#2f78d8" opacity="${Q(0.17 * fr * 100) / 100}"/>` + fog(t, 1330, 7, 9, 0.75 * fr, 2400, -650, 120) + fog(t * 1.4, 860, 5, 22, 0.55 * fr, 2400, -650, 60);
    s += glow(540, 1560, 620, 'rd', 0.3, 130) + S([...Array(8)].map((_, i) => { const z = 1.7 + ((i * 1.1 + an * 1.4) % 8), x = [-3, -1.5, 1.7, 3.1, -4.2, 4.3, 0.7, -0.6][i], a = pj(x, 0.02, z), b = pj(x, 0.02, z + 0.7); return `M${Q(a[0])},${Q(a[1])} L${Q(b[0])},${Q(b[1])}`; }).join(' '), '#dfe8ff', 4, `opacity="${Q((o.pista ?? 0.3) * 100) / 100}"`);
    // ---- moldura do vidro, orvalho, geada, encosto do banco
    if (o.moldura !== false) { const J = rect(30, 200, 1020, 1420, 90), r = rng(61); r(); let g = '', gb = ''; for (let i = 0; i < 90; i++) { const sd = i % 3, x = sd === 0 ? 40 + r() * r() * 190 : sd === 1 ? 1040 - r() * r() * 190 : 60 + r() * 960, y = sd === 2 ? 1600 - r() * r() * 230 : 230 + r() * 1370, q = 3 + r() * r() * 10; g += `M${Q(x - q)},${Q(y)} a${Q(q)},${Q(q * 1.15)} 0 1 0 ${Q(2 * q)},0 a${Q(q)},${Q(q * 1.15)} 0 1 0 ${Q(-2 * q)},0 Z `; gb += `M${Q(x - q * 0.4)},${Q(y - q * 0.4)} h.1 `; }
      let w = `<path d="${g}" fill="#cfe8f4" opacity=".4"/>` + S(gb, '#fff', 5, 'opacity=".8"') + S('M60,230 q90,300 0,700 q-10,400 60,660 M1020,230 q-80,360 0,760 q10,360 -60,600', '#dff0ff', 80, `opacity="${Q((0.04 + 0.07 * fr) * 100) / 100}"`) + S([...Array(5)].map((_, i) => `M300,${1490 + i * 24} Q540,${1478 + i * 24} 780,${1490 + i * 24}`).join(' '), '#e08a4a', 3, 'opacity=".3"');
      if (fr > 0.1) { const ge = rng(88); ge(); let d = ''; for (let i = 0; i < 26; i++) { const lado = i % 2, x = lado ? 1046 : 34, y = 240 + ge() * 1340, L = (50 + ge() * 130) * fr, a = (lado ? 180 : 0) + (ge() - 0.5) * 80; const q = [x + Math.cos(a * D) * L, y + Math.sin(a * D) * L]; d += `M${Q(x)},${Q(y)} L${Q(q[0])},${Q(q[1])} `; for (const m of [0.4, 0.7]) for (const u of [-45, 45]) d += `M${Q(lerp(x, q[0], m))},${Q(lerp(y, q[1], m))} l${Q(Math.cos((a + u) * D) * L * 0.25)},${Q(Math.sin((a + u) * D) * L * 0.25)} `; } w += S(d, '#e8f6ff', 4, `opacity="${Q(0.6 * fr * 100) / 100}"`); }
      s += par(c, 1.18, clip(J, w) + `<path d="M-1400,-1200 H2500 V3400 H-1400 Z ${J}" fill-rule="evenodd" fill="#101724"/><path d="${J}" fill="none" stroke="${INK}" stroke-width="44"/><path d="${J}" fill="none" stroke="#2b3340" stroke-width="28"/><path d="${rect(48, 218, 984, 1384, 78)}" fill="none" stroke="#7fb8c8" stroke-width="4" opacity=".5"/>` + R(330, 96, 420, 66, '#c0303a', 5, 8) + T(540, 140, 'SAÍDA DE EMERGÊNCIA', 28, '#fff') + obj('M-200,1730 Q-200,1680 -150,1680 H350 Q400,1680 400,1730 V2700 H-200 Z M420,1730 Q420,1680 470,1680 H1230 Q1280,1680 1280,1730 V2700 H420 Z', '#2e5aa0', '#1d3c70', 18) + S('M-140,1712 H340 M480,1712 H1220', '#6f9be0', 9) + S('M-300,1652 H1400', INK, 34) + S('M-300,1652 H1400', '#f2b33a', 20)); }
    return s;
  }

  // =====================================================================
  // CENTRO — lembrança quente
  // =====================================================================
  function centro(t, c, o = {}) {
    const velF = typeof o.vel === 'function' ? o.vel : null, vel = clamp(velF ? velF(t) : o.vel ?? 1), f = 1200, hy = 830, pj = (X, Y, z) => [540 + f * X / z, hy - f * (Y - 1.7) / z], fk = 0.85 + 0.15 * Math.sin(t * 11) * Math.sin(t * 6.3);
    const [gd, gu] = gradV(-300, 900, [[0, '#2a0f1c'], [0.45, '#7a2418'], [0.8, '#e0641e'], [1, '#ffb04a']]);
    let s = DEFS + gd + par(c, 0.25, `<rect x="-1400" y="-1000" width="3900" height="2200" fill="${gu}"/>` + glow(540, 800, 900, 'fi', 0.8 * fk, 420) + fumaca(t, 300, 760, 4.2, 9, 110, -190, '#6a2a20', '#3a1820', 0.6, 0.06) + fumaca(t + 3, 800, 780, 4.6, 9, 60, -200, '#6a2a20', '#30141e', 0.6, 0.05));
    // obelisco no fundo da avenida
    s += par(c, 0.45, P('M-700,860 V640 H-200 V560 H-60 V700 H120 V600 H250 V730 H380 V860 Z M700,860 V720 H820 V590 H930 V680 H1080 V540 H1260 V640 H1900 V860 Z', '#5a2420', 5) + P('M522,850 L530,470 L540,440 L550,470 L558,850 Z', '#c98a5a', 5) + P('M541,444 L550,470 L558,850 H541 Z', '#8a4a30', 0) + P('M490,850 h100 v-26 h-100 Z', '#a86a44', 4));
    s += P('M-1600,842 H2700 V3000 H-1600 Z', '#3a2026', 5) + glow(540, 900, 900, 'fi', 0.55 * fk, 130);
    // fachadas em perspectiva, com fogo em algumas janelas
    const LJ = ['LOTÉRICA', 'CINE AVENIDA', 'ÓTICA', 'CALÇADOS', 'PASTÉIS', 'RELÓGIOS'], CO = ['#8a4034', '#6a3440', '#9a5a3a', '#74382e', '#5e2f3e', '#8a4a34'];
    for (const sd of [-1, 1]) for (let i = 4; i >= 0; i--) { const z0 = 3.2 + i * 5.2, z1 = z0 + 5, H1 = 13 + ((i * 5 + (sd > 0 ? 3 : 0)) % 4) * 3, X = sd * 6.4, q = (u, h) => pj(X, h, lerp(z0, z1, u)), ix = (i + (sd > 0 ? 3 : 0)) % 6;
      s += P(pl([q(0, 0), q(1, 0), q(1, H1), q(0, H1)]), CO[ix], 6) + P(pl([q(0, 3.6), q(1, 3.6), q(1, 4.7), q(0, 4.7)]), '#2a1218', 5) + P(pl([q(0.08, 0), q(0.92, 0), q(0.92, 3.2), q(0.08, 3.2)]), '#4a2a2a', 5) + S([0.6, 1.2, 1.8, 2.4].map(h => pl([q(0.1, h), q(0.9, h)], '')).join(' '), '#2f181c', 4);
      const a = sd < 0 ? q(0.06, 4.6) : q(0.94, 4.6), b = sd < 0 ? q(0.94, 4.6) : q(0.06, 4.6), d = sd < 0 ? q(0.06, 3.7) : q(0.94, 3.7); s += quad(a, b, d, 420, 90, T(210, 70, LJ[ix], 60, '#ffd08a'));
      for (let h = 0; h < 4; h++) for (let j = 0; j < 3; j++) { const y = 5.4 + h * 2.4, u = 0.1 + j * 0.3; if (y + 1.6 > H1) continue; const fg = (i * 5 + h * 3 + j * 7 + ix) % 6 === 0; s += P(pl([q(u, y), q(u + 0.2, y), q(u + 0.2, y + 1.6), q(u, y + 1.6)]), fg ? (Math.sin(t * 13 + j + h) > 0 ? '#ffb04a' : '#ff8a2a') : '#2a1420', 4); if (fg && z0 < 15) { const p = q(u + 0.1, y + 0.4); s += chama(t, p[0], p[1], 0.9 * f / z0 / 260, i + j); } } }
    // postes, semáforo, fios, placa
    s += S('M-400,250 Q240,420 540,700 M1500,220 Q860,410 560,700 M-300,120 Q400,330 1400,160', '#1a0c12', 5);
    s += P(pl([pj(-0.16, 0, 60), pj(-0.08, 0, 60), pj(-0.08, 0, 1.6), pj(-0.16, 0, 1.6)]) + pl([pj(0.08, 0, 60), pj(0.16, 0, 60), pj(0.16, 0, 1.6), pj(0.08, 0, 1.6)]), '#d8a86a', 0, 'opacity=".35"') + [...Array(6)].map((_, i) => P(pl([pj(-4.6 + i * 1.6, 0, 6.4), pj(-3.7 + i * 1.6, 0, 6.4), pj(-3.7 + i * 1.6, 0, 7.8), pj(-4.6 + i * 1.6, 0, 7.8)]), '#e8c8a0', 0, 'opacity=".3"')).join('');
    const it = [], fogoCarro = (X, z, col, i, lado) => it.push([z, () => { const p = pj(X, 0, z), e = f / z * 4.2 / 430; return glow(p[0], p[1] - 90 * e, 480 * e, 'fi', 0.75 * fk, 330 * e) + fumaca(t + i, p[0], p[1] - 210 * e, 2.1 * e, 8, 90, -300, '#5a2a24', '#2a151c', 0.6, 0.22) + chama(t, p[0] - 60 * e, p[1] - 90 * e, 1.25 * e, i) + (lado ? carroF(t, p[0], p[1], e * 1.2, col, { escuro: 1 }) : carroL(p[0], p[1], e, col, i % 2 ? 2 : -2)) + chama(t, p[0] + 30 * e, p[1] - 96 * e, 1.05 * e, i + 3) + chama(t, p[0] - 130 * e, p[1] - 70 * e, 0.62 * e, i + 5) + glow(p[0], p[1], 420 * e, 'fi', 0.5 * fk, 46 * e); }]);
    fogoCarro(-3.9, 11, '#5a2a2a', 0); fogoCarro(3.6, 8.6, '#3a2430', 1); fogoCarro(-3.3, 5.6, '#6a3428', 2); fogoCarro(1.9, 17, '#4a2028', 3, 1); fogoCarro(-1, 22, '#5a2a2a', 4);
    it.push([13, () => { const a = pj(4.6, 0, 13), b = pj(4.6, 4.2, 13); return S(pl([a, b], ''), '#1a0c12', 9) + G(b[0], b[1], 0.55, obj('M-44,-150 H44 V40 H-44 Z', '#2a1a1e', '#160c10', 6) + `<circle cy="-112" r="24" fill="#ff4a3a"/><circle cy="-52" r="24" fill="#4a3010"/><circle cy="8" r="24" fill="#123a1c"/>` + glow(0, -112, 130, 'rd', 0.8), 9); }]);
    // repetidores rápidos: vêm em ondas na direção da câmera, uns cruzando
    const L = { dir: [0.2, -0.9], rim: '#ffb04a', rimW: 11 }, tc = o.corre ?? t;
    [[-0.9, 0, 0], [0.8, 0.13, 4], [-1.7, 0.3, 1], [1.8, 0.42, 5], [0.1, 0.52, 3], [-0.5, 0.68, 2], [1.2, 0.8, 0], [-2.2, 0.9, 3]].slice(0, o.n ?? 8).forEach(([x, ph, id], i) => { const p1 = (tc * 0.2 * lerp(0.12, 1, vel) + ph) % 1, z = lerp(19, 1.9, Math.pow(p1, 0.85)), p = pj(x * (1 + 0.25 * p1), 0, z), sc = 1.75 * f / z / 705, op = Math.min(clamp(p1 / 0.08), clamp((1 - p1) / 0.05)); it.push([z, () => `<g opacity="${Q(op * 100) / 100}">` + (vel > 0.5 && sc > 0.2 ? S([0, 1, 2, 3].map(j => `M${Q(p[0] + (j - 1.5) * 90 * sc)},${Q(p[1] - (560 - (j % 2) * 200) * sc)} l${Q((540 - p[0]) * 0.16)},${Q(-60 * sc)}`).join(' '), '#ffd08a', 5 * sc + 1, 'opacity=".5"') : '') + anda(t, { who: fig(id), x: p[0], y: p[1], s: sc, vel, velF, zoom: c.z, f: i * 1.9, light: i % 2 ? L : { ...L, dir: [-0.5, -0.8] } }) + '</g>']); });
    [[0.0, 9.6, 1, 2], [0.5, 13.5, -1, 5]].forEach(([ph, z, d, id], i) => { const p1 = (tc * 0.42 * lerp(0.12, 1, vel) + ph) % 1, p = pj(d * lerp(-6, 6, p1), 0, z), sc = 1.75 * f / z / 705; it.push([z, () => anda(t, { who: fig(id), x: p[0], y: p[1], s: sc, vel, velF, lado: true, flip: d < 0, zoom: c.z, f: i, turn: 0.7, look: [0.8, 0], light: L })]); });
    s += it.sort((a, b) => b[0] - a[0]).map(q => q[1]()).join('');
    // calor tremendo: lâminas onduladas de ar claro
    const cal = o.calor ?? 1; s += S([...Array(9)].map((_, i) => { const y = 700 + i * 46 - ((t * 60) % 46); let d = `M-100,${Q(y)}`; for (let x = 0; x <= 12; x++) d += ` Q${x * 100 - 50},${Q(y + 13 * Math.sin(t * 7 + x * 1.9 + i * 2.2))} ${x * 100},${Q(y + 5 * Math.sin(t * 6 + x * 2.6 + i))}`; return d; }).join(' '), '#ffe0a0', 11, `opacity="${0.13 * cal}"`);
    s += P('M60,1700 l70,-20 l16,30 l-60,16 Z M860,1560 l60,8 l-10,26 l-54,-6 Z M420,1840 l40,-10 l8,20 l-40,8 Z', '#1f1016', 5) + brasas(t, 60, 41, -100, 1100, 250, 1900) + par(c, 1.3, brasas(t * 1.3, 18, 77, -200, 1200, 300, 2000, 12));
    s += par(c, 1.25, glow(-40, 1950, 620, 'fi', 0.55 * fk, 420) + glow(1140, 1980, 560, 'fi', 0.45 * fk, 380));
    return s + `<rect x="-1500" y="-1000" width="4100" height="4200" fill="#ff7a1a" opacity=".1"/>`;
  }

  // =====================================================================
  // FRIO × CALOR
  // =====================================================================
  function friocalor(t, c, o = {}) {
    const id = CAST[o.who] ? o.who : fig(1), tp = o.temp ?? 14, vf = o.velFrio ?? 0.06, vc = o.velCalor ?? 1, fk = 0.85 + 0.15 * Math.sin(t * 11) * Math.sin(t * 6.3), dx = y => 540 + (960 - y) * 0.17, A0 = `M-900,-900 H${dx(-900)} L${dx(2900)},2900 H-900 Z`, B0 = `M${dx(-900)},-900 H2000 V2900 H${dx(2900)} Z`;
    const an = t * 1.4, aq = t * 9, chao = (v, dir) => S([...Array(9)].map((_, i) => { const y = 1500 + Math.pow(i / 8, 1.6) * 420; return `M-300,${Q(y)} H1400`; }).join(' '), v, 4);
    let s = DEFS;
    // ---- lado frio
    const [g1, u1] = gradV(0, 1500, [[0, '#0a1a48'], [0.6, '#2f66b4'], [1, '#9cd0f4']]); let a = g1 + `<rect x="-900" y="-900" width="2400" height="3900" fill="${u1}"/>` + par(c, 0.6, moon(180, 430, 44) + G(-420, 1420, 0.8, cityRow(0, 0, '#1f3f84')) + S('M100,1450 V760 q0,-34 34,-34 h40', '#0e2350', 16) + glow(180, 742, 170, 'cy', 0.7) + cone('M160,742 H200 L330,1500 H40 Z', 'bl', 0.3));
    a += P('M-900,1440 H1500 V3000 H-900 Z', '#4a78b4', 6) + chao('#6a9cd4') + `<ellipse cx="250" cy="1735" rx="250" ry="40" fill="#bfe6ff" stroke="#1f3f84" stroke-width="5"/>` + S('M90,1730 l80,-14 l40,20 l90,-10 M210,1736 l-20,24 M300,1722 l60,16', '#fff', 5) + fog(t * 0.7, 1500, 6, 5, 0.9, 1900, -700, 110);
    a += anda(t, { who: id, x: 262, y: 1700, s: 1.16, vel: vf, lado: true, turn: 0.35, frio: 1, f: 0.6, face: { mouth: 0.2, brow: 'neutral', blink: 0.25 }, light: { dir: [-0.6, -0.7], rim: '#d8f2ff', rimW: 11 } });
    // geada nos ombros e na cabeça, respiração
    a += bafo(t * 0.6, 318, 812, 2, 0, 0.7) + bafo(t * 0.6, 318, 812, 2, 0.5, 0.7) + fog(t, 1690, 6, 15, 1, 1900, -700, 90) + `<rect x="-900" y="-900" width="2400" height="3900" fill="#3f8ff0" opacity=".16"/>`;
    const nv = rng(9); nv(); let ne = '', cr = ''; for (let i = 0; i < 46; i++) { const u = nv(), v = nv(), z = nv(), x = -40 + u * 760 + Math.sin(t * 0.5 + i) * 24, y = 200 + ((v * 1700 + t * (18 + z * 34)) % 1700); ne += `M${Q(x)},${Q(y)} h.1 `; } for (let i = 0; i < 9; i++) { const x = nv() * 600, y = 260 + ((nv() * 1500 + t * 16) % 1500), e = 9 + nv() * 13; for (const q of [0, 60, 120]) { const g = (q + t * 12 + i * 20) * D; cr += `M${Q(x - Math.cos(g) * e)},${Q(y - Math.sin(g) * e)} L${Q(x + Math.cos(g) * e)},${Q(y + Math.sin(g) * e)} `; } } a += S(ne, '#fff', 6, 'opacity=".7"') + S(cr, '#eaf8ff', 4, 'opacity=".85"');
    s += clip(A0, a);
    // ---- lado quente
    const [g2, u2] = gradV(0, 1500, [[0, '#5a1420'], [0.55, '#e0581c'], [1, '#ffc45a']]); let b = g2 + `<rect x="100" y="-900" width="2000" height="3900" fill="${u2}"/>` + par(c, 0.6, `<circle cx="900" cy="520" r="96" fill="#ffe9a8"/>` + glow(900, 520, 420, 'fi', 0.8) + G(340, 1420, 0.8, cityRow(0, 0, '#8a3424')) + fumaca(t, 1000, 1300, 3, 8, -60, -260, '#8a3a24', '#5a2420', 0.5, 0.12));
    b += P('M100,1440 H2000 V3000 H100 Z', '#a8482a', 6) + chao('#d06a34') + S([...Array(7)].map((_, i) => { const p = (aq * 0.16 + i / 7) % 1; return `M${Q(1200 - p * 900)},${Q(1560 + (i * 67) % 300)} h${120 + (i % 3) * 60}`; }).join(' '), '#ffd89a', 8, 'opacity=".6"') + chama(t, 1010, 1560, 1.5, 2) + chama(t, 640, 1500, 0.9, 5) + glow(960, 1500, 460, 'fi', 0.6 * fk, 200);
    const jx = Math.sin(t * 13.5) * 9; b += S([0, 1, 2, 3, 4, 5].map(i => { const p = (t * 3 + i / 6) % 1; return `M${Q(1000 + p * 60)},${Q(860 + i * 130)} h${Q(60 + (1 - p) * 120)}`; }).join(' '), '#fff0c0', 9, 'opacity=".75"');
    b += anda(t, { who: id, x: 800 + jx, y: 1700, s: 1.16, vel: vc, lado: true, turn: 0.35, f: 0.6, face: { mouth: 0.8, wide: 0.6, brow: 'angry' }, light: { dir: [0.6, -0.7], rim: '#ffd27a', rimW: 11 } });
    b += S([...Array(7)].map((_, i) => { const x = 620 + i * 74; let d = `M${x},1500`; for (let q = 1; q < 9; q++) d += ` Q${Q(x + 24 * Math.sin(t * 6 + q * 1.7 + i))},${1500 - q * 120 + 60} ${x},${1500 - q * 120}`; return d; }).join(' '), '#fff0b0', 10, 'opacity=".13"') + brasas(t, 34, 23, 420, 1080, 260, 1850, 7) + `<rect x="100" y="-900" width="2000" height="3900" fill="#ff8a1a" opacity=".1"/>`;
    s += clip(B0, b);
    const div = `M${dx(-900)},-900 L${dx(2900)},2900`; s += S(div, INK, 26) + S(div, '#fff4e0', 12);
    // ---- termômetro
    const y14 = v => lerp(1010, 440, clamp((v - 5) / 35)), k = clamp((tp - 10) / 25), cor = tp < 18 ? C0('#2f8fff', '#5ac0ff', (tp - 5) / 13) : C0('#ffb02e', '#ff3a1e', (tp - 18) / 17), xc = 540;
    s += glow(xc, 760, 330, tp < 20 ? 'cy' : 'fi', 0.5, 560) + `<path d="M${xc - 62},420 A62,62 0 0 1 ${xc + 62},420 V1010 A104,104 0 1 1 ${xc - 62},1010 Z" fill="#f6f1e4" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><path d="M${xc + 26},372 A62,62 0 0 1 ${xc + 62},420 V1010 A104,104 0 0 1 ${xc + 30},1190 Q${xc + 60},1090 ${xc + 26},1010 Z" fill="#c9bfa8"/>`;
    s += R(xc - 24, 410, 48, 640, '#2a2430', 7, 24) + `<circle cx="${xc}" cy="1094" r="70" fill="#2a2430" stroke="${INK}" stroke-width="7"/><circle cx="${xc}" cy="1094" r="58" fill="${cor}"/><rect x="${xc - 15}" y="${Q(y14(tp))}" width="30" height="${Q(1070 - y14(tp))}" rx="13" fill="${cor}"/>` + S(`M${xc - 6},${Q(y14(tp) + 16)} V1040 M${xc - 30},1074 q8,-26 30,-28`, '#fff', 6, 'opacity=".6"');
    for (let q = 5; q <= 40; q += 5) { const y = y14(q); s += S(`M${xc + 30},${Q(y)} h${q % 10 ? 14 : 24}`, INK, q % 10 ? 4 : 6); }
    s += P(`M${xc + 36},${Q(y14(tp))} l30,-20 v40 Z`, cor, 6) + G(xc, 268, 1, obj(rect(-168, -74, 336, 132, 22), cor, C0(cor, '#120b16', 0.35), 10) + S('M-140,-58 H140', '#fff', 6, 'opacity=".55"') + T(0, 30, `${Math.round(tp)}°C`, 100, '#fff', `stroke="${INK}" stroke-width="14" stroke-linejoin="round" paint-order="stroke"`));
    return s;
  }

  // =====================================================================
  // NASCENTE — mirante
  // =====================================================================
  const CID2 = (() => { const r = rng(515); r(); const a = []; for (let f = 0; f < 6; f++) { let x = -260 + r() * 40; const e = lerp(0.3, 1, f / 5), y = 930 + f * 62; while (x < 1360) { const w = (46 + r() * 74) * e + 8, h = (60 + r() * r() * 270) * e + 14; let w1 = ''; for (let i = 0; i < 6; i++) if (r() > 0.45) w1 += `M${Q(x + 5 + r() * (w - 16))},${Q(y - h + 10 + r() * (h * 0.8))} h${Q(5 * e + 2)} v${Q(7 * e + 2)} h${Q(-5 * e - 2)} Z `; a.push({ f, x, y, w, h, w1, lit: r() > 0.95, ant: r() > 0.86, e }); x += w + (r() < 0.2 ? 40 : 4) * e; } } return a; })();
  const IPE = (() => { const r = rng(63); r(); return [[860, 1070], [930, 900], [1050, 810], [1140, 940], [990, 1000]].flatMap(([x, y], j) => [...Array(7)].map((_, i) => { const a = i * 0.9 + j; return [x + Math.cos(a) * (i ? 58 : 0), y + Math.sin(a) * (i ? 44 : 0), 34 + r() * 22]; })); })();
  const SERRA = 'M-900,1000 V716 L-620,690 L-420,716 L-250,640 L-120,664 L-10,590 L80,620 L170,548 L250,584 L330,556 L410,500 L470,516 L520,480 L590,528 L660,506 L750,566 L820,548 L900,612 L990,584 L1100,650 L1240,622 L1400,690 L1700,660 L2100,720 V1000 Z';
  function nascente(t, c, o = {}) {
    const k = clamp(o.k ?? 0.5), bu = o.bus ?? lerp(0.14, 0.62, k), e = sstep(0, 1, k);
    const [g1, u1] = gradV(-200, 760, [[0, C0('#070d2a', '#1a2c66', e)], [0.5, C0('#121b48', '#4a4a92', e)], [0.8, C0('#1c2858', '#c8688a', e)], [1, C0('#26346b', '#ffb25a', e)]]);
    let s = DEFS + g1 + par(c, 0.2, `<rect x="-1500" y="-1100" width="4100" height="2300" fill="${u1}"/><g opacity="${Q((1 - 0.75 * e) * 100) / 100}">` + [...Array(60)].map((_, i) => { const r = rng(i * 41 + 3); r(); return `<circle cx="${Q(-300 + r() * 1700)}" cy="${Q(-200 + r() * 720)}" r="${Q(1.3 + r() * 2.4)}" fill="#f0f5ff" opacity="${Q((0.4 + 0.6 * Math.abs(Math.sin(t * 1.4 + i))) * 10) / 10}"/>`; }).join('') + '</g>');
    const sx = 640; s += par(c, 0.3, glow(sx, 610, 260 + 760 * e, 'fi', 0.2 + 0.7 * e, 70 + 300 * e) + glow(sx, 580, 120 + 380 * e, 'am', 0.25 + 0.7 * e, 40 + 150 * e) + [[260, 420, 330], [820, 350, 380], [560, 260, 260], [60, 540, 240], [980, 500, 220]].map(([x, y, w], i) => `<ellipse cx="${x + t * 5}" cy="${y}" rx="${w}" ry="${13 + i * 2}" fill="${C0('#2a3568', i % 2 ? '#ff9a7a' : '#ffc08a', e)}" opacity="${Q((0.35 + 0.45 * e) * 100) / 100}"/><ellipse cx="${x + 80 + t * 5}" cy="${y + 15}" rx="${w * 0.6}" ry="9" fill="${C0('#222c5a', '#a8507a', e)}" opacity=".5"/>`).join(''));
    // Serra do Curral com fio de luz na crista
    const fio = SERRA.slice(SERRA.indexOf('L-250'), SERRA.indexOf(' L1400')).replace(/^L/, 'M'), hw = 300 + 900 * e, id = uid();
    s += par(c, 0.4, P(SERRA, C0('#0c1230', '#231d4a', e), 5) + S('M170,556 l-30,90 l20,80 M410,512 l-26,90 l24,70 M520,496 l34,90 l-16,90 M660,520 l24,80 l-14,90 M820,560 l-20,80 M990,596 l24,80 M250,592 l10,80 M-10,600 l-20,90', C0('#161e44', '#3a2c5e', e), 9)
      + `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${sx}" cy="520" r="${Q(hw)}"><stop offset="0" stop-color="#fff6d0"/><stop offset=".4" stop-color="#ffb24a"/><stop offset="1" stop-color="#ff7a4a" stop-opacity="0"/></radialGradient>` + S(fio, `url(#${id})`, 5 + 9 * e, `opacity="${Q((0.35 + 0.65 * e) * 100) / 100}"`) + glow(590, 520, 60 + 220 * e, 'am', 0.8 * e, 12 + 40 * e)
      + S('M470,516 L463,520 L470,408 L477,520 M466,470 h8 M465,490 h10 M458,430 h9 M473,446 h10 M510,490 L504,494 L510,396 L516,494 M507,450 h6 M506,470 h8 M510,414 h12 M498,428 h12 M412,506 L407,508 L412,436 L417,508 M409,476 h6 M402,452 h10', '#080b1e', 5) + [[470, 408, 0], [510, 396, 1.4], [412, 436, 2.6]].map(([x, y, p]) => { const on = Math.sin(t * 2.4 + p) > 0 ? 1 : 0.15; return `<circle cx="${x}" cy="${y}" r="6" fill="#ff5a4a" opacity="${on}"/>` + glow(x, y, 44, 'rd', on * 0.8); }).join(''));
    // cidade às escuras
    let f0 = -1, ci = P('M-900,880 H2000 V1500 H-900 Z', '#0d1330', 0);
    for (const b of CID2) { if (b.f !== f0) { f0 = b.f; ci += glow(540, b.y - 50, 1100, 'fg', 0.26, 60); if (f0 === 2 || f0 === 4) { const x = f0 === 2 ? 210 : 900, y = b.y - 10; ci += fumaca(t, x, y - 40, 0.9, 8, 90, -330, '#5a3a48', '#2a2c54', 0.5, 0.08) + glow(x, y - 30, 120, 'fi', 0.8) + chama(t, x, y, 0.3, f0); } }
      ci += `<path d="M${Q(b.x)},${b.y + 90} V${Q(b.y - b.h)} h${Q(b.w)} V${b.y + 90} Z" fill="${['#1c2450', '#19214a', '#171e44', '#141a3c', '#111634', '#0e122c'][b.f]}" stroke="${INK}" stroke-width="${Q(1.5 + 2.5 * b.e)}"/>` + (b.w1 ? `<path d="${b.w1}" fill="${b.lit ? '#ffd36b' : '#0a0e24'}"/>` : '') + S(`M${Q(b.x + 2)},${Q(b.y - b.h)} h${Q(b.w - 4)}`, '#ffb27a', 1.5 + 2.5 * b.e, `opacity="${Q((0.06 + 0.6 * e) * 100) / 100}"`) + (b.ant ? S(`M${Q(b.x + b.w / 2)},${Q(b.y - b.h)} v${Q(-34 * b.e)}`, INK, 3) : ''); }
    s += par(c, 0.6, ci) + par(c, 0.7, fog(t * 0.6, 1230, 7, 6, 0.75, 2400, -650, 80));
    // encosta e estrada em curva com o ônibus
    const est = u => { const x = lerp(-120, 1220, u), y = 1500 - 130 * Math.sin(u * Math.PI * 0.92) - 40 * u; return [x, y]; }, bordo = (d0, d1) => pl([...[...Array(15)].map((_, i) => { const p = est(-0.15 + i / 14 * 1.3); return [p[0], p[1] + d0]; }), ...[...Array(15)].map((_, i) => { const p = est(1.15 - i / 14 * 1.3); return [p[0], p[1] + d1]; })]);
    s += P('M-900,1420 Q-200,1330 200,1330 T760,1290 T1400,1330 T2100,1300 V3000 H-900 Z', '#121a30', 6) + [...Array(12)].map((_, i) => `<ellipse cx="${-40 + i * 106}" cy="${1350 + (i * 37) % 28 - 26 * Math.sin(i / 11 * Math.PI)}" rx="${50 + (i * 13) % 26}" ry="${30 + (i * 7) % 16}" fill="#0f1f2c" stroke="${INK}" stroke-width="4"/>`).join('');
    s += P(bordo(-26, 46), '#2a3150', 6) + S(pl([...Array(15)].map((_, i) => { const p = est(-0.15 + i / 14 * 1.3); return [p[0], p[1] + 10]; }), ''), '#e8d890', 5, 'stroke-dasharray="34 26" opacity=".6"') + S(pl([...Array(15)].map((_, i) => { const p = est(-0.15 + i / 14 * 1.3); return [p[0], p[1] - 40]; }), ''), '#7482a8', 7) + S([...Array(26)].map((_, i) => { const p = est(-0.15 + i / 25 * 1.3); return `M${Q(p[0])},${Q(p[1] - 42)} v22`; }).join(' '), '#55618a', 6);
    { const p = est(bu), q = est(bu + 0.02), r = Math.atan2(q[1] - p[1], q[0] - p[0]) / D, z = 0.185; s += `<g transform="translate(${Q(p[0])},${Q(p[1])}) rotate(${Q(r)})">` + cone('M0,0 Z', 'am', 0) + glow(290, 10, 260, 'am', 0.5, 40) + onibus(t, 0, -44, z, { lit: 0.35, farol: 1, roll: bu * 1340 }) + S('M-130,-101 H128', '#ffb27a', 4, `opacity="${Q(0.75 * e * 100) / 100}"`) + fumaca(t, -146, -10, 0.34, 7, -150, -40, '#8a93ac', '#5a6488', 0.5, 0.5) + '</g>'; }
    s += P(bordo(46, 900), '#0f1629', 6) + S('M80,1640 q80,-30 160,0 M520,1600 q90,-34 180,4 M820,1650 q70,-24 150,0', '#1c2844', 8);
    // mirante em primeiro plano: mureta, luneta, placa, ipê
    const rim = `opacity="${Q((0.15 + 0.7 * e) * 100) / 100}"`;
    s += par(c, 1.15, P('M-600,1810 H1700 V3000 H-600 Z', '#1a2036', 8) + S('M-600,1818 H1700', '#ffb27a', 6, rim) + S('M-600,1880 H1700 M-60,1812 V1880 M200,1812 V1880 M470,1812 V1880 M740,1812 V1880 M1000,1812 V1880 M60,1880 V1960 M330,1880 V1960 M610,1880 V1960 M880,1880 V1960', '#0c1020', 6)
      + G(215, 1812, 1, S('M0,0 V-170', INK, 34) + S('M0,0 V-170', '#3a4668', 20) + P('M-112,-250 L70,-300 L86,-236 L-98,-180 Z', '#4a5a86', 8) + P('M70,-306 L112,-322 L130,-248 L88,-232 Z', '#2c3656', 8) + S('M-104,-244 L70,-292', '#ffb27a', 6, rim) + `<circle cx="-6" cy="-206" r="20" fill="#20263c" stroke="${INK}" stroke-width="6"/>` + R(-20, -150, 40, 50, '#c9a94a', 5, 6) + S('M-8,-126 h16', INK, 5))
      + G(790, 1812, 1, S('M-110,0 V-130 M110,0 V-130', INK, 18) + obj(rect(-190, -210, 380, 116, 10), '#6a4a34', '#432c1e', 9) + T(0, -162, 'MIRANTE', 50, '#ffe6b8', 'letter-spacing="4"') + T(0, -118, 'SERRA DO CURRAL', 29, '#e8c890') + S('M-184,-208 H184', '#ffb27a', 6, rim), -1));
    s += par(c, 1.3, P('M1010,2300 Q1050,1700 1020,1300 Q1010,1080 1100,880 L1140,900 Q1080,1100 1090,1300 Q1120,1700 1130,2300 Z', '#1a1426', 7) + S('M1040,1260 Q960,1120 860,1080 M1050,1120 Q1000,960 940,900', '#1a1426', 20) + [0, 1, 2].map(cam => IPE.map(([x, y, r], i) => { const w = Math.sin(t * 0.9 + x * 0.01) * 6; return `<circle cx="${Q(x + w - cam * r * 0.16)}" cy="${Q(y - cam * r * 0.2)}" r="${Q(cam === 0 ? r + 7 : r * [0, 1, 0.52][cam])}" fill="${cam === 0 ? INK : cam === 1 ? C0('#33291c', '#b87a1a', 0.2 + 0.8 * e) : C0('#4a3c22', i % 2 ? '#ffd25a' : '#f0b22e', 0.15 + 0.85 * e)}"/>`; }).join('')).join('') + [0, 1, 2, 3, 4].map(i => { const p = (t * 0.09 + i / 5) % 1; return G(lerp(980, 560, p) + Math.sin(p * 14 + i) * 40, lerp(960, 1880, p), 1, P('M-12,0 Q0,-12 12,0 Q0,12 -12,0 Z', '#f2c230', 3), p * 600 + i * 50); }).join(''));
    // passarinhos do amanhecer
    if (e > 0.25) s += par(c, 0.7, S([0, 1, 2, 3].map(i => { const x = 180 + ((i * 70 + t * 34) % 900), y = 640 + i * 26 + Math.sin(t + i) * 10, w = 8 * Math.sin(t * 9 + i); return `M${Q(x - 20)},${Q(y - w)} Q${Q(x - 8)},${Q(y - 8)} ${Q(x)},${Q(y)} Q${Q(x + 8)},${Q(y - 8)} ${Q(x + 20)},${Q(y - w)}`; }).join(' '), '#120b16', 5, `opacity="${Q(clamp((e - 0.25) / 0.3) * 100) / 100}"`));
    return s;
  }

  SETS.fuga = { draw: fuga, ref: { x: 540, y: 960 }, grade: '#14264a' };
  SETS.bracoretro = { draw: bracoretro, ref: { x: 540, y: 900 }, grade: '#14204a', shake: true };
  SETS.vidrotras = { draw: vidrotras, ref: { x: 540, y: 900 }, grade: '#16304a', shake: true };
  SETS.perseguicao = { draw: perseguicao, ref: { x: 540, y: 900 }, grade: '#14204a', shake: true };
  SETS.centro = { draw: centro, ref: { x: 540, y: 960 }, grade: '#8a3a14' };
  SETS.friocalor = { draw: friocalor, ref: { x: 540, y: 960 }, grade: '#5a4a5a' };
  SETS.nascente = { draw: nascente, ref: { x: 540, y: 960 }, grade: '#2a2a5a' };
  window.ESTRADA = { passo, anda, onibus, faiscas, fumaca, chama, brasas, bafo, carroF, carroL };
})();
