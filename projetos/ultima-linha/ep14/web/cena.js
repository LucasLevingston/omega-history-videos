// ÚLTIMA LINHA — EP. 14. A câmara fria: 03:00 no frigorífico, lanternas de papel vermelho, 40 repetidores congelados, as caixas e o rosto que pisca.
// Cenários próprios: SETS.frigo (porta de carga por fora) e SETS.camara (câmara fria). Pergunta: SETS.int (ônibus parado).
EP.n = '14';
keywords(['frigorifico', 'carga', 'lanternas', 'vermelho', 'ninguem', 'luz', 'fora', 'camara', 'fria', 'quarenta', 'repetidores', 'gelo', 'aventais', 'turno', 'seis', 'carne', 'leite', 'corpos', 'viagem', 'rosto', 'piscar', 'voltaria', 'caixa']);

// repetidores do frigorífico: figurantes com touca e roupa branca de trabalho (o avental é desenhado por cima)
['z1', 'z2', 'z3', 'z4', 'z5', 'z6'].forEach((z, i) => {
  CAST['fr' + (i + 1)] = { ...CAST[z], hairStyle: i % 3 === 2 ? 'short' : 'touca', capColor: ['#e8eef2', '#aebbc6'], capUp: 8, outfit: undefined, jacket: undefined, shawl: undefined,
    top: [['#c3cdd6', '#8795a4'], ['#aebfcc', '#718498'], ['#cfd3d2', '#919896']][i % 3], mustache: i === 3, goatee: null, stubble: false };
});

function anchors() {
  A.tres = Wt('tres'); A.bento = Wt('bento'); A.nina = Wt('nina'); A.kaua = Wt('kaua'); A.pastel = Wt('pastel'); A.entraram = Wt('entraram'); A.frigorifico = Wt('frigorifico'); A.porta = Wt('porta'); A.carga = Wt('carga');
  A.lanternas = Wt('lanternas'); A.cobertas = Wt('cobertas'); A.papel = Wt('papel'); A.vermelho = Wt('vermelho'); A.pra = Wt('pra'); A.ninguem = Wt('ninguem'); A.luz = Wt('luz', 1, A.pra); A.fora = Wt('fora', 1, A.pra);
  A.dentro = Wt('dentro'); A.camara = Wt('camara'); A.quarenta = Wt('quarenta'); A.repetidores = Wt('repetidores'); A.parados = Wt('parados'); A.cobertos = Wt('cobertos'); A.gelo = Wt('gelo'); A.aventais = Wt('aventais'); A.trabalho = Wt('trabalho');
  A.lado = Wt('lado'); A.esperassem = Wt('esperassem'); A.turno = Wt('turno'); A.comecar = Wt('comecar');
  A.eles = Wt('eles'); A.seis = Wt('seis'); A.carne = Wt('carne'); A.duas = Wt('duas'); A.leite = Wt('leite'); A.passando = Wt('passando'); A.corpos = Wt('corpos'); A.respirar = Wt('respirar'); A.fundo = Wt('fundo');
  A.viagem = Wt('viagem'); A.nina2 = Wt('nina', 1, A.viagem); A.iluminou = Wt('iluminou'); A.rosto = Wt('rosto'); A.coberto = Wt('coberto'); A.viu = Wt('viu'); A.piscar = Wt('piscar');
  A.pergunta = Wt('voce'); A.voltaria = Wt('voltaria'); A.buscar = Wt('buscar'); A.caixa = Wt('caixa', 1, A.pergunta); A.end = WORDS[WORDS.length - 1][2];
}

// ---------- objetos ----------
const RED = '#ff3326';
// lanterna com a boca embrulhada em papel vermelho; k = quanto do papel já está no lugar (0..1)
const lanterna = (k = 1) => { const papel = k <= 0 ? '' : `<g transform="translate(${(1 - k) * 70},${-(1 - k) * 90}) rotate(${(1 - k) * 35} 56 0)"><path d="M30,-22 L50,-33 L78,-31 Q88,0 78,31 L50,33 L30,22 L38,10 L28,-2 L37,-12 Z" fill="#d8231c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M44,-24 L58,6 L48,28 M62,-28 L74,-4" fill="none" stroke="#7d0f0c" stroke-width="3"/><path d="M40,-28 V28" stroke="#f0d9a0" stroke-width="7" opacity=".85"/></g>`;
  return propLanterna({ on: true }).replace(/<\/g>$/, papel + (k > 0.8 ? `<circle cx="74" r="56" fill="${RED}" opacity=".42" style="mix-blend-mode:screen"/>` : '') + '</g>'); };
const facho = (x, y, ang, len = 700, op = 1) => `<g transform="translate(${x},${y})" opacity="${op}">${feixeLanterna(ang, len, { cor: RED, abre: 0.24 })}</g>`;
const mancha = (x, y, r, op = 0.6) => `<g style="mix-blend-mode:screen">${window.CID.glow(x, y, r, 'rd', op)}</g>`;
// vapor de respiração / névoa fria rente ao chão
const nevoa = (t, y, n, seed, op = 0.16) => { const r = rng(seed); r(); let s = ''; for (let i = 0; i < n; i++) { const x = -700 + ((r() * 2500 + t * (10 + r() * 24)) % 2500), yy = y + (r() - 0.5) * 120, rx = 220 + r() * 220; s += `<ellipse cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" rx="${rx}" ry="${50 + r() * 40}" fill="url(#cg_wh)" opacity="${(op * Math.sin(clamp((x + 700) / 2500) * Math.PI)).toFixed(2)}"/>`; } return s; };
// avental de trabalho (coordenadas do boneco: quadril em 0,0)
const avental = (x, y, s, mancha_ = 0) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-46,-232 Q0,-300 46,-232" fill="none" stroke="#2f5f74" stroke-width="12"/><path d="M-58,-232 H58 L66,-96 H92 L106,170 Q0,196 -106,170 L-92,-96 H-66 Z" fill="#4f93a8" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-92,-96 H92" stroke="#2f5f74" stroke-width="16"/><path d="M-44,-20 H44 V44 Q0,56 -44,44 Z" fill="none" stroke="#2f5f74" stroke-width="7"/><path d="M-70,-60 Q-82,60 -76,150 M64,110 l16,44" fill="none" stroke="#bfe6f2" stroke-width="7" stroke-linecap="round" opacity=".7"/></g>`;
// gelo por cima de um repetidor (mesma origem/escala): touca de geada, ombros, pingentes. Não cobre os olhos (y -457..-407).
const geada = (x, y, s, seed, fino = true) => { const r = rng(seed + 3); r(); let g = '';
  const placa = d => `<path d="${d}" fill="#eaf8ff" stroke="#7fb4d4" stroke-width="5" stroke-linejoin="round" opacity=".93"/>`;
  g += placa('M-104,-508 Q-76,-566 -10,-562 Q70,-570 106,-510 L86,-504 L78,-482 L66,-506 L34,-500 L24,-484 L12,-504 L-36,-500 L-48,-474 L-60,-502 Z');
  g += placa('M-150,-262 Q-96,-312 -52,-276 L-66,-250 L-78,-206 L-90,-250 L-112,-240 L-122,-202 L-134,-242 Z') + placa('M150,-262 Q96,-312 52,-276 L64,-250 L76,-200 L90,-248 L110,-240 L122,-206 L134,-244 Z');
  if (fino) { g += placa('M-96,-396 q14,18 6,40 l-6,26 l-8,-34 Z') + placa('M94,-392 q-14,18 -6,40 l8,22 l8,-36 Z') + placa('M-36,-308 l10,4 l-4,30 Z M12,-304 l12,-2 l-5,38 Z');
    for (let i = 0; i < 46; i++) { const u = r(), v = r(); const hx = (u - 0.5) * 190, hy = v < 0.5 ? -520 + v * 90 : -255 + (v - 0.5) * 420; g += `<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="${(2 + r() * 6).toFixed(1)}" fill="#fff" opacity="${(0.45 + r() * 0.5).toFixed(2)}"/>`; } }
  return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`; };
// repetidor congelado em pé: nada nele se mexe (sem t nas poses, sem piscar)
const parado = (i, x, y, s, o = {}) => drawChar({ who: 'fr' + (i % 6 + 1), x, y, scale: s, t: 0, detail: o.detail, legs: o.legs ?? true, light: o.light || { dir: [-0.6, -0.6], rim: '#cfefff', rimW: 9 },
  pose: { ...POSES.idle, head: ((i * 7) % 5 - 2) * 1.6, uaL: 5, faL: -3, uaR: -5, faR: 3 }, face: { blink: o.blink || 0, look: o.look || [0, 0], turn: o.turn || 0, wide: o.wide ?? 0.25, mouth: o.mouth ?? ((i % 3) ? 0 : 0.15), brow: 'neutral' } })
  + avental(x, y, s) + geada(x, y, s, i, o.fino ?? s > 0.3);
// caixa de mantimento; (x,y) = centro da base
const caixa = (x, y, w, txt, cor, k = 1) => { if (k <= 0) return ''; const h = w * 0.56, q = easeOut(k); return `<g transform="translate(${x},${y - (1 - q) * 90}) rotate(${(1 - q) * 6})" opacity="${clamp(k * 3)}">${obj(rect(-w / 2, -h, w, h, 8), cor[0], cor[1], 12)}<path d="M${-w / 2 + 6},${-h + 16} H${w / 2 - 6}" stroke="${INK}" stroke-width="5" opacity=".55"/><rect x="${-w * 0.4}" y="${-h * 0.66}" width="${w * 0.8}" height="${h * 0.46}" rx="5" fill="#f6f0e0" stroke="${INK}" stroke-width="4"/><text y="${-h * 0.31}" text-anchor="middle" font-family="M9" font-size="${Math.min(w * 0.17, w * 0.74 / (txt.length * 0.7))}" fill="#1a2233">${txt}</text></g>`; };

// ---------- porta de carga por fora ----------
SETS.frigo = { ref: { x: 540, y: 960 }, grade: '#141c46', draw: (t, c, o) => {
  const { R, S, P, T, DEFS, glow, moon } = window.CID; const ab = o.aberta || 0;
  let s = DEFS + sky(-900, -900, 2900, 2300) + moon(900, 210, 52) + `<g transform="translate(-200,760) scale(.55)">${cityRow(t, 0, '#19224a')}</g>`;
  s += obj(rect(-500, 380, 2100, 1010), '#a9b7c4', '#6d7b8c', 20) + S([...Array(14)].map((_, i) => `M${-430 + i * 150},400 V1380`).join(' '), '#5b687a', 7) + R(-520, 340, 2140, 56, '#4a5668', 7);
  s += R(270, 510, 540, 140, '#16324f', 8, 14) + T(540, 604, 'FRIGORÍFICO', 62, '#dff2ff', 'letter-spacing="4"');
  // vão e porta de enrolar
  s += R(230, 720, 620, 670, '#05070d', 0) + mancha(540, 1180, 330, 0.55 * ab);
  const h = 670 * (1 - ab * 0.94);
  s += `<clipPath id="cPorta"><rect x="230" y="720" width="620" height="670"/></clipPath><g clip-path="url(#cPorta)">${R(230, 720 + h - 670, 620, 670, '#7b8794', 6)}${S([...Array(12)].map((_, i) => `M230,${720 + h - 670 + i * 56} H850`).join(' '), '#4d5864', 8)}${R(230, 720 + h - 40, 620, 40, '#e8b62a', 6)}${S([...Array(9)].map((_, i) => `M${250 + i * 74},${720 + h - 40} l30,40`).join(' '), INK, 12)}</g>`;
  s += S('M224,1390 V712 H856 V1390', INK, 34) + S('M224,1390 V712 H856 V1390', '#d9a92a', 18);
  s += P('M-900,1390 H2000 V3200 H-900 Z', '#2b3048', 8) + S('M-900,1520 H2000 M-900,1800 H2000', '#20243a', 7) + S('M180,1400 L40,1900 M900,1400 L1040,1900', '#c9a93a', 14, 'opacity=".45"');
  s += obj(rect(40, 1190, 130, 200, 14), '#3f6a5a', '#28463a', 10) + obj(rect(880, 1230, 170, 160, 10), '#8a6a44', '#5a432a', 10);
  return s + nevoa(t, 1370, 8, 21, 0.14); } };

// ---------- câmara fria ----------
SETS.camara = { ref: { x: 540, y: 960 }, grade: '#123a5a', draw: (t, c, o) => {
  const { R, S, P, T, DEFS, glow } = window.CID;
  let s = DEFS + R(-900, -900, 2900, 3900, '#23384c', 0);
  s += S([...Array(20)].map((_, i) => `M${-860 + i * 150},-100 V1010`).join(' '), '#182a3b', 9) + S('M-900,330 H2000 M-900,700 H2000', '#2f4a62', 6);
  s += R(-900, -900, 2900, 1040, '#131f2e', 8);
  for (const x of [40, 640]) { s += obj(rect(x, 140, 400, 130, 22), '#8496a6', '#566676', 12); for (const fx of [x + 105, x + 295]) s += `<circle cx="${fx}" cy="205" r="48" fill="#1c2a3a" stroke="${INK}" stroke-width="6"/><path d="M${fx - 40},205 H${fx + 40} M${fx},165 V245" stroke="#4b5d70" stroke-width="8"/>`;
    s += S([...Array(9)].map((_, i) => `M${x + 30 + i * 42},272 l6,${26 + (i * 37) % 40}`).join(' '), '#dff4ff', 10, 'opacity=".85"'); }
  s += S('M-900,370 H2000', INK, 26) + S('M-900,370 H2000', '#8b9bab', 13);
  for (let x = -760; x < 1900; x += 190) s += S(`M${x},378 v54 q0,30 -24,30 q-18,0 -16,-18`, '#9fb0c0', 9);
  // prateleiras com caixas encostadas na parede do fundo
  for (let u = 0; u < 6; u++) { const x = -790 + u * 450;
    for (let n = 0; n < 3; n++) { const y = 990 - n * 140; let bx = x + 16;
      for (let k = 0; k < 3; k++) { const r = rng(u * 17 + n * 5 + k + 2); r(); const w = 76 + r() * 30, h = 58 + r() * 48; if (r() > 0.14) s += R(bx, y - h, Math.min(w, x + 330 - bx), h, ['#7f6a4c', '#56738a', '#6a5a46'][(u + n + k) % 3], 5, 4) + R(bx + 16, y - h * 0.68, w * 0.45, 16, '#c9d4da', 0); bx += w + 8; }
      s += R(x, y, 340, 16, '#8b9bab', 5); }
    s += S(`M${x + 6},580 V1010 M${x + 334},580 V1010`, INK, 20) + S(`M${x + 6},580 V1010 M${x + 334},580 V1010`, '#8b9bab', 10); }
  if (o.relogio) { s += obj(rect(400, 440, 280, 130, 16), '#d9e2e8', '#98a6b2', 10) + R(422, 462, 236, 86, '#10202c', 5, 8) + T(540, 530, '03:12', 68, '#7dffb0'); }
  s += P('M-900,1010 H2000 V3200 H-900 Z', '#4a6478', 8) + S([...Array(17)].map((_, i) => `M${540 + (i - 8) * 130},1012 L${540 + (i - 8) * 420},3000`).join(' '), '#385064', 6) + S('M-900,1120 H2000 M-900,1330 H2000 M-900,1660 H2000', '#385064', 6);
  s += `<path d="M120,1420 l170,-22 M660,1270 l150,12 M380,1760 l260,-30" stroke="#cfeaff" stroke-width="12" stroke-linecap="round" opacity=".35" fill="none"/>`;
  return s; } };

function buildShots() {
  const { S, R, T, P: F, glow } = window.CID;
  const vai = (a, b, t) => sstep(a, b, t);
  const P = (nome, t, f = 0, x = {}) => { const p = POSES[nome]; return { ...p, torso: p.torso + Math.sin(t * 1.4 + f) * 1.1, head: p.head + Math.sin(t * 0.9 + f) * 2.2, ...x }; };
  const LV = { dir: [0.8, -0.4], rim: '#ff6a55', rimW: 9 }, LV2 = { dir: [-0.8, -0.4], rim: '#ff6a55', rimW: 9 }, LL = { dir: [-0.6, -0.7], rim: '#cfdcff', rimW: 9 };
  const anda = (t, f, x = {}) => { const k = (Math.sin(t * 6 + f) + 1) / 2; return { ...mix(POSES.walkA, POSES.walkB, k), ...x }; };
  // vivo com lanterna na mão direita: mão em (hx,hy) no tronco; o facho sai da boca da lanterna
  const vivo = (t, who, x, y, s, o = {}) => { const hx = o.hx ?? 170, hy = o.hy ?? -170, off = { bento: 0.1, kaua: 0.9, nina: 1.7 }[who];
    const base = o.pose || P('idle', t, off * 3), flip = !!o.flip;
    const pose = o.semLanterna ? base : { ...base, ...RIG.arm('R', hx, hy), front: o.front ?? 0 };
    let r = drawChar({ who, x, y, scale: s, t, flip, detail: true, legs: o.legs ?? true, light: o.light || LV, prop: o.semLanterna ? undefined : lanterna(o.papel ?? 1), propL: o.propL, pose,
      face: { brow: 'worry', blink: blinkAt(t, off), breath: o.breath ?? 0.45, ...(o.face || {}) } });
    if (!o.semLanterna && (o.facho ?? 1) > 0) r += facho(x + (flip ? -1 : 1) * (hx + 100) * s, y + (hy + 16) * s, (flip ? 180 - (o.ang || 0) : (o.ang || 0)), o.len || 620, o.facho ?? 1);
    return r; };
  const cao = (t, x, y, s, o = {}) => window.PASTEL.draw({ x, y, scale: s, t, flip: o.flip, pose: o.pose || 'em pe', lenco: true, rabo: o.rabo ?? 0.5, light: o.light || LV2, face: { ofega: 0.15, alerta: 0.8, blink: blinkAt(t, 1.1), ...(o.face || {}) } });

  const T2 = A.entraram - 0.15, T3 = A.lanternas - 0.6, T4 = A.pra - 0.15, T5 = A.dentro - 0.2, T6 = A.cobertos - 0.2, T7 = A.lado - 0.45,
    T8 = A.eles - 0.15, T9 = A.passando - 0.15, T10 = A.viagem - 0.45, T11 = A.rosto - 0.2, T12 = A.viu - 0.12, T13 = A.pergunta - 0.15;

  SHOTS = [
    // 1 — os quatro chegam, um por nome
    { id: 'chegada', t0: 0, set: 'frigo', dis: 0, cam: t => camKeys([[0, 540, 860, 0.98], [A.bento, 500, 1085, 1.32], [T2 + 0.5, 590, 1085, 1.36]], t), o: () => ({ aberta: 0 }),
      over: t => { const entra = (a, x0, x1) => { const k = clamp((t - a + 0.55) / 0.75); return { x: lerp(x0, x1, easeOut(k)), k }; };
        const b = entra(A.bento, -250, 330), n = entra(A.nina, -330, 545), ka = entra(A.kaua, -300, 760), pa = entra(A.pastel, -200, 935);
        const ps = (e, f) => e.k < 1 ? anda(t, f) : P('idle', t, f);
        return vivo(t, 'bento', b.x, 1200, 0.46, { light: LL, pose: ps(b, 0), ang: 12, len: 330, face: { turn: 0.45, look: [0.8, -0.1] } }) +
          vivo(t, 'nina', n.x, 1215, 0.45, { light: LL, pose: ps(n, 2), ang: 10, len: 300, face: { turn: lerp(0.5, -0.3, vai(A.kaua, A.kaua + 0.4, t)), look: [lerp(0.8, -0.5, vai(A.kaua, A.kaua + 0.4, t)), 0] } }) +
          vivo(t, 'kaua', ka.x, 1200, 0.45, { light: LL, pose: ps(ka, 4), ang: 14, len: 280, face: { turn: 0.2 + 0.4 * Math.sin(t * 4), look: [Math.sin(t * 4), -0.3], wide: 0.5, brow: 'fear' } }) +
          cao(t, pa.x, 1400, 0.5, { pose: pa.k < 1 ? 'correndo' : 'sentado', rabo: 1 }); }, labels: [[A.tres, '03:00']] },
    // 2 — a porta de carga sobe e eles entram
    { id: 'porta', t0: T2, set: 'frigo', dis: 0.45, cam: t => camKeys([[T2, 540, 1010, 1.15], [A.porta, 540, 1085, 1.3], [T3 + 0.4, 540, 1085, 1.34]], t), o: t => ({ aberta: vai(T2 + 0.1, A.porta, t) }),
      over: t => { const k = vai(A.porta - 0.2, T3 + 0.3, t);
        return vivo(t, 'bento', lerp(250, 370, k), 1190, lerp(0.46, 0.4, k), { pose: anda(t, 0), face: { turn: 0.5, look: [0.8, 0] }, ang: -6, len: 320 }) +
          vivo(t, 'kaua', lerp(820, 690, k), 1190, lerp(0.45, 0.39, k), { flip: true, light: LV, pose: anda(t, 3), face: { turn: 0.5, look: [0.8, 0], wide: 0.4 }, ang: -6, len: 300 }) +
          vivo(t, 'nina', lerp(520, 540, k), 1205, lerp(0.47, 0.38, k), { pose: anda(t, 1.5), face: { turn: lerp(-0.4, 0.3, k), look: [lerp(-0.7, 0.3, k), 0] }, hx: 130, ang: -10, len: 260 }) +
          cao(t, lerp(270, 450, k), lerp(1420, 1385, k), 0.45, { pose: 'correndo' }); }, labels: [[A.frigorifico, 'PORTA DE CARGA']] },
    // 3 — papel vermelho na boca da lanterna
    { id: 'papel', t0: T3, set: 'camara', dis: 0.55, cam: t => camKeys([[T3, 590, 900, 1.75], [A.papel, 620, 920, 2.05], [T4 + 0.4, 625, 912, 2.2]], t), o: () => ({}),
      over: t => { const k = vai(A.papel - 0.3, A.vermelho, t), x = 480, y = 1150, s = 0.85, hx = 150, hy = -250;
        const lx = x + (hx + 100) * s, ly = y + (hy + 16) * s;
        return `<rect x="-900" y="-900" width="2900" height="3900" fill="#050816" opacity=".35"/>` +
          vivo(t, 'nina', x, y, s, { hx, hy, papel: 1, facho: 0, pose: { ...P('idle', t, 0, { head: 8 }), ...RIG.arm('L', lerp(150, 235, k), lerp(-360, -265, k)) }, light: LV, face: { turn: 0.55, look: [0.8, 0.4], brow: 'neutral', mouth: 0.05 } }) +
          facho(lx, ly, 2, 620, 0.75 + 0.25 * k) + mancha(lx, ly, 190, 0.8); }, labels: [[A.vermelho, 'PAPEL VERMELHO']] },
    // 4 — Kauã abafa a lanterna com o papel: a fresta da porta dá pra rua
    { id: 'fresta', t0: T4, set: 'camara', dis: 0.45, cam: t => camKeys([[T4, 560, 960, 1.4], [A.luz, 590, 965, 1.52], [T5 + 0.4, 600, 960, 1.6]], t), o: () => ({}),
      over: t => { const tapa = vai(A.pra, A.luz + 0.1, t), olha = vai(A.fora - 0.25, A.fora + 0.1, t), x = 410, y = 1110, s = 0.66, hx = 170, hy = -175;
        const lx = x + (hx + 100) * s, ly = y + (hy + 16) * s;
        // porta de carga quase fechada: só a fresta com o luar de fora
        const porta = obj(rect(690, 420, 330, 800, 6), '#1b2733', '#0f1821', 14) + S([...Array(11)].map((_, i) => `M696,${480 + i * 68} H1014`).join(' '), '#0a1018', 8) + `<path d="M676,420 V1220" stroke="#cfe0ff" stroke-width="16"/><path d="M676,420 L560,1330 L690,1330 L682,420 Z" fill="#cfe0ff" opacity=".16" style="mix-blend-mode:screen"/>` + S('M660,1225 V405 H1036 V1225', INK, 18);
        return `<rect x="-900" y="-900" width="2900" height="3900" fill="#03050d" opacity="${(0.3 + 0.25 * tapa).toFixed(2)}"/>` + porta +
          vivo(t, 'kaua', x, y, s, { hx, hy, ang: lerp(2, 16, tapa), len: lerp(560, 230, tapa), facho: lerp(1, 0.3, tapa), face: { turn: lerp(0.3, 0.6, olha), look: [lerp(0.6, 0.9, olha), lerp(0.6, -0.1, olha)], wide: 0.3 + 0.35 * olha, brow: 'fear', mouth: 0.05, sweat: 0.4 },
            pose: { ...P('idle', t, 2, { head: lerp(9, -2, olha), torso: 4 }), ...RIG.arm('L', lerp(20, hx + 75, tapa), lerp(-80, hy + 5, tapa)) }, front: 1 }) +
          `<g transform="translate(${lx},${ly}) scale(${s})" opacity="${tapa}"><path d="M-40,-40 L14,-50 L34,-20 L30,34 L-6,48 L-44,30 L-32,4 Z" fill="#d8231c" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-26,-26 L6,-6 L-10,30 M10,-34 L20,10" fill="none" stroke="#7d0f0c" stroke-width="5"/></g>` + mancha(lx, ly, lerp(170, 90, tapa), lerp(0.7, 0.4, tapa)); } },
    // 5 — dentro: quarenta repetidores em pé
    { id: 'camara', t0: T5, set: 'camara', dis: 0.6, cam: t => camKeys([[T5, 540, 1180, 1.55], [A.quarenta, 540, 1010, 1.12], [A.parados, 540, 990, 1.02], [T6 + 0.4, 560, 990, 1.06]], t), o: () => ({}),
      over: t => { const filas = [[800, 0.19, 10], [870, 0.24, 9], [965, 0.3, 8], [1090, 0.38, 7], [1260, 0.5, 6]]; let s = '', i = 0;
        for (const [y, sc, n] of filas) { const dx = 1080 / n; for (let k = 0; k < n; k++, i++) s += parado(i, 540 + (k - (n - 1) / 2) * dx, y, sc, { fino: false }); s += `<rect x="-900" y="-900" width="2900" height="${y + 900 + 470 * sc}" fill="#0b1c30" opacity=".13"/>`; }
        const v = vai(T5, T6 + 0.3, t);
        s += nevoa(t, 1420, 9, 33, 0.2) + facho(-60, 1560, lerp(-62, -34, v), 1100, 0.85) + facho(1140, 1580, lerp(-128, -104, v), 1100, 0.7) + mancha(lerp(230, 720, v), 930, 250, 0.55);
        return s; }, labels: [[A.quarenta, '40 REPETIDORES']] },
    // 6 — gelo e avental, de perto (desce do rosto ao avental)
    { id: 'gelo', t0: T6, set: 'camara', dis: 0.5, cam: t => camKeys([[T6, 540, 750, 1.6], [A.gelo, 540, 770, 1.75], [A.aventais, 540, 1000, 1.3], [T7 + 0.4, 540, 1020, 1.38]], t), o: () => ({}),
      over: t => parado(9, 140, 1230, 0.7) + parado(16, 950, 1230, 0.7) + `<rect x="-900" y="-900" width="2900" height="3900" fill="#0b1c30" opacity=".35"/>` + parado(2, 540, 1190, 1.0) +
        facho(-40, lerp(980, 1300, vai(A.gelo, A.aventais, t)), lerp(-28, -18, vai(A.gelo, T7, t)), 900, 0.6) + mancha(540, lerp(700, 1130, vai(A.gelo + 0.2, A.aventais + 0.2, t)), 300, 0.45) + nevoa(t, 1350, 6, 41, 0.16),
      labels: [] },
    // 7 — um do lado do outro, como na fila do turno; relógio de ponto
    { id: 'turno', t0: T7, set: 'camara', dis: 0.45, cam: t => camKeys([[T7, 250, 830, 1.5], [A.esperassem, 560, 830, 1.45], [A.turno, 560, 800, 1.3], [T8 + 0.4, 540, 830, 1.12]], t), o: () => ({ relogio: true }),
      over: t => { let s = ''; for (let k = 0; k < 7; k++) s += parado(k + 4, -100 + k * 214, 960, 0.56, { turn: 0 });
        return s + nevoa(t, 1200, 7, 52, 0.18) + facho(-200, 1400, lerp(-34, -16, vai(T7, T8, t)), 1200, 0.65) + mancha(lerp(80, 900, vai(T7, T8 + 0.3, t)), 700, 230, 0.5); } },
    // 8 — seis caixas de carne, duas de leite
    { id: 'caixas', t0: T8, set: 'camara', dis: 0.5, cam: t => camKeys([[T8, 540, 1030, 1.18], [A.carne, 540, 1055, 1.26], [A.duas, 560, 1045, 1.18], [T9 + 0.4, 560, 1040, 1.22]], t), o: () => ({}),
      over: t => { let s = parado(1, 130, 800, 0.3) + parado(3, 390, 790, 0.29) + parado(5, 650, 800, 0.3) + parado(8, 930, 795, 0.3) + `<rect x="-900" y="-900" width="2900" height="3900" fill="#0b1c30" opacity=".25"/>`;
        const poe = vai(A.seis - 0.1, A.carne + 0.3, t), ciclo = Math.abs(Math.sin((t - T8) * 4.2));
        s += vivo(t, 'bento', 200, 1000, 0.52, { semLanterna: true, legs: true, pose: { ...P('idle', t, 0, { torso: 6 + 4 * ciclo, head: 10 }), ...RIG.arm('L', 90, -170 - 50 * ciclo), ...RIG.arm('R', 200, -180 - 50 * ciclo) }, face: { turn: 0.5, look: [0.7, 0.6], brow: 'worry', mouth: 0.05 } });
        s += vivo(t, 'kaua', 900, 1000, 0.52, { semLanterna: true, pose: { ...P('idle', t, 2, { torso: 4, head: -4 + 8 * ciclo }), ...RIG.arm('L', -200, -190 + 40 * ciclo), ...RIG.arm('R', -60, -170 + 40 * ciclo), front: 1 }, face: { turn: -0.5 + 0.9 * vai(A.duas, A.leite, t) * (1 - vai(T9 - 0.4, T9, t)), look: [t < A.duas ? -0.7 : 0.8, 0.2], brow: 'fear', wide: 0.45, sweat: 0.3 } });
        for (let i = 0; i < 6; i++) { const col = i % 3, lin = Math.floor(i / 3); s += caixa(265 + col * 176, 1215 - (1 - lin) * 101, 176, 'CARNE', ['#9fc0d4', '#62849c'], (t - A.seis + 0.1 - i * 0.16) / 0.25); }
        for (let i = 0; i < 2; i++) s += caixa(800, 1215 - i * 101, 176, 'LEITE EM PÓ', ['#d8b274', '#96743f'], (t - A.duas + 0.08 - i * 0.28) / 0.25);
        return s + mancha(540, 1180, 420, 0.3) + nevoa(t, 1320, 6, 63, 0.14); }, labels: [[A.seis, '6 DE CARNE'], [A.duas, '2 DE LEITE']] },
    // 9 — carregando as caixas entre os corpos, sem respirar fundo
    { id: 'corredor', t0: T9, set: 'camara', dis: 0.45, cam: t => camKeys([[T9, 430, 1000, 1.3], [A.corpos, 540, 990, 1.22], [A.respirar, 640, 930, 1.5], [T10 + 0.4, 670, 920, 1.58]], t), o: () => ({}),
      over: t => { let s = ''; [120, 350, 580, 810, 1040].forEach((x, k) => { s += parado(k + 11, x, 875, 0.42, { turn: 0 }); }); s += `<rect x="-900" y="-900" width="2900" height="3900" fill="#0b1c30" opacity=".22"/>`;
        const k = vai(T9, T10 + 0.4, t), p = 1 - vai(A.respirar - 0.1, A.respirar + 0.25, t), passo = (f) => p > 0.5 ? anda(t * 0.8, f) : P('idle', t, f);
        const leva = (who, x, f, face, txt) => { const q = passo(f); return drawChar({ who, x, y: 1045, scale: 0.56, t, detail: true, light: LV, pose: { ...q, ...RIG.arm('L', -92, -92), ...RIG.arm('R', 92, -92), front: 1, torso: 2 }, face: { blink: blinkAt(t, f), breath: 0.25 * p, ...face } }) + caixa(x, 1045 - 52 * 0.56, 150, txt, txt === 'CARNE' ? ['#9fc0d4', '#62849c'] : ['#d8b274', '#96743f']); };
        const xb = lerp(230, 410, k), xk = lerp(560, 720, k);
        s += leva('bento', xb, 0.3, { turn: 0.5, look: [0.8, -0.1], brow: 'worry', mouth: 0 }, 'CARNE') + leva('kaua', xk, 1.3, { turn: lerp(0.5, -0.1, 1 - p), look: [lerp(0.2, 0.9, 1 - p), -0.4], brow: 'fear', wide: 0.8, mouth: 0, sweat: 0.6 }, 'LEITE');
        s += cao(t, lerp(300, 430, k), 1335, 0.46, { pose: p > 0.5 ? 'em pe' : 'sentado', rabo: 0 });
        return s + mancha(lerp(300, 800, k), 760, 260, 0.45) + nevoa(t, 1300, 7, 74, 0.17); }, labels: [] },
    // 10 — última viagem: a Nina vira a lanterna
    { id: 'viagem', t0: T10, set: 'camara', dis: 0.55, cam: t => camKeys([[T10, 470, 900, 1.3], [A.nina2, 480, 890, 1.45], [A.iluminou + 0.3, 610, 880, 1.3], [T11 + 0.4, 680, 870, 1.38]], t), o: () => ({}),
      over: t => { const v = vai(A.iluminou - 0.25, A.iluminou + 0.3, t), x = 320, y = 1110, s = 0.68, hy = lerp(-130, -385, v);
        return parado(7, 1080, 1000, 0.46) + parado(0, 830, 1065, 0.62) + `<rect x="-900" y="-900" width="2900" height="3900" fill="#08101f" opacity="${0.3 * (1 - v)}"/>` +
          vivo(t, 'nina', x, y, s, { hx: 185, hy, ang: lerp(38, -3, v), len: 520, face: { turn: lerp(-0.2, 0.55, v), look: [lerp(-0.4, 0.8, v), 0], brow: v > 0.6 ? 'fear' : 'worry', wide: 0.3 * v, mouth: 0.15 * v } }) +
          mancha(830, 1065 - 432 * 0.62, 200, 0.75 * v) + nevoa(t, 1330, 5, 85, 0.14); }, labels: [] },
    // 11 — o rosto coberto de gelo
    { id: 'rosto', t0: T11, set: 'camara', dis: 0.45, cam: t => camKeys([[T11, 540, 800, 1.55], [T12 + 0.2, 540, 775, 2.05]], t), o: () => ({}),
      over: t => `<rect x="-900" y="-900" width="2900" height="3900" fill="#08101f" opacity=".35"/>` + parado(0, 540, 1322, 1.3, { wide: 0.4, mouth: 0.12 }) + mancha(540 + Math.sin(t * 9) * 8, 765 + Math.sin(t * 7) * 6, 330, 0.55 * vai(T11, A.coberto, t)) + facho(-90, 930, -10, 700, 0.45), labels: [] },
    // 12 — ele pisca (corte seco)
    { id: 'piscou', t0: T12, set: 'camara', dis: 0, cam: t => camKeys([[T12, 540, 800, 2.75], [A.piscar, 540, 800, 2.9], [T13 + 0.4, 540, 800, 3.15]], t), o: () => ({}),
      over: t => { const d = t - (A.piscar + 0.02), bl = d < 0 || d > 0.42 ? 0 : d < 0.14 ? d / 0.14 : d < 0.24 ? 1 : 1 - (d - 0.24) / 0.18, ol = vai(A.piscar + 0.45, A.piscar + 0.62, t);
        return parado(0, 540, 1322, 1.3, { wide: 0.4 + 0.3 * ol, mouth: 0.12, blink: bl, look: [-0.55 * (1 - ol), 0] }) + mancha(540 + Math.sin(t * 23) * 7, 765 + Math.sin(t * 19) * 5, 300, 0.55); }, labels: [] },
    // 13 — pergunta: Bento ao volante, ônibus parado
    { id: 'pergunta', t0: T13, set: 'int', dis: 0.5, still: true, cam: t => camKeys([[T13, 705, 1215, 1.42], [A.caixa, 728, 1250, 1.56], [A.end + 0.9, 738, 1262, 1.62]], t),
      o: t => ({ moving: false, noPoles: true, bento: { light: LV2, pose: P('idle', t, 0, { uaL: 30, faL: -60, uaR: -30, faR: 60, head: 2 * Math.sin((t - T13) * 2) }), face: { look: [0, 0], turn: lerp(0.3, 0, vai(T13, A.pergunta + 0.3, t)), brow: 'worry', wide: 0.2, mouth: speaking(t), blink: blinkAt(t), sweat: 0.25 } },
        pax: { zelia: { pose: { ...POSES.idle, drop: 4000 } }, kaua: { pose: { ...POSES.idle, drop: 4000 } }, nina: { pose: { ...POSES.idle, drop: 4000 } }, marta: { pose: { ...POSES.idle, drop: 4000 } } } }),
      over: () => mancha(980, 1500, 260, 0.35) },
  ];
  EP.thumb = { shot: 'rosto', t: A.coberto + 0.3, cam: { x: 540, y: 720, z: 1.65, r: 0 }, l1: 'QUARENTA', l2: 'NO GELO' };
}
