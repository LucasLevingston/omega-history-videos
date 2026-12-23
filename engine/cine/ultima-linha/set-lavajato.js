// set-lavajato.js — LAVA-JATO JATO BOM e arredores (eps. 07, 08 e começo do 09). Carregar depois de set-cidade.js (usa window.CID); PASTEL e PASSO têm reserva.
// Todas as opções têm padrão. Câmeras {x,y,z}. Nenhum cenário treme (shake). Zero blur. "vel", "giro" e "hora" (ruadia) aceitam número (fixo no plano) OU função
// t => valor, com t = tempo do EPISÓDIO: use função sempre que o valor mudar dentro do plano, senão pés e escovas saltam.
//
// SETS.lavajato   fachada, 1040 de costas entrando no túnel (sem o retrovisor direito).  o.k 0..1 (0 grande na frente · ~.65 cruza o portal · 1 lá dentro) · o.hora 0 madrugada · .5 nascer rosa · 1 dia
//                 aberto {540,960,1}  portal {540,900,1.4}
// SETS.tunel      dentro.  o.vista 'frente' (padrão) | 'lado' · o.giro voltas/s das escovas (0; ligado = 1) · o.agua 0..1 jatos, espuma, névoa · o.sol 0..1 (mancha de luz x 210 → 880, rosa → branca → laranja)
//                 o.luz 0..1 (.6) · o.fresta:false tira a faixa de sol · o.lampada:true · o.onibus:false · o.farol · o.lit · o.bento {pose,face}|false ao volante (some sozinho se estiver em gente)
//                 o.gente {id: {pose, face, x, y (CHÃO), s, light, prop, ...} | {}} · o.pastel true | {pose, face, x, y, s, lenco, ...}
//                 LUGARES chão (x,y,escala) e ROSTO: marta 128,1345,.56 → 128,877 · zelia 330,1455,.66 → 330,904 · bento 545,1375,.6 → 545,874 · nina 752,1455,.66 → 752,904 · kaua 945,1345,.56 → 945,877 · pastel 545,1500,.62 → 540,1328
//                 (em código: LAVAJATO.rostoTunel(id, x))  aberto {540,960,1}  três do meio {545,980,1.9}  escova vermelha e Zélia {250,1000,1.6}
// SETS.portaaco   porta de enrolar por dentro.  o.k 0 aberta → 1 fechada (cadeado aparece sozinho; o.cadeado força) · o.sombras 0..1 vultos e mãos · o.batida 0..1 tremor · o.dia 0..1 cor da luz de fora
//                 aberto {540,960,1}  cadeado {540,1380,2}
// SETS.inventario banco visto de cima.  o.itens 0..14, contínuo: o item i entra com mola enquanto itens vai de i a i+1 (≈ .35 s cada) · o.luz 0..1
//                 1–2 garrafas (218,560)(352,548) · 3–11 biscoitos em 3 fileiras: x 540/703/865, y 455/600/748 · 12 faca (268,868) · 13 caixa de som (330,1070) · 14 kit (762,1010)   [LAVAJATO.ITENS]
//                 aberto {540,830,1.1}  biscoitos {700,600,1.9}  faca e caixa {310,970,1.9}  kit {762,1010,2.2}
// SETS.fresta     rente ao chão, vão da porta em y 800–985.  o.k 0..1 altura/força do sol · o.vel (0,5 andando · 2 disparados) · o.n pés (9)
//                 aberto {540,960,1}  vão {540,980,1.1}
// SETS.cao        canto escuro.  o.facho 0..1 (0 escuro com olhos brilhando; entra pela esquerda; 1 parado no cachorro) · o.olhos:false · o.arranha:true (lata treme) · o.calor 0..1
//                 o.pastel false | {pose, face, x, y, s, flip, ...} (580,1490,1.35, 'em pe'); raspando a lata: {pose:'arranhando', x:450, flip:true}
//                 aberto {540,960,1}  Pastel {600,1130,1.5}  rosto ≈ (690,1050) [LAVAJATO.rostoCao(o.pastel)]
// SETS.ruadia     rua do bairro, ipê, moto caída, relógio de rua.  o.hora 0 dia · .5 pôr do sol · 1 noite · o.vel 0..1 (padrão segue a hora: 1 de dia → .06 à noite) · o.temp (31 → 14 com a hora) · o.n corredores (7)
//                 entardecer: o:t=>({hora: q=>clamp((q-T0)/4)})   aberto {540,960,1}  termômetro {934,700,2}
// SETS.radio      rádio AM + papel.  o.freq 0..1 ponteiro · o.voz 0..1 cone, ondas · o.nota 0..1 escreve 4 linhas (SETOR D-7 / S 20.3 · O 44.1 / TORRE 2 · ÁGUA / A CADA 10 MIN) · o.mao:false · o.on 0|1 · o.luz
//                 aberto {540,960,1}  rádio e papel {540,900,1.15}
// SETS.comando    painel INICIAR/SECAR/CERA/PARE.  o.k 0..0,5 o repetidor entra · 0,5 a mão encosta no INICIAR e acende LIGADO/LAVANDO (verde) · o.who (f1) · o.pose · o.face
//                 aberto {540,960,1}  rosto {430,800,1.6} (rosto ≈ 360,745)  botão INICIAR (586,812)
// SETS.represa    Rio Manso à noite, idealizada.  o.luz 0..1 e o.k 0..1 (0–.4 acende a torre) · o.sonho 0..1 moldura clara de imaginação
//                 aberto {540,960,1}  torre {430,800,1.6}
// window.LAVAJATO exporta: frente, traseira, lateral (1040 sem o retrovisor direito), escova, corredores, pastel, balde, esponja, mangueira, bolhas, espuma.
(() => {
  const { P, R, S, G, T, Q, clip, uid, DEFS: DEF0, glow, moon, who, fog, poca, papel, vulto, onibus } = window.CID;
  const LD = window.LAVAJATO = {};
  const rz = seed => { const q = rng(Math.imul(seed + 1, 2654435761) >>> 0); q(); q(); return q; };   // sementes vizinhas não se parecem
  // velocidade pode ser número (constante no plano) ou função t => valor; integ soma desde t = 0 para nada saltar
  const val = (v, t) => typeof v === 'function' ? v(t) : v;
  const integ = (v, t) => { if (typeof v !== 'function') return v * t; const h = 1 / 30, n = Math.floor(Math.max(0, t) / h); let a = 0; for (let i = 0; i < n; i++) a += v((i + 0.5) * h) * h; return a + v(t) * (t - n * h); };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lc = (a, b, k) => { a = hex(a); b = hex(b); k = clamp(k); return '#' + a.map((v, i) => Math.round(lerp(v, b[i], k)).toString(16).padStart(2, '0')).join(''); };
  const lc3 = (a, b, c, k) => k < 0.5 ? lc(a, b, k * 2) : lc(b, c, k * 2 - 1);
  const DEFS = DEF0 + `<defs><linearGradient id="lj_sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffd27a" stop-opacity=".12"/></linearGradient><linearGradient id="lj_piso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9b8"/><stop offset=".35" stop-color="#ffb85a" stop-opacity=".6"/><stop offset="1" stop-color="#ff8a4a" stop-opacity="0"/></linearGradient><linearGradient id="lj_esc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060a12" stop-opacity=".85"/><stop offset=".4" stop-color="#060a12" stop-opacity=".1"/><stop offset="1" stop-color="#060a12" stop-opacity=".5"/></linearGradient><linearGradient id="lj_cil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#05060c" stop-opacity=".62"/><stop offset=".3" stop-color="#fff" stop-opacity=".14"/><stop offset=".55" stop-color="#05060c" stop-opacity=".05"/><stop offset="1" stop-color="#05060c" stop-opacity=".68"/></linearGradient></defs>`;
  const grad = (y0, y1, cols) => { const id = uid(); return [id, `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}">${cols.map((c, i) => `<stop offset="${Q(i / (cols.length - 1) * 100) / 100}" stop-color="${c}"/>`).join('')}</linearGradient>`]; };
  const mult = (col, op) => op <= 0.01 ? '' : `<rect x="-3000" y="-3000" width="7000" height="8000" fill="${col}" opacity="${Q(op * 100) / 100}" style="mix-blend-mode:multiply"/>`;
  const scr = 'style="mix-blend-mode:screen"';
  const nuvem = (x, y, s, col, op = 1) => G(x, y, s, `<path d="M-190,30 Q-230,-10 -170,-34 Q-150,-90 -80,-70 Q-30,-130 40,-84 Q110,-110 130,-46 Q210,-40 190,20 Q180,34 150,34 H-160 Z" fill="${col}" opacity="${op}"/>`);
  const pneus = (x, y, s, n) => G(x, y, s, [...Array(n)].map((_, i) => `<ellipse cx="${(i % 2) * 8}" cy="${-24 - i * 42}" rx="80" ry="32" fill="#1f222a" stroke="${INK}" stroke-width="6"/>` + S(`M${-62 + (i % 2) * 8},${-20 - i * 42} q62,28 126,0`, '#444a57', 5)).join('') + `<ellipse cx="0" cy="${-34 - (n - 1) * 42}" rx="38" ry="13" fill="#0a0b10"/>`);
  const balde = (x, y, s, col, o = {}) => G(x, y, s, `<ellipse cy="2" rx="66" ry="12" fill="#000" opacity=".4"/>` + S('M-58,-104 Q0,-190 58,-104', '#8a92a0', 6) + obj('M-62,-104 L-46,-6 Q0,10 46,-6 L62,-104 Z', col, lc(col, '#0a0a18', 0.4), 14) + `<ellipse cy="-104" rx="62" ry="17" fill="${o.agua ? '#9fd8ee' : '#1c222e'}" stroke="${INK}" stroke-width="6"/>` + (o.espuma ? `<g fill="#f4fbff" stroke="${INK}" stroke-width="4"><circle cx="-30" cy="-112" r="18"/><circle cx="30" cy="-114" r="20"/><circle cx="0" cy="-122" r="24"/></g>` : '') + (o.pano ? P('M10,-116 Q40,-126 66,-104 L70,-40 L54,-52 L40,-34 L26,-54 Z', o.pano, 5) : '') + S('M-44,-80 L-34,-26', '#fff', 6, 'opacity=".35"'));
  const esponja = (x, y, s, r, col) => G(x, y, s, obj(rect(-46, -24, 92, 48, 12), col, lc(col, '#3a1a08', 0.4), 8) + `<g fill="${lc(col, '#3a1a08', 0.55)}"><circle cx="-24" cy="-6" r="5"/><circle cx="2" cy="6" r="6"/><circle cx="22" cy="-8" r="4"/><circle cx="-8" cy="-12" r="3"/><circle cx="30" cy="8" r="4"/></g>`, r);
  const bolhas = (t, x, y, w, h, n, seed, op = 0.9) => { const r = rz(seed); let s = ''; for (let i = 0; i < n; i++) { const p = (r() + t * (0.08 + r() * 0.14)) % 1, bx = x + r() * w + Math.sin(t * 1.4 + i) * 16, rr = 6 + r() * 17; s += `<circle cx="${Q(bx)}" cy="${Q(y - p * h)}" r="${Q(rr)}" fill="#dff6ff" fill-opacity=".16" stroke="#e8fbff" stroke-width="3" opacity="${Q(op * Math.sin(p * Math.PI) * 100) / 100}"/><circle cx="${Q(bx - rr * 0.35)}" cy="${Q(y - p * h - rr * 0.35)}" r="${Q(rr * 0.2)}" fill="#fff" opacity="${Q(op * Math.sin(p * Math.PI) * 100) / 100}"/>`; } return s; };
  const espuma = (t, pts, seed, col = '#f3fbff') => { const r = rz(seed); let a = '', b = ''; for (const [x, y, w] of pts) for (let i = 0; i < 5; i++) { const cx = x + (i - 2) * w * 0.24, rr = w * (0.14 + r() * 0.1) * (1 + 0.05 * Math.sin(t * 2 + i + x)), cy = y - Math.sin((i + 0.5) / 5 * Math.PI) * w * 0.1; a += `<circle cx="${Q(cx)}" cy="${Q(cy)}" r="${Q(rr + 5)}"/>`; b += `<circle cx="${Q(cx)}" cy="${Q(cy)}" r="${Q(rr)}"/>`; } return `<g fill="${INK}">${a}</g><g fill="${col}">${b}</g>`; };

  // ---------- corrida dos repetidores: ph = fase (rad), v = 0 arrastado … 1 disparado (sempre para +x; use flip para o outro lado) ----------
  function corrida(ph, v = 1) {
    const a = lerp(12, 44, v), s1 = Math.sin(ph), c1 = Math.cos(ph), T0 = lerp(5, 13, v), fl = lerp(16, 78, v);
    return { torso: T0, head: lerp(14, -4, v), uaL: a * s1 * 1.1 - 6, faL: -lerp(12, 88, v), uaR: -a * s1 * 1.1 - 6, faR: -lerp(12, 88, v),
      thL: -T0 - 6 - a * s1, shL: 8 + fl * Math.max(0, c1), thR: -T0 - 6 + a * s1, shR: 8 + fl * Math.max(0, -c1), drop: -lerp(2, 26, v) * Math.abs(Math.cos(ph)) };
  }
  const IDS = ['f1', 'f5', 'f3', 'f2', 'f6', 'f4'], ZF = ['z1', 'z2', 'z3', 'z4', 'z5', 'z6'];
  const rep = i => who(IDS[i % 6], ZF[i % 6]);
  // fila de corredores em laço; fase = tempo acumulado (já multiplicado pela velocidade)
  function corredores(t, vel, o) { let s = ''; const n = o.n, L = o.w, d = o.dir || 1, v = clamp(val(vel, t)), K = window.PASSO;
    const fase = K ? 0 : integ(vel, t);
    for (let i = 0; i < n; i++) { const r = rz(o.seed + i * 977), sc = o.s * (0.95 + r() * 0.1), f0 = r(), j = r();
      let pose = null, av = fase * 560, face = { mouth: lerp(0.3, 0.6, v), brow: 'angry' };
      if (K) { try { pose = K(t, vel, f0 + i * 0.37); av = pose.avanco; if (K.face) face = K.face(t, vel, f0 + i * 0.37) || face; } catch (e) { pose = null; } }
      if (!pose || !isFinite(av)) { pose = corrida(fase * 9 + f0 * 6.28, v); av = integ(vel, t) * 560; }
      const x = o.x0 + ((i / n * L + j * L / n * 0.5 + av * o.s * d) % L + L) % L; if (o.vis && (x < o.vis[0] || x > o.vis[1])) continue;
      s += drawChar({ who: rep(i + (o.off || 0)), pose, face: { ...face, turn: 0.7, look: [0.5, 0] }, frio: 1 - v, light: o.light, x: Q(x), y: Q(o.y - 415 * sc), scale: sc, flip: d < 0, t }); }
    return s; }

  // ---------- 1040 sem o retrovisor externo direito ----------
  const bracoTorto = S('M724,-236 q34,-8 40,14 l-10,20 l16,10', INK, 13) + S('M724,-236 q34,-8 40,14 l-10,20 l16,10', '#4a505c', 5);
  function lateral(t, x, y, s, o) { return onibus(t, x, y, s, o).replace(S('M724,-236 q58,-10 52,40', INK, 12) + R(762, -204, 28, 84, '#20242c', 5, 8), bracoTorto); }
  // de frente: largura 500, chão em y = 0, teto em -620. o: lit, farol, bento {pose, face}, molhado 0..1
  function frente(t, x, y, s, o = {}) {
    const lit = o.lit ?? 0.5, far = o.farol ?? 0, m = o.molhado || 0, id = who('bento', 'bento'); let b = `<ellipse cy="2" rx="300" ry="26" fill="#000" opacity=".5"/>`;
    b += R(-222, -70, 74, 76, '#15161b', 6, 14) + R(148, -70, 74, 76, '#15161b', 6, 14) + S('M-206,-14 h42 M-206,-2 h42 M164,-14 h42 M164,-2 h42', '#3a3d46', 4);
    b += obj('M-250,-560 Q-250,-620 -190,-620 H190 Q250,-620 250,-560 L262,-60 Q262,-36 236,-36 H-236 Q-262,-36 -262,-60 Z', '#e9ecef', '#a3abb5', 16);
    b += R(-176, -606, 352, 54, '#0d0e12', 5, 8) + T(0, -568, '1040 ÚLTIMA LINHA', 32, lit > 0.25 ? '#ffb02e' : '#6b5326');
    const vid = 'M-222,-530 Q0,-548 222,-530 L232,-262 Q0,-246 -232,-262 Z';
    let v = R(-260, -560, 520, 320, '#13212f', 0) + `<rect x="-260" y="-560" width="520" height="320" fill="#a8f0e2" opacity="${Q(lit * 45) / 100}"/>`;
    v += [-150, -70, 40, 120].map((q, i) => R(q - 26, -400 + (i % 2) * 14, 52, 90, '#1e4c8c', 4, 10)).join('') + S('M-110,-540 V-260 M0,-540 V-300', '#c9952f', 6, 'opacity=".7"');
    if (o.bento !== false) v += drawChar({ who: id, pose: (o.bento || {}).pose || { ...POSES.idle, uaL: 14, faL: -70, uaR: -14, faR: 70 }, face: (o.bento || {}).face || { look: [0, 0.1], blink: blinkAt(t), brow: 'worry' }, light: LFLUO, x: 118, y: -242, scale: 0.3, legs: false, t });
    v += S('M40,-250 Q118,-300 196,-250', '#14161c', 13) + P('M-200,-262 L-110,-540 H-50 L-140,-262 Z', '#dff1ff', 0, 'opacity=".1"') + P('M-40,-262 L50,-540 H74 L-16,-262 Z', '#dff1ff', 0, 'opacity=".1"');
    b += clip(vid, v) + P(vid, 'none', 8) + S('M0,-544 V-252', INK, 5);
    b += S(`M-30,-250 L${Q(-150 + Math.sin(t * 2.4) * 30 * (o.limpa || 0))},-352 M190,-250 L70,-340`, '#0e1015', 9);
    b += P('M-258,-214 H258 L260,-140 H-260 Z', '#2f6fd0', 6) + S('M-259,-128 H259', '#f2b33a', 10) + R(-70, -206, 140, 54, '#e9ecef', 4, 6) + T(0, -164, '1040', 44, '#23407a');
    b += R(-110, -116, 220, 44, '#22252d', 5, 8) + S('M-98,-104 H98 M-98,-94 H98 M-98,-84 H98', '#4a4f5c', 4) + R(-60, -66, 120, 28, '#d9dde2', 4, 4) + T(0, -44, 'ULT-1040', 20, '#20242c');
    for (const sx of [-1, 1]) b += R(sx * 188 - 46, -122, 92, 50, '#20242c', 5, 14) + `<circle cx="${sx * 170}" cy="-97" r="19" fill="${far > 0.2 ? '#fff6d0' : '#8f978f'}" stroke="${INK}" stroke-width="4"/><circle cx="${sx * 212}" cy="-97" r="13" fill="#d98a2a" stroke="${INK}" stroke-width="4"/>` + (far > 0.05 ? glow(sx * 170, -97, 210, 'am', far * 0.8) : '');
    // retrovisores: o direito do ônibus (à esquerda de quem olha) foi arrancado
    b += S('M-248,-520 q-34,-4 -44,20 l16,18 l-20,14', INK, 15) + S('M-248,-520 q-34,-4 -44,20 l16,18 l-20,14', '#5a606c', 6) + S('M-296,-468 l-10,12 M-296,-468 l-2,16', '#c23a2a', 4);
    b += S('M248,-520 q48,-10 50,30', INK, 13) + obj(rect(276, -494, 46, 104, 14), '#2a2e38', '#14161c', 8);
    if (m > 0.02) { const r = rz(5); let d = ''; for (let i = 0; i < 26; i++) { const px = -236 + r() * 472, p = (r() + t * (0.3 + r() * 0.5)) % 1; d += `M${Q(px)},${Q(-590 + p * 500)} v${Q(16 + r() * 40)}`; } b += S(d, '#cdeeff', 5, `opacity="${Q(m * 70) / 100}"`) + `<g opacity="${Q(m * 100) / 100}">` + espuma(t, [[-150, -612, 150], [40, -618, 170], [180, -606, 120], [-190, -206, 90], [200, -230, 100]], 9) + '</g>'; }
    return G(x, y, s, b);
  }
  // de trás: mesmas medidas
  function traseira(t, x, y, s, o = {}) {
    const lit = o.lit ?? 0.8, br = o.freio ?? 0.3; let b = `<ellipse cy="2" rx="300" ry="26" fill="#000" opacity=".45"/>`;
    b += R(-222, -70, 74, 76, '#15161b', 6, 14) + R(148, -70, 74, 76, '#15161b', 6, 14);
    b += S('M-246,-516 q-46,-10 -50,26', INK, 13) + obj(rect(-318, -492, 40, 96, 12), '#2a2e38', '#14161c', 8) + S('M246,-516 q34,-4 44,20 l-16,18 l20,14', INK, 15) + S('M246,-516 q34,-4 44,20 l-16,18 l20,14', '#5a606c', 6);
    b += obj('M-250,-560 Q-250,-620 -190,-620 H190 Q250,-620 250,-560 L262,-60 Q262,-36 236,-36 H-236 Q-262,-36 -262,-60 Z', '#e9ecef', '#a3abb5', 16);
    b += R(-90, -604, 180, 48, '#0d0e12', 5, 8) + T(0, -566, '1040', 38, '#ffb02e');
    const vid = 'M-196,-534 H196 Q210,-534 210,-520 V-368 Q210,-354 196,-354 H-196 Q-210,-354 -210,-368 V-520 Q-210,-534 -196,-534 Z';
    b += clip(vid, R(-220, -540, 440, 200, '#13212f', 0) + `<rect x="-220" y="-540" width="440" height="200" fill="#a8f0e2" opacity="${Q(lit * 65) / 100}"/>` + R(-220, -388, 440, 60, '#1e4c8c', 5) + `<g fill="#22364a"><circle cx="-100" cy="-440" r="30"/><path d="M-146,-350 Q-100,-420 -54,-350 Z"/><circle cx="70" cy="-432" r="26"/><path d="M30,-350 Q70,-410 110,-350 Z"/></g>` + S('M-30,-540 V-350 M30,-540 V-350', '#c9952f', 6) + P('M-190,-350 L-120,-540 H-70 L-140,-350 Z', '#fff', 0, 'opacity=".16"')) + P(vid, 'none', 8);
    b += P('M-255,-300 H255 L258,-222 H-258 Z', '#2f6fd0', 6) + S('M-257,-210 H257', '#f2b33a', 10) + T(-110, -248, 'BOM DIA', 26, '#dbe8ff') + T(120, -248, 'CENTRO', 26, '#dbe8ff');
    b += R(-150, -190, 300, 92, '#30343e', 5, 8) + S('M-136,-174 H136 M-136,-158 H136 M-136,-142 H136 M-136,-126 H136 M-136,-112 H136', '#4d5362', 5) + R(-60, -84, 120, 30, '#d9dde2', 4, 4) + T(0, -61, 'ULT-1040', 20, '#20242c') + P('M168,-196 l44,8 l-6,40 l-40,-10 Z', '#f2c230', 4) + T(190, -166, 'LAVE-ME', 9, '#1a1a20');
    for (const sx of [-1, 1]) b += R(sx * 220 - 20, -196, 40, 108, '#7a1c18', 5, 10) + R(sx * 220 - 13, -188, 26, 44, br > 0.4 ? '#ff5a3a' : '#c2342a', 3, 6) + R(sx * 220 - 13, -138, 26, 22, '#e0902f', 3, 5) + glow(sx * 220, -166, 150, 'rd', 0.35 + br * 0.5);
    b += S('M-240,-330 q50,24 90,4 t90,10 M90,-320 q60,20 140,-6 M-236,-90 q40,-18 70,0', '#7d7460', 7, 'opacity=".45"') + `<circle cx="-120" cy="-24" r="13" fill="#30343e" stroke="${INK}" stroke-width="4"/>` + [0, 1, 2].map(i => { const p = (t * 0.9 + i / 3) % 1; return `<circle cx="${Q(-130 - p * 60)}" cy="${Q(-20 - p * 30)}" r="${Q(10 + p * 34)}" fill="#aeb4c4" opacity="${Q((1 - p) * 38) / 100}"/>`; }).join('');
    return G(x, y, s, b);
  }

  // ---------- escova gigante em pé: (x, topo, base, raio, cor clara, cor escura, ang em graus) ----------
  function escova(x, y0, y1, r, cols, ang, seed = 1) {
    const a = ang * Math.PI / 180, n = Math.max(8, Math.round((y1 - y0) / (r * 0.27))), h = (y1 - y0) / n, rr = rz(seed), e = [];
    for (let i = 0; i <= n * 2; i++) e.push([rr() * 6.28, rr()]);
    const bor = (sx) => { const p = []; for (let i = 0; i <= n; i++) { const k = 0.93 + 0.1 * Math.sin(a * 2 + e[i][0] + i * 1.1) + e[i][1] * 0.05; p.push([x + sx * r * k, y0 + i * h]); if (i < n) p.push([x + sx * r * (k - 0.17), y0 + (i + 0.55) * h]); } return p; };
    const L = bor(-1), D = bor(1).reverse(), d = 'M' + L.concat(D).map(p => Q(p[0]) + ',' + Q(p[1])).join(' L') + ' Z';
    let s = R(x - r * 0.12, y0 - r * 0.7, r * 0.24, y1 - y0 + r * 1.1, '#8d95a2', 5) + R(x - r * 0.42, y1 + r * 0.02, r * 0.84, r * 0.22, '#3a404c', 5, 6) + R(x - r * 0.36, y0 - r * 0.5, r * 0.72, r * 0.36, '#f2b33a', 5, 8);
    // faixas em espiral: sobem com o giro
    let f = R(x - r * 1.2, y0 - 10, r * 2.4, y1 - y0 + 20, cols[0], 0); const pas = r * 1.25, off = ((a / 6.283 * pas) % pas + pas) % pas;
    for (let y = y0 - r * 2 - off + pas; y < y1 + r; y += pas) f += `<path d="M${Q(x - r * 1.2)},${Q(y + r)} Q${Q(x)},${Q(y + r * 0.95)} ${Q(x + r * 1.2)},${Q(y)} V${Q(y + pas * 0.46)} Q${Q(x)},${Q(y + r * 0.95 + pas * 0.46)} ${Q(x - r * 1.2)},${Q(y + r + pas * 0.46)} Z" fill="${cols[1]}"/>`;
    let c1 = '', c2 = ''; for (let i = 0; i < n * 5; i++) { const u = Math.sin(a + i * 2.4), z = Math.cos(a + i * 2.4); if (z < -0.1) continue; const px = x + u * r * 0.86, py = y0 + (i / (n * 5)) * (y1 - y0); const q = `M${Q(px - u * r * 0.2)},${Q(py - r * 0.06)} q${Q(u * r * 0.16)},${Q(r * 0.06)} ${Q(u * r * 0.26)},${Q(r * 0.2)}`; i % 2 ? c1 += q : c2 += q; }
    f += S(c1, cols[2], r * 0.045, 'opacity=".85"') + S(c2, INK, r * 0.035, 'opacity=".4"') + R(x - r * 1.2, y0 - 10, r * 2.4, y1 - y0 + 20, 'url(#lj_cil)', 0);
    return s + clip(d, f) + P(d, 'none', 6);
  }
  const AZ = ['#2a6fe0', '#1c47a0', '#8fc4ff'], VM = ['#e23b34', '#9a1f24', '#ff9a8a'];
  const mangueira = (x, y, s) => G(x, y, s, `<circle r="64" fill="none" stroke="${INK}" stroke-width="40"/><circle r="64" fill="none" stroke="#2f8f5a" stroke-width="28"/><circle r="64" fill="none" stroke="#5fc98a" stroke-width="5" stroke-dasharray="60 24"/><circle r="50" fill="none" stroke="${INK}" stroke-width="4"/>` + R(-16, -20, 32, 40, '#8d95a2', 5, 6) + S('M52,44 Q90,120 40,190 Q10,230 40,268', INK, 24) + S('M52,44 Q90,120 40,190 Q10,230 40,268', '#2f8f5a', 14) + P('M28,262 H54 L50,312 H34 Z', '#f2b33a', 5));

  // ---------- Pastel (pastel.js); cachorro de reserva se ainda não existir ----------
  function dogReserva(t, x, y, s, o = {}) {
    const C = ['#d9964e', '#a4652c'], L = o.light || LSOD, ab = Math.sin(t * 13) * 24, off = Math.abs(Math.sin(t * 4)) * 4; let b = `<ellipse cy="0" rx="150" ry="18" fill="#000" opacity=".4"/>`;
    b += `<g transform="translate(92,-70) rotate(${Q(ab)})">` + part('M-14,6 Q30,-20 34,-86 Q60,-110 66,-78 Q66,0 6,34 Z', C, L, ab, 10) + '</g>';
    b += part('M-66,-6 Q-90,-150 -30,-220 Q50,-240 90,-120 Q120,-40 98,-4 Z', C, L, 0, 18, `<path d="M-46,0 Q-60,-130 -14,-186 Q30,-150 20,0 Z" fill="#f3dcb4"/>`) + part('M40,-6 Q30,-90 88,-90 Q130,-60 120,-6 Z', C, L, 0, 12) + part('M20,-22 h88 q22,2 20,22 h-108 Z', ['#f3dcb4', '#c9a878'], L, 0, 6);
    for (const q of [-52, -6]) b += part(`M${q},-120 h34 l4,100 q12,4 10,20 h-52 q-4,-16 4,-20 Z`, C, L, 0, 8, R(q - 12, -30, 70, 40, '#f3dcb4', 0));
    b += `<g transform="translate(-14,${Q(-206 - off)}) rotate(${Q(Math.sin(t * 1.7) * 6)})">` + part('M-66,-70 Q-128,-90 -116,-10 Q-100,24 -74,-14 Z', [C[1], '#7a4a20'], L, 0, 8) + part('M66,-70 Q104,-140 128,-92 Q124,-40 78,-24 Z', [C[1], '#7a4a20'], L, 0, 8) + part('M-82,-40 Q-84,-116 0,-118 Q84,-116 82,-40 Q74,38 0,42 Q-74,38 -82,-40 Z', C, L, 0, 14, `<path d="M-12,-118 H12 Q8,-60 40,-20 Q50,40 0,46 Q-50,40 -40,-20 Q-8,-60 -12,-118 Z" fill="#f3dcb4"/>`);
    for (const sx of [-1, 1]) b += `<ellipse cx="${sx * 40}" cy="-44" rx="17" ry="${Q(19 * (1 - 0.9 * blinkAt(t, 0.4)))}" fill="#2a1810" stroke="${INK}" stroke-width="4"/><circle cx="${sx * 40 + 6}" cy="-51" r="6" fill="#fff"/>` + S(`M${sx * 28},-76 q${sx * 14},-10 ${sx * 28},0`, C[1], 6);
    b += P('M-20,-18 Q0,-30 20,-18 Q16,4 0,6 Q-16,4 -20,-18 Z', '#1a1214', 4) + S('M0,6 V14 M-26,12 Q-12,26 0,14 Q12,26 26,12', INK, 5) + P('M-9,20 Q0,16 9,20 L8,42 Q0,52 -8,42 Z', '#ff8a94', 4) + '</g>';
    if (o.lenco) b += P('M-62,-176 Q0,-140 56,-176 L40,-150 L-4,-100 L-50,-150 Z', '#3f7fd8', 5);
    return G(x, y, s, b);
  }
  function pastel(t, x, y, s, o = {}) {
    const K = window.PASTEL;
    try { if (K) { const f = typeof K === 'function' ? K : K.draw; const r = f && f.call(K, { pose: 'em pe', rabo: 1.4, light: LSOD, ...o, x, y, scale: s, t }); if (typeof r === 'string' && r && !/NaN|undefined/.test(r)) return r; } } catch (e) { /* usa a reserva */ }
    return dogReserva(t, x, y, s, o);
  }

  // =====================================================================
  // LAVAJATO — fachada ao amanhecer, ônibus de costas entrando no túnel
  // =====================================================================
  function lavajato(t, c, o = {}) {
    const k = clamp(o.k ?? 0.3), h = clamp(o.hora ?? 0.5), noite = 1 - sstep(0.1, 0.8, h); let s = DEFS;
    const [g, gd] = grad(-300, 1050, [lc3('#0b1236', '#3f4f96', '#5aa6e6', h), lc3('#1d2a5c', '#a3639c', '#9fd2f2', h), lc3('#3a3560', '#ff9a72', '#ffe2b0', h)]);
    s += gd + par(c, 0.2, `<rect x="-2200" y="-1400" width="5600" height="3000" fill="url(#${g})"/>` + (noite > 0.05 ? `<g opacity="${Q(noite * 100) / 100}">` + [...Array(36)].map((_, i) => { const r = rz(i * 31 + 5); return `<circle cx="${Q(-600 + r() * 2300)}" cy="${Q(-300 + r() * 800)}" r="${Q(1.5 + r() * 2.4)}" fill="#e6eeff"/>`; }).join('') + '</g>' : '') + glow(860, lerp(1000, 560, h), 620, 'fi', 0.25 + 0.6 * sstep(0.1, 0.5, h)) + (h > 0.45 ? `<circle cx="860" cy="${Q(lerp(1180, 640, (h - 0.45) / 0.55))}" r="66" fill="#fff3cf"/>` : ''));
    s += par(c, 0.26, [[-200, 330, 1.5], [520, 210, 1.1], [1080, 420, 1.7], [240, 520, 1]].map(([x, y, q], i) => nuvem(x + t * (5 + i), y, q, lc3('#26305e', '#e58aa0', '#ffffff', h), 0.75)).join(''));
    s += par(c, 0.35, P('M-1800,1200 V830 L-1200,700 L-700,790 L-200,640 L160,740 L560,600 L900,720 L1350,590 L1900,740 L2600,680 V1200 Z', lc3('#141b3a', '#4b3f72', '#5f8f9c', h), 5));
    // casario do morro
    { const r = rz(44); let m = ''; for (let i = 0; i < 40; i++) { const x = -700 + i * 62 + r() * 20, y = 1000 - r() * 170, w = 58 + r() * 26, hh = 60 + r() * 50, cc = ['#c96f4e', '#d9b36a', '#7aa6b8', '#c98a9a', '#a8b07a'][Math.floor(r() * 5)]; m += R(x, y - hh, w, 400, lc(lc('#1c2444', cc, 0.25 + 0.65 * sstep(0.1, 0.8, h)), '#1c2444', 0.15), 4) + P(`M${Q(x - 5)},${Q(y - hh)} h${Q(w + 10)} l-8,-14 h${Q(-w + 6)} Z`, lc('#1a1d34', '#8a4a34', h), 3) + R(x + 12, y - hh + 18, 16, 18, r() > 0.4 + h * 0.5 ? '#ffd36b' : '#232c48', 3); } s += par(c, 0.5, m); }
    // poste e fios
    s += par(c, 0.8, R(-86, 300, 26, 1000, lc('#1a1d28', '#5a5a5e', h), 5) + R(-170, 350, 200, 18, '#3a3430', 5) + S('M-160,350 Q400,480 1300,330 M20,350 Q500,470 1300,360 M-160,350 H-900', lc('#0c0f1c', '#2a2c38', h), 4) + R(-60, 400, 60, 90, '#6a707c', 5, 8) + G(330, 432, 0.7, P('M0,-60 L44,0 L0,60 L-44,0 Z', '#e23b34', 5) + S('M0,-60 V60 M-44,0 H44', INK, 3) + S(`M0,60 q${Q(20 * Math.sin(t * 2))},40 0,80 t0,60`, '#f2c230', 6), 24));
    // ---- prédio
    const cx = 540, pr = lc('#4a5a86', '#e6d6b4', sstep(0, 0.9, h)), pr2 = lc('#2f3b60', '#b39f7a', sstep(0, 0.9, h));
    s += R(-900, 1196, 2900, 1600, lc('#20263c', '#6a6a74', h), 0) + S('M-900,1196 H2000', INK, 6);
    s += obj('M-130,560 H1210 V1200 H-130 Z', pr, pr2, 14) + P('M-130,560 H1210 V604 H-130 Z', lc('#23407a', '#2f6fd0', h), 6) + P('M-130,1090 H1210 V1200 H-130 Z', lc('#23407a', '#2f6fd0', h), 6);
    s += S('M-110,700 q30,20 20,60 l20,30 M1150,640 q-20,60 10,90 M-60,1060 h60 M1080,1050 h70 M960,1070 h50', INK, 3, 'opacity=".35"') + S('M-120,612 v70 M-60,612 v40 M1080,612 v90 M1170,612 v50', '#1a2438', 10, 'opacity=".16"');
    // boca do túnel
    const bx0 = 214, bx1 = 866, by = 660;
    const dentro = (() => { let q = R(bx0, by, bx1 - bx0, 540, '#0b1220', 0); const p = (X, Y, Z) => [Q(540 + X * 1000 / Z), Q(930 + Y * 1000 / Z)], qd = (...a) => 'M' + a.map(v => v.join(',')).join(' L') + ' Z';
      q += P(qd(p(-1.6, -1.5, 4.8), p(-1.6, -1.5, 14), p(-1.6, 1.3, 14), p(-1.6, 1.3, 4.8)), '#1d3f55', 4) + P(qd(p(1.6, -1.5, 4.8), p(1.6, -1.5, 14), p(1.6, 1.3, 14), p(1.6, 1.3, 4.8)), '#1a384c', 4) + P(qd(p(-1.6, 1.3, 4.6), p(1.6, 1.3, 4.6), p(1.6, 1.3, 14), p(-1.6, 1.3, 14)), '#16222e', 4);
      q += S([5.4, 6.2, 7.4, 9, 11].map(Z => `M${p(-1.6, -1.5, Z)} L${p(-1.6, 1.3, Z)} M${p(1.6, -1.5, Z)} L${p(1.6, 1.3, Z)}`).join(' ') + [-0.8, 0, 0.7].map(Y => `M${p(-1.6, Y, 4.8)} L${p(-1.6, Y, 14)} M${p(1.6, Y, 4.8)} L${p(1.6, Y, 14)}`).join(' '), '#2f6076', 3);
      q += R(460, 850, 160, 170, '#2a3444', 4) + S('M460,870 H620 M460,895 H620 M460,920 H620 M460,945 H620 M460,970 H620', '#1a212e', 4);
      q += escova(380, 770, 1090, 52, VM, t * 0, 3) + escova(700, 770, 1090, 52, AZ, 40, 4) + [5.2, 6.6].map(Z => { const [a, b] = p(-0.7, -1.44, Z), [d] = p(0.7, -1.44, Z); return R(a, b, d - a, 10, '#dffaf4', 3, 4) + glow((a + d) / 2, b + 20, 180, 'wh', 0.35, 70); }).join(''); return q; })();
    const sc = lerp(1.32, 0.62, sstep(0, 1, k)), byy = lerp(1640, 1165, sstep(0, 1, k)), sh = Math.sin(t * 12) * 1.6 * (k < 1 ? 1 : 0.3), bus = traseira(t, 540, byy + sh, sc, { freio: k > 0.8 ? 1 : 0.2, lit: 0.8 });
    const dn = byy < 1205; s += clip(rect(bx0, by, bx1 - bx0, 540), dentro + (dn ? bus + `<rect x="${bx0}" y="${by}" width="${bx1 - bx0}" height="540" fill="#060a14" opacity="${Q(clamp((1205 - byy) / 40) * 38) / 100}"/>` : ''));
    s += `<path d="M${bx0 - 34},1200 V${by - 34} H${bx1 + 34} V1200" fill="none" stroke="${INK}" stroke-width="50"/><path d="M${bx0 - 34},1200 V${by - 34} H${bx1 + 34} V1200" fill="none" stroke="#f2b33a" stroke-width="38"/><path d="M${bx0 - 34},1200 V${by - 34} H${bx1 + 34} V1200" fill="none" stroke="#1a1a20" stroke-width="38" stroke-dasharray="34 34"/>`;
    s += R(bx0 - 4, by - 8, bx1 - bx0 + 8, 58, '#7d8694', 6) + S([0, 1, 2].map(i => `M${bx0},${by + 8 + i * 16} H${bx1}`).join(' '), '#515a69', 4) + R(470, by + 38, 140, 18, '#3a404c', 4, 4);
    { let q = ''; for (let i = 0; i < 15; i++) { const x = bx0 + 24 + i * 43, w = Math.sin(t * 1.6 + i * 0.7) * 7; if (Math.abs(x - 540) < 250 * sc + 20 && k > 0.45 && k < 0.99 && i > 2 && i < 12) continue; q += P(`M${x - 17},${by + 50} h34 L${Q(x + 15 + w)},${by + 150 + (i % 3) * 14} h-30 Z`, i % 2 ? '#e23b34' : '#2a6fe0', 4); } s += q; }
    // letreiro no telhado
    const on = 0.5 + 0.5 * noite, fk = Math.sin(t * 23) * Math.sin(t * 3.1) > 0.75 ? 0.45 : 1;
    s += S('M180,560 V420 M900,560 V420 M360,560 V420 M720,560 V420', INK, 16) + S('M180,560 V420 M900,560 V420 M360,560 V420 M720,560 V420', '#7a8292', 7);
    s += G(540, 380, 1, `<g transform="rotate(-1.5)">` + obj('M-470,-150 Q-470,-180 -440,-180 H440 Q470,-180 470,-150 V130 Q470,160 440,160 H-440 Q-470,160 -470,130 Z', '#1f5fc4', '#123a80', 14) + `<path d="M-448,-158 H448 V138 H-448 Z" fill="none" stroke="#f2c230" stroke-width="8"/>` + `<text y="-46" text-anchor="middle" font-family="M9" font-size="112" fill="#fff" stroke="${INK}" stroke-width="12" paint-order="stroke" letter-spacing="4">LAVA-JATO</text><g opacity="${fk}"><text x="30" y="96" text-anchor="middle" font-family="M9" font-size="118" fill="#ffd02e" stroke="${INK}" stroke-width="14" paint-order="stroke" letter-spacing="6">JATO BOM</text></g>` + G(-396, 52, 1, P('M0,-60 C24,-22 40,-2 40,24 A40,40 0 0 1 -40,24 C-40,-2 -24,-22 0,-60 Z', '#8fdcff', 6) + S('M-18,26 q2,18 18,20', '#fff', 7)) + [...Array(19)].map((_, i) => { const u = (Math.floor(t * 5) + i) % 3 === 0 ? 1 : 0.35; return `<circle cx="${-432 + i * 48}" cy="-164" r="8" fill="#ffe9a0" opacity="${u}"/><circle cx="${-432 + i * 48}" cy="146" r="8" fill="#ffe9a0" opacity="${u}"/>`; }).join('') + '</g>') + glow(540, 380, 720, 'am', 0.34 * on * fk, 330);
    // tabela de preços
    s += G(92, 850, 0.77, `<g transform="rotate(-2)">` + obj(rect(-112, -170, 224, 330, 10), '#f4ecd6', '#c9bd9c', 10) + R(-112, -170, 224, 54, '#c0303a', 5, 8) + T(0, -132, 'PREÇOS', 36, '#fff') + [['MOTO', '15'], ['CARRO', '35'], ['VAN', '60'], ['ÔNIBUS', '120'], ['CERA', '+20']].map(([a, b], i) => `<text x="-98" y="${-80 + i * 46}" font-family="M9" font-size="28" fill="#22304a">${a}</text><text x="98" y="${-80 + i * 46}" text-anchor="end" font-family="M9" font-size="30" fill="#c0303a">${b}</text>` + S(`M-98,${-68 + i * 46} H98`, '#b0a27c', 3, 'stroke-dasharray="4 7"')).join('') + T(0, 146, 'FIADO SÓ AMANHÃ', 19, '#22304a') + '</g>');
    s += G(988, 862, 0.9, R(-70, -110, 140, 180, '#fff4dc', 5, 8) + T(0, -66, 'ABRIMOS', 24, '#1f5fc4') + T(0, -26, '7H', 46, '#c0303a') + T(0, 8, 'SEG A SÁB', 20, '#22304a') + T(0, 46, 'TOCA O SINO', 17, '#22304a')) + mangueira(1022, 1016, 0.56);
    // varal de panos
    s += S('M-140,1010 Q50,1040 178,1000', '#e9e4dc', 4) + [[-20, '#e23b34'], [48, '#f2c230'], [116, '#4fc08a']].map(([x, cc], i) => { const w = Math.sin(t * 1.8 + i) * 9, y = 1020 - i * 4; return P(`M${x - 24},${y} h50 L${Q(x + 24 + w)},${y + 76} L${Q(x - 26 + w)},${y + 70} Z`, cc, 5) + R(x - 20, y - 12, 8, 22, '#d9b36a', 3) + R(x + 14, y - 12, 8, 22, '#d9b36a', 3); }).join('');
    s += S('M902,664 Q1040,700 1210,656', '#e9e4dc', 4) + [[956, '#2a6fe0'], [1040, '#f4f0e8'], [1130, '#ff8a4a']].map(([x, cc], i) => { const w = Math.sin(t * 1.7 + i + 2) * 9, y = 674; return P(`M${x - 26},${y} h52 L${Q(x + 26 + w)},${y + 60} L${Q(x - 26 + w)},${y + 66} Z`, cc, 5); }).join('');
    // chão molhado, faixa, trilhos
    const refl = lc3('#3a5a9a', '#ff9f86', '#bfe4f6', h);
    s += P('M300,1200 L180,1920 H252 L352,1200 Z M780,1200 L900,1920 H828 L728,1200 Z', '#4a5060', 5) + S('M326,1200 L216,1920 M754,1200 L864,1920', '#8d95a6', 5) + poca(160, 1400, 210, 34, R(0, 1366, 340, 80, refl, 0, 0, 'opacity=".6"')) + poca(880, 1530, 240, 40, R(620, 1480, 520, 100, refl, 0, 0, 'opacity=".6"') + R(840, 1480, 40, 100, '#ffd02e', 0, 0, 'opacity=".5"')) + poca(420, 1730, 260, 40, R(150, 1680, 540, 100, refl, 0, 0, 'opacity=".55"')) + S('M-300,1300 H190 M900,1300 H1400 M60,1600 l120,16 M960,1700 l80,-20', lc('#141828', '#4a4a54', h), 4, 'opacity=".7"');
    s += pneus(-10, 1310, 1.02, 4) + pneus(1080, 1320, 1, 3) + balde(150, 1322, 0.95, '#e23b34', { espuma: 1, pano: '#f2c230' }) + balde(946, 1336, 0.86, '#2f9fd8', { agua: 1 }) + esponja(222, 1330, 0.7, -8, '#f2c230');
    s += G(1010, 1190, 0.95, S('M0,130 L-22,-250', INK, 17) + S('M0,130 L-22,-250', '#b07a3a', 9) + P('M-40,118 H44 V146 H-40 Z', '#2f8f5a', 5));
    if (!dn) s += bus;
    s += mult(lc3('#5a68a8', '#ffc4b0', '#ffffff', h), 0.55 * (1 - h) + 0.1);
    s += bolhas(t, 120, 1500, 840, 620, 12, 8, 0.8);
    // primeiro plano: capim e mureta com pintura
    s += par(c, 1.3, P('M-700,1880 H1800 V2500 H-700 Z', lc('#0c101e', '#3a3040', h), 6) + S([...Array(26)].map((_, i) => `M${-240 + i * 62},1890 q${Q(Math.sin(t * 1.5 + i) * 10 - 8)},-40 ${Q(Math.sin(t * 1.5 + i) * 16 - (i % 2 ? 18 : -14))},-${70 + (i * 37) % 60}`).join(' '), lc('#0e1a20', '#3f6a3a', h), 11));
    return s;
  }

  // =====================================================================
  // TUNEL — dentro do lava-jato
  // =====================================================================
  const TP = { marta: [128, 1345, 0.56], zelia: [330, 1455, 0.66], bento: [545, 1375, 0.6], nina: [752, 1455, 0.66], kaua: [945, 1345, 0.56], pastel: [545, 1500, 0.62] };
  LD.TUNEL = TP; LD.rostoTunel = (id, x) => { const p = TP[id] || TP.bento; return { x: x ?? p[0], y: Math.round(p[1] - 835 * p[2]) }; };
  function pessoas(t, gente, luz, solx) {
    let a = Object.entries(gente || {}).filter(([, g]) => g && g !== false).map(([id, g]) => { const p = TP[id] || [540, 1375, 0.6]; g = g === true ? {} : g; return { id, g, x: g.x ?? p[0], y: g.y ?? p[1], s: g.s ?? p[2] }; }).sort((p, q) => p.y - q.y), s = '';
    for (const { id, g, x, y, s: k } of a) { const i = a.findIndex(q => q.id === id), lt = g.light || { dir: [x < solx ? 0.75 : -0.75, -0.6], rim: lc('#6fa8c8', '#ffd894', 0.35 + 0.65 * luz), rimW: 8 };
      if (id === 'pastel') { s += pastel(t, x, y, k, { pose: 'sentado', ...g, light: lt }); continue; }
      const { x: _x, y: _y, s: _s, pose, face, light, svg, ...resto } = g;
      s += drawChar({ legs: true, ...resto, who: who(g.who || id, 'bento'), pose: pose || { ...POSES.idle, head: Math.sin(t * 1.1 + i) * 2 }, face: { blink: blinkAt(t, i * 0.6), brow: 'worry', ...(face || {}) }, light: lt, x, y: Q(y - 415 * k + Math.sin(t * 2 + i) * 1.5), scale: k, t }); }
    return s;
  }
  function tunel(t, c, o = {}) {
    const luz = clamp(o.luz ?? 0.6), ag = clamp(o.agua ?? 0), sol = clamp(o.sol ?? 0.4), ang = o.ang ?? integ(o.giro ?? 0, t) * 360, gi = val(o.giro ?? 0, t), lado = o.vista === 'lado'; let s = DEFS;
    const cSol = lc3('#ffb08a', '#fff0c0', '#ff9a4a', sol), solx = lerp(210, 880, sol);
    const p = (X, Y, Z) => [Q(540 + X * 1100 / Z), Q(820 + Y * 1100 / Z)], qd = (...a) => 'M' + a.map(v => v.join(',')).join(' L') + ' Z';
    const az1 = '#3c7f92', az2 = '#2c6478', ch = '#26343f';
    if (!lado) {
      const Z0 = 1.7, Z1 = 15, X = 2.75, F = 1.6, C = -2.5;
      s += R(-900, -900, 2900, 3800, '#101a24', 0);
      s += P(qd(p(-X, C, Z0), p(-X, C, Z1), p(-X, F, Z1), p(-X, F, Z0)), az1, 5) + P(qd(p(X, C, Z0), p(X, C, Z1), p(X, F, Z1), p(X, F, Z0)), az2, 5) + P(qd(p(-X, C, Z0), p(X, C, Z0), p(X, C, Z1), p(-X, C, Z1)), '#1a2733', 5) + P(qd(p(-X, F, 1.2), p(X, F, 1.2), p(X, F, Z1), p(-X, F, Z1)), ch, 5);
      for (const sx of [-1, 1]) { s += P(qd(p(sx * X, 0.55, Z0), p(sx * X, 0.55, Z1), p(sx * X, 0.85, Z1), p(sx * X, 0.85, Z0)), '#c0392f', 4) + P(qd(p(sx * X, 0.85, Z0), p(sx * X, 0.85, Z1), p(sx * X, F, Z1), p(sx * X, F, Z0)), '#c9dce0', 4);
        s += S([-2, -1.5, -1, -0.5, 0, 1.22].map(Y => `M${p(sx * X, Y, Z0)} L${p(sx * X, Y, Z1)}`).join(' ') + [1.9, 2.1, 2.35, 2.6, 2.95, 3.3, 3.8, 4.3, 5, 5.8, 6.8, 8, 10, 12].map(Z => `M${p(sx * X, C, Z)} L${p(sx * X, F, Z)}`).join(' '), '#1d4554', 3, 'opacity=".8"');
        // azulejos caídos e escorridos
        s += P(qd(p(sx * X, -1, 3.8), p(sx * X, -1, 4.3), p(sx * X, -0.5, 4.3), p(sx * X, -0.5, 3.8)) + qd(p(sx * X, 0, 2.6), p(sx * X, 0, 2.95), p(sx * X, 0.55, 2.95), p(sx * X, 0.55, 2.6)), '#5a6a6c', 3); s += S([2.2, 2.75, 3.5, 4.7].map((Z, i) => `M${p(sx * X, C + 0.1, Z)} L${p(sx * X, C + 0.7 + i * 0.35, Z)}`).join(' '), '#cfeef6', 5, 'opacity=".28"');
        s += S(`M${p(sx * (X - 0.1), -1.72, Z0)} L${p(sx * (X - 0.1), -1.72, Z1)}`, INK, 18) + S(`M${p(sx * (X - 0.1), -1.72, Z0)} L${p(sx * (X - 0.1), -1.72, Z1)}`, sx < 0 ? '#d9a02e' : '#4fa870', 10); }
      // fundo: porta de aço fechada
      { const [a, b] = p(-X, C, Z1), [d, e] = p(X, F, Z1); s += R(a, b, d - a, e - b, '#3a4656', 5); }
      // teto: treliças, lâmpadas, telha quebrada
      for (const Z of [2.3, 3.1, 4.4, 6.5]) { const [a, b] = p(-X, C, Z), [d] = p(X, C, Z), hh = 330 / Z; s += S(`M${a},${b} H${d} M${a},${Q(b + hh * 0.5)} H${d} ` + [...Array(8)].map((_, i) => `M${Q(lerp(a, d, i / 8))},${b} L${Q(lerp(a, d, (i + 0.5) / 8))},${Q(b + hh * 0.5)} L${Q(lerp(a, d, (i + 1) / 8))},${b}`).join(' '), INK, 34 / Z + 5) + S(`M${a},${b} H${d} M${a},${Q(b + hh * 0.5)} H${d}`, '#56657a', 34 / Z); }
      s += [2.7, 3.7].map((Z, i) => { const [a, b] = p(i ? 0.5 : -1.5, C + 0.25, Z), [d] = p(i ? 1.5 : -0.5, C + 0.25, Z), on = o.lampada ? (Math.sin(t * 19 + i) * Math.sin(t * 2.3 + i) > 0.8 ? 0.3 : 1) : 0; return R(a, b, d - a, 60 / Z, on ? '#eafffb' : '#5d6f78', 4, 5) + (on ? glow((a + d) / 2, b + 20, 360, 'wh', 0.5 * on, 160) : ''); }).join('');
      // chão: juntas, trilhos, ralo, poças
      s += S([1.9, 2.3, 2.9, 3.8, 5].map(Z => `M${p(-X, F, Z)} L${p(X, F, Z)}`).join(' '), '#18232c', 4) + [-1.05, 1.05].map(q => P(qd(p(q - 0.13, F, 1.2), p(q + 0.13, F, 1.2), p(q + 0.13, F, 12), p(q - 0.13, F, 12)), '#12181f', 4) + S(`M${p(q - 0.13, F, 1.2)} L${p(q - 0.13, F, 12)} M${p(q + 0.13, F, 1.2)} L${p(q + 0.13, F, 12)}`, '#c9a13a', 7)).join('');
      { const r0 = p(-0.55, F, 2.25), r1 = p(0.55, F, 2.25), r2 = p(0.55, F, 1.95), r3 = p(-0.55, F, 1.95); s += P(qd(r0, r1, r2, r3), '#0b0f14', 7) + S([...Array(9)].map((_, i) => `M${Q(lerp(r0[0], r1[0], (i + 0.5) / 9))},${r0[1]} L${Q(lerp(r3[0], r2[0], (i + 0.5) / 9))},${r3[1]}`).join(' '), '#77838f', 9); }
      s += poca(190, 1560, 190, 34, R(120, 1500, 50, 130, '#e23b34', 0, 0, 'opacity=".5"')) + poca(850, 1500, 210, 34, R(880, 1450, 60, 130, '#2a6fe0', 0, 0, 'opacity=".6"')) + poca(540, 1170, 330, 26, R(300, 1140, 480, 60, '#e9ecef', 0, 0, 'opacity=".3"'));
      // prateleira, mangueiras, placa
      s += mangueira(76, 660, 0.72) + G(1016, 640, 1, R(-74, -56, 148, 112, '#f2c230', 5, 8) + T(0, -18, 'CUIDADO', 26, '#1a1a20') + T(0, 14, 'PISO', 26, '#1a1a20') + T(0, 44, 'MOLHADO', 24, '#1a1a20'), 3);
      const bz = o.onibus === false ? '' : frente(t, 540 + (gi ? Math.sin(t * 17) * 1.5 : 0), 1134, 0.985, { lit: o.lit ?? 0.35, farol: o.farol ?? 0, molhado: ag, bento: o.bento ?? ((o.gente || {}).bento ? false : {}) });
      // rolo horizontal por cima do ônibus
      s += bz + G(540, 452, 1, `<g transform="rotate(-90)">${escova(0, -285, 285, 62, AZ, ang * 1.1, 21)}</g>`) + S('M196,452 H236 M844,452 H884 M196,452 V250 M884,452 V250', INK, 20) + S('M196,452 V250 M884,452 V250', '#f2b33a', 9);
      s += escova(118, 330, 1176, 138, VM, ang, 7) + escova(962, 330, 1176, 138, AZ, -ang, 11);
    } else {
      s += R(-1600, -900, 4300, 2120, az1, 0) + S([...Array(20)].map((_, i) => `M-1600,${-200 + i * 72} H2700`).join(' ') + [...Array(50)].map((_, i) => `M${-1500 + i * 84},-200 V1170`).join(' '), '#1d4554', 3, 'opacity=".75"') + P('M-1600,860 H2700 V920 H-1600 Z', '#c0392f', 5) + P('M-1600,920 H2700 V1190 H-1600 Z', '#c9dce0', 5) + P('M-1600,-900 H2700 V90 H-1600 Z', '#1a2733', 6) + S('M-1600,130 H2700', INK, 24) + S('M-1600,130 H2700', '#d9a02e', 14);
      for (let i = 0; i < 6; i++) { const x = -900 + i * 420; s += R(x, 240, 230, 96, lc('#4a6a7a', cSol, luz), 7, 4) + S(`M${x + 76},240 V336 M${x + 153},240 V336`, INK, 5) + glow(x + 115, 290, 240, 'am', 0.45 * luz, 130); }
      s += mangueira(150, 600, 0.9) + G(860, 560, 1, R(-92, -64, 184, 128, '#f2c230', 6, 8) + T(0, -22, 'DESLIGUE', 28, '#1a1a20') + T(0, 12, 'O MOTOR', 28, '#1a1a20') + T(0, 46, 'FECHE OS VIDROS', 17, '#1a1a20'));
      s += P('M-1600,1190 H2700 V3000 H-1600 Z', ch, 6) + S('M-1600,1300 H2700 M-1600,1440 H2700 M-1600,1640 H2700', '#18232c', 4) + P('M-1600,1236 H2700 V1262 H-1600 Z', '#12181f', 4) + S('M-1600,1236 H2700', '#c9a13a', 7) + poca(230, 1500, 260, 36, R(120, 1450, 70, 120, '#e23b34', 0, 0, 'opacity=".5"')) + poca(850, 1610, 260, 40, R(700, 1550, 300, 120, '#2f6fd0', 0, 0, 'opacity=".4"'));
      s += escova(-90, 300, 1170, 150, VM, ang, 7) + escova(1180, 300, 1170, 150, AZ, -ang, 11);
      if (o.onibus !== false) s += lateral(t, 330 + (gi ? Math.sin(t * 17) * 1.5 : 0), 1010, 0.96, { lit: o.lit ?? 0.2, farol: o.farol ?? 0 }) + (ag ? `<g opacity="${ag}">` + espuma(t, [[-120, 730, 220], [140, 716, 260], [470, 722, 240], [760, 740, 180], [240, 1050, 160], [600, 1060, 180]], 5) + '</g>' : '');
    }
    // penumbra, e por cima dela a luz do sol
    s += mult('#46607e', 0.7 * (1 - luz * 0.95)) + (lado ? '' : R(-900, -900, 2900, 3800, 'url(#lj_esc)', 0, 0, `opacity="${Q((0.9 - luz * 0.6) * 100) / 100}"`));
    if (o.fresta !== false) { const fx = solx, tx = lerp(860, 260, sol), op = Q((0.35 + 0.65 * luz) * 100) / 100, [g, gd] = grad(150, 1560, [cSol, cSol]);
      s += gd + P(`M${Q(tx - 60)},${lado ? 90 : 118} l46,-14 l30,10 l44,-6 l-10,26 l-60,8 Z`, '#fff8e0', 4) + `<path d="M${Q(tx - 40)},${lado ? 100 : 130} L${Q(tx + 46)},${lado ? 96 : 126} L${Q(fx + 190)},1480 L${Q(fx - 150)},1500 Z" fill="url(#lj_sol)" opacity="${Q(op * 62) / 100}" ${scr}/>` + `<path d="M${Q(fx - 165)},1470 L${Q(fx + 170)},1440 L${Q(fx + 215)},1530 L${Q(fx - 150)},1566 Z" fill="${cSol}" opacity="${Q(op * 62) / 100}" ${scr}/>` + glow(fx, 1500, 420, 'am', 0.5 * op, 130) + dustQ(t, [[tx - 40, 200], [tx + 40, 200], [fx + 180, 1450], [fx - 140, 1450]], 26, 31, '#fff0c8'); }
    s += pessoas(t, o.gente, luz, solx);
    if (o.pastel) { const g = typeof o.pastel === 'object' ? o.pastel : {}; s += pastel(t, g.x ?? TP.pastel[0], g.y ?? TP.pastel[1], g.s ?? TP.pastel[2], { pose: 'sentado', ...g, light: { dir: [0.4, -0.9], rim: '#ffe0a0', rimW: 7 } }); }
    // jatos, névoa, espuma
    if (ag > 0.01) { const r = rz(77); let d = '', e = ''; for (const sx of [-1, 1]) for (let j = 0; j < 5; j++) { const x0 = sx < 0 ? 30 : 1050, y0 = 380 + j * 150; for (let i = 0; i < 6; i++) { const q = (t * 2.6 + r()) % 1, a = (i - 2.5) * 0.13, L0 = 60 + q * 380; d += `M${Q(x0 - sx * L0 * Math.cos(a))},${Q(y0 + L0 * Math.sin(a) + q * q * 60)} l${Q(-sx * 70 * Math.cos(a))},${Q(70 * Math.sin(a) + q * 24)}`; } e += G(x0, y0, 1, P(`M${sx < 0 ? -40 : 40},-16 H${sx < 0 ? 14 : -14} L${sx < 0 ? 26 : -26},0 L${sx < 0 ? 14 : -14},16 H${sx < 0 ? -40 : 40} Z`, '#8d95a2', 5)); }
      s += S(d, '#d9f6ff', 7, `opacity="${Q(ag * 78) / 100}"`) + e + `<g opacity="${Q(ag * 100) / 100}">` + fog(t * 3, 1130, 5, 12, 0.55, 1900, -400, 130) + espuma(t, [[60, 1330, 260], [360, 1250, 200], [700, 1260, 230], [1000, 1340, 270], [180, 1660, 300], [820, 1700, 320]], 15) + bolhas(t, 60, 1400, 960, 900, 20, 3) + '</g>'; }
    // pingos
    { const r = rz(9); let d = ''; for (let i = 0; i < 9; i++) { const x = 60 + r() * 960, q = (t * (0.5 + r() * 0.4) + r()) % 1; d += `M${Q(x)},${Q(150 + q * q * 1300)} v${Q(12 + q * 22)}`; } s += S(d, '#cdeeff', 5, 'opacity=".6"'); }
    return s;
  }

  // =====================================================================
  // PORTAACO — porta de enrolar vista de dentro
  // =====================================================================
  const PALMA = 'M-34,60 C-52,20 -56,-6 -70,-22 C-78,-36 -60,-44 -50,-30 L-34,-6 L-38,-86 C-38,-102 -18,-102 -16,-86 L-12,-30 L-8,-104 C-6,-120 14,-120 14,-104 L12,-30 L24,-94 C28,-108 46,-104 44,-90 L34,-18 L52,-56 C60,-68 74,-60 68,-46 L44,34 L34,60 Z';
  function portaaco(t, c, o = {}) {
    const k = clamp(o.k ?? 1), sm = clamp(o.sombras ?? 0), bt = clamp(o.batida ?? 0), dia = clamp(o.dia ?? 0.6), hit = Math.pow(Math.max(0, Math.sin(t * 9.3)) * Math.max(0, Math.sin(t * 3.7 + 1) * 0.5 + 0.7), 3) * bt, jx = Math.sin(t * 47) * 9 * hit, jy = Math.cos(t * 39) * 6 * hit; let s = DEFS;
    const yb = lerp(470, 1452, k), luz = lc('#ff9f7a', '#ffe6a8', dia);
    s += R(-900, -900, 2900, 3800, '#1a2a36', 0);
    // rua do lado de fora
    const [g, gd] = grad(300, 1300, [lc('#5a6ab0', '#8fd0f4', dia), lc('#ff9a82', '#ffe9bc', dia)]);
    let r = gd + R(60, 280, 960, 1200, `url(#${g})`, 0) + glow(620, 900, 520, 'am', 0.8) + par(c, 0.6, P('M-100,1250 V960 L120,880 L330,940 L520,860 L760,930 L1200,840 V1260 Z', '#7a6f96', 5) + [...Array(9)].map((_, i) => R(40 + i * 118, 1010 + (i * 53) % 70, 104, 300, ['#c98a6a', '#b59a7a', '#8a9ab0'][i % 3], 5) + R(66 + i * 118, 1050 + (i * 53) % 70, 26, 32, '#3a3a5a', 3)).join('')) + R(60, 1240, 960, 260, '#a89a92', 5) + S('M60,1300 H1020', '#e8ddc8', 8);
    const sil = sm > 0.01 ? [0, 1, 2, 3, 4].map(i => vulto(t * 2.4, Q(170 + i * 185 + Math.sin(t * (0.9 + i * 0.17) + i * 2) * 46), 1440 + (i % 2) * 24, 2.55 + (i % 3) * 0.2, i, '#120b18')).join('') : '';
    r += `<rect x="60" y="280" width="960" height="1200" fill="${luz}" opacity="${Q(k * 62) / 100}"/>`; r += `<g opacity="${sm}">${sil}</g>`;
    s += clip(rect(70, 280, 940, 1200), r);
    // folha de aço perfurada
    const pid = uid(); s += `<defs><pattern id="${pid}" width="60" height="58" patternUnits="userSpaceOnUse"><path d="M0,0 H60 V58 H0 Z M9,17 V41 H51 V17 Z" fill-rule="evenodd" fill="#46546a"/><path d="M0,0 H60 V9 H0 Z" fill="#62728c"/><path d="M0,48 H60 V58 H0 Z" fill="#303b4c"/><path d="M0,58 H60" stroke="${INK}" stroke-width="5"/><path d="M9,17 V41 H51 V17 Z" fill="none" stroke="${INK}" stroke-width="3"/></pattern></defs>`;
    let f = `<g transform="translate(${Q(jx)},${Q(yb + jy)})">` + R(70, -1300, 940, 1300, luz, 0, 0, `opacity="${Q((1 - sm * 0.2) * 22) / 100}"`) + R(70, -1276, 940, 1276, `url(#${pid})`, 0);
    f += S('M70,-1276 V0 M1010,-1276 V0', INK, 8) + R(66, -40, 948, 58, '#3d4654', 7, 4) + S('M80,-28 H1000', '#8d99aa', 5) + R(66, 10, 948, 14, '#14161c', 0) + R(300, -30, 90, 34, '#c9a13a', 5, 8) + R(690, -30, 90, 34, '#c9a13a', 5, 8);
    // pichação, adesivos, amassados
    f += `<g opacity=".85">${S('M150,-330 q30,-90 60,0 t60,0 q20,-70 50,-10 t50,0 M160,-290 q100,30 210,-10', '#d94fa0', 12)}</g>` + G(820, -560, 1, R(-110, -60, 220, 120, '#f4ecd6', 5, 6) + T(0, -14, 'BUZINE', 44, '#c0303a') + T(0, 34, 'E AGUARDE', 32, '#22304a'), 3);
    if (sm > 0.01) f += `<g opacity="${Q(sm * 100) / 100}">` + [[210, -720, -14, 1.1], [430, -610, 10, 1.2], [640, -800, -4, 1], [880, -330, 16, 1.15], [540, -330, -10, 1.05], [330, -950, 6, 0.95]].map(([x, y, a, q], i) => { const b = Math.max(0, Math.sin(t * (5 + i * 0.7) + i * 2)); return G(x, y - b * 14, q * (0.94 + b * 0.1), `<path d="${PALMA}" fill="#140d1c" opacity="${Q((0.5 + 0.4 * b) * 100) / 100}"/><path d="${PALMA}" fill="none" stroke="${luz}" stroke-width="5" opacity="${Q((0.35 + 0.5 * b) * 100) / 100}"/>`, a); }).join('') + '</g>';
    f += (bt > 0 ? [[400, -480], [700, -640], [560, -860]].map(([x, y], i) => `<g opacity="${Q((0.35 + 0.65 * hit) * bt * 100) / 100}">` + S(`M${x - 60},${y} q30,-50 70,-36 q50,10 50,60 M${x - 30},${y + 40} q40,30 80,0`, '#c3cddb', 7) + S(`M${x - 74},${y + 10} q30,-70 84,-52`, INK, 5) + '</g>').join('') : '') + '</g>';
    s += clip(rect(50, 300, 980, 1190), f);
    // sombras projetadas na folha, por cima das ripas
    if (sm > 0.01) s += clip(`M70,330 H1010 V${Q(yb - 40)} H70 Z`, `<g opacity="${Q(sm * 50) / 100}">` + sil + '</g>') + glow(560, 760, 620, 'am', 0.3 * (1 - sm * 0.4));
    // batente, trilhos, caixa do rolo, corrente
    for (const x of [28, 1010]) s += R(x, 280, 44, 1200, '#4c5666', 7) + S(`M${x + 12},290 V1476`, '#8d99aa', 5) + [0, 1, 2, 3, 4].map(i => `<circle cx="${x + 28}" cy="${380 + i * 240}" r="7" fill="#c9a13a" stroke="${INK}" stroke-width="3"/>`).join('');
    s += R(-900, -900, 930, 2380, '#2b5a6c', 6) + R(1052, -900, 900, 2380, '#28505f', 6) + S([...Array(9)].map((_, i) => `M-300,${300 + i * 130} H28 M1052,${300 + i * 130} H1400`).join(' '), '#1a3c4a', 4);
    s += obj('M-60,60 H1140 V330 H-60 Z', '#596577', '#363f4d', 16) + S('M-40,120 H1120 M-40,270 H1120', '#7f8b9d', 5) + T(540, 218, 'JATO BOM', 74, '#8fa0b8', 'letter-spacing="14" opacity=".55"') + R(-900, -900, 2900, 962, '#101a24', 5) + R(380, 40, 320, 34, '#5d6f78', 5, 6) + S(`M985,330 q${Q(Math.sin(t * 2) * 6 + jx)},400 0,800`, INK, 14) + S(`M985,330 q${Q(Math.sin(t * 2) * 6 + jx)},400 0,800`, '#aeb7c4', 7, 'stroke-dasharray="14 9"');
    // chão e faixa de luz que some
    s += P('M-900,1476 H2000 V3000 H-900 Z', '#1c2730', 6) + S('M-900,1560 H2000 M-900,1700 H2000 M150,1476 L-60,1960 M540,1476 V1960 M930,1476 L1140,1960', '#121a21', 4);
    const ab = 1 - k; s += `<path d="M70,1476 H1010 L${Q(1110 + ab * 200)},${Q(1500 + ab * 460)} H${Q(-30 - ab * 200)} Z" fill="url(#lj_piso)" opacity="${Q((0.35 + ab * 0.65) * 100) / 100}" ${scr}/>` + (k > 0.97 ? `<rect x="70" y="1470" width="940" height="8" fill="${luz}"/>` : '');
    if (sm > 0.01) s += clip('M60,1478 H1020 L1140,1700 H-60 Z', [...Array(7)].map((_, i) => { const x = 540 + Math.sin(t * (1.1 + i * 0.23) + i * 2.2) * 440, w = (x - 540) * 0.3; return P(`M${Q(x - 34)},1476 h26 l${Q(w)},220 h-44 Z M${Q(x + 14)},1476 h26 l${Q(w + 18)},220 h-44 Z`, '#05060c', 0, `opacity="${Q(sm * 60) / 100}"`); }).join(''));
    s += mult('#6a7894', 0.3) + glow(540, yb + 30, 760, 'am', 0.22 + 0.4 * ab, 240);
    if (o.cadeado ?? k > 0.98) s += G(540 + jx, 1442 + jy, 1, S('M-24,-20 V-46 A24,24 0 0 1 24,-46 V-20', INK, 18) + S('M-24,-20 V-46 A24,24 0 0 1 24,-46 V-20', '#c3cad4', 9) + obj(rect(-42, -24, 84, 70, 10), '#e0a92e', '#a3741a', 8) + `<circle cy="6" r="9" fill="${INK}"/>` + P('M-5,6 H5 L8,28 H-8 Z', INK, 0), Math.sin(t * 20) * 9 * hit);
    s += balde(120, 1660, 1.1, '#e23b34', { pano: '#f2c230' }) + pneus(985, 1690, 1.05, 3) + dustQ(t, [[80, 700], [1000, 700], [1000, 1700], [80, 1700]], 22, 6, '#ffe6b8') + (hit > 0.15 ? dustQ(t * 6, [[70, 330], [1010, 330], [1010, 700], [70, 700]], 24, 8, '#c9cfd8') : '');
    return s;
  }

  // =====================================================================
  // INVENTARIO — banco do ônibus visto de cima
  // =====================================================================
  // [tipo, x, y, giro] na ordem de entrada
  const ITENS = [['garrafa', 218, 560, -8], ['garrafa', 352, 548, 5],
    ...[[540, 455, -6], [702, 448, 4], [864, 456, -3], [540, 602, 5], [704, 596, -4], [866, 604, 6], [542, 748, -3], [704, 744, 3], [866, 752, -6]].map(([x, y, r]) => ['bolacha', x, y, r]),
    ['faca', 268, 868, -24], ['caixa', 330, 1070, -5], ['kit', 762, 1010, 5]];
  LD.ITENS = ITENS.map(([tipo, x, y]) => ({ tipo, x, y }));
  const OBJ = {
    garrafa: t => obj('M-24,-150 H24 V-118 Q56,-96 56,-60 V120 Q56,150 26,150 H-26 Q-56,150 -56,120 V-60 Q-56,-96 -24,-118 Z', '#bfe6f4', '#7fb4cc', 14) + clip('M-24,-150 H24 V-118 Q56,-96 56,-60 V120 Q56,150 26,150 H-26 Q-56,150 -56,120 V-60 Q-56,-96 -24,-118 Z', P(`M-60,${Q(-74 + Math.sin(t * 2) * 3)} Q0,${Q(-66 - Math.sin(t * 2) * 5)} 60,${Q(-74 + Math.sin(t * 2.2) * 3)} V160 H-60 Z`, '#6cc4ea', 0, 'opacity=".75"') + S('M-40,-50 V120', '#fff', 10, 'opacity=".7"') + S('M-56,96 H56 M-56,116 H56', '#5a9ab8', 4)) + R(-28, -174, 56, 34, '#2a6fe0', 5, 6) + S('M-16,-170 v26 M0,-170 v26 M16,-170 v26', '#1a479a', 4) + R(-57, -30, 114, 96, '#fff', 5) + R(-57, -30, 114, 30, '#2f9fd8', 0) + T(0, -8, 'ÁGUA', 23, '#fff') + T(0, 46, '1 L', 40, '#1f4a8a'),
    bolacha: (t, i) => { const c = [['#e0902f', '#a65f16', '#fff2c8'], ['#c0303a', '#861a24', '#ffe0a8'], ['#5a3a8a', '#38215c', '#ffd9f0']][i % 3], n = ['MILHO', 'CREME', 'CACAU'][i % 3]; return obj('M-70,-56 l10,8 l12,-8 l12,8 l12,-8 l12,8 l12,-8 l12,8 l12,-8 l12,8 l12,-8 l12,8 l10,-8 V56 l-10,-8 l-12,8 l-12,-8 l-12,8 l-12,-8 l-12,8 l-12,-8 l-12,8 l-12,-8 l-12,8 l-12,-8 l-10,8 Z', c[0], c[1], 10) + `<ellipse cx="0" cy="12" rx="46" ry="24" fill="${c[2]}" stroke="${INK}" stroke-width="4"/><circle cx="-18" cy="12" r="15" fill="#d9a45a" stroke="${INK}" stroke-width="3"/><circle cx="14" cy="14" r="15" fill="#c98f42" stroke="${INK}" stroke-width="3"/>` + T(0, -20, n, 25, '#fff') + S('M-58,-34 L-46,36', '#fff', 6, 'opacity=".4"'); },
    faca: () => `<path d="M-150,-20 Q-60,-44 60,-22 V22 H-140 Q-168,0 -150,-20 Z" fill="#e8eef4" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` + S('M-146,10 H56', '#9fb0c0', 6) + S('M-120,-20 Q-40,-32 40,-18', '#fff', 5) + obj(rect(58, -26, 120, 50, 14), '#8a5230', '#54301a', 8) + '<g fill="#e0c48a"><circle cx="88" cy="-2" r="6"/><circle cx="118" cy="-2" r="6"/><circle cx="148" cy="-2" r="6"/></g>',
    caixa: t => typeof propCaixaSom === 'function' ? G(0, 0, 1.35, propCaixaSom(t, { on: 0, batt: 0.4 })) : obj(rect(-150, -90, 300, 180, 30), '#2c2f3a', '#171922', 12),
    kit: t => obj(rect(-190, -140, 380, 280, 26), '#e23b34', '#9a1f24', 14) + R(-166, -118, 332, 236, '#f6efe2', 6, 14) + S('M0,-118 V118 M-166,10 H0 M0,-20 H166', '#cbbfa8', 6) + G(-84, -56, 1, `<circle r="44" fill="#fff" stroke="${INK}" stroke-width="5"/><circle r="18" fill="#e4dccb" stroke="${INK}" stroke-width="4"/>` + S('M-36,14 A38,38 0 0 0 30,24', '#cfc6b2', 4)) + G(84, -72, 1, R(-58, -22, 116, 44, '#ffd9b0', 5, 20) + R(-18, -22, 36, 44, '#f4c490', 3), -14) + G(-90, 66, 1, `<g fill="none" stroke="#c9bfa8" stroke-width="4" stroke-dasharray="9 9"><rect x="-54" y="-34" width="108" height="72" rx="10"/></g>`) + G(66, 50, 1, R(-22, -44, 44, 88, '#9a5a2a', 5, 8) + R(-14, -62, 28, 22, '#f4f0e8', 4, 4) + T(0, 8, 'IODO', 13, '#fff')) + `<g fill="none" stroke="#c9bfa8" stroke-width="4" stroke-dasharray="9 9"><rect x="104" y="6" width="50" height="86" rx="8"/></g>` + G(150, -118, 1, `<circle r="34" fill="#fff" stroke="${INK}" stroke-width="5"/>` + P('M-8,-22 H8 V-8 H22 V8 H8 V22 H-8 V8 H-22 V-8 H-8 Z', '#e23b34', 0)),
  };
  function inventario(t, c, o = {}) {
    const n = o.itens ?? 14, luz = clamp(o.luz ?? 0.6); let s = DEFS;
    // chão do ônibus e bancos em volta
    s += R(-900, -900, 2900, 3800, '#232a38', 0) + S([...Array(26)].map((_, i) => `M-900,${-300 + i * 100} H2000`).join(' '), '#1a202c', 6);
    s += S('M-34,-900 V2900', INK, 34) + S('M-34,-900 V2900', '#f2b33a', 22) + `<circle cx="1096" cy="250" r="26" fill="#f2b33a" stroke="${INK}" stroke-width="7"/><circle cx="1096" cy="1560" r="26" fill="#f2b33a" stroke="${INK}" stroke-width="7"/>`;
    s += obj('M20,60 Q20,20 70,20 H1010 Q1060,20 1060,60 V250 Q1060,290 1010,290 H70 Q20,290 20,250 Z', '#2a5aa8', '#183a72', 16) + S('M60,60 H1020 M540,40 V276', '#5a8ad8', 6, 'opacity=".7"') + S('M150,120 l60,60 M170,110 l50,50 M880,200 q30,-50 60,0', '#16305c', 6, 'opacity=".7"');
    s += obj('M10,300 Q10,270 50,270 H1030 Q1070,270 1070,300 V1440 Q1070,1500 1010,1500 H70 Q10,1500 10,1440 Z', '#3468bc', '#1f4788', 20) + S('M540,290 V1490', '#1b3d78', 9);
    { const r = rz(6); let d = ''; for (let i = 0; i < 70; i++) { const x = 40 + r() * 1000, y = 300 + r() * 1180; d += `M${Q(x)},${Q(y)} q8,-12 16,0`; } s += S(d, '#7fb0ee', 5, 'opacity=".5"'); }
    s += G(980, 1430, 1, P('M-40,-26 L40,-34 L46,20 L-34,30 Z', '#f4ecd6', 4) + S('M-24,-10 l50,-5 M-22,6 l40,-4', '#8a7a5a', 4), 12) + G(80, 1610, 1, obj(rect(-90, -44, 180, 88, 20), '#c0303a', '#7d1a22', 10) + S('M-60,-20 h120', '#ff8a8a', 5), -20);
    // pano de prato/toalha xadrez
    const PN = 'M66,356 Q300,332 540,350 Q800,334 1016,358 Q1034,560 1018,780 Q1032,1000 1012,1218 Q780,1240 540,1222 Q280,1242 70,1216 Q48,1000 62,780 Q46,560 66,356 Z';
    let p = R(30, 320, 1020, 940, '#efe6d2', 0); for (let i = 0; i < 8; i++) p += R(60 + i * 128, 320, 60, 940, '#d2574e', 0, 0, 'opacity=".42"'); for (let i = 0; i < 7; i++) p += R(30, 360 + i * 128, 1020, 60, '#d2574e', 0, 0, 'opacity=".42"');
    p += S('M330,340 Q360,700 320,1230 M720,340 Q690,800 730,1230 M60,800 Q500,770 1030,810', '#8a6a50', 6, 'opacity=".28"') + S('M338,340 Q368,700 328,1230 M728,340 Q698,800 738,1230', '#fff', 6, 'opacity=".35"');
    s += `<path d="${PN}" fill="#000" opacity=".35" transform="translate(12,20)"/>` + clip(PN, p) + P(PN, 'none', 7) + S([...Array(20)].map((_, i) => `M${90 + i * 48},1220 v${22 + (i % 3) * 5}`).join(' '), '#efe6d2', 7);
    // itens
    let sh = '', it = ''; ITENS.forEach(([tp, x, y, r], i) => { const q = clamp(n - i); if (q <= 0) return; const m = q >= 1 ? 1 : 1 - Math.exp(-5.5 * q) * Math.cos(q * 9.5) * (1 - q * q * q), alt = (1 - m) * 190, sz = { garrafa: [66, 160], bolacha: [74, 60], faca: [160, 30], caixa: [160, 96], kit: [196, 146] }[tp];
      sh += `<g transform="translate(${Q(x + 10 + alt * 0.35)},${Q(y + 16 + alt * 0.5)}) rotate(${r})"><rect x="${-sz[0]}" y="${-sz[1]}" width="${sz[0] * 2}" height="${sz[1] * 2}" rx="24" fill="#1a0f14" opacity="${Q(clamp(q * 4) * 0.34 * 100) / 100}"/></g>`;
      it += `<g opacity="${Q(clamp(q * 6) * 100) / 100}">` + G(x, y - alt * 0.3, Q((1 + (1 - m) * 0.55) * 1000) / 1000, OBJ[tp](t, i - 2), r + (1 - m) * 22) + '</g>'; });
    s += sh + it;
    s += mult('#5a6486', 0.6 * (1 - luz)) + `<path d="M-300,-200 L520,-200 L1300,2100 H500 Z" fill="#fff0c0" opacity="${Q(luz * 13) / 100}" ${scr}/>` + glow(560, 800, 760, 'am', 0.2 * luz) + dustQ(t, [[100, 200], [980, 200], [980, 1400], [100, 1400]], 16, 12, '#fff0d0');
    return s;
  }

  // =====================================================================
  // FRESTA — rente ao chão, vão embaixo da porta
  // =====================================================================
  function fresta(t, c, o = {}) {
    const k = clamp(o.k ?? 0.5), v = val(o.vel ?? 1, t), fase = o.fase ?? integ(o.vel ?? 1, t), vv = clamp(v / 2), Y0 = 800, Y1 = Q(Y0 + 185); let s = DEFS;
    const cor = lc3('#ff8a70', '#ffc070', '#fff2c4', k), n = o.n ?? 9;
    s += R(-900, -900, 2900, 3800, '#0d141c', 0);
    const [g, gd] = grad(Y0, Y1, [cor, lc(cor, '#ffffff', 0.35)]); s += gd + R(-900, Y0 - 10, 2900, 215, `url(#${g})`, 0);
    s += par(c, 0.7, P(`M-600,${Y1} V${Y1 - 70} H-200 V${Y1 - 90} H160 V${Y1 - 60} H520 V${Y1 - 84} H900 V${Y1 - 66} H1700 V${Y1} Z`, lc('#a8506a', '#d99a6a', k), 0, 'opacity=".55"') + `<circle cx="${Q(700 - k * 60)}" cy="${Q(Y1 - 20 - k * 110)}" r="54" fill="#fffbe6"/>`) + glow(700 - k * 60, Y1 - 20 - k * 110, 620, 'am', 0.9, 260);
    // pés de verdade, em silhueta, com sapatos
    const pes = []; for (let i = 0; i < n; i++) { const r = rz(400 + i * 61); r(); const d = i % 3 === 2 ? -1 : 1, L = 1900, x = -420 + ((i / n * L + r() * 160 + fase * (420 + r() * 160) * d) % L + L) % L; pes.push({ x, d, ph: fase * 9 + r() * 6.28, s: 0.85 + r() * 0.35, i }); }
    let sf = '', sb = '';
    for (const q of pes) for (const w of [0, Math.PI]) { const a = q.ph + w, up = Math.max(0, Math.cos(a)) * lerp(26, 96, vv), dx = Math.sin(a) * lerp(46, 120, vv) * q.d, px = q.x + dx, sc = q.s, ro = up * 0.35 * q.d;
      sb += `<g transform="translate(${Q(px)},${Q(Y1 + 6 - up)}) scale(${Q(sc * q.d * 100) / 100},${Q(sc * 100) / 100}) rotate(${Q(up * 0.35)})">` + P('M-34,-260 H26 L22,-56 Q26,-40 60,-30 Q92,-22 92,0 H-40 Q-46,-40 -34,-56 Z', '#24131f', 0) + S('M-36,-4 H90', lc('#5a2f3c', '#8a5a3a', k), 7) + S('M24,-250 L20,-60', cor, 6, 'opacity=".7"') + '</g>';
      const vx = 540 + (px - 540) * 3.1, base = clamp(1 - up / 130); sf += `<path d="M${Q(px - 40 * sc)},${Y1} L${Q(px + 60 * sc)},${Y1} L${Q(vx + 190)},2000 L${Q(vx - 90)},2000 Z" fill="#070a12" opacity="${Q((0.32 + 0.4 * base) * 100) / 100}"/>`; }
    s += clip(rect(-900, Y0 - 4, 2900, 200), sb + S(`M-900,${Y1 - 3} H2000`, '#7a4a3a', 8));
    // chão molhado de dentro com a luz esticada
    s += P(`M-900,${Y1} H2000 V3000 H-900 Z`, '#1b262f', 6);
    s += clip(rect(-900, Y1, 2900, 1200), `<path d="M-900,${Y1} H2000 V2000 H-900 Z" fill="url(#lj_piso)" opacity="${Q((0.42 + 0.58 * k) * 100) / 100}"/>` + sf + S([1040, 1130, 1270, 1480, 1780].map(y => `M-900,${y} H2000`).join(' ') + [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(i => `M${540 + i * 150},${Y1} L${540 + i * 460},2000`).join(' '), '#0d141b', 5, 'opacity=".75"') + S([...Array(16)].map((_, i) => { const r = rz(i * 7 + 3), x = -40 + r() * 1100, y = 1030 + r() * 700; return `M${Q(x)},${Q(y)} h${Q(40 + r() * 130)}`; }).join(' '), cor, 6, `opacity="${Q((0.35 + 0.3 * Math.sin(t * 2)) * 100) / 100}"`));
    // porta: ripas, barra de borracha, cadeado
    s += R(-900, -900, 2900, Y0 + 850, '#39434f', 0) + [...Array(9)].map((_, i) => { const y = Y0 - 66 - i * 104; return R(-900, y - 104, 2900, 104, i % 2 ? '#404b59' : '#434f5e', 5) + S(`M-900,${y - 92} H2000`, '#66738a', 7) + S(`M-900,${y - 14} H2000`, '#232b36', 12); }).join('') + R(-900, Y0 - 66, 2900, 56, '#2b333e', 7) + S(`M-900,${Y0 - 52} H2000`, '#5d6a7e', 5) + R(-900, Y0 - 12, 2900, 18, '#0c0e13', 0) + `<rect x="-900" y="${Y0 + 2}" width="2900" height="7" fill="${cor}"/>`;
    s += G(880, Y0 - 24, 1.25, S('M-24,-20 V-46 A24,24 0 0 1 24,-46 V-20', INK, 18) + S('M-24,-20 V-46 A24,24 0 0 1 24,-46 V-20', '#9aa4b2', 9) + obj(rect(-42, -24, 84, 70, 10), '#b98a2a', '#7a5618', 8) + `<circle cy="6" r="9" fill="${INK}"/>`) + `<g opacity=".7">` + S('M90,420 q40,-120 80,0 t80,0 q30,-90 60,-10 t70,0', '#a8407c', 16) + '</g>' + G(560, 330, 1, R(-150, -56, 300, 112, '#cbb98a', 5, 6) + T(0, -6, 'MANTENHA', 40, '#22304a') + T(0, 38, 'FECHADO', 44, '#a02a30'), -3);
    s += R(-900, -900, 2900, Y0 + 850, 'url(#lj_esc)', 0) + glow(540, Y0 + 90, 980, 'am', 0.3 + 0.35 * k, 330);
    // objetos em contraluz no chão
    s += G(120, 1470, 1, `<ellipse cx="0" cy="6" rx="150" ry="20" fill="#000" opacity=".5"/>` + obj('M-86,-160 L-64,0 Q0,16 64,0 L86,-160 Z', '#7a2430', '#3a0f1a', 16) + `<ellipse cy="-160" rx="86" ry="22" fill="#1a0f18" stroke="${INK}" stroke-width="7"/>` + S('M-80,-172 Q0,-196 80,-172', cor, 7)) + G(960, 1560, 1.5, obj(rect(-46, -24, 92, 48, 12), '#a8842a', '#5a4414', 8) + S('M-40,-26 H40', cor, 5), -10) + S(`M1180,1360 Q900,1330 860,1420 T640,1500 Q560,1520 560,1580`, INK, 32) + S(`M1180,1360 Q900,1330 860,1420 T640,1500 Q560,1520 560,1580`, '#1f5a40', 20) + S(`M1180,1352 Q900,1322 856,1412 T640,1492`, cor, 4, 'opacity=".8"');
    return s + dustQ(t, [[60, 820], [1020, 820], [1180, 1500], [-100, 1500]], 34, 17, '#ffe8b8');
  }

  // =====================================================================
  // CAO — canto escuro, facho revela o Pastel
  // =====================================================================
  function cao(t, c, o = {}) {
    const f = clamp(o.facho ?? 1), cal = clamp(o.calor ?? f), D = o.pastel === false ? null : (typeof o.pastel === 'object' ? o.pastel : {}); let s = DEFS;
    const fx = lerp(-260, 560, sstep(0, 0.8, f)) + Math.sin(t * 1.7) * 8 * f, fy = 1090 + Math.sin(t * 2.3) * 6, op = sstep(0.02, 0.3, f);
    let m = R(-900, -900, 2900, 2200, '#3c7f92', 0) + P('M620,-900 H2000 V1300 H620 Z', '#2c6478', 6) + S([...Array(16)].map((_, i) => `M-900,${-60 + i * 88} H620 L2000,${-60 + i * 88 + (i * 88 - 860) * 0.18}`).join(' ') + [...Array(17)].map((_, i) => `M${-740 + i * 80},-400 V1300`).join(' ') + [...Array(8)].map((_, i) => `M${700 + i * 90},-400 V1500`).join(' '), '#1d4554', 4);
    m += P('M-900,860 H620 L2000,1110 V1190 L620,930 H-900 Z', '#c0392f', 5) + P('M-900,930 H620 L2000,1190 V1700 L620,1290 H-900 Z', '#c9dce0', 5) + S('M620,-900 V1290', INK, 8) + P('M170,430 h80 v88 h-80 Z M330,606 h80 v88 h-80 Z M790,470 h90 v88 h-90 Z', '#5a6a6c', 4) + S('M250,170 v220 M470,170 v120 M820,170 v300', '#cfeef6', 7, 'opacity=".35"');
    m += P('M-900,1290 H620 L2000,1560 V3000 H-900 Z', '#3a4b57', 7) + S('M-900,1420 H900 M-900,1600 H1600 M-900,1840 H2000 M200,1290 L40,1960 M620,1290 L640,1960', '#26343f', 5);
    m += S('M-900,250 H620 L2000,170', INK, 30) + S('M-900,250 H620 L2000,170', '#d9a02e', 18) + mangueira(150, 640, 1.05) + G(420, 560, 1, R(-110, -84, 220, 168, '#f4ecd6', 5, 8) + T(0, -38, 'GUARDE OS', 28, '#22304a') + T(0, 0, 'BALDES', 40, '#c0303a') + T(0, 42, 'ASS.: A GERÊNCIA', 18, '#22304a'), -3);
    // rodo e vassoura encostados
    m += S('M960,1420 L880,560', INK, 24) + S('M960,1420 L880,560', '#b07a3a', 14) + P('M900,1400 H1030 L1036,1450 H894 Z', '#2f8f5a', 6) + S('M910,1452 v26 M940,1452 v30 M970,1452 v26 M1000,1452 v30 M1024,1452 v24', '#cfe0c0', 8);
    // lataria: lata grande arranhada, tombada em parte
    const tr = o.arranha ? Math.sin(t * 40) * 4 : 0;
    m += `<ellipse cx="250" cy="1424" rx="210" ry="26" fill="#000" opacity=".45"/>` + G(250 + tr, 1420, 1, obj('M-150,-400 H150 L132,0 Q0,24 -132,0 Z', '#9aa4b0', '#5c6672', 24) + S('M-146,-300 H146 M-140,-170 H140 M-136,-60 H136', '#4a5462', 7) + `<ellipse cy="-400" rx="158" ry="36" fill="#5c6672" stroke="${INK}" stroke-width="7"/><ellipse cy="-406" rx="120" ry="22" fill="#262d38"/>` + S('M40,-250 l-34,130 M70,-256 l-34,136 M100,-250 l-34,130 M128,-240 l-30,116', '#f0f5fa', 9) + S('M46,-250 l-34,130 M76,-256 l-34,136 M106,-250 l-34,130', '#3a424e', 4) + S('M-90,-240 l30,60 M-70,-250 l30,60', '#e6edf4', 6) + R(-110, -150, 90, 80, '#f2b33a', 5, 6) + T(-65, -100, 'CERA', 28, '#1a1a20') + P('M-60,-420 q30,-60 90,-30 q60,-20 70,30 Z', '#4f8fd8', 6), -3);
    m += balde(846, 1500, 1.25, '#e23b34', { espuma: 0, pano: '#f2c230' }) + esponja(930, 1590, 1.15, -14, '#f2c230') + esponja(1010, 1540, 1, 20, '#5fc98a') + esponja(330, 1560, 1.1, 8, '#ff8ab0') + poca(180, 1690, 230, 34, R(60, 1650, 160, 90, '#ffe0a0', 0, 0, 'opacity=".4"'));
    const lt = { dir: [-0.7, -0.6], rim: '#ffe9b0', rimW: 8 };
    if (D) m += `<ellipse cx="${(D.x ?? 580) + 70}" cy="${(D.y ?? 1490) + 6}" rx="230" ry="26" fill="#05060c" opacity=".45"/>` + pastel(t, D.x ?? 580, D.y ?? 1490, D.s ?? 1.35, { ...D, light: lt });
    s += m;
    // escuro com o furo do facho
    const mk = uid(), rg = uid(); s += `<defs><radialGradient id="${rg}"><stop offset="0" stop-color="#000"/><stop offset=".62" stop-color="#000" stop-opacity=".92"/><stop offset=".84" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><mask id="${mk}" maskUnits="userSpaceOnUse" x="-900" y="-900" width="2900" height="3800"><rect x="-900" y="-900" width="2900" height="3800" fill="#fff"/><ellipse cx="${Q(fx)}" cy="${Q(fy)}" rx="560" ry="620" fill="url(#${rg})" opacity="${Q(op * 100) / 100}"/></mask></defs><rect x="-900" y="-900" width="2900" height="3800" fill="#050912" opacity="${Q((0.93 - 0.1 * cal) * 100) / 100}" mask="url(#${mk})"/>`;
    // olhos brilhando no escuro antes do facho
    if (D && o.olhos !== false) { const e = (1 - sstep(0.25, 0.6, f)) * (1 - blinkAt(t, 0.3)); if (e > 0.02) { const [ex, ey] = LD.rostoCao(D); s += `<g opacity="${Q(e * 90) / 100}">` + [-1, 1].map(q => glow(ex + q * 42, ey, 46, 'am', 0.8) + `<ellipse cx="${ex + q * 42}" cy="${ey}" rx="11" ry="13" fill="#ffe9a0"/>`).join('') + '</g>'; } }
    if (op > 0.01) s += `<g opacity="${Q(op * 100) / 100}"><path d="M${Q(fx - 30)},2060 L${Q(fx + 30)},2060 L${Q(fx + 470)},${Q(fy + 240)} L${Q(fx - 470)},${Q(fy + 240)} Z" fill="#fff0c0" opacity=".06" ${scr}/>` + glow(fx, fy, 600, 'am', 0.3 + 0.16 * cal, 640) + dustQ(t, [[fx - 380, fy - 420], [fx + 380, fy - 420], [fx + 300, fy + 420], [fx - 400, fy + 420]], 30, 13, '#fff3d0') + '</g>';
    return s;
  }
  LD.rostoCao = (D = {}) => { const q = { x: D.x ?? 580, y: D.y ?? 1490, scale: D.s ?? 1.35, flip: D.flip }, K = window.PASTEL; try { if (K && K.rosto) { const p = K.rosto(D.pose || 'em pe', q); if (p && isFinite(p[0])) return [Math.round(p[0]), Math.round(p[1])]; } } catch (e) { } return [q.x - 18, q.y - 330]; };

  // =====================================================================
  // RUADIA — rua do bairro: sol forte … noite
  // =====================================================================
  function ruadia(t, c, o = {}) {
    const hf = o.hora ?? 0, h = clamp(val(hf, t)), vh = x => lerp(1, 0.06, sstep(0.45, 1, x)), vel = o.vel ?? (typeof hf === 'function' ? q => vh(clamp(hf(q))) : vh(h)), n = o.n ?? 7, esc = sstep(0.45, 0.95, h), temp = Math.round(o.temp ?? lerp(31, 14, h)); let s = DEFS;
    const l3 = (a, b, d) => lc3(a, b, d, h), [g, gd] = grad(-100, 1000, [l3('#2f9fe8', '#5a5aa0', '#0b1236'), l3('#8fd4f6', '#e87a7a', '#1d2a5c'), l3('#e6f6f4', '#ffc47a', '#3a3a68')]);
    const sy = lerp(210, 1050, sstep(0, 0.75, h));
    s += gd + par(c, 0.15, `<rect x="-2400" y="-1400" width="6000" height="3000" fill="url(#${g})"/>` + (esc > 0.3 ? `<g opacity="${Q((esc - 0.3) / 0.7 * 100) / 100}">` + [...Array(40)].map((_, i) => { const r = rz(i * 17 + 9); return `<circle cx="${Q(-500 + r() * 2100)}" cy="${Q(-200 + r() * 850)}" r="${Q(1.6 + r() * 2.4)}" fill="#e6eeff"/>`; }).join('') + moon(820, 330, 46) + '</g>' : '') + (h < 0.8 ? glow(330, sy, 560, 'am', 0.95 - h * 0.4) + `<circle cx="330" cy="${Q(sy)}" r="78" fill="${l3('#fffbe0', '#ffd27a', '#ff8a4a')}"/>` + (h < 0.4 ? `<g transform="translate(330,${Q(sy)}) rotate(${Q(t * 5)})" opacity="${Q((0.4 - h) * 150) / 100}">` + S([...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `M${Q(Math.cos(a) * 112)},${Q(Math.sin(a) * 112)} L${Q(Math.cos(a) * (i % 2 ? 150 : 190))},${Q(Math.sin(a) * (i % 2 ? 150 : 190))}`; }).join(' '), '#fff6c0', 12) + '</g>' : '') : ''));
    s += par(c, 0.24, [[80, 420, 0.9], [640, 270, 1.3], [1080, 520, 1]].map(([x, y, q], i) => nuvem(x + t * (4 + i * 2), y, q, l3('#ffffff', '#ffb09a', '#2a3462'), 0.85)).join(''));
    s += par(c, 0.35, P('M-1800,1200 V760 L-1100,640 L-600,740 L-100,560 L260,690 L640,540 L1000,680 L1500,560 L2600,700 V1200 Z', l3('#6fa89a', '#7a5a80', '#141b3a'), 5));
    { const r = rz(91); let m = ''; for (let i = 0; i < 44; i++) { const x = -760 + i * 56 + r() * 20, y = 900 - Math.sin(i * 0.35) * 60 - r() * 120, w = 56 + r() * 26, hh = 56 + r() * 44, cc = ['#d9785a', '#e6bd72', '#7fb4c8', '#d99aa8', '#b4bf82', '#e8ddc4'][Math.floor(r() * 6)]; m += R(x, y - hh, w, 420, cc, 4) + P(`M${Q(x - 5)},${Q(y - hh)} h${Q(w + 10)} l-8,-13 h${Q(-w + 6)} Z`, '#a85a3c', 3) + R(x + 12, y - hh + 18, 15, 17, '#33405c', 3) + (i % 5 === 0 ? P(`M${Q(x + 32)},${Q(y - hh - 13)} v-24 h22 v24 Z`, '#3f86c8', 3) : ''); if (esc > 0 && r() > 0.45) m += R(x + 12, y - hh + 18, 15, 17, '#ffd36b', 0, 0, `opacity="${Q(esc * 100) / 100}" class="lz"`); } s += par(c, 0.5, m); }
    // ipê atrás do muro
    { const ip = l3('#ffd21f', '#ffb83a', '#c99a2a'), ip2 = l3('#e0a312', '#c9762a', '#7a5a24'), w = Math.sin(t * 0.9) * 5; let m = S('M842,1190 Q852,1000 834,860 M838,900 Q770,800 700,770 M838,880 Q900,780 980,740 M836,860 Q830,740 850,640', INK, 46) + S('M842,1190 Q852,1000 834,860 M838,900 Q770,800 700,770 M838,880 Q900,780 980,740 M836,860 Q830,740 850,640', '#7a5236', 32); const cp = [[690, 750, 92], [780, 660, 118], [890, 610, 128], [1000, 690, 112], [860, 760, 110], [960, 800, 86], [740, 830, 66]]; m += `<g transform="translate(${Q(w)},0)"><g fill="${INK}">${cp.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2] + 6}"/>`).join('')}</g><g fill="${ip2}">${cp.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}"/>`).join('')}</g><g fill="${ip}">${cp.map(q => `<circle cx="${q[0] - 12}" cy="${q[1] - 16}" r="${q[2] * 0.84}"/>`).join('')}</g>`; const r = rz(3); let a = '', b = ''; for (let i = 0; i < 60; i++) { const q = cp[i % 7], an = r() * 6.28, d = r() * q[2] * 0.8; a += `<circle cx="${Q(q[0] + Math.cos(an) * d)}" cy="${Q(q[1] + Math.sin(an) * d)}" r="${Q(6 + r() * 9)}"/>`; } m += `<g fill="#fff0a0" opacity=".55">${a}</g></g>`; s += par(c, 0.9, G(-150, 0, 1, m)); }
    // muro com pintura
    s += obj('M-1400,850 H2500 V1150 H-1400 Z', '#e8d9bc', '#c2ac86', 12) + P('M-1400,832 H2500 V862 H-1400 Z', '#b3684a', 6);
    s += clip(rect(-240, 866, 900, 280), P('M-240,866 H660 V1146 H-240 Z', '#2f9fb8', 0) + P('M-240,1146 V1060 Q-60,980 120,1050 T460,1030 T660,1060 V1146 Z', '#3f8f5a', 0) + `<circle cx="40" cy="1010" r="80" fill="#ffd02e"/>` + S([...Array(9)].map((_, i) => { const a = Math.PI + i * Math.PI / 8; return `M${Q(40 + Math.cos(a) * 96)},${Q(1010 + Math.sin(a) * 96)} L${Q(40 + Math.cos(a) * 130)},${Q(1010 + Math.sin(a) * 130)}`; }).join(' '), '#ffd02e', 12) + G(300, 990, 1, P('M-70,30 Q-90,-40 -20,-60 Q40,-70 60,-20 L110,-10 L60,10 Q50,60 -10,60 Z', '#e23b34', 5) + P('M-60,10 Q-10,-20 30,20 Q0,50 -40,44 Z', '#2a6fe0', 4) + P('M-68,30 L-150,90 L-110,30 Z', '#f2c230', 4) + '<circle cx="30" cy="-28" r="9" fill="#fff"/><circle cx="33" cy="-28" r="4" fill="#111"/>') + T(530, 970, 'BAIRRO', 48, '#fff') + T(530, 1030, 'BOM JARDIM', 38, '#ffe08a') + S('M430,1050 H630', '#fff', 6)) + P('M-240,866 H660 V1146 H-240 Z', 'none', 6);
    s += S('M720,980 q24,-70 50,0 t50,0 q20,-60 46,-6 t40,0', '#8a4ab0', 11, 'opacity=".8"') + G(1010, 1000, 1, R(-90, -56, 180, 112, '#f4ecd6', 5, 4) + T(0, -14, 'VENDE-SE', 32, '#c0303a') + T(0, 24, 'GELADINHO', 27, '#1f5fc4')) + S('M-900,900 v80 M690,870 v90 M930,880 l20,60 l-14,40 M1150,870 v120', '#8a7050', 5, 'opacity=".5"');
    // calçada portuguesa e rua
    s += P('M-1400,1150 H2500 V1222 H-1400 Z', '#cfc6b4', 6) + S([...Array(40)].map((_, i) => `M${-900 + i * 74},1186 q18,-24 37,0 t37,0`).join(' '), '#6a6660', 8, 'opacity=".75"') + P('M-1400,1222 H2500 V1250 H-1400 Z', '#9a948a', 5) + P('M-1400,1250 H2500 V3000 H-1400 Z', '#6c6c74', 6) + S('M-1400,1500 H2500', '#e6dfae', 14, 'stroke-dasharray="190 130" opacity=".85"') + S('M-200,1330 l130,14 l60,-20 l120,26 M700,1660 l140,-20 l80,26 l150,-14 M100,1760 l90,20', '#4a4a52', 6) + `<ellipse cx="250" cy="1640" rx="110" ry="26" fill="#55555d" stroke="${INK}" stroke-width="5"/>` + S('M170,1634 h160 M180,1648 h140', '#3c3c44', 5);
    { const r = rz(12); let d = ''; for (let i = 0; i < 34; i++) d += `<ellipse cx="${Q(560 + r() * 560)}" cy="${Q(1170 + r() * 190)}" rx="9" ry="5" transform="rotate(${Q(r() * 90)} ${0} 0)" fill="#ffd21f"/>`; for (let i = 0; i < 34; i++) { const x = 560 + r() * 560, y = 1170 + r() * 190; d += `<ellipse cx="${Q(x)}" cy="${Q(y)}" rx="9" ry="5" fill="#ffcf2a"/>`; } for (let i = 0; i < 8; i++) { const q = (t * 0.12 + r()) % 1, x = 640 + r() * 420 + Math.sin(t * 1.6 + i) * 34; d += `<ellipse cx="${Q(x)}" cy="${Q(760 + q * 440)}" rx="9" ry="${Q(3 + 4 * Math.abs(Math.sin(t * 3 + i)))}" fill="#ffd93a"/>`; } s += d; }
    // poste com fios, relógio-termômetro
    s += S('M-700,470 Q-200,600 150,440 Q620,580 1240,420 M-700,520 Q-200,640 150,480 Q620,620 1240,460', '#22242e', 5) + R(134, 380, 32, 840, '#8a8a8c', 6) + R(60, 430, 180, 18, '#5a4636', 5) + S('M166,520 q90,-60 170,-10', INK, 14) + P('M316,496 h74 l-8,26 h-60 Z', '#4a5060', 5) + G(440, 600, 0.55, P('M0,-60 L44,0 L0,60 L-44,0 Z', '#8a4ad8', 5) + S('M0,-60 V60 M-44,0 H44', INK, 3) + S(`M0,60 q${Q(18 * Math.sin(t * 2))},36 0,70 t0,50`, '#ff8a4a', 6), -18);
    const RX = 934; const relog = (txt) => R(RX - 14, 830, 28, 400, '#4a5060', 6) + obj(rect(RX - 124, 600, 248, 240, 20), '#2a3040', '#161a24', 10) + R(RX - 106, 620, 212, 130, '#0c1410', 5, 8) + txt + R(RX - 106, 762, 212, 58, '#1f5fc4', 4, 6) + T(RX, 802, h > 0.6 ? 'BOA NOITE, BH' : h > 0.3 ? 'BOA TARDE, BH' : 'BOM DIA, BH', 27, '#fff');
    s += relog('');
    // corredores
    const L1 = { dir: [-0.5, -0.9], rim: l3('#fff6cc', '#ffb060', '#8fb0f0'), rimW: 7 };
    s += corredores(t, vel, { n: Math.ceil(n * 0.6), seed: 50, w: 2300, x0: -600, y: 1236, s: 0.42, dir: -1, light: L1, off: 2, vis: [-300, 1400] });
    // moto caída
    s += G(842, 1452, 1.05, `<ellipse cx="0" cy="26" rx="230" ry="24" fill="#000" opacity=".35"/>` + `<g transform="rotate(-8)"><ellipse cx="-150" cy="-20" rx="74" ry="44" fill="none" stroke="${INK}" stroke-width="30"/><ellipse cx="-150" cy="-20" rx="74" ry="44" fill="none" stroke="#2a2c34" stroke-width="18"/><ellipse cx="150" cy="0" rx="74" ry="44" fill="none" stroke="${INK}" stroke-width="30"/><ellipse cx="150" cy="0" rx="74" ry="44" fill="none" stroke="#2a2c34" stroke-width="18"/>` + S('M-150,-20 m-50,0 h100 M-150,-20 m0,-28 v56 M100,0 h100 M150,-28 v56', '#aab2bc', 5) + obj('M-110,-60 Q-40,-120 60,-84 L130,-40 L70,0 H-70 Z', '#e0452e', '#98261a', 14) + P('M-60,-92 Q-120,-120 -168,-98 L-120,-66 Z', '#22242c', 6) + R(-60, -34, 100, 44, '#8a929e', 5, 8) + S('M-40,-24 h60 M-40,-12 h60', '#4a5260', 4) + S('M96,-70 L150,-130 M150,-130 l44,10 M150,-130 l-34,-24', INK, 15) + S('M150,-130 l44,10 M150,-130 l-34,-24', '#6a7280', 6) + `<circle cx="126" cy="-74" r="24" fill="#fff6d0" stroke="${INK}" stroke-width="6"/></g>` + G(-250, -10, 1, P('M-52,20 A52,52 0 0 1 52,20 Z', '#f2c230', 6) + P('M-6,0 Q40,-4 50,20 H-2 Z', '#1a2230', 4), 14));
    s += corredores(t, vel, { n, seed: 9, w: 2700, x0: -760, y: 1560, s: 0.64, dir: 1, light: L1, off: 0, vis: [-420, 1500] });
    // calor subindo do asfalto
    if (h < 0.5) s += S([0, 1, 2, 3, 4].map(i => { const y = 1290 + i * 34; let d = `M-100,${y}`; for (let x = -100; x < 1200; x += 100) d += ` q25,${Q(Math.sin(t * 4 + i + x) * 12)} 50,0 t50,0`; return d; }).join(' '), '#fff4d0', 5, `opacity="${Q((0.5 - h) * 44) / 100}"`);
    // entardecer
    s += mult(l3('#ffffff', '#ffb48a', '#44548c'), clamp(h * 1.6) * 0.82);
    if (esc > 0.02) s += `<g opacity="${Q(esc * 100) / 100}">` + `<ellipse cx="352" cy="524" rx="32" ry="9" fill="#ffe6a0"/>` + `<path d="M322,526 H384 L640,1560 H60 Z" fill="url(#cv_am)" opacity=".26" ${scr}/>` + glow(352, 530, 260, 'am', 0.8) + glow(350, 1480, 420, 'am', 0.32, 110) + '</g>';
    const cT = temp >= 25 ? '#ff7a3a' : temp >= 18 ? '#ffd02e' : '#7fd8ff'; s += T(RX, 718, temp + '°C', 84, cT) + glow(RX, 690, 220, temp >= 18 ? 'am' : 'cy', 0.22 + 0.35 * esc, 130);
    if (h < 0.35) s += `<path d="M-300,-300 L700,-300 L1500,2000 H300 Z" fill="#fff6d0" opacity="${Q((0.35 - h) * 34) / 100}" ${scr}/>`;
    s += [1, 2].map(i => papel(t, i * 5, -300, 1640 + i * 60, 1700)).join('') + (esc > 0.5 ? fog(t, 1640, 5, 4, 0.5 * esc, 2200, -500, 90) : '');
    return s;
  }

  // =====================================================================
  // RADIO — close do rádio AM do painel
  // =====================================================================
  function radio(t, c, o = {}) {
    const fr = clamp(o.freq ?? 0.62), vz = clamp(o.voz ?? 0.5), nt = clamp(o.nota ?? 0), on = o.on ?? 1, luz = clamp(o.luz ?? 0.4); let s = DEFS;
    s += R(-900, -900, 2900, 3800, '#1a1f2a', 0) + par(c, 0.7, P('M-600,-600 H1700 V250 Q540,170 -600,250 Z', '#33566a', 6) + S('M-600,60 H1700 M-600,-60 H1700 M200,-600 V200 M700,-600 V200', '#24424f', 5) + `<path d="M620,-600 L900,-600 L760,240 H520 Z" fill="#ffe2a0" opacity="${Q(luz * 45) / 100}" ${scr}/>` + P('M-60,-400 h200 v560 q-100,40 -200,20 Z', '#c0303a', 6, 'opacity=".6"'));
    s += obj('M-600,250 Q540,170 1700,250 V2600 H-600 Z', '#2b313e', '#171b24', 14) + S('M-600,274 Q540,194 1700,274', '#566078', 6);
    // terço e miudezas no painel
    s += G(120, 236, 1, P('M-60,0 V-70 Q-60,-86 -44,-86 H44 Q60,-86 60,-70 V0 Z', '#c98a4a', 6) + T(0, -32, 'CAFÉ', 30, '#3a1c0c')) + G(650, 206, 1, R(-90, -110, 180, 116, '#f4ecd6', 5, 4) + `<circle cx="0" cy="-66" r="26" fill="#c98d66" stroke="${INK}" stroke-width="4"/>` + P('M-34,-66 Q-36,-104 0,-104 Q36,-104 34,-66 L24,-80 H-24 Z', '#3a2418', 4) + P('M-46,0 Q-40,-40 0,-40 Q40,-40 46,0 Z', '#ffcf2e', 4), 5);
    // corpo do rádio
    const bz = vz * on; s += `<rect x="24" y="336" width="1050" height="640" rx="54" fill="#000" opacity=".45"/>` + obj(rect(20, 320, 1040, 630, 50), '#7a4a2c', '#4c2b18', 18) + S('M60,350 q300,24 900,0 M50,900 q400,-20 980,6 M46,440 q10,200 0,420', '#94613c', 6, 'opacity=".6"') + R(52, 352, 976, 566, '#23262e', 7, 34) + `<rect x="60" y="360" width="960" height="550" rx="28" fill="none" stroke="#c9a13a" stroke-width="6"/>`;
    // dial
    const DX0 = 130, DX1 = 950, fx = lerp(DX0, DX1, fr); s += clip(rect(90, 392, 900, 190, 18), R(90, 392, 900, 190, on ? '#ffb347' : '#4a3a28', 0) + (on ? glow(540, 490, 560, 'wh', 0.4, 170) : '') + [...Array(41)].map((_, i) => { const x = lerp(DX0, DX1, i / 40), b = i % 5 === 0; return R(x - 2, b ? 470 : 486, b ? 5 : 3, b ? 42 : 26, '#3a1c0c', 0); }).join('') + ['530', '600', '700', '850', '1000', '1200', '1400', '1600', '1700'].map((n, i) => T(Q(lerp(DX0, DX1, i / 8)), 456, n, 32, '#3a1c0c')).join('') + T(168, 562, 'AM', 40, '#7a1a14') + T(880, 562, 'kHz', 32, '#3a1c0c') + S(`M330,548 ${[...Array(28)].map((_, i) => `L${330 + i * 15},${Q(548 + Math.sin(t * 34 + i * 1.9) * 17 * bz * (0.4 + 0.6 * Math.abs(Math.sin(t * 5 + i * 0.4))) + Math.sin(t * 90 + i * 7) * 3 * on)}`).join(' ')}`, '#7a1a14', 5) + R(fx - 5 + Math.sin(t * 30) * (1 - bz) * 1.2, 392, 10, 190, '#e0242e', 3) + P('M90,392 H420 L340,582 H90 Z', '#fff', 0, 'opacity=".15"')) + `<rect x="90" y="392" width="900" height="190" rx="18" fill="none" stroke="${INK}" stroke-width="9"/>`;
    // alto-falante
    const pu = bz * (0.5 + 0.5 * Math.sin(t * 38)) * (0.55 + 0.45 * Math.sin(t * 6.3)), cx = 330, cy = 748; s += `<circle cx="${cx}" cy="${cy}" r="146" fill="#111318" stroke="${INK}" stroke-width="9"/><circle cx="${cx}" cy="${cy}" r="${Q(124 + pu * 6)}" fill="#2c303a" stroke="#4a5060" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="${Q(88 + pu * 9)}" fill="none" stroke="#4a5060" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="${Q(44 + pu * 11)}" fill="#171a21" stroke="#6a7286" stroke-width="6"/>` + S(`M${cx - 26},${Q(cy - 18 - pu * 5)} q12,-18 34,-14`, '#aab2c8', 6) + S([...Array(9)].map((_, i) => { const y = cy - 112 + i * 28, w = Math.sqrt(Math.max(0, 142 * 142 - (y - cy) * (y - cy))); return `M${Q(cx - w)},${y} H${Q(cx + w)}`; }).join(' '), '#c9a13a', 7);
    for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1; s += `<circle cx="${cx}" cy="${cy}" r="${Q(150 + q * 170)}" fill="none" stroke="#ffb347" stroke-width="7" opacity="${Q((1 - q) * bz * 55) / 100}"/>`; }
    // botões giratórios e teclas
    const knob = (x, y, r, a) => `<circle cx="${x + 5}" cy="${y + 8}" r="${r + 4}" fill="#000" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r}" fill="#d9c7a0" stroke="${INK}" stroke-width="8"/><circle cx="${x}" cy="${y}" r="${r * 0.7}" fill="#b39c6a" stroke="${INK}" stroke-width="4"/>` + `<g transform="translate(${x},${y}) rotate(${Q(a)})">` + S(`M0,${-r * 0.25} V${-r * 0.62}`, '#7a1a14', 10) + '</g>' + S([...Array(12)].map((_, i) => { const q = i * Math.PI / 6 + a / 57.3; return `M${Q(x + Math.cos(q) * r * 0.82)},${Q(y + Math.sin(q) * r * 0.82)} L${Q(x + Math.cos(q) * r * 0.95)},${Q(y + Math.sin(q) * r * 0.95)}`; }).join(' '), '#6a5630', 5);
    s += knob(880, 720, 84, -140 + fr * 280) + knob(640, 690, 56, 40) + T(880, 846, 'SINTONIA', 26, '#c9a13a') + T(640, 780, 'VOLUME', 24, '#c9a13a') + [0, 1, 2].map(i => R(530 + i * 78, 812, 66, 50, i === 0 ? '#c0303a' : '#d9c7a0', 6, 8) + T(563 + i * 78, 846, ['AM', 'OC', 'FM'][i], 22, i === 0 ? '#fff' : '#3a1c0c')).join('') + T(770, 896, 'MANTIQUEIRA · 3 FAIXAS', 22, '#8a7a5a', 'letter-spacing="3"') + `<circle cx="960" cy="622" r="11" fill="${on ? '#ff5a3a' : '#4a1a14'}" stroke="${INK}" stroke-width="4"/>`;
    s += on ? glow(540, 490, 800, 'am', 0.42 + 0.1 * bz * Math.sin(t * 9), 360) : '';
    // papel e lápis
    s += `<g transform="translate(540,1330) rotate(-3)"><rect x="-394" y="-232" width="800" height="520" fill="#000" opacity=".4"/>` + P('M-400,-250 L396,-244 L402,268 L-60,262 L-392,270 Z', '#f6eccb', 7) + S([...Array(6)].map((_, i) => `M-376,${-150 + i * 72} H378`).join(' '), '#9fc0d8', 4) + S('M-310,-246 V262', '#e08a8a', 4) + S('M340,-244 l56,50', '#cbbd94', 5) + `<circle cx="-352" cy="-196" r="12" fill="#1a1f2a"/><circle cx="-352" cy="200" r="12" fill="#1a1f2a"/>`;
    const LN = ['SOBREVIVENTES', 'RIO MANSO', 'TEM ÁGUA', 'A CADA 10 MIN'], tot = LN.join('').length, ntc = nt * tot; let ac = 0, px = -286, py = -166; LN.forEach((l, i) => { const q = clamp((ntc - ac) / l.length), yy = -166 + i * 72 * 1.35 - 4, sz = 62; ac += l.length; if (q <= 0) return; const wd = l.length * 38, id = uid(); s += `<clipPath id="${id}"><rect x="-300" y="${yy - 60}" width="${Q(14 + wd * q)}" height="84"/></clipPath><text x="-290" y="${yy}" textLength="${wd}" lengthAdjust="spacingAndGlyphs" font-family="M9" font-size="${sz}" fill="#24407a" transform="skewX(0)" clip-path="url(#${id})">${l}</text>`; px = -286 + wd * q; py = yy; });
    if (nt > 0.98) s += S('M-296,56 q240,18 500,-4', '#c0303a', 8);
    if (o.mao !== false) { const wr = nt > 0 && nt < 1, wx = px + (wr ? Math.sin(t * 22) * 4 : 0), wy = py - 14 + (wr ? Math.sin(t * 31) * 13 : 0) + (nt >= 1 ? 40 : 0), K = CAST.kaua, B = { dir: [-0.5, -0.9], rim: '#ffcf8a', rimW: 6 }; const FF = (d, sh = 10, ex = '') => part(d, K.skin, B, 0, sh, ex);
      s += `<g transform="translate(${Q(wx + (nt <= 0 ? 60 : 0))},${Q(wy + (nt <= 0 ? 60 : 0))}) rotate(8) scale(.92)"><path d="M30,60 Q160,40 330,190 L700,560 L560,760 L120,240 Z" fill="#000" opacity=".22"/>` + part('M250,150 Q330,90 400,150 L1300,1060 L1000,1290 L210,330 Q190,220 250,150 Z', K.top, B, 0, 22, `<path d="M236,300 L400,140 M262,336 L432,170" stroke="${K.top[1]}" stroke-width="12"/>`) + FF('M96,20 Q180,-30 270,60 Q360,150 330,230 Q290,310 220,300 Q130,270 90,190 Q60,90 96,20 Z', 18) + FF('M60,170 Q50,140 84,128 Q140,120 190,170 Q210,210 176,226 Q110,232 60,170 Z') + FF('M44,126 Q36,92 74,84 Q140,80 188,130 Q206,168 170,180 Q96,184 44,126 Z') + part('M0,0 L14,-34 L196,-250 L230,-222 L36,-14 Z', ['#f2c230', '#b3861a'], B, 0, 6) + P('M0,0 L14,-34 L36,-14 Z', '#ecd2a0', 5) + P('M0,0 l5,-12 l8,7 Z', '#222', 0) + P('M196,-250 L212,-270 L246,-240 L230,-222 Z', '#ff8a94', 5) + FF('M34,72 Q20,44 48,30 Q84,16 120,20 Q180,30 196,80 Q190,120 150,122 Q90,120 34,72 Z') + FF('M28,-20 Q24,-52 56,-58 Q90,-58 140,-18 Q190,20 190,62 Q170,92 130,66 Q70,26 28,-20 Z', 10, `<path d="M32,-28 Q36,-50 58,-48 Q66,-36 56,-22 Q42,-14 32,-28 Z" fill="#c08a66" stroke="${K.skin[1]}" stroke-width="3"/>`) + '</g>'; }
    s += '</g>' + mult('#5a6286', 0.35 * (1 - luz)) + (on ? glow(540, 960, 760, 'am', 0.16, 300) : '') + dustQ(t, [[80, 100], [1000, 100], [1000, 1200], [80, 1200]], 20, 5, '#ffe6b0');
    return s;
  }

  // =====================================================================
  // COMANDO — painel do lava-jato com o repetidor encostado
  // =====================================================================
  function comando(t, c, o = {}) {
    const k = clamp(o.k ?? 1), en = sstep(0, 0.5, k), ap = sstep(0.42, 0.56, k), on = k >= 0.5 ? 1 : 0, ver = on * (0.75 + 0.25 * Math.sin(t * 7)); let s = DEFS;
    s += R(-900, -900, 2900, 3800, '#2f6678', 0) + S([...Array(26)].map((_, i) => `M-900,${-300 + i * 92} H2000`).join(' ') + [...Array(30)].map((_, i) => `M${-860 + i * 96},-900 V1500`).join(' '), '#1d4554', 4) + P('M-900,1130 H2000 V1210 H-900 Z', '#c0392f', 6) + P('M-900,1210 H2000 V1560 H-900 Z', '#c9dce0', 6) + P('M-900,1560 H2000 V3000 H-900 Z', '#26343f', 7) + S('M-900,1680 H2000 M200,1560 L100,1960 M760,1560 L820,1960', '#18232c', 5);
    s += P('M390,240 h92 v88 h-92 Z M-80,790 h92 v88 h-92 Z', '#5a6a6c', 4);
    // vão ao fundo com escova girando
    { const a = t * 420 * on; s += clip(rect(-140, 300, 330, 1260), R(-140, 300, 330, 1260, '#0d1822', 0) + escova(40, 470, 1500, 130, VM, a, 5) + (on ? bolhas(t, -120, 1500, 300, 900, 9, 2) : '')) + R(-140, 300, 330, 1260, 'none', 9); }
    s += S('M720,-900 V300 M800,-900 V300', INK, 34) + S('M720,-900 V300', '#d9a02e', 22) + S('M800,-900 V300', '#4fa870', 22);
    // gabinete
    s += obj(rect(420, 290, 580, 860, 26), '#8d99a8', '#5c6775', 20) + `<rect x="446" y="316" width="528" height="808" rx="16" fill="none" stroke="#6a7686" stroke-width="6"/>` + [[448, 318], [972, 318], [448, 1122], [972, 1122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#c9a13a" stroke="${INK}" stroke-width="4"/>`).join('') + R(480, 350, 460, 92, '#1f5fc4', 6, 10) + T(710, 416, 'JATO BOM', 62, '#ffd02e', 'letter-spacing="4"');
    s += R(480, 466, 460, 96, '#0c1410', 6, 10) + T(710, 534, on ? 'LAVANDO' + '.'.repeat(1 + Math.floor(t * 3) % 3) : 'PARADO', 56, on ? '#5dff9a' : '#4a7a5a', 'letter-spacing="4"');
    const luzv = (x, y, col, a) => `<circle cx="${x}" cy="${y}" r="34" fill="#22262e" stroke="${INK}" stroke-width="7"/><circle cx="${x}" cy="${y}" r="24" fill="${a > 0.2 ? col : lc(col, '#101418', 0.75)}"/><circle cx="${x - 8}" cy="${y - 9}" r="6" fill="#fff" opacity=".6"/>`;
    s += luzv(560, 624, '#ff4a3a', 1 - on) + luzv(860, 624, '#4fff8a', ver) + T(560, 692, 'PARADO', 24, '#20242c') + T(860, 692, 'LIGADO', 24, '#20242c');
    const bot = (x, y, txt, col, ap) => R(x - 104, y - 84, 208, 200, '#3a424e', 7, 16) + `<circle cx="${x}" cy="${y}" r="74" fill="#1a1e26" stroke="${INK}" stroke-width="7"/><circle cx="${x}" cy="${y + 10 - ap * 10}" r="60" fill="${lc(col, '#000000', 0.45)}" stroke="${INK}" stroke-width="6"/><circle cx="${x}" cy="${Q(y - 8 + ap * 14)}" r="60" fill="${col}" stroke="${INK}" stroke-width="6"/><path d="M${x - 34},${Q(y - 28 + ap * 14)} q14,-22 40,-22" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>` + T(x, y + 104, txt, 34, '#fff');
    s += bot(586, 812, 'INICIAR', on ? '#3fe07a' : '#2fae5a', ap) + bot(832, 812, 'SECAR', '#f2b33a', 0) + bot(586, 1024, 'CERA', '#2a8fe0', 0) + G(832, 1024, 1, R(-104, -84, 208, 200, '#f2c230', 7, 16) + `<circle r="70" fill="#c0202a" stroke="${INK}" stroke-width="8"/>` + T(0, 14, 'PARE', 38, '#fff') + T(0, 104, 'EMERGÊNCIA', 24, '#1a1a20'));
    s += S('M520,1150 V1560 M900,1150 V1400 Q900,1480 960,1480 H1300', INK, 28) + S('M520,1150 V1560 M900,1150 V1400 Q900,1480 960,1480 H1300', '#3a424e', 17) + G(1080, 640, 1, R(-46, -120, 170, 240, '#f4ecd6', 5, 4) + T(38, -76, 'LIGOU?', 30, '#c0303a') + S('M-20,-44 h110 M-20,-16 h90 M-20,12 h110 M-20,40 h70', '#8a7a5a', 6), 4);
    s += mult('#4a5c7c', 0.5);
    s += glow(860, 624, 420, 'gr', 0.75 * ver) + glow(586, 812, 420, 'gr', 0.5 * ver) + (on ? glow(300, 700, 700, 'gr', 0.18 * ver, 900) : glow(560, 624, 260, 'rd', 0.5));
    // repetidor encostado de lado: o ombro aperta INICIAR
    const id = who(o.who || 'f1', 'z1'), W0 = { dir: [0.8, -0.4], rim: lc('#9fb8d0', '#7dffb0', on), rimW: 11 }, x = lerp(-420, 246, en), tz = lerp(3, 9, ap) + Math.sin(t * 1.4) * 0.8, E = 1.12;
    // a mão do lado do painel cai em cima do INICIAR (alvo levado para o espaço do tronco)
    const ax = (572 - x) / E, ay = (820 + ap * 4 - 1212) / E, q = -tz / 57.3, tx = ax * Math.cos(q) - ay * Math.sin(q), ty = ax * Math.sin(q) + ay * Math.cos(q), B = window.RIG.arm('R', tx, ty, 1);
    s += drawChar({ who: id, pose: { ...POSES.idle, torso: tz, head: lerp(8, 14, ap), uaL: 12, faL: -8, uaR: lerp(-10, B.uaR, ap), faR: lerp(6, B.faR, ap), thL: -tz + 4, thR: -tz - 7, shL: 2, shR: 4, ...(o.pose || {}) }, handR: 'flat', face: { mouth: 0.25 + 0.1 * Math.sin(t * 2), turn: 0.6, look: [0.4, 0], ...(o.face || {}) }, light: W0, x: Q(x), y: 1212, scale: E, t });
    s += on ? bolhas(t, 40, 1700, 1000, 1200, 12, 19) : '';
    return s + dustQ(t, [[80, 200], [1000, 200], [1000, 1500], [80, 1500]], 16, 4, '#dff6ff');
  }

  // =====================================================================
  // REPRESA — Rio Manso à noite, idealizada
  // =====================================================================
  function represa(t, c, o = {}) {
    const L = clamp(o.luz ?? 1), k = clamp(o.k ?? 1), so = clamp(o.sonho ?? 0), HZ = 1010; let s = DEFS;
    const [g, gd] = grad(-300, HZ, ['#0a1440', '#1f3a80', '#4a6fb0', '#8f9fd0']); s += gd + par(c, 0.12, `<rect x="-2400" y="-1400" width="6000" height="2500" fill="url(#${g})"/>` + [...Array(90)].map((_, i) => { const r = rz(i * 23 + 1); return `<circle cx="${Q(-500 + r() * 2100)}" cy="${Q(-300 + r() * 1050)}" r="${Q(1.4 + r() * 3)}" fill="#f0f5ff" opacity="${Q((0.4 + 0.5 * Math.abs(Math.sin(t * (0.6 + r()) + i))) * 100) / 100}"/>`; }).join('') + `<path d="M-600,560 Q300,240 1700,-160 L1700,60 Q400,440 -600,760 Z" fill="#c9d8ff" opacity=".1"/>` + moon(230, 420, 74));
    s += par(c, 0.22, [[160, 640, 1.2], [900, 520, 1.5]].map(([x, y, q], i) => nuvem(x + t * 5, y, q, '#6f86c4', 0.4)).join(''));
    s += par(c, 0.3, P('M-1800,1100 V800 L-1100,660 L-600,760 L-200,640 L200,760 L620,640 L1000,730 L1500,620 L2600,780 V1100 Z', '#2c437e', 5) + S('M-200,640 L-140,740 M620,640 L680,730 M1500,620 L1420,740', '#5a7ab8', 5, 'opacity=".5"')) + par(c, 0.45, P('M-1800,1100 V930 Q-1200,790 -700,880 T200,870 Q500,800 760,880 T1500,840 T2600,900 V1100 Z', '#1b3060', 5) + S([...Array(46)].map((_, i) => `M${-700 + i * 50},${Q(890 + Math.sin(i * 1.3) * 18)} l14,-40 l14,40`).join(' '), '#142550', 8));
    s += par(c, 0.6, fog(t, 960, 6, 3, 0.7, 2600, -700, 60));
    // água
    const [w, wd] = grad(HZ, 1920, ['#7fa0d8', '#2f549c', '#122a5c']); s += wd + `<rect x="-1400" y="${HZ}" width="3900" height="1900" fill="url(#${w})"/>`;
    { const r = rz(61); let a = '', b = ''; for (let i = 0; i < 46; i++) { const v = r(), y = HZ + 12 + v * v * 860, x = -200 + r() * 1480 + Math.sin(t * 0.7 + i) * 18, l = 26 + v * 130; (i % 2 ? a += `M${Q(x)},${Q(y)} q${Q(l / 2)},${Q(-4 - v * 8)} ${Q(l)},0` : b += `M${Q(x)},${Q(y)} q${Q(l / 2)},${Q(4 + v * 8)} ${Q(l)},0`); } s += S(a, '#b9d2ff', 5, 'opacity=".45"') + S(b, '#0e2250', 6, 'opacity=".5"'); }
    const trilha = (x, w0, col, n, op) => { let q = ''; for (let i = 0; i < n; i++) { const v = i / n, y = HZ + 14 + v * 720; const ww = w0 * (0.5 + v * 1.3) * (0.6 + 0.4 * Math.sin(t * 2.6 + i * 1.7)); q += `<ellipse cx="${Q(x + Math.sin(t * 1.5 + i * 2.1) * 12 * v)}" cy="${Q(y)}" rx="${Q(ww)}" ry="${Q(4 + v * 7)}" fill="${col}" opacity="${Q((1 - v * 0.8) * op * 100) / 100}"/>`; } return q; };
    s += trilha(230, 62, '#eaf2ff', 16, 0.6);
    // barragem com comportas e casinha de luz
    s += obj('M560,930 H1700 V1140 Q1100,1150 520,1090 Z', '#a9b4c9', '#6a769a', 16) + P('M548,906 H1700 V936 H548 Z', '#c9d2e2', 6) + S([...Array(12)].map((_, i) => `M${580 + i * 60},906 V874`).join(' ') + ' M560,874 H1700', '#dfe6f2', 6) + [0, 1, 2].map(i => R(640 + i * 150, 972, 92, 104, '#4a5880', 6, 8) + P(`M${650 + i * 150},1000 h72 V${1110} q-36,${Q(14 + 5 * Math.sin(t * 4 + i))} -72,0 Z`, '#dcecff', 0, 'opacity=".85"') + S(`M${662 + i * 150},${Q(1010 + (t * 90 + i * 20) % 40)} v30 M${686 + i * 150},${Q(1004 + (t * 110 + i * 9) % 40)} v36 M${708 + i * 150},${Q(1010 + (t * 100) % 40)} v28`, '#8fb4e8', 5)).join('') + fog(t * 2, 1120, 3, 8, 0.6, 700, 560, 36);
    // torre de tomada d'água
    const TX = 430, vt = 0.75 + 0.25 * Math.sin(t * 2), li = L * sstep(0, 0.4, k);
    s += trilha(TX, 50, '#ffd98a', 18, 0.95 * li) + `<ellipse cx="${TX}" cy="1140" rx="120" ry="18" fill="#0e2250" opacity=".6"/>` + obj(`M${TX - 70},1140 L${TX - 56},720 H${TX + 56} L${TX + 70},1140 Z`, '#d9dfe9', '#8a96b4', 18) + S(`M${TX - 62},860 H${TX + 62} M${TX - 66},1000 H${TX + 66}`, '#8a96b4', 6) + P(`M${TX - 76},700 H${TX + 76} V728 H${TX - 76} Z`, '#c0392f', 6) + S(`M${TX - 72},700 V664 M${TX - 24},700 V664 M${TX + 24},700 V664 M${TX + 72},700 V664 M${TX - 76},664 H${TX + 76}`, '#e6ecf6', 6) + R(TX - 46, 600, 92, 100, li > 0.1 ? '#ffe9a8' : '#33486e', 7, 6) + S(`M${TX},600 V700 M${TX - 46},650 H${TX + 46}`, INK, 5) + P(`M${TX - 66},604 L${TX},540 L${TX + 66},604 Z`, '#c0392f', 7) + S(`M${TX},540 V480`, INK, 9) + `<circle cx="${TX}" cy="474" r="11" fill="#ff5a3a" opacity="${Math.sin(t * 5) > 0 ? 1 : 0.3}"/>` + R(TX - 18, 800, 36, 46, li > 0.1 ? '#ffd98a' : '#33486e', 5, 4) + R(TX - 18, 920, 36, 46, li > 0.1 ? '#ffd98a' : '#33486e', 5, 4) + T(TX, 1096, 'TORRE 2', 24, '#33406a');
    if (li > 0.02) { const a = Math.sin(t * 0.6) * 0.16; s += glow(TX, 650, 520, 'am', 0.75 * li * (0.8 + 0.2 * vt)) + [0, 1].map(q => { const d = q ? 1 : -1, y = 650 + a * 1000 * d; return `<path d="M${TX},640 L${TX + d * 1200},${Q(y - 170)} V${Q(y + 110)} L${TX},662 Z" fill="#ffe9a8" opacity="${Q(li * 17) / 100}" ${scr}/>`; }).join(''); }
    // passarela, barquinho, casas com luz, píer
    s += S(`M${TX + 60},880 H600`, INK, 20) + S(`M${TX + 60},880 H600`, '#c9d2e2', 10) + S(`M${TX + 70},850 H600 M${TX + 90},880 V850 M${TX + 120},880 V850`, '#dfe6f2', 5);
    s += G(-20, 1010, 1, P('M-500,40 V-20 Q-200,-90 130,20 Q170,40 120,50 Z', '#17305a', 6) + [[-60, -40, '#d9785a'], [20, -26, '#e6bd72'], [84, -4, '#7fb4c8']].map(([x, y, cc]) => R(x - 30, y - 34, 60, 50, lc(cc, '#1b2a55', 0.35), 5) + P(`M${x - 38},${y - 32} L${x},${y - 64} L${x + 38},${y - 32} Z`, '#7a3f38', 5) + R(x - 11, y - 20, 22, 20, '#ffd98a', 3) + glow(x, y - 10, 76, 'am', 0.55)).join(''));
    s += G(760 + Math.sin(t * 0.3) * 20, 1330 + Math.sin(t * 1.3) * 5, 1, `<ellipse cy="24" rx="150" ry="14" fill="#0e2250" opacity=".55"/>` + obj('M-140,-20 H140 Q120,30 80,32 H-84 Q-124,28 -140,-20 Z', '#c97a42', '#7a4424', 10) + S('M-132,-8 H132', '#ffe0a0', 5) + S('M30,-20 V-96', INK, 9) + `<circle cx="30" cy="-104" r="15" fill="#fff0b0" stroke="${INK}" stroke-width="5"/>` + glow(30, -104, 150, 'am', 0.7) + P('M-60,-20 Q-56,-74 -26,-74 Q4,-74 6,-20 Z', '#33406a', 5) + `<circle cx="-26" cy="-92" r="22" fill="#33406a" stroke="${INK}" stroke-width="5"/>`, Math.sin(t * 1.1) * 1.6);
    // margem próxima
    s += par(c, 1.25, P('M-700,1760 Q-100,1600 300,1720 T1000,1700 T1900,1640 V2700 H-700 Z', '#0d1c38', 7) + S([...Array(30)].map((_, i) => { const x = -120 + i * 48, y = 1722 + Math.sin(i * 0.8) * 26, d = Math.sin(t * 1.2 + i * 0.5) * 9; return `M${x},${Q(y)} q${Q(d * 0.4)},-50 ${Q(d + (i % 2 ? 14 : -10))},${-90 - (i * 41) % 70}`; }).join(' '), '#16325a', 11) + G(880, 1700, 1, R(-8, -10, 16, 150, '#4a3a30', 5) + obj(rect(-170, -120, 340, 122, 12), '#1f6a3a', '#124424', 10) + T(0, -68, 'REPRESA', 48, '#fff') + T(0, -20, 'RIO MANSO', 44, '#ffe08a'), -3));
    { const r = rz(8); for (let i = 0; i < 12; i++) { const x = r() * 1080 + Math.sin(t * 0.7 + i) * 40, y = 1420 + r() * 330 + Math.cos(t * 0.9 + i * 2) * 26, a = Math.max(0, Math.sin(t * 1.8 + i * 1.7)); s += glow(x, y, 24, 'am', a) + `<circle cx="${Q(x)}" cy="${Q(y)}" r="4" fill="#fff6c0" opacity="${Q(a * 100) / 100}"/>`; } }
    // moldura de lembrança/imaginação
    if (so > 0.01) { const id = uid(); s += `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="540" cy="900" r="1050"><stop offset=".55" stop-color="#eaf2ff" stop-opacity="0"/><stop offset="1" stop-color="#eaf2ff" stop-opacity="${Q(so * 90) / 100}"/></radialGradient><rect x="-900" y="-900" width="2900" height="3800" fill="url(#${id})"/>`; }
    return s;
  }

  SETS.lavajato = { draw: lavajato, ref: { x: 540, y: 1000 }, grade: '#8a5a7a' };
  SETS.tunel = { draw: tunel, ref: { x: 540, y: 960 }, grade: '#1a4454' };
  SETS.portaaco = { draw: portaaco, ref: { x: 540, y: 960 }, grade: '#3a2a3a' };
  SETS.inventario = { draw: inventario, ref: { x: 540, y: 960 }, grade: '#3a3040' };
  SETS.fresta = { draw: fresta, ref: { x: 540, y: 960 }, grade: '#4a2a2a' };
  SETS.cao = { draw: cao, ref: { x: 540, y: 1100 }, grade: '#4a3a1a' };
  SETS.ruadia = { draw: ruadia, ref: { x: 540, y: 1100 }, grade: '#c98a4a' };
  SETS.radio = { draw: radio, ref: { x: 540, y: 900 }, grade: '#4a2f1a' };
  SETS.comando = { draw: comando, ref: { x: 540, y: 960 }, grade: '#14443a' };
  SETS.represa = { draw: represa, ref: { x: 540, y: 960 }, grade: '#1a2f6a' };
  Object.assign(LD, { frente, traseira, lateral, escova, corrida, corredores, pastel, mangueira, balde, esponja, bolhas, espuma });
})();
