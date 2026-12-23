// ÚLTIMA LINHA — EP. 10 "Quarentena". Abre onde o 09 parou (Bento no volante, luz vermelha do sinalizador) → portão → Válter → 1040 lacrado no pátio → três riscos no braço do Kauã.
// O nome do Válter só aparece na tela quando a narração o diz. Cenário do pátio: engine/cine/ultima-linha/set-patio.js.
EP.n = '10';
keywords(['ninguem', 'mordido', 'colete', 'laranja', 'portao', 'valter', 'gerente', 'descontado', 'salario', 'atraso', 'tres', 'sobreviventes', 'garagem', 'regra', 'hora', 'trancado', 'lacradas', 'patio', 'aceitou', 'reclamou', 'agua', 'quarentena', 'marta', 'pulso', 'kaua', 'riscos', 'vermelhos', 'antebraco', 'contaria', 'viu']);

function anchors() {
  A.respondeu = Wt('respondeu'); A.ninguem = Wt('ninguem'); A.ninguemEnd = WtEnd('ninguem'); A.porque = Wt('porque'); A.mordido = Wt('mordido'); A.tras = Wt('tras'); A.homem = Wt('homem'); A.colete = Wt('colete'); A.abriu = Wt('abriu'); A.portao = Wt('portao');
  A.era = Wt('era'); A.valter = Wt('valter'); A.gerente = Wt('gerente'); A.descontado = Wt('descontado'); A.salario = Wt('salario'); A.minuto = Wt('minuto'); A.atraso = Wt('atraso'); A.anos = Wt('anos');
  A.agora = Wt('agora'); A.mandava = Wt('mandava'); A.vinte = Wt("vinte"); A.vinte2 = Wt("vinte", 1, Wt("faltando")); A.sobreviventes = Wt('sobreviventes'); A.garagem = Wt('garagem');
  A.regra = Wt('regra'); A.simples = Wt('simples'); A.todo = Wt('todo'); A.hora = Wt('hora'); A.trancado = Wt('trancado'); A.onibus = Wt('onibus'); A.portas = Wt('portas'); A.lacradas = Wt('lacradas'); A.fora = Wt('fora'); A.antes = Wt('antes'); A.patio = Wt('patio');
  A.aceitou = Wt('aceitou'); A.nina = Wt('nina'); A.reclamou = Wt('reclamou'); A.dona = Wt('dona'); A.pediu = Wt('pediu'); A.copo = Wt('copo');
  A.faltando = Wt('faltando'); A.minutos = Wt('minutos'); A.quarentena = Wt('quarentena'); A.marta = Wt('marta'); A.segurou = Wt('segurou'); A.pulso = Wt('pulso'); A.encontrou = Wt('encontrou'); A.riscos = Wt('riscos'); A.tresR = Wt('tres', 1, A.encontrou - 0.05); A.vermelhos = Wt('vermelhos'); A.dele = Wt('dele', 1, A.riscos);
  A.pergunta = Wt('voce', 1, A.dele); A.contaria = Wt('contaria'); A.viu = Wt('viu'); A.end = WORDS[WORDS.length - 1][2];
}

// ---------- flashback do contracheque ----------
SETS.holerite = { ref: { x: 540, y: 960 }, grade: '#2a2014', draw: (t, c, o) => {
  const { P, R, S, G, T, Q, DEFS, glow } = window.CID, k = o.k || 0, car = o.carimbo || 0;
  let s = DEFS + R(-900, -900, 2900, 3900, '#3a2a1e', 0) + S([...Array(16)].map((_, i) => `M-600,${-200 + i * 170} q600,${30 - (i % 3) * 30} 1100,0 t1200,10`).join(' '), '#4a3626', 9) + glow(300, 420, 760, 'am', 0.6, 620);
  // relógio de ponto na parede/mesa
  s += G(825, 430, 1, obj(rect(-120, -120, 240, 240, 24), '#8a94a8', '#59627c', 14) + `<circle r="92" fill="#f4f0e4" stroke="${INK}" stroke-width="7"/>` + [...Array(12)].map((_, i) => S(`M0,-80 V-68`, INK, 6, `transform="rotate(${i * 30})"`)).join('') + S('M0,0 V-52', INK, 11, `transform="rotate(${180 + 8})"`) + S('M0,0 V-72', '#c0303a', 7, `transform="rotate(${6 + k * 42})"`) + `<circle r="9" fill="${INK}"/>` + T(0, 160, '06:0' + Math.min(9, 1 + Math.floor(k * 6)), 40, '#ffd36b'));
  let p = obj(rect(-360, -420, 720, 860, 14), '#f7f1df', '#d6ceb4', 20) + R(-360, -420, 720, 120, '#1d3c70', 6, 14) + T(0, -368, 'VIAÇÃO SERRA DO CURRAL', 34, '#fff') + T(0, -326, 'CONTRACHEQUE', 30, '#ffd36b', 'letter-spacing="8"') + T(-320, -250, 'MOTORISTA: BENTO ARRUDA', 33, '#22304a', 'text-anchor="start" style="text-anchor:start"') + S('M-320,-224 H320', '#22304a', 5);
  const linhas = [['ATRASO 4 MIN', '- R$ 6,20'], ['ATRASO 1 MIN', '- R$ 1,55'], ['ATRASO 7 MIN', '- R$ 10,85'], ['ATRASO 2 MIN', '- R$ 3,10'], ['ATRASO 1 MIN', '- R$ 1,55'], ['ATRASO 3 MIN', '- R$ 4,65']];
  linhas.forEach(([a, v], i) => { const q = clamp(k * 6.4 - i); if (q <= 0) return; const y = -175 + i * 50; p += `<g opacity="${Q(q)}"><text x="-320" y="${y}" font-family="M9" font-size="34" fill="#22304a">${a}</text><text x="320" y="${y}" text-anchor="end" font-family="M9" font-size="34" fill="#c0303a">${v}</text></g>` + S(`M-320,${y + 16} H320`, '#b9b19a', 3); });
  p += [0, 1, 2].map(i => { const q = clamp((o.anos || 0) * 3 - i); return q > 0 ? G(-220 + i * 220, 340, 1 + 0.25 * (1 - q), R(-92, -40, 184, 80, '#c0303a', 5, 10) + T(0, 14, 'ANO ' + (i + 1), 38, '#fff'), -3) : ''; }).join('');
  if (car) p += `<g transform="translate(0,188) rotate(-10) scale(${0.78 + 0.4 * (1 - car)})" opacity="${Q(clamp(car * 2))}"><rect x="-270" y="-66" width="540" height="132" rx="16" fill="none" stroke="#d8352a" stroke-width="14"/><text y="26" text-anchor="middle" font-family="M9" font-size="74" fill="#d8352a">DESCONTADO</text></g>`;
  s += G(540, 900, 1, p, -3);
  // carimbo na mão do gerente (punho da camisa social clara)
  const sk = CAST.valter.skin, sobe = o.mao ?? 1;
  s += G(800 + 90 * (1 - sobe), 1330 - 250 * sobe, 1, obj('M40,80 L330,520 L150,600 L-40,150 Z', '#c3d3e2', '#8fa3b6', 18) + obj(rect(-70, -40, 140, 70, 14), '#6a3a22', '#452414', 8) + obj(rect(-30, -170, 60, 140, 26), '#8a4a2a', '#5a2f18', 8) + P('M-52,-96 Q-70,-20 -40,50 Q30,104 70,50 Q92,-14 56,-80 Q30,-100 26,-60 Q10,-20 -20,-50 Q-30,-100 -52,-96 Z', sk[0], 8) + S('M-40,0 q40,20 92,-6 M-34,30 q36,18 82,-8', sk[1], 6));
  return s; } };

// ---------- o braço do Kauã ----------
SETS.pulso = { ref: { x: 540, y: 960 }, grade: '#0e2a2e', draw: (t, c, o) => {
  const { P, R, S, G, T, Q, DEFS, glow } = window.CID, pega = o.pega ?? 1, m = o.manga ?? 1, r = o.riscos || 0, K = CAST.kaua, M = CAST.marta;
  const tre = o.treme ? Math.sin(t * 31) * 3 : 0;
  let s = DEFS + R(-900, -900, 2900, 3900, '#141c2c', 0) + R(60, 260, 960, 620, '#1e2c44', 8, 30) + glow(540, 420, 520, 'wh', 0.16, 320) + S('M540,260 V880', '#0c1220', 14) + [180, 420, 760, 940].map((x, i) => `<circle cx="${x}" cy="${330 + (i % 2) * 40}" r="${30 + i * 4}" fill="#ffd98a" opacity=".16"/>`).join('');
  // o braço direito da Marta vai do ombro até o pulso (some por trás do antebraço); a mão acompanha a ponta dele
  const PM = mix(POSES.idle, { ...POSES.idle, ...RIG.arm('R', 198, -21) }, pega), rad = Math.PI / 180, u = PM.uaR * rad, v = u + PM.faR * rad, bx = 92 - Math.sin(u) * 146 - Math.sin(v) * 150, by = -270 + Math.cos(u) * 146 + Math.cos(v) * 150;
  const mx0 = 245 + 0.9 * (bx * Math.cos(6 * rad) - by * Math.sin(6 * rad)), my0 = 1085 + 0.9 * (bx * Math.sin(6 * rad) + by * Math.cos(6 * rad));
  // rostos: Marta à esquerda, Kauã à direita, olhando pro braço
  s += drawChar({ who: 'marta', pose: { ...PM, torso: 6, head: 10 }, face: { brow: r > 0 ? 'fear' : 'worry', wide: 0.6 * r, look: [lerp(0.6, o.olhaKaua || 0.6, 1), lerp(0.75, 0.1, o.olhaKaua || 0)], turn: 0.3, mouth: 0.3 * r, smile: -0.6 * r, blink: blinkAt(t, 0.4) }, light: LFLUO, x: 245, y: 1085, scale: 0.9, legs: false, t });
  s += drawChar({ who: 'kaua', pose: { ...POSES.idle, torso: -5, head: -6 }, face: { brow: r > 0 ? 'fear' : 'worry', wide: 0.3 + 0.6 * r, look: [-0.6, lerp(0.6, -0.1, o.olhaKaua || 0)], turn: -0.35, mouth: 0.15 + 0.3 * r, smile: -0.5 * r, sweat: 0.5 * r, blink: r > 0 ? 0 : blinkAt(t, 1.3) }, light: LFLUO, x: 845, y: 1095, scale: 0.88, legs: false, t });
  // antebraço do Kauã atravessando o quadro (cotovelo à direita, mão à esquerda)
  let a = '';
  a += obj('M250,-78 C420,-106 640,-118 800,-108 L800,108 C640,118 420,100 250,70 Z', K.skin[0], K.skin[1], 30);
  a += obj('M262,-72 C200,-96 120,-92 60,-66 Q20,-46 40,-30 L96,-42 Q40,-10 46,8 Q62,24 130,-4 Q70,34 90,48 Q112,56 170,24 Q130,62 154,70 Q196,74 262,62 Z', K.skin[0], K.skin[1], 18) + S('M110,-44 L190,-52 M128,-4 L200,-20 M164,30 L214,14', K.skin[1], 7);
  // três riscos retos (arranhão), um de cada vez
  [0, 1, 2].forEach(i => { const q = clamp(r * 3 - i); if (q <= 0) return; const x0 = 446 + i * 16, y0 = -62 + i * 46, d = `M${x0},${y0} L${Q(x0 + 196 * q)},${Q(y0 + 30 * q)}`; a += S(d, '#e8706a', 17, 'opacity=".45"') + S(d, '#c0242c', 9) + S(d, '#ff9a8a', 2.5); });
  // manga verde do moletom, que sobe
  const mx = lerp(360, 690, m);
  a += obj(`M${mx},-124 C${mx + 90},-150 900,-160 1200,-170 V180 C900,170 ${mx + 90},144 ${mx},122 Q${mx - 24},0 ${mx},-124 Z`, K.top[0], K.top[1], 32) + obj(`M${mx - 30},-128 H${mx + 34} Q${mx + 12},0 ${mx + 34},126 H${mx - 30} Q${mx - 54},0 ${mx - 30},-128 Z`, K.top[1], K.topIn, 10) + S(`M${mx + 80},-90 q60,40 40,100 M${mx + 190},-130 q-30,80 20,170`, K.top[1], 9);
  s += G(150, 1050 + tre, 1, a, 6);
  // mão da Marta fecha no pulso: palma por baixo, dedos por cima do antebraço
  const cap = (x, y0, y1, w) => `M${x - w},${y0} V${y1} Q${x - w},${y1 - w * 1.3} ${x},${y1 - w * 1.3} Q${x + w},${y1 - w * 1.3} ${x + w},${y1} V${y0} Z`;
  let h = obj('M-80,70 Q0,40 92,64 Q104,130 50,160 Q-30,176 -74,140 Z', M.skin[0], M.skin[1], 12);
  h += [[-58, -52], [-18, -74], [22, -70], [62, -44]].map(([x, top]) => obj(cap(x, 92, top, 19), M.skin[0], M.skin[1], 8) + S(`M${x - 10},${top + 34} h20`, M.skin[1], 4)).join('');
  s += G(mx0, my0 - 25 + tre, 1, h, -4);
  return s; } };

function buildShots() {
  const { S, G, R, P: F, Q, glow, DEFS } = window.CID;
  const vai = (a, b, t) => sstep(a, b, t);
  const P = (nome, t, f = 0, x = {}) => { const p = POSES[nome]; return { ...p, torso: p.torso + Math.sin(t * 1.5 + f) * 1.2, head: p.head + Math.sin(t * 0.9 + f) * 2.4, ...x }; };
  const fala = (t, a, b) => { for (const w of WORDS) { if (w[1] < a - 0.01 || w[2] > b + 0.01) continue; if (t >= w[1] && t <= w[2]) { const d = w[2] - w[1]; return 0.2 + 0.65 * Math.abs(Math.sin((t - w[1]) / Math.max(0.08, d) * Math.PI * Math.max(1, Math.round(d / 0.15)))); } } return 0; };
  const treme = (c, t, t0, a) => { const d = t - t0, k = d > 0 ? a * Math.exp(-d * 6) : 0; return { ...c, x: c.x + Math.sin(t * 83) * k, y: c.y + Math.sin(t * 71) * k }; };

  const T2 = A.porque - 0.1, T3 = A.tras + 0.14, T4 = A.era - 0.2, T5 = A.gerente + 0.85, T6 = A.agora - 0.18, T7 = A.regra - 0.25, T8 = A.hora - 0.3, T9 = A.portas - 0.35,
    T10 = A.aceitou - 0.4, T11 = A.reclamou + 0.45, T12 = A.faltando - 0.18, T13 = A.marta - 0.22, T14 = A.pergunta - 0.18;

  const parado = { moving: false, lights: 0.55, flicker: false, noPoles: true, catraca: false, led: 'QUARENTENA' };
  const vol = { uaL: 30, faL: -60, uaR: -30, faR: 60 };
  const LR = { dir: [-0.5, -0.3], rim: '#ff6a58', rimW: 11 }, LH = { dir: [0.5, -0.85], rim: '#eafaff', rimW: 8 }, LA = { dir: [-0.7, -0.5], rim: '#ffcf7a', rimW: 9 };
  const vermelho = (t, k) => DEFS + glow(540, 1500, 1100, 'rd', k * (0.8 + 0.2 * Math.sin(t * 17) * Math.sin(t * 6.1)), 900) + glow(820, 1250, 520, 'rd', k * 0.65);

  // Válter de frente, em pé no pátio. hip em (x,y); pés em y+440*s
  const valter = (t, x, y, s, o = {}) => drawChar({ who: 'valter', x, y, scale: s, t, light: o.light || LA, legs: o.legs ?? true, prop: o.prop, propRot: o.propRot, pose: { ...POSES.idle, torso: Math.sin(t * 1.3) * 0.8, head: Math.sin(t * 0.8) * 2, ...(o.pose || {}) }, face: { brow: 'angry', look: [0, 0.05], blink: blinkAt(t, 0.3), ...(o.face || {}) } });
  const prancheta = () => propPrancheta({ titulo: 'QUARENTENA' });

  // 3 — o portão corre e ele aparece na abertura (ainda sem nome)
  const abrindo = t => camKeys([[T3, 0, 0, 0], [A.homem - 0.6, 0.03, 0, 0], [A.homem + 0.15, 0.24, 0, 0], [A.abriu - 0.15, 0.27, 0, 0], [A.portao + 0.35, 0.72, 0, 0]], t).x;
  const naAbertura = t => { const k = abrindo(t), x0 = 860 - 560 * k; return `<clipPath id="cVao"><path d="M${x0},884 H866 V1584 H766 V1052 H${x0} Z"/></clipPath><g clip-path="url(#cVao)">${valter(t, 812, 1132, 0.42, { pose: { ...RIG.arm('R', 70, -40), ...RIG.arm('L', -175, -235) }, light: LH, face: { look: [-0.4, 0.2], turn: -0.2 } })}</g>`; };

  // 13 — agua: o copo sobe na mão direita da Zélia (Zélia: x 250, quadril 1430, escala 0.6)
  const copoK = t => vai(A.copo - 0.3, A.copo + 0.15, t), copoY = t => lerp(1420, 1348, copoK(t));
  const segura = (t, p) => mix(p, { ...p, ...RIG.arm('R', 172, (copoY(t) - 1430) / 0.6 + 8, true) }, copoK(t));
  const copo = t => { const k = copoK(t); if (k <= 0) return ''; const pele = CAST.zelia.skin;
    return `<g transform="translate(326,${copoY(t)}) scale(1)" opacity="${clamp(k * 3)}"><path d="M-34,-62 L-27,40 Q0,48 27,40 L34,-62 Z" fill="#cfefff" opacity=".6" stroke="${INK}" stroke-width="6"/><path d="M-30,-22 L-27,36 Q0,43 27,36 L30,-22 Q0,-14 -30,-22 Z" fill="#7fc8f0" opacity=".9"/><path d="M-18,-50 L-14,26" stroke="#fff" stroke-width="6" opacity=".7"/><ellipse cy="-62" rx="34" ry="8" fill="none" stroke="#eafaff" stroke-width="4"/><ellipse cx="40" cy="14" rx="11" ry="21" fill="${pele[0]}" stroke="${INK}" stroke-width="6"/>` + ['M44,-8 Q14,-20 -16,-8', 'M46,12 Q16,2 -14,14', 'M40,30 Q18,22 -6,32'].map(d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${pele[0]}" stroke-width="9" stroke-linecap="round"/>`).join('') + '</g>'; };

  // 4 — a primeira cara dele, no pátio, de frente
  const pax = (t, extra = {}) => ({ zelia: { face: { look: [0.5, 0.1], brow: 'neutral', blink: blinkAt(t, 0.5) } }, kaua: { face: { look: [0.4, 0.1], brow: 'worry', blink: blinkAt(t, 1.2) } }, nina: { face: { look: [-0.4, 0], brow: 'worry', blink: blinkAt(t, 2.1) } }, marta: { face: { look: [0.5, 0.1], blink: blinkAt(t, 0.9) } }, ...extra });

  SHOTS = [
    { id: 'resposta', t0: 0, set: 'onibus', dis: 0, still: true, cam: t => camKeys([[0, 815, 1375, 1.84], [A.ninguem, 810, 1350, 1.72], [T2 + 0.4, 795, 1330, 1.6]], t),
      o: t => { const n = vai(A.ninguem - 0.1, A.ninguemEnd, t), sh = Math.sin(vai(A.ninguem, A.ninguemEnd + 0.25, t) * Math.PI * 4) * 0.28; return { ...parado, led: 'ÚLTIMA LINHA', bento: { light: LR, pose: P('idle', t, 0, { ...vol, head: -2 + 4 * n }), face: { look: [-0.7, 0], turn: -0.35 + sh, brow: 'worry', mouth: fala(t, A.ninguem, A.ninguemEnd), blink: blinkAt(t, 0.1) } }, pax: pax(t) }; }, over: t => vermelho(t, lerp(0.55, 0.3, vai(0, 2, t))) },
    { id: 'ficou', t0: T2, set: 'curva', dis: 0.45, cam: t => camKeys([[T2, 540, 1010, 1.2], [A.tras, 660, 990, 1.75], [T3 + 0.4, 675, 975, 1.9]], t), o: t => ({ k: lerp(0.3, 0.92, clamp((t - T2) / (T3 + 0.4 - T2))), door: 1, moving: false }), labels: [[A.mordido, '1 MORDIDO']] },
    { id: 'portao', t0: T3, set: 'garagem', dis: 0.5, cam: t => camKeys([[T3, 600, 1045, 1.1], [A.colete, 690, 1030, 1.45], [A.portao + 0.2, 715, 1020, 1.62], [T4 + 0.4, 735, 1010, 1.75]], t), o: t => ({ bus: 1, portao: abrindo(t), gente: 0, holofote: -0.9, holoOp: 0.4 }), over: t => naAbertura(t) },
    { id: 'valter', t0: T4, set: 'patio', dis: 0.45, cam: t => camKeys([[T4, 540, 920, 1.12], [A.valter, 540, 850, 1.55], [T5 + 0.4, 540, 815, 1.78]], t), o: t => ({ vista: 'portao', portao: 0.35, onibus: false }),
      over: t => { const e = vai(A.gerente - 0.1, A.gerente + 0.3, t); return valter(t, 540, 1110, 0.74, { prop: prancheta(), pose: { ...mix(P('idle', t, 0, { ...RIG.arm('R', 70, -60) }), P('idle', t, 0, { ...RIG.arm('R', 44, -130), front: 0 }), e), ...RIG.arm('L', -92, -30) }, face: { look: [0, 0.1], turn: lerp(-0.25, 0, vai(T4, A.valter, t)), smile: -0.3 + 0.55 * e } }); },
      labels: [[A.valter, 'VÁLTER · GERENTE']] },
    { id: 'contracheque', t0: T5, set: 'holerite', dis: 0.5, cam: t => camKeys([[T5, 540, 900, 1.05], [A.salario, 540, 960, 1.2], [A.minuto, 540, 930, 1.18], [A.anos, 540, 1120, 1.14], [T6 + 0.4, 540, 1110, 1.2]], t),
      o: t => ({ k: clamp((t - A.descontado + 0.3) / (A.atraso - A.descontado + 0.5)), carimbo: vai(A.salario - 0.1, A.salario + 0.15, t), anos: clamp((t - A.atraso - 0.15) / (A.anos - A.atraso)), mao: vai(A.salario - 0.55, A.salario - 0.1, t) - 1.7 * vai(A.salario + 0.25, A.salario + 0.8, t) }) },
    { id: 'manda', t0: T6, set: 'patio', dis: 0.55, cam: t => camKeys([[T6, 540, 1010, 1.5], [A.vinte, 540, 1110, 1.12], [A.garagem, 540, 1060, 0.98], [T7 + 0.4, 540, 1050, 1.0]], t), o: t => ({ fila: true, onibus: false, gente: 23 }),
      over: t => valter(t, 905, 1330, 0.6, { prop: prancheta(), pose: { ...RIG.arm('R', 40, -120), ...RIG.arm('L', lerp(-90, -230, vai(A.mandava - 0.2, A.mandava + 0.3, t)), lerp(-30, -250, vai(A.mandava - 0.2, A.mandava + 0.3, t))) }, face: { turn: -0.4, look: [-0.7, 0] } }), labels: [[A.sobreviventes, '23 SOBREVIVENTES']] },
    { id: 'regra', t0: T7, set: 'patio', dis: 0.45, cam: t => camKeys([[T7, 450, 960, 1.55], [A.simples, 440, 930, 1.8], [T8 + 0.4, 500, 955, 1.62]], t), o: t => ({ onibus: { x: 1000, y: 1330, s: 0.72, selado: 0, gente: false }, fila: false, texto: false }),
      over: t => { const um = vai(A.simples - 0.25, A.simples + 0.1, t), aponta = vai(A.todo + 0.3, A.todo + 0.7, t); return drawChar({ who: 'valter', x: 410, y: 1185, scale: 0.76, t, light: LA, legs: true, propL: prancheta(), pose: { ...P('idle', t, 0), ...RIG.arm('L', -44, -130), ...RIG.arm('R', lerp(lerp(92, 185, um), 250, aponta), lerp(lerp(-30, -350, um), -215, aponta)) }, face: { brow: 'angry', look: [lerp(0, 0.7, aponta), 0], turn: lerp(0, 0.45, aponta), mouth: fala(t, A.regra, A.hora), blink: blinkAt(t, 0.8) } }); }, labels: [[A.regra, 'REGRA Nº 1']] },
    { id: 'trancado', t0: T8, set: 'patio', dis: 0.45, cam: t => camKeys([[T8, 640, 1120, 1.45], [A.trancado, 560, 1070, 1.12], [A.onibus + 0.1, 540, 1060, 1.02], [T9 + 0.4, 600, 1070, 1.12]], t), o: t => ({ onibus: { x: 540, y: 1330, s: 1, selado: 0 } }), labels: [[A.hora, '1 HORA']] },
    { id: 'lacre', t0: T9, set: 'patio', dis: 0.35, cam: t => camKeys([[T9, 940, 1160, 2.3], [A.lacradas + 0.2, 962, 1170, 2.55], [A.antes, 915, 1170, 2.1], [A.patio, 600, 1075, 1.15], [T10 + 0.4, 560, 1080, 1.08]], t), o: t => ({ onibus: { x: 540, y: 1330, s: 1, selado: clamp((t - T9 - 0.1) / (A.fora - T9 - 0.1)) } }),
      over: t => { const sai = vai(A.fora, A.antes + 0.3, t); return `<g transform="translate(${260 * sai},0)">` + valter(t, 1095, 1135, 0.46, { pose: { ...RIG.arm('L', lerp(-250, -100, sai), lerp(-230, -40, sai)), ...RIG.arm('R', 70, -40) }, light: LH, face: { turn: -0.4, look: [-0.7, 0.3] } }) + '</g>'; } },
    { id: 'aceitou', t0: T10, set: 'onibus', dis: 0.55, still: true, cam: t => camKeys([[T10, 815, 1310, 1.75], [A.aceitou + 0.35, 815, 1310, 1.85], [A.nina + 0.05, 685, 885, 3.0], [T11 + 0.4, 680, 870, 3.25]], t),
      o: t => { const ac = Math.sin(vai(A.aceitou - 0.05, A.aceitou + 0.5, t) * Math.PI), r = vai(A.nina - 0.15, A.nina + 0.2, t); return { ...parado, bento: { light: LH, pose: P('idle', t, 0, { ...vol, head: 13 * ac, headY: 12 * ac }), face: { look: [-0.3, 0.4 * ac], turn: -0.2, brow: 'neutral', smile: -0.2, blink: ac > 0.6 ? 0.95 : blinkAt(t) } },
        pax: pax(t, { kaua: { pose: P('idle', t, 2, { torso: 15, head: 10, headY: 26 }), face: { look: [-0.5, -0.2], brow: 'worry', blink: blinkAt(t, 1.2) } }, nina: { pose: mix(P('idle', t, 3.3), P('idle', t, 3.3, { ...RIG.arm('L', -190, -390), ...RIG.arm('R', 190, -390), head: -6 }), r), face: { look: [-0.6, 0], turn: -0.3, brow: r > 0.5 ? 'angry' : 'worry', mouth: r * (0.15 + 0.5 * Math.abs(Math.sin(t * 13))), blink: blinkAt(t, 2.1) } } }) }; } },
    { id: 'agua', t0: T11, set: 'onibus', dis: 0.4, still: true, cam: t => camKeys([[T11, 290, 1250, 2.2], [A.pediu, 285, 1245, 2.45], [T12 + 0.4, 295, 1260, 2.65]], t),
      o: t => { const p = vai(A.pediu - 0.2, A.pediu + 0.15, t), tem = vai(A.copo, A.copo + 0.3, t); return { ...parado, pax: pax(t, { zelia: { pose: segura(t, mix(P('idle', t, 1.7), P('idle', t, 1.7, { ...RIG.arm('L', -100, -260), front: 1, head: -4 }), p * (1 - tem))), face: { look: [-0.7, -0.1 + 0.4 * tem], turn: -0.3, brow: 'neutral', mouth: (1 - tem) * fala(t, A.pediu, A.copo + 0.3), smile: 0.35 * tem, blink: blinkAt(t, 0.5) } } }) }; }, over: copo },
    { id: 'relogio', t0: T12, set: 'painel', dis: 0.5, cam: t => camKeys([[T12, 360, 1070, 1.6], [A.minutos, 270, 1120, 2.2], [T13 + 0.4, 250, 1125, 2.45]], t), o: t => ({ clock: '22:15', moving: false, tank: 0.45, temp: 14 }), still: true, labelRight: true, labels: [[A.vinte2, 'FALTAM 20 MIN']] },
    { id: 'pulso', t0: T13, set: 'pulso', dis: 0.45, still: true, cam: t => treme(camKeys([[T13, 540, 900, 1.0], [A.pulso, 540, 930, 1.1], [A.encontrou, 540, 940, 1.14], [A.tresR, 540, 985, 1.36], [A.dele + 0.1, 545, 990, 1.44], [T14 + 0.4, 540, 900, 1.2]], t), t, A.tresR, 16),
      o: t => ({ pega: vai(A.segurou - 0.3, A.segurou + 0.05, t), manga: vai(A.pulso, A.encontrou + 0.1, t), riscos: clamp((t - A.tresR + 0.08) / 0.55), olhaKaua: vai(A.dele, A.dele + 0.35, t), treme: t > A.riscos }) },
    { id: 'pergunta', t0: T14, set: 'onibus', dis: 0.5, still: true, cam: t => camKeys([[T14, 705, 1215, 1.42], [A.viu, 725, 1245, 1.55], [A.end + 0.9, 735, 1255, 1.6]], t),
      o: t => ({ ...parado, lights: 0.45, bento: { light: LH, pose: P('idle', t, 0, { ...vol, head: 2 * Math.sin((t - T14) * 2) }), face: { look: [0, 0], turn: lerp(0.15, 0, vai(T14, T14 + 0.4, t)), brow: 'worry', wide: 0.2, mouth: speaking(t), blink: blinkAt(t) } },
        pax: pax(t, { kaua: { pose: P('hug', t, 4), face: { look: [-0.6, 0.3], turn: -0.35, brow: 'fear', wide: 0.6, smile: -0.5, sweat: 0.6, blink: blinkAt(t, 1.2) } }, marta: { face: { look: [0.8, 0.2], turn: 0.45, brow: 'worry', blink: blinkAt(t, 0.9) } } }) }) },
  ];
  EP.thumb = { shot: 'lacre', t: A.patio, cam: { x: 815, y: 1140, z: 1.75, r: 0 }, l1: 'TRANCADOS', l2: 'POR FORA' };
}
