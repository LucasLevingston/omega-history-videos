// ÚLTIMA LINHA — EP. 16 "A chuva". Escritório (Kauã sai correndo) → pátio (gritaria) → a lista na chuva → BH debaixo d'água → carro no barranco (alarme) → horda desce a rua → muro da garagem → muro de trás (anos 70) → cede → pergunta.
// Cenários próprios: SETS.escritorio (copiado do EP. 15), SETS.bh, SETS.barranco, SETS.ladeira, SETS.muroFora, SETS.muroDentro. Prontos: SETS.patio, SETS.onibus.
EP.n = '16'; EP.tag = 'Episódio 16';
keywords(['correndo', 'lista', 'gritaria', 'chuva', 'forte', 'alarme', 'centenas', 'repetidores', 'muro', 'setenta', 'cedeu', 'inteiro', 'onibus', 'escritorio']);

CAST.tiao = { ...CAST.valter, skin: ['#a96f4c', '#7a4c32'], hair: ['#b9b6b0', '#7e7a74'], hairHi: '#e8e5df', brow: '#8e8a84', top: ['#3f5a66', '#283c46'], topIn: '#c9a05a', seam: '#6f8f9c', pants: ['#3f5a66', '#283c46'], shoe: ['#4a3424', '#2a1c12'], eye: '#1a0e08', eye2: '#6a4426',
  hairStyle: 'cap', capColor: ['#7a4a2e', '#52301c'], capUp: 10, goatee: null, mustache: true, gray: '#dcd8d0', stubble: true, scowl: 0, lid: .26, wrinkles: 2, outfit: 'macacao', badge: false, build: 1.08 };

function anchors() {
  A.kaua = Wt('kaua'); A.esperou = Wt('esperou'); A.valter = Wt('valter'); A.falar = Wt('falar'); A.saiu = Wt('saiu'); A.correndo = Wt('correndo'); A.lista = Wt('lista'); A.pro = Wt('pro'); A.patio = Wt('patio');
  A.discussao = Wt('discussao'); A.virou = Wt('virou'); A.gritaria = Wt('gritaria'); A.ninguem = Wt('ninguem'); A.percebeu = Wt('percebeu'); A.chuva = Wt('chuva'); A.cair = Wt('cair'); A.forte = Wt('forte'); A.belo = Wt('belo'); A.abafando = Wt('abafando'); A.sons = Wt('sons');
  A.fora = Wt('fora'); A.carro = Wt('carro'); A.barranco = Wt('barranco'); A.disparar = Wt('disparar'); A.alarme = Wt('alarme'); A.agua = Wt('agua'); A.centenas = Wt('centenas'); A.repetidores = Wt('repetidores'); A.desceram = Wt('desceram'); A.barulho = Wt('barulho');
  A.empurrando = Wt('empurrando'); A.contra = Wt('contra'); A.muro = Wt('muro'); A.muro2 = Wt('muro', 2); A.tras = Wt('tras'); A.lavador = Wt('lavador'); A.tinha = Wt('tinha'); A.feito = Wt('feito'); A.anos = Wt('anos'); A.setenta = Wt('setenta');
  A.ele = Wt('ele'); A.cedeu = Wt('cedeu'); A.inteiro = Wt('inteiro');
  A.pergunta = Wt('voce'); A.correria = Wt('correria'); A.onibus = Wt('onibus', 1, A.correria); A.escritorio = Wt('escritorio'); A.end = WORDS[WORDS.length - 1][2];
}

// ---------- copiado do EP. 15: escritório do Válter ----------
SETS.escritorio = { ref: { x: 540, y: 960 }, grade: '#3a2418', draw: (t, c, o) => {
  const { P, R, S, G, T, DEFS, glow, cone, moon } = window.CID;
  const aberta = o.porta ?? 0;
  let s = DEFS + R(-900, -900, 2900, 3900, '#6d6a58', 0) + R(-900, 1010, 2900, 340, '#4f4a3c', 6) + S('M-900,1010 H2000', '#8a8064', 14);
  // janela com persiana: pátio, muro e ônibus
  s += R(40, 400, 390, 420, '#e2dccb', 8, 8) + R(62, 422, 346, 376, '#1a2450', 6) + moon(340, 480, 28) + R(62, 640, 346, 60, '#414a70', 4) + R(62, 700, 346, 98, '#262c46', 0);
  for (let i = 0; i < 2; i++) { const x = 82 + i * 170; s += R(x, 660, 140, 110, '#c9ced8', 5, 14) + R(x + 14, 674, 112, 46, '#2c3a62', 4) + T(x + 70, 752, String(1040 + i * 37), 24, '#22304a'); }
  s += S([...Array(9)].map((_, i) => `M62,${436 + i * 25} H408`).join(' '), '#cfc7ae', 7) + S('M110,422 V660 M360,422 V660', '#8a826a', 4) + R(30, 820, 410, 26, '#a89c7c', 6);
  // relógio de parede
  s += `<circle cx="560" cy="420" r="82" fill="#f4f0e2" stroke="${INK}" stroke-width="12"/>` + [...Array(12)].map((_, i) => S(`M${560 + Math.sin(i / 12 * 6.283) * 62},${420 - Math.cos(i / 12 * 6.283) * 62} L${560 + Math.sin(i / 12 * 6.283) * 70},${420 - Math.cos(i / 12 * 6.283) * 70}`, INK, 5)).join('') + S('M560,420 L598,438', INK, 11) + S('M560,420 L507,389', INK, 7) + S(`M560,420 L${560 + Math.sin(t * 6.283 / 60 * 6) * 62},${420 - Math.cos(t * 6.283 / 60 * 6) * 62}`, '#c8322a', 4);
  // mural: mapa de BH com alfinetes e escala
  s += R(480, 545, 230, 290, '#a8713e', 8, 8) + R(496, 562, 198, 150, '#e8e0c4', 4) + S('M500,600 q60,30 100,0 t90,30 M530,570 q10,60 60,80 t40,60', '#8aa0b8', 6) + [[540, 610], [620, 660], [660, 590]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#c8322a" stroke="${INK}" stroke-width="3"/>`).join('');
  s += R(496, 722, 198, 98, '#f4f0e2', 4) + T(595, 752, 'ESCALA', 28, '#22304a') + S('M512,770 H678 M512,790 H678 M512,808 H640', '#8a8064', 5);
  // porta "GERÊNCIA" (à direita)
  s += R(745, 410, 335, 920, '#3a2f26', 8) + R(765, 432, 295, 898, '#141a30', 0);
  if (aberta > 0.02) s += glow(912, 800, 320, 'am', 0.75 * aberta, 520) + R(765, 432, 295, 898, '#d8b878', 0, 0, `opacity="${0.55 * aberta}"`) + S('M765,1180 H1060', '#8a6a42', 8);
  const fw = lerp(295, 40, aberta); s += R(765, 432, fw, 898, '#8a5c3a', 7) + (aberta < 0.5 ? R(805, 500, 215, 190, '#9fb4bc', 7, 8) + T(912, 610, 'GERÊNCIA', 34, '#22304a') + `<circle cx="795" cy="900" r="15" fill="#e8c25a" stroke="${INK}" stroke-width="5"/>` : '');
  // gancho com o colete laranja e chaveiro
  s += R(720, 860, 14, 40, '#2a2420', 3) + (o.colete === false ? '' : P('M690,890 L725,875 L760,890 L775,1010 H675 Z', '#f08a22', 7) + S('M680,960 H772', '#fff2b0', 14));
  s += R(445, 860, 190, 100, '#6a4a32', 6, 8) + [...Array(5)].map((_, i) => S(`M${470 + i * 34},875 v14`, '#c3cad2', 7) + `<circle cx="${470 + i * 34}" cy="${910 + (i % 2) * 8}" r="11" fill="none" stroke="#e8c25a" stroke-width="6"/>` + S(`M${470 + i * 34},${920 + (i % 2) * 8} v22`, '#c3cad2', 6)).join('');
  // tomada
  s += R(642, 940, 70, 56, '#e8e4d6', 5, 8) + S('M662,958 v16 M692,958 v16', INK, 7);
  // arquivo de aço e pastas
  s += R(-200, 780, 200, 550, '#8a94a0', 8, 8) + [0, 1, 2].map(i => R(-182, 800 + i * 170, 164, 150, '#9aa4b0', 5, 6) + R(-130, 850 + i * 170, 60, 20, '#4a5260', 4)).join('') + [0, 1, 2, 3].map(i => R(-190 + i * 44, 690 + i % 2 * 12, 38, 90 - i % 2 * 12, ['#b8433a', '#2f6f78', '#c9a05a', '#3d5a8a'][i], 5)).join('');
  // chão
  s += P('M-900,1330 H2000 V3200 H-900 Z', '#3a3128', 7) + S('M-900,1500 H2000 M-900,1800 H2000 M200,1330 L60,1900 M900,1330 L1100,1900', '#2c251e', 6);
  s += cone('M250,-50 L-60,1330 H640 Z', 'am', 0.1) + glow(200, 900, 420, 'am', 0.4, 360);
  return s; } };
// mesa do escritório (desenhada por cima de quem está atrás dela)
const escrivaninha = (t, o = {}) => { const { R, S, G, T, glow } = window.CID;
  let s = R(30, 1085, 690, 42, '#a8713e', 8, 10) + R(60, 1127, 630, 260, '#7a4e2c', 8) + R(420, 1150, 240, 90, '#8c5c36', 6, 8) + R(510, 1182, 60, 18, '#e8c25a', 4, 6) + R(420, 1258, 240, 100, '#8c5c36', 6, 8) + R(510, 1294, 60, 18, '#e8c25a', 4, 6);
  // abajur
  s += R(70, 1066, 100, 20, '#2f5a46', 6, 8) + S('M120,1068 L96,960 L150,905', INK, 20) + S('M120,1068 L96,960 L150,905', '#3f7a5a', 10) + `<path d="M110,880 L190,862 L218,930 L140,958 Z" fill="#3f7a5a" stroke="${INK}" stroke-width="7"/>` + glow(200, 990, 170, 'am', 0.75, 120);
  // caneca e pilha de papéis
  s += R(215, 1025, 62, 62, '#d8d4cc', 6, 8) + S('M277,1038 q30,4 0,32', '#d8d4cc', 10) + [0, 1, 2].map(i => R(296 + i * 4, 1072 - i * 11, 120, 12, '#f4f0e2', 4)).join('');
  return s; };

// ---------- chuva (tela): k = quanto, v = vento ----------
const chuva = (t, k, v = 0.18, op = 0.42) => { if (k <= 0) return ''; let a = '', b = ''; const n = Math.round(230 * k);
  for (let i = 0; i < n; i++) { const r = rng(i * 53 + 7); r(); const z = r(), sp = 2100 + z * 1400, L = 46 + z * 90, y = ((r() * 2200 + t * sp) % 2200) - 150, x = ((r() * 1500 - t * sp * v) % 1500 + 1500) % 1500 - 210, d = `M${x.toFixed(0)},${y.toFixed(0)} l${(-L * v).toFixed(0)},${L.toFixed(0)} `; if (z > 0.72) a += d; else b += d; }
  return `<path d="${b}" stroke="#a9c2ee" stroke-width="2.6" fill="none" opacity="${op * 0.8}"/><path d="${a}" stroke="#e6f0ff" stroke-width="4.5" fill="none" opacity="${op}" stroke-linecap="round"/>` + `<rect width="1080" height="1920" fill="#1a2a55" opacity="${(0.12 * k).toFixed(2)}" style="mix-blend-mode:multiply"/>`; };
// respingos no chão (mundo)
const respingos = (t, x0, x1, y0, y1, n, k = 1, seed = 5) => { let d = ''; for (let i = 0; i < n * k; i++) { const r = rng(i * 31 + seed); r(); const q = (t * (2.2 + r()) + r()) % 1, x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), w = 5 + q * 22; d += `M${(x - w).toFixed(0)},${y.toFixed(0)} q${w.toFixed(0)},${(-w * 0.7 * (1 - q)).toFixed(0)} ${(2 * w).toFixed(0)},0 `; } return `<path d="${d}" stroke="#d6e6ff" stroke-width="3" fill="none" opacity=".55"/>`; };
// gente correndo (tijolo, muro e horda)
const tijolos = (x0, y0, x1, y1, col, junta) => { const { R, S } = window.CID; let d = ''; for (let y = y0, j = 0; y < y1; y += 46, j++) { d += `M${x0},${y} H${x1} `; for (let x = x0 + (j % 2) * 55; x < x1; x += 110) d += `M${x},${y} v${Math.min(46, y1 - y)} `; } return R(x0, y0, x1 - x0, y1 - y0, col, 0) + S(d, junta, 5); };
// repetidor de longe: silhueta com olhos brancos
const vulto = (x, y, s, t, i) => `<g transform="translate(${x.toFixed(1)},${(y - Math.abs(Math.sin(t * 7 + i)) * 10 * s).toFixed(1)}) scale(${s}) rotate(${(Math.sin(t * 3.5 + i) * 6).toFixed(1)})"><path d="M-48,0 L-54,-190 Q-66,-290 0,-300 Q66,-290 54,-190 L48,0 H18 L0,-90 L-18,0 Z" fill="${['#161c34', '#1d2440', '#141a2e'][i % 3]}"/><circle cy="-352" r="52" fill="#4c5c52"/><circle cx="-18" cy="-356" r="9" fill="#fff"/><circle cx="18" cy="-356" r="9" fill="#fff"/><path d="M-40,-250 l-46,70 M40,-250 l52,56" stroke="#1d2440" stroke-width="30" stroke-linecap="round"/></g>`;

// ---------- Belo Horizonte debaixo d'água ----------
SETS.bh = { ref: { x: 540, y: 960 }, grade: '#14204a', draw: (t, c, o) => {
  const { P, R, S, G, T, DEFS, glow, fog } = window.CID;
  let s = DEFS + R(-900, -900, 2900, 3900, '#1b2452', 0);
  s += [[100, 120, 620], [760, 300, 560], [300, 470, 700]].map(([x, y, w], i) => `<ellipse cx="${x + t * (14 + i * 6)}" cy="${y}" rx="${w}" ry="90" fill="#2c3768" opacity=".75"/>`).join('');
  s += P('M-900,850 Q-200,560 320,760 Q760,580 1200,740 Q1600,640 2000,780 V1400 H-900 Z', '#222c58', 6);
  s += G(-200, 1180, 0.55, cityRow(t, 0, '#2a3668')) + G(-420, 1420, 0.8, cityRow(t, 0, '#1a2248'));
  s += P('M-900,1420 H2000 V3200 H-900 Z', '#111732', 6);
  // a garagem São Gabriel lá embaixo: muro, pátio aceso, ônibus e poças
  s += glow(540, 1540, 520, 'am', 0.75, 260) + P('M230,1450 H850 L960,1740 H120 Z', '#3a4266', 7) + R(230, 1400, 620, 56, '#7a82a6', 6) + T(540, 1440, 'GARAGEM SÃO GABRIEL', 34, '#fff');
  s += [0, 1, 2, 3].map(i => window.GAR.frente(t, 330 + i * 140, 1610, 0.17, { led: 'GARAGEM', id: '10' + (40 + i), braco: false })).join('') + [180, 900].map(x => S(`M${x},1330 V1720`, '#39415c', 12) + glow(x, 1330, 170, 'wh', 0.8, 130)).join('');
  s += respingos(t, 180, 900, 1630, 1730, 40);
  // relâmpago quando a chuva aperta
  const fl = Math.max(0, 1 - Math.abs(t - (A.belo + 0.15)) / 0.22) + 0.7 * Math.max(0, 1 - Math.abs(t - (A.abafando + 0.1)) / 0.16);
  if (fl > 0) s += S('M820,-100 L750,260 L830,300 L700,640 L760,660 L690,820', '#eef4ff', 9, `opacity="${Math.min(1, fl).toFixed(2)}"`) + R(-900, -900, 2900, 3900, '#cfe0ff', 0, 0, `opacity="${(0.28 * fl).toFixed(2)}"`);
  s += fog(t, 1150, 5, 23, 0.4, 2400, -700, 90);
  return s; } };

// ---------- o carro no barranco ----------
SETS.barranco = { ref: { x: 540, y: 960 }, grade: '#14204a', draw: (t, c, o) => {
  const { P, R, S, G, T, DEFS, glow, cone } = window.CID, al = o.alarme || 0, on = al * (Math.floor(t * 4.4) % 2 ? 1 : 0.08);
  let s = DEFS + R(-900, -900, 2900, 3900, '#1a2250', 0) + G(-300, 760, 0.5, cityRow(t, 0, '#28336a'));
  // barranco de terra e a rua em baixo
  s += P('M-900,760 Q120,820 420,1010 Q760,1190 2000,1210 V1500 H-900 Z', '#4a3228', 8) + S('M-80,900 q60,150 30,330 M330,1030 q10,120 90,270 M720,1170 q-30,90 20,170', '#7a5540', 16) + S('M-60,860 l10,-60 M-20,870 l30,-50 M250,940 l-8,-52 M300,968 l26,-44 M900,1200 l8,-50', '#3f6a4a', 12);
  s += P('M-900,1400 H2000 V3200 H-900 Z', '#242b48', 7) + S('M-900,1660 H2000', '#d8c98a', 14, 'stroke-dasharray="120 90"') + S('M-900,1412 H2000', '#59658a', 22);
  // poste
  s += S('M960,330 V1420', INK, 26) + S('M960,330 V1420', '#39415c', 14) + S('M960,340 q-60,-30 -130,0', '#39415c', 16) + glow(826, 356, 240, 'am', 0.85, 200) + cone('M800,356 H860 L1060,1420 H520 Z', 'am', 0.14);
  // carro inclinado no barranco
  let v = `<ellipse cx="0" cy="4" rx="330" ry="30" fill="#000" opacity=".45"/>`;
  v += obj('M-310,-60 L-304,-150 Q-290,-176 -230,-182 L-150,-270 Q-132,-288 -100,-288 H100 Q134,-286 154,-266 L228,-184 Q300,-176 312,-142 L316,-60 Q310,-46 290,-46 H-290 Q-308,-46 -310,-60 Z', '#b8433a', '#7c2a24', 14);
  v += P('M-128,-262 H-8 V-188 H-200 Z M14,-262 H110 L190,-188 H14 Z', '#26365a', 7) + S('M-110,-196 l50,-60 M50,-196 l40,-52', '#a9c2ee', 8, 'opacity=".5"') + S('M4,-186 V-60', INK, 6) + R(-70, -150, 40, 12, '#d8dde6', 3, 6);
  v += [-190, 196].map(x => `<circle cx="${x}" cy="-52" r="62" fill="#14151c" stroke="${INK}" stroke-width="8"/><circle cx="${x}" cy="-52" r="28" fill="#8a92a0" stroke="${INK}" stroke-width="6"/>`).join('');
  v += [[-298, -126], [304, -122]].map(([x, y]) => R(x - 20, y - 18, 40, 36, on > 0.5 ? '#ffd23a' : '#8a5a20', 5, 8) + (al ? glow(x, y, 250, 'am', on, 190) : '')).join('');
  s += G(430, 1062, 1.02, v, 13);
  if (al) s += [1, 2, 3].map(i => { const q = (t * 1.5 + i / 3) % 1, r = 180 + q * 330; return `<path d="M${430 - r * 0.8},${870 - r * 0.55} Q430,${870 - r * 1.15} ${430 + r * 0.8},${870 - r * 0.55}" fill="none" stroke="#ffd23a" stroke-width="12" stroke-linecap="round" opacity="${((1 - q) * al).toFixed(2)}"/>`; }).join('');
  // enxurrada descendo o barranco
  s += S('M150,900 Q430,1120 640,1190 T1100,1420', '#a9c2ee', 16, `stroke-dasharray="70 46" stroke-dashoffset="${-t * 420}" opacity=".6"`) + respingos(t, 160, 720, 800, 860, 26, 1, 9) + respingos(t, -200, 1300, 1430, 1800, 80);
  if (o.chuva) s += chuva(0.4, o.chuva, 0.18, 0.5); // só a capa: nos planos a chuva vai no hud
  return s; } };

// ---------- a ladeira com a horda (perspectiva: longe em cima, perto embaixo) ----------
SETS.ladeira = { ref: { x: 540, y: 960 }, grade: '#14204a', draw: (t, c, o) => {
  const { P, R, S, G, T, DEFS, glow } = window.CID, k = o.k || 0;
  let s = DEFS + R(-900, -900, 2900, 3900, '#1b2452', 0) + G(-300, 640, 0.5, cityRow(t, 0, '#28336a'));
  s += P('M-900,640 H2000 V3200 H-900 Z', '#1a2040', 6) + P('M440,640 H640 L1500,2100 H-420 Z', '#343b5c', 7) + S([...Array(8)].map((_, i) => { const q = (i / 8 + t * 0.22) % 1, y = 650 + q * q * 1300; return `M540,${y} v${16 + q * q * 130}`; }).join(' '), '#d8c98a', 10);
  // casas dos dois lados
  for (let i = 0; i < 5; i++) { const q = i / 4, y = 690 + q * q * 760, sc = 0.25 + q * q * 1.1;
    for (const sd of [-1, 1]) s += G(540 + sd * (170 + q * q * 620), y, sc, R(-150, -340, 300, 340, ['#2c3660', '#3a3156', '#27405a'][(i + (sd > 0 ? 1 : 0)) % 3], 8) + P('M-175,-340 L0,-450 L175,-340 Z', '#1a1f3a', 8) + R(-90, -240, 70, 90, i % 2 ? '#ffd27a' : '#141a30', 6) + R(40, -200, 70, 200, '#141a30', 6)); }
  // poste
  s += S('M250,500 V1240', INK, 18) + glow(266, 512, 220, 'am', 0.8, 180);
  // multidão: longe (silhuetas) e perto (bonecos)
  for (let i = 0; i < 130; i++) { const r = rng(i * 67 + 3); r(); const q = ((r() * 1 + t * 0.045) % 1) * 0.62, y = 660 + Math.pow(q / 0.62, 1.5) * 620, half = 90 + (y - 650) * 0.46; s += ''; }
  const longe = [...Array(130)].map((_, i) => { const r = rng(i * 67 + 3); r(); const q = (r() + t * 0.05) % 1, y = 668 + q * q * 560; return { x: 540 + (r() - 0.5) * 2 * (80 + (y - 650) * 0.55), y, i }; }).sort((a, b) => a.y - b.y);
  s += longe.map(p => vulto(p.x, p.y, 0.07 + (p.y - 660) / 560 * 0.3, t, p.i)).join('');
  const filas = [[1330, 0.38, 7, 135], [1500, 0.5, 5, 205], [1740, 0.66, 4, 290]];
  let n = 0; for (const [chao, sc, num, dx] of filas) for (let i = 0; i < num; i++, n++) { const r = rng(n * 41 + 13); r(); const f = r() * 6, q = (Math.sin(t * 6.5 + f) + 1) / 2, x = 540 + (i - (num - 1) / 2) * dx + (r() - 0.5) * 60, y = chao + k * 130 * sc + (r() - 0.5) * 40;
    s += drawChar({ who: 'z' + (n % 6 + 1), x, y: y - 432 * sc - Math.abs(Math.sin(t * 6.5 + f)) * 14 * sc, scale: sc, t, detail: sc > 0.6, light: { dir: [-0.6, -0.6], rim: '#ffcf7a', rimW: 8 },
      pose: { ...mix(POSES.walkA, POSES.walkB, q), uaL: -40 - 40 * r(), faL: -20, uaR: -50 - 36 * r(), faR: -16, head: 12 * Math.sin(t * 2 + f) }, face: { mouth: 0.25 + 0.3 * q, look: [0, 0.1], wide: 0.6 } }); }
  s += respingos(t, -100, 1180, 1400, 1850, 70);
  return s; } };

// ---------- o muro por fora: a horda empurra ----------
SETS.muroFora = { ref: { x: 540, y: 960 }, grade: '#14204a', draw: (t, c, o) => {
  const { P, R, S, G, T, DEFS, glow } = window.CID, f = o.forca || 0, emp = Math.pow(Math.abs(Math.sin(t * 4.2)), 2);
  let s = DEFS + R(-900, -900, 2900, 3900, '#1b2452', 0) + G(-300, 560, 0.5, cityRow(t, 0, '#28336a'));
  s += G(emp * f * 3, 0, 1, tijolos(-900, 620, 2000, 1400, '#6b7396', '#4c5478') + R(-900, 596, 2900, 30, '#8a94b4', 6) + window.GAR.arame(-900, 2000, 598) + T(540, 735, 'GARAGEM SÃO GABRIEL', 56, '#e6ebf6', 'letter-spacing="3"'));
  s += P('M-900,1400 H2000 V3200 H-900 Z', '#242b48', 7);
  const filas = [[1330, 0.46, 8, 150], [1490, 0.56, 6, 215], [1720, 0.7, 4, 330]];
  let n = 0; for (const [chao, sc, num, dx] of filas) for (let i = 0; i < num; i++, n++) { const r = rng(n * 37 + 5); r(); const ph = r() * 1.2, e = Math.abs(Math.sin(t * 4.2 + ph)), x = 540 + (i - (num - 1) / 2) * dx + (r() - 0.5) * 70 + Math.sin(t * 3 + n) * 14;
    s += drawChar({ who: 'z' + (n % 6 + 1), x, y: chao - 432 * sc - e * 22 * sc, scale: sc, t, back: true, detail: false, light: { dir: [-0.5, -0.8], rim: '#cfe0ff', rimW: 9 },
      pose: { ...POSES.idle, torso: (r() - 0.5) * 10 + e * 8, head: 10 * Math.sin(t * 2.4 + n), uaL: 110 + 34 * e, faL: 30, uaR: -110 - 34 * e, faR: -30 } }); }
  s += respingos(t, -100, 1180, 1430, 1850, 60);
  return s; } };

// ---------- o muro por dentro, ao lado do lavador ----------
SETS.muroDentro = { ref: { x: 540, y: 960 }, grade: '#16204a', draw: (t, c, o) => {
  const { P, R, S, G, T, DEFS, glow, cone, fog } = window.CID, rac = o.racha || 0, q = o.queda || 0;
  let s = DEFS + R(-900, -900, 2900, 3900, '#1b2452', 0) + G(-300, 560, 0.5, cityRow(t, 0, '#28336a')), entulho = '';
  // o que aparece no buraco: a horda
  if (q > 0) { s += R(250, 620, 600, 720, '#2a3566', 0) + glow(550, 800, 380, 'am', 0.55, 300); for (let i = 0; i < 9; i++) { const r = rng(i * 29 + 4); r(); const sc = i < 5 ? 0.46 : 0.6, x = i < 5 ? 300 + i * 125 : 340 + (i - 5) * 140, w = Math.sin(t * 6 + i * 1.7);
    s += drawChar({ who: 'z' + (i % 6 + 1), x: x + r() * 24, y: (i < 5 ? 1030 : 1140) + q * 30 - Math.abs(w) * 10, scale: sc, t, detail: false, light: { dir: [-0.4, -0.8], rim: '#ffe2b0', rimW: 10 }, pose: { ...POSES.idle, torso: w * 5, head: w * 9, uaL: 60 + 20 * w, faL: 20, uaR: -60 + 20 * w, faR: -20 }, face: { mouth: 0.35, wide: 0.7 } }); } }
  const BX = 250, BW = 600;
  s += tijolos(-900, 620, BX, 1340, '#6b7396', '#4c5478') + tijolos(BX + BW, 620, 2000, 1340, '#6b7396', '#4c5478') + R(-900, 596, BX + 900, 30, '#8a94b4', 6) + R(BX + BW, 596, 1100, 30, '#8a94b4', 6) + window.GAR.arame(-900, BX, 598) + window.GAR.arame(BX + BW, 2000, 598);
  if (q <= 0) s += tijolos(BX, 620, BX + BW, 1340, '#6b7396', '#4c5478') + R(BX, 596, BW, 30, '#8a94b4', 6) + window.GAR.arame(BX, BX + BW, 598);
  else { // pedaços de parede de vários tamanhos, cacos e poeira
    const caco = (r, raio, cor) => { const n = 5 + Math.floor(r() * 3); return `<path d="M${[...Array(n)].map((_, i) => { const an = (i + r() * 0.6) / n * 6.283, d = raio * (0.55 + r() * 0.7); return `${(Math.cos(an) * d).toFixed(0)},${(Math.sin(an) * d * 0.75).toFixed(0)}`; }).join(' L')} Z" fill="${cor}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` + (raio > 46 ? S(`M${-raio * 0.5},${-raio * 0.1} h${raio} M${-raio * 0.1},${-raio * 0.1} v${raio * 0.35}`, '#414869', 5) : ''); };
    const CORES = ['#6b7396', '#59628a', '#7a82a6', '#525a7e'];
    for (let i = 0; i < 74; i++) { const r = rng(i * 131 + 17); r(); const grande = i % 6 === 0, raio = grande ? 62 + r() * 42 : i % 3 === 0 ? 34 + r() * 22 : 11 + r() * 18;
      const x0 = BX + r() * BW, y0 = 640 + r() * 660, espalha = (r() - 0.5), x1 = 150 + ((i * 0.6180339) % 1) * 800 + espalha * 90, y1 = 1385 - Math.pow((i * 0.7548776) % 1, 1.6) * (grande ? 130 : 230) * Math.max(0, 1 - Math.abs(x1 - 550) / 520) + r() * (grande ? 20 : 70);
      const d = r() * 0.25, k = clamp((q - d) / 0.75), g = k * k;
      entulho += `<g transform="translate(${lerp(x0, x1, k).toFixed(0)},${lerp(y0, y1, g).toFixed(0)}) rotate(${((r() - 0.5) * 260 * k).toFixed(0)})">${caco(r, raio, CORES[i % 4])}</g>`; }
    const po = Math.min(1, q * 3);
    for (let i = 0; i < 22; i++) { const r = rng(i * 17 + 9); r(); const x = 550 + (r() - 0.5) * (460 + 520 * q), y = 1340 - r() * 330 * q - Math.max(0, t - A.cedeu) * 25 * r(), rx = 70 + 150 * r() * (0.5 + q);
      entulho += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${(rx * (0.5 + 0.25 * r())).toFixed(0)}" fill="url(#cg_wh)" opacity="${((0.3 + 0.3 * r()) * po).toFixed(2)}"/>`; } }
  if (rac > 0 && q <= 0) s += ['M540,1340 L522,1220 L560,1130 L530,1010 L566,900 L545,780 L575,640', 'M530,1010 L440,950 L420,860 L360,820', 'M560,1130 L660,1070 L690,960 L760,930', 'M566,900 L650,840 L655,740'].map((d, i) => { const k = clamp(rac * 1.5 - i * 0.18); return k > 0 ? S(d, '#0b0e1e', 15, `pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100 * (1 - k)}"`) : ''; }).join('');
  // lavador: estrutura, placa e escovas paradas
  s += S('M-20,680 V1360 M250,680 V1360 M860,680 V1360 M1120,680 V1360', INK, 0) + S('M40,700 V1360 M230,700 V1360', INK, 28) + S('M40,700 V1360 M230,700 V1360', '#8a94ac', 16) + R(-20, 668, 320, 70, '#2f5fb0', 6, 8) + T(140, 718, 'LAVADOR', 44, '#fff', 'letter-spacing="5"');
  s += obj([...Array(11)].map((_, i) => `M96,${780 + i * 50} h78 l10,22 l-10,22 h-78 l-10,-22 Z`).join(' '), '#3f7fd0', '#274f8c', 10);
  s += S('M900,700 V1360', INK, 28) + S('M900,700 V1360', '#8a94ac', 16) + obj([...Array(11)].map((_, i) => `M941,${780 + i * 50} h70 l10,22 l-10,22 h-70 l-10,-22 Z`).join(' '), '#3f7fd0', '#274f8c', 10);
  s += R(286, 1262, 92, 84, '#c8322a', 7, 10) + S('M288,1268 q44,-60 88,0', '#c3cad2', 7) + S('M230,1180 C320,1220 250,1370 420,1360 S640,1400 700,1356', INK, 20) + S('M230,1180 C320,1220 250,1370 420,1360 S640,1400 700,1356', '#3f8a5a', 11) + [0, 1, 2].map(i => `<ellipse cx="${790 + (i % 2) * 8}" cy="${1330 - i * 38}" rx="64" ry="24" fill="#1f222b" stroke="${INK}" stroke-width="6"/>`).join('');
  if (o.placa) s += G(690, 830, 1, R(-118, -74, 236, 148, '#9a8a6a', 8, 10) + T(0, -22, 'OBRA', 42, '#2a2418') + T(0, 42, '1976', 62, '#2a2418', 'letter-spacing="4"') + `<path d="M118,36 q-12,4 -10,18 q-16,-2 -18,11 q-18,-4 -26,9 q24,10 42,3 q14,3 14,-10 Z M-118,-44 q10,-4 9,-14 q14,3 17,-9 q12,6 24,-7 h-42 q-9,0 -8,10 Z" fill="#3f6a4a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` + S('M-96,-56 h8 M88,-56 h8', INK, 10), -4);
  // água escorrendo pelo muro
  s += S([...Array(16)].map((_, i) => `M${-200 + i * 100 + (i * 37) % 60},626 v700`).join(' '), '#c9dcff', 5, `stroke-dasharray="${60} ${170}" stroke-dashoffset="${-t * 500}" opacity=".4"`);
  s += P('M-900,1340 H2000 V3200 H-900 Z', '#31374f', 7) + S('M-900,1520 H2000 M-900,1800 H2000', '#242a40', 6) + respingos(t, -100, 1180, 1380, 1850, 80);
  s += entulho; // por cima do chão
  s += `<ellipse cx="560" cy="1600" rx="270" ry="40" fill="#4a5a8a" opacity=".45"/>`;
  return s; } };

// chuva só nos vidros do ônibus (mundo do SETS.onibus): vidro traseiro e janelas laterais, entre as colunas
const chuvaJanelas = t => { const PIL = [0, 0.023, 0.054, 0.101, 0.178, 0.327, 0.735, 1.1];
  const wall = (sd, u, f) => `${(sd < 0 ? 400 - 1000 * u : 680 + 1000 * u).toFixed(0)},${(f ? 800 + 600 * u : 700 - 460 * u).toFixed(0)}`;
  let d = 'M408,668 H672 V842 H408 Z ';
  for (const sd of [-1, 1]) for (let i = 1; i < 6; i++) { const a = PIL[i] + 0.004 + PIL[i] * 0.05, b = PIL[i + 1] - 0.004 - PIL[i + 1] * 0.05; if (b > a) d += `M${wall(sd, a, 0)} L${wall(sd, b, 0)} L${wall(sd, b, 1)} L${wall(sd, a, 1)} Z `; }
  let fios = '', gotas = '';
  for (let i = 0; i < 520; i++) { const r = rng(i * 53 + 11); r(); const x = -100 + r() * 1400, y = 200 + ((r() * 1100 + t * (750 + r() * 500)) % 1100), L = 26 + r() * 40; fios += `M${x.toFixed(0)},${y.toFixed(0)} l${(-L * 0.2).toFixed(0)},${L.toFixed(0)} `; }
  for (let i = 0; i < 260; i++) { const r = rng(i * 29 + 5); r(); const x = 100 + r() * 1100, y = 300 + ((r() * 900 + t * (8 + r() * 40)) % 900); gotas += `M${x.toFixed(0)},${y.toFixed(0)} v${(3 + r() * 10).toFixed(0)} `; }
  return `<clipPath id="ep16jan"><path d="${d}"/></clipPath><g clip-path="url(#ep16jan)"><path d="${fios}" stroke="#cfe0ff" stroke-width="3" fill="none" opacity=".55"/><path d="${gotas}" stroke="#eef6ff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".6"/></g>`; };

function buildShots() {
  const { S, G, R, T, P: F, glow, DEFS } = window.CID;
  const vai = (a, b, t) => sstep(a, b, t);
  const P = (nome, t, f = 0, x = {}) => { const p = POSES[nome]; return { ...p, torso: p.torso + Math.sin(t * 1.5 + f) * 1.2, head: p.head + Math.sin(t * 0.9 + f) * 2.4, ...x }; };
  const braco = (L, R2) => ({ ...RIG.arm('L', ...L), ...RIG.arm('R', ...R2) });
  const LL = { dir: [0.7, -0.5], rim: '#cfe0ff', rimW: 9 }, LR = { dir: [-0.7, -0.5], rim: '#cfe0ff', rimW: 9 }, LE = { dir: [-0.8, -0.4], rim: '#ffd9a0', rimW: 10 };
  const bic = (who, t, o) => drawChar({ who, t, legs: true, light: LL, ...o, face: { blink: blinkAt(t, o.off || 0), ...(o.face || {}) } });
  // a folha da lista (mão do Kauã); m = manchas de chuva
  const folha = (x, y, k, rot, m = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})">` + R(-66, -80, 132, 170, '#f7f1de', 6, 4) + T(0, -50, 'REPRESA', 23, '#1c2a5a') + [0, 1, 2, 3, 4, 5].map(i => S(`M-46,${-26 + i * 19} h${62 + (i * 29) % 32}`, i === 4 && m > 0.5 ? '#6a78b0' : '#1c2a5a', 5 + m * (i % 3) * 3)).join('') + '</g>';
  const discute = (t, f, forca, base = {}) => { const a = Math.sin(t * 9 + f) * forca, b = Math.sin(t * 7 + f * 2) * forca; return { ...base, torso: (base.torso || 0) + a * 3, head: (base.head || 0) + b * 6 }; };
  const boca = (t, f, k) => k * (0.2 + 0.75 * Math.abs(Math.sin(t * 8.5 + f)));
  // os sete no pátio; g = quanto gritam
  const roda = (t, g, m = 0) => { let s = '';
    const y = (chao, sc) => chao - 432 * sc;
    s += bic('tiao', t, { x: 250, y: y(1360, 0.52), scale: 0.52, off: 0.9, pose: discute(t, 1, g, P('idle', t, 1, { ...braco([-80, -60], [60, -230 - 30 * Math.sin(t * 8) * g]), front: 1 })), face: { look: [0.8, 0], turn: 0.3, brow: 'angry', mouth: boca(t, 1, g) } });
    s += bic('marta', t, { x: 850, y: y(1360, 0.52), scale: 0.52, off: 1.6, light: LR, pose: discute(t, 3, g * 0.6, P('idle', t, 2, { ...braco([-20, -175], [60, -90]), front: 1 })), face: { look: [-0.8, 0.1], turn: -0.3, brow: 'worry', mouth: boca(t, 4, g * 0.7) } });
    s += bic('zelia', t, { x: 170, y: y(1490, 0.62), scale: 0.62, off: 0.3, pose: discute(t, 5, g * 0.3, P('idle', t, 3, { head: -3, ...braco([-25, -150], [25, -150]), front: 1 })), face: { look: [0.9, -0.1], turn: 0.35, brow: 'angry', mouth: boca(t, 2, g * 0.35), smile: -0.3 } });
    s += bic('valter', t, { x: 885, y: y(1500, 0.65), scale: 0.65, off: 0.7, light: LR, pose: discute(t, 2, g, P('idle', t, 0, { torso: -5, ...braco([-230, -200 - 24 * Math.sin(t * 10) * g], [70, -40]), front: 1 })), face: { look: [-0.9, 0], turn: -0.4, brow: 'angry', mouth: boca(t, 0, g) } });
    s += bic('bento', t, { x: 700, y: y(1420, 0.57), scale: 0.57, off: 1.1, light: LR, pose: discute(t, 4, g * 0.25, P('idle', t, 0, { head: 5, ...braco([-120, -175], [75, -55]), front: 1 })), face: { look: [-0.8, 0.2], brow: 'worry', mouth: boca(t, 5, g * 0.25) } });
    s += bic('nina', t, { x: 375, y: y(1430, 0.56), scale: 0.56, off: 1.9, pose: discute(t, 6, g, P('idle', t, 4, { ...braco([-150, -240 - 30 * Math.sin(t * 9) * g], [55, -80]), front: 1 })), face: { look: [0.9, -0.1], turn: 0.35, brow: 'angry', mouth: boca(t, 3, g) } });
    s += bic('kaua', t, { x: 545, y: y(1535, 0.68), scale: 0.68, off: 2.2, pose: discute(t, 0.5, g * 0.7, P('idle', t, 0, { ...braco([-95, -120], [100, -235]), front: 1 })), face: { look: [Math.sin(t * 2.6) * 0.9, -0.1], turn: Math.sin(t * 2.6) * 0.35, brow: 'worry', wide: 0.6, mouth: boca(t, 1.4, g), sweat: 0.4 } });
    s += folha(545 + 100 * 0.68, y(1535, 0.68) - 265 * 0.68, 0.72, -8 + 7 * Math.sin(t * 11) * g, m);
    return s; };

  const T2 = A.pro - 0.1, T3 = A.ninguem - 0.1, T4 = A.forte - 0.35, T5 = A.fora - 0.45, T6 = A.disparar - 0.35, T7 = A.centenas - 0.15, T8 = A.empurrando - 0.12, T9 = A.muro2 - 0.25, T10 = A.tinha - 0.1, T12 = A.ele - 0.12, T13 = A.pergunta - 0.14;
  const semOnibus = { hora: 'noite', onibus: false, fila: true, galpao: 0.55, texto: false, semPoste: false };

  SHOTS = [
    // 1 — Kauã não espera: sai correndo com a lista
    { id: 'sai', t0: 0, set: 'escritorio', dis: 0, cam: t => camKeys([[0, 600, 850, 1.42], [A.valter, 700, 830, 1.5], [A.saiu, 600, 900, 1.22], [T2 + 0.4, 430, 960, 1.12]], t), o: () => ({ porta: 1, colete: false }),
      over: t => { const vira = vai(A.esperou - 0.1, A.saiu - 0.1, t), corre = vai(A.saiu - 0.12, T2 + 0.35, t), fala = vai(A.valter - 0.1, A.falar, t), q = (Math.sin(t * 13) + 1) / 2;
        let s = bic('valter', t, { x: 905, y: 1040, scale: 0.7, off: 0.7, light: LE, pose: P('idle', t, 1.4, { torso: -6 * corre, head: -4, ...braco([lerp(-95, -215, fala), lerp(-20, -215, fala)], [95, -20]), front: 1 }), face: { brow: 'angry', look: [-0.85, lerp(0.2, 0.05, corre)], turn: -0.4, mouth: fala * (0.2 + 0.35 * Math.abs(Math.sin(t * 7))) * (1 - 0.6 * corre), wide: 0.4 * corre } });
        s += escrivaninha(t);
        const x = lerp(560, 120, corre), y = lerp(1100, 1210, corre) - (corre > 0 ? Math.abs(Math.sin(t * 13)) * 22 : 0), sc = lerp(0.76, 0.94, corre);
        const parado_ = P('idle', t, 0, { head: lerp(6, -2, vira), ...braco([-65, -95], [95, -200]), front: 1 }), run = { ...mix(POSES.walkA, POSES.walkB, q), torso: -12, head: 6, ...braco([-120, -150 + 40 * q], [95, -185]), front: 1 };
        s += bic('kaua', t, { x, y, scale: sc, off: 2.2, light: LE, pose: mix(parado_, run, vai(A.saiu - 0.15, A.saiu + 0.2, t)), face: { turn: lerp(0.55, -0.6, vira), look: [lerp(0.9, -0.9, vira), 0], brow: 'worry', wide: 0.7, mouth: 0.2 + 0.3 * corre, sweat: 0.6 } });
        s += folha(x + 95 * sc, y - 225 * sc, sc * 0.85, -10 + 6 * Math.sin(t * 17) * corre);
        return s; }, labels: [] },
    // 2 — no pátio, a discussão vira gritaria
    { id: 'patio', t0: T2, set: 'patio', dis: 0.45, cam: t => camKeys([[T2, 540, 1100, 1.32], [A.discussao, 540, 1090, 1.12], [A.gritaria, 545, 1075, 1.2], [T3 + 0.5, 560, 1070, 1.25]], t), o: () => semOnibus,
      over: t => roda(t, vai(A.discussao - 0.2, A.gritaria + 0.1, t) * 0.75 + 0.25), labels: [[A.patio, 'PÁTIO']] },
    // 3 — ninguém percebe: as primeiras gotas na lista
    { id: 'gotas', t0: T3, set: 'patio', dis: 0.45, cam: t => camKeys([[T3, 608, 1070, 2.3], [A.chuva, 610, 1050, 2.55], [T4 + 0.5, 600, 1020, 1.9]], t), o: () => semOnibus,
      over: t => { let s = roda(t, 1, vai(A.chuva - 0.2, A.cair + 0.3, t));
        // gotas grandes estourando no papel
        for (let i = 0; i < 9; i++) { const t0 = A.percebeu + i * 0.2, d = t - t0; if (d < 0) continue; const x = 572 + (i * 47) % 84, y = 1023 + (i * 31) % 100; if (d < 0.12) s += S(`M${x},${y - 190 + d * 1500} v34`, '#e6f0ff', 7); else s += `<circle cx="${x}" cy="${y}" r="${7 + (i % 3) * 3}" fill="#8fb0e8" opacity=".6"/>` + (d < 0.35 ? `<circle cx="${x}" cy="${y}" r="${12 + (d - 0.12) * 90}" fill="none" stroke="#e6f0ff" stroke-width="3" opacity="${1 - (d - 0.12) / 0.23}"/>` : ''); }
        return s; }, hud: t => chuva(t, 0.15 + 0.85 * vai(A.chuva - 0.2, A.forte, t)) },
    // 4 — a chuva cai forte sobre Belo Horizonte
    { id: 'bh', t0: T4, set: 'bh', dis: 0.55, cam: t => camKeys([[T4, 540, 1180, 1.35], [A.belo, 540, 1060, 1.12], [A.sons, 540, 940, 1.0], [T5 + 0.5, 540, 930, 1.0]], t), o: () => ({}),
      hud: t => chuva(t, 1 + 0.5 * vai(A.abafando, A.sons, t), 0.2, 0.5), labels: [[A.belo, 'BELO HORIZONTE']] },
    // 5 — lá fora, o carro parado no barranco
    { id: 'carro', t0: T5, set: 'barranco', dis: 0.55, cam: t => camKeys([[T5, 560, 980, 1.02], [A.carro, 500, 940, 1.2], [A.barranco, 470, 940, 1.3], [T6 + 0.4, 460, 935, 1.34]], t), o: () => ({ alarme: 0 }), hud: t => chuva(t, 1.1) },
    // 6 — o alarme dispara com a água
    { id: 'alarme', t0: T6, set: 'barranco', dis: 0, cam: t => camKeys([[T6, 250, 930, 2.3], [A.alarme, 300, 930, 2.15], [A.agua, 440, 880, 1.45], [T7 + 0.4, 450, 870, 1.35]], t), o: t => ({ alarme: t >= A.disparar - 0.1 ? 1 : 0 }), hud: t => chuva(t, 1.1) },
    // 7 — centenas descem a rua atrás do barulho
    { id: 'descem', t0: T7, set: 'ladeira', dis: 0.45, cam: t => camKeys([[T7, 540, 800, 1.55], [A.repetidores, 540, 890, 1.35], [A.barulho, 540, 1010, 1.06], [T8 + 0.4, 540, 1040, 1.02]], t), o: t => ({ k: vai(T7, T8 + 0.4, t) }), hud: t => chuva(t, 0.85), labels: [] },
    // 8 — empurram uns aos outros contra o muro
    { id: 'muro', t0: T8, set: 'muroFora', dis: 0.45, cam: t => camKeys([[T8, 420, 1080, 1.5], [A.contra, 540, 1010, 1.18], [A.muro, 560, 920, 1.1], [T9 + 0.4, 560, 900, 1.16]], t), o: t => ({ forca: vai(T8, A.muro, t) }), hud: t => chuva(t, 0.9) },
    // 9 — o muro de trás, perto do lavador
    { id: 'tras', t0: T9, set: 'muroDentro', dis: 0.6, cam: t => camKeys([[T9, 640, 1000, 1.05], [A.tras, 560, 990, 1.1], [A.lavador, 250, 940, 1.55], [T10 + 0.4, 330, 940, 1.45]], t), o: t => ({ racha: 0.12 * vai(A.lavador, T10, t) }), hud: t => chuva(t, 0.8) },
    // 10 — feito nos anos setenta: a placa e as rachaduras
    { id: 'setenta', t0: T10, set: 'muroDentro', dis: 0.45, cam: t => camKeys([[T10, 690, 850, 2.0], [A.setenta, 682, 850, 2.35], [T12, 575, 930, 1.3]], t), o: t => ({ placa: true, racha: 0.12 + 0.88 * vai(A.anos - 0.2, T12 - 0.05, t) }), hud: t => chuva(t, 0.8) },
    // 12 — cede inteiro (corte seco)
    { id: 'cede', t0: T12, set: 'muroDentro', dis: 0, cam: t => { const c = camKeys([[T12, 550, 960, 1.3], [A.cedeu + 0.1, 540, 1130, 1.04], [T13 + 0.3, 545, 1140, 1.1]], t), k = t > A.cedeu - 0.05 ? Math.exp(-(t - A.cedeu) * 3.2) : 0; return { ...c, x: c.x + Math.sin(t * 47) * 26 * k, y: c.y + Math.cos(t * 39) * 30 * k }; }, o: t => ({ racha: 1, queda: clamp((t - A.cedeu + 0.08) / 0.75) }), hud: t => chuva(t, 0.8) },
    // 13 — a pergunta
    { id: 'pergunta', t0: T13, set: 'onibus', dis: 0.4, still: true, cam: t => camKeys([[T13, 705, 1215, 1.42], [A.onibus, 728, 1250, 1.56], [A.end + 0.9, 738, 1262, 1.62]], t),
      o: t => ({ moving: false, lights: 0.4, flicker: false, noPoles: true, catraca: false, led: 'ÚLTIMA LINHA', bento: { light: { dir: [-0.6, -0.6], rim: '#cfe0ff', rimW: 9 }, pose: P('idle', t, 0, { uaL: 30, faL: -60, uaR: -30, faR: 60, head: 2 * Math.sin((t - T13) * 2) }), face: { look: [0, 0], turn: lerp(0.3, 0, vai(T13, A.pergunta + 0.3, t)), brow: 'worry', wide: 0.2, mouth: speaking(t), blink: blinkAt(t) } },
        pax: { zelia: { hide: true }, kaua: { hide: true }, nina: { hide: true }, marta: { hide: true } } }), over: t => chuvaJanelas(t) },
  ];
  EP.thumb = { shot: 'alarme', t: (2 * Math.floor(A.alarme * 2.2) + 1.5) / 4.4, cam: { x: 440, y: 900, z: 1.5, r: 0 }, o: () => ({ alarme: 1, chuva: 1.2 }), l1: 'UM ALARME', l2: 'NA CHUVA' };
}
