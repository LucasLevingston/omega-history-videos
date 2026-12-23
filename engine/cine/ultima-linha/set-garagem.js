// set-garagem.js — GARAGEM SÃO GABRIEL (Viação Serra do Curral), eps. 09 a 18. Carregar DEPOIS de set-cidade.js (usa window.CID) e de aderecos.js.
// Tudo tem padrão; mesmo t = mesmo quadro; sem filtro de blur. Usa CAST.valter/g1/g2 e propSinalizador; se faltarem, entra um dublê. O 1040 está sem o retrovisor direito.
// LUGAR (manter igual no arco 2): rua na frente; portão de aço de correr no meio; portaria e guarita à DIREITA do portão; pátio com 41 ônibus; OFICINA (galpão do Tião) à esquerda, no fundo;
//   LAVADOR encostado no muro de TRÁS (o que cede no ep. 16); tanque de 12.000 L subterrâneo (só aparece na planta, não do lado de fora); escritório ao lado da portaria.
//
// SETS.garagem  exterior à noite. o:
//   bus 0..1 chega de costas pra câmera e para na frente do portão (padrão 1; 0 = sem ônibus) · 1..2 entra pelo portão (use portao:1) · farol 0..1 (1) · freio 0..1 · lit 0..1 salão (.35)
//   portao 0..1 corre pra esquerda e a luz do pátio vaza (0) · termo N° = termômetro preso no portão (ep. 13; padrão sem)
//   gente 0..1 (1) · valter {pose, face, sinal 0..1 = sinalizador aceso na mão, boca 0..1} · g1, g2 {pose, face} (aqui pose/face substituem a padrão inteira)
//   holofote -1..1 posição do facho no chão (padrão varre sozinho; 0 = em cima do ônibus) · holoOp 0..1 · repetidores N parados na rua (0)
//   aberto {580,1100,.72} · portão {580,1100,1} · guarita e muro {860,800,1.35} · trio {1036,680,2.8}
//   ROSTOS: valter 1036,567 · g1 942,579 · g2 1130,583
// SETS.guarita  contra-plongée médio. o: valter {pose, face, boca 0..1, sinal 0..1 (0 = apagado na mão), semSinal:true, propRot} · g1/g2 {pose, face} (null = some) · radio 0..1 (.6) · lanterna:false (use junto com g2:null)
//   aberto {540,960,1} · trio {540,700,1.6} · ROSTOS: valter 540,580 · g1 180,696 · g2 915,713
// SETS.sinalizador  do lugar do motorista, pelo para-brisa com orvalho. o: on 0..1 sinalizador aceso, vermelho pulsando no vidro e no painel (1) · boca 0..1 · face · pose · g1/g2 · maos:false · temp (14)
//   aberto {540,960,1} · Válter {540,760,1.7} (1.5 com {540,700}) · ROSTOS: valter 540,596 · g1 196,763 · g2 892,772
// SETS.planta  papel azul e giz. o.k 0..1: 0–.23 muro e título · .24–.41 portão e guarita · .42–.63 tanque 12.000 L DE DIESEL · .65–.8 oficina e lavador · .77–.9 41 ÔNIBUS · .84–1 o 1040 e a seta
//   aberto {540,960,1} · desenho {540,760,1.15} · tanque {716,650,2}
// SETS.saida   porta do lava-jato aberta, ônibus de frente vindo pra câmera. o: k 0..1 (0 na porta, 1 perto) · vel 0..1 (1; 0 = tudo parado; CONSTANTE no plano) · lit 0..1 (.3) · face (Bento) · motorista:false
//   aberto {540,1100,1} · com letreiro {540,1000,1} · rosto do Bento: s = (lerp(1236,1830,k)-760)/860 → x 540+165·s, y lerp(1236,1830,k)-489·s
// SETS.placa   estrada à noite pelo para-brisa, pórtico verde SÃO GABRIEL. o: k 0..1 (longe → cheio na tela) · vel (1; CONSTANTE no plano, multiplica t) · volante (graus) · maos:false · temp (14)
//   aberto {540,960,1} · placa em k=1 {550,640,1.3} · treme com o ônibus (still:true se parado)
// SETS.bancovazio  banco do fundo. o: item 'ambos'|'cracha'|'lanterna' (ambos) · luz 0..1 vermelho pulsando da frente (1) · pisca:true acende a lanterna
//   aberto {540,960,1} · objetos {580,1130,2} · crachá {668,1210,3}
// window.GAR: frente(t,x,y,s,{led,num,id,placa,lit,farol,quem,braco:false = com retrovisor,blindado:true = grade e trilho do Tião, ep. 12}) · tras · sacos · arame · torre · tambor · pneus · mato · cabine
(() => {
  const { P, R, S, G, T, Q, clip, DEFS, glow, cone, moon, fog, poca, papel } = window.CID;
  const SCR = 'style="mix-blend-mode:screen"';
  const LH = { dir: [0.5, -0.85], rim: '#eafaff', rimW: 7 }, LV = { dir: [0.2, 0.95], rim: '#ff5a48', rimW: 11 };

  // ---------- elenco: usa valter/g1/g2 se existirem; senão um dublê parecido (resolvido na hora de desenhar) ----------
  const dub = (id, mk) => { if (CAST[id]) return id; const k = 'gar_' + id; if (!CAST[k]) CAST[k] = { ...CAST.bento, badge: false, nameTag: null, jacket: null, zombie: false, keep: false, torn: 0, bags: false, cuff: null, ...mk }; return k; };
  const VALTER = () => dub('valter', { skin: ['#d9a07a', '#a87152'], hair: ['#8d8a86', '#5c5a58'], hairHi: '#c9c5bf', top: ['#7d8ea6', '#536177'], topIn: '#3c475a', pants: ['#3a3d48', '#23252d'], outfit: 'colete', mustache: true, gray: '#e4e0d8', wrinkles: 1, forehead: true, build: 1.12, stubble: false });
  const G1 = () => dub('g1', { skin: ['#7a4e34', '#553522'], hair: ['#1a120e', '#0a0605'], hairStyle: 'cap', capColor: ['#3f5a7a', '#283b52'], capUp: 12, top: ['#5a6a4a', '#3b4730'], topIn: '#2a3322', outfit: null });
  const G2 = () => dub('g2', { skin: ['#e0ac84', '#ab7a5a'], hair: ['#5a2d1e', '#331710'], hairStyle: 'pony', band: '#f2b33a', lashes: true, stubble: false, top: ['#8a4a3a', '#5e3026'], topIn: '#3f1f18', outfit: null, build: 0.94 });
  const ZF = i => { const id = 'f' + (i % 6 + 1); return CAST[id] ? id : 'z' + (i % 6 + 1); };
  const sinal = (t, on) => (typeof propSinalizador === 'function' ? propSinalizador(t, { on }) : `<g data-h="0,10,0,1">${obj('M-16,-6 H16 V46 H-16 Z', '#2a2d35', '#15171c', 4)}${obj('M-20,-22 H92 V8 H-20 Z', '#f0702a', '#a8441a', 6)}${P('M84,-28 H100 V14 H84 Z', '#c9ccd2', 4)}${on ? `<circle cx="106" cy="-7" r="13" fill="#fff0e0"/>` + glow(106, -7, 150, 'rd', on) : ''}</g>`);
  const pulso = t => 0.72 + 0.2 * Math.sin(t * 7.3) + 0.08 * Math.sin(t * 23);

  // ---------- objetos ----------
  // ônibus de frente; chão em y=0, largura 640, altura 760. o: led, num, farol 0..1, lit 0..1, quem (Bento ao volante), braco (retrovisor direito quebrado), blindado
  function frente(t, x, y, s, o = {}) {
    const li = o.lit ?? 0, fa = o.farol ?? 0; let b = `<ellipse cx="0" cy="2" rx="370" ry="26" fill="#000" opacity=".5"/>`;
    b += R(-280, -90, 96, 92, '#15161b', 6, 14) + R(184, -90, 96, 92, '#15161b', 6, 14) + S('M-262,-80 v70 M-240,-80 v70 M-218,-80 v70 M202,-80 v70 M224,-80 v70 M246,-80 v70', '#2e3038', 5);
    b += obj('M-320,-60 L-322,-640 Q-318,-752 -230,-758 Q0,-774 230,-758 Q318,-752 322,-640 L320,-60 Q0,-44 -320,-60 Z', '#e9ecef', '#a3abb5', 18);
    b += R(-236, -742, 472, 66, '#0d0e13', 5, 10) + T(o.num ? -46 : 0, -694, o.led || 'ÚLTIMA LINHA', 42, li > 0.3 || o.aceso ? '#ffb02e' : '#6b5326', 'letter-spacing="2"') + (o.num ? T(182, -696, o.num, 32, li > 0.3 || o.aceso ? '#ffb02e' : '#6b5326') : '');
    const vd = 'M-296,-340 L-292,-630 Q-288,-654 -262,-656 Q0,-668 262,-656 Q288,-654 292,-630 L296,-340 Q0,-322 -296,-340 Z';
    let v = R(-330, -680, 660, 380, '#0e1a2a', 0) + (li ? R(-330, -680, 660, 380, '#7fd8cc', 0, 0, `opacity="${Q(li * 60) / 100}"`) + S('M-120,-650 L-40,-520 M120,-650 L40,-520', '#eafff8', 14, `opacity="${li * 0.8}"`) + [[-210, 0.8], [-96, 0.62], [40, 0.55]].map(([q, z]) => G(q, -334, z, `<g fill="#1a2838"><circle cx="0" cy="-150" r="44"/><path d="M-76,0 Q-70,-100 0,-104 Q70,-100 76,0 Z"/></g>`)).join('') : '');
    if (o.quem) v += drawChar({ who: o.quem, pose: { ...POSES.idle, ...RIG.arm('L', -50, -110), ...RIG.arm('R', 50, -110), front: 1 }, face: { brow: 'worry', look: [0.2, 0.1], ...(o.face || {}) }, light: { dir: [0, 0.9], rim: '#bff6ea', rimW: 7 }, x: 165, y: -300, scale: 0.44, legs: false, t }) + `<ellipse cx="165" cy="-330" rx="86" ry="30" fill="none" stroke="${INK}" stroke-width="16"/><ellipse cx="165" cy="-330" rx="86" ry="30" fill="none" stroke="#2b2f3a" stroke-width="9"/>`;
    v += P('M-250,-330 L-90,-670 H-20 L-180,-330 Z M60,-330 L200,-670 H222 L82,-330 Z', '#cfe6ff', 0, 'opacity=".12"');
    b += clip(vd, v) + P(vd, 'none', 9) + S('M0,-664 V-332', INK, 8) + S('M-250,-338 L-96,-396 M40,-336 L190,-396', '#14161c', 8);
    b += P('M-321,-300 H321 V-214 H-321 Z', '#2f6fd0', 6) + S('M-319,-203 H319', '#f2b33a', 9) + T(0, -240, o.id || '1040', 50, '#fff', 'letter-spacing="4"') + S('M-310,-288 H310', '#6fa0ea', 5);
    b += P('M-326,-120 H326 V-56 Q0,-34 -326,-56 Z', '#3a3f4c', 7) + R(-84, -112, 168, 44, '#d8dade', 4, 5) + T(0, -80, o.placa || 'ULT-1040', 27, '#1a1d26') + S('M-120,-180 H120 M-120,-162 H120 M-120,-144 H120', '#7d8590', 6);
    for (const sx of [-1, 1]) b += R(sx * 240 - 58, -190, 116, 58, '#23262f', 6, 16) + `<ellipse cx="${sx * 262}" cy="-161" rx="27" ry="22" fill="${fa > 0.2 ? '#fff6d0' : '#8a92a0'}"/><ellipse cx="${sx * 210}" cy="-161" rx="17" ry="17" fill="${fa > 0.2 ? '#ffe39a' : '#626a78'}"/>` + (fa ? glow(sx * 255, -161, 190, 'am', 0.75 * fa) : '');
    b += S('M322,-610 q62,-14 62,40', INK, 13) + R(360, -574, 46, 128, '#20242c', 5, 10) + P('M367,-564 h32 v106 h-32 Z', '#4a6480', 3);
    b += o.braco === false ? S('M-322,-610 q-62,-14 -62,40', INK, 13) + R(-406, -574, 46, 128, '#20242c', 5, 10) : S('M-322,-610 q-46,-8 -40,30 l-18,24 l14,16', INK, 12);
    if (o.blindado) b += S([-240, -160, -80, 80, 160, 240].map(q => `M${q},-664 V-334`).join(' ') + ' M-296,-560 H296 M-296,-450 H296', INK, 15) + S([-240, -160, -80, 80, 160, 240].map(q => `M${q},-664 V-334`).join(' ') + ' M-296,-560 H296 M-296,-450 H296', '#8a909c', 8) + obj('M-380,-150 H380 V-112 H-380 Z M-370,-96 H370 V-66 H-370 Z', '#8a5a44', '#5c3a2c', 6);
    return G(x, y, s, b);
  }
  // o mesmo ônibus visto por trás
  function tras(t, x, y, s, o = {}) {
    const li = o.lit ?? 0.35, fa = o.farol ?? 1; let b = `<ellipse cx="0" cy="2" rx="380" ry="28" fill="#000" opacity=".55"/>`;
    b += R(-284, -100, 104, 102, '#15161b', 6, 14) + R(180, -100, 104, 102, '#15161b', 6, 14) + S('M-262,-90 v80 M-236,-90 v80 M-210,-90 v80 M204,-90 v80 M230,-90 v80 M256,-90 v80', '#2e3038', 5);
    b += S('M-322,-640 q-58,-10 -58,34', INK, 13) + R(-404, -608, 44, 116, '#20242c', 5, 10) + S('M322,-640 q46,-8 40,28 l16,22 l-12,14', INK, 12);
    b += obj('M-320,-64 L-322,-650 Q-316,-752 -230,-756 Q0,-770 230,-756 Q316,-752 322,-650 L320,-64 Q0,-50 -320,-64 Z', '#dfe3e8', '#99a2ad', 18);
    const vd = 'M-250,-440 L-246,-642 Q-240,-664 -216,-666 Q0,-674 216,-666 Q240,-664 246,-642 L250,-440 Q0,-428 -250,-440 Z';
    b += clip(vd, R(-260, -690, 520, 270, '#0e1a2a', 0) + R(-260, -690, 520, 270, '#7fd8cc', 0, 0, `opacity="${Q(li * 70) / 100}"`) + S('M-60,-668 L-20,-560 M60,-668 L20,-560', '#eafff8', 12, `opacity="${li}"`) + [[-150, 0.62], [20, 0.5], [120, 0.62]].map(([q, z]) => G(q, -424, z, `<g fill="#152230"><circle cx="0" cy="-138" r="42"/><path d="M-72,0 Q-66,-92 0,-96 Q66,-92 72,0 Z"/></g>`)).join('') + P('M-190,-430 L-60,-680 H0 L-130,-430 Z', '#cfe6ff', 0, 'opacity=".12"')) + P(vd, 'none', 9);
    b += R(-90, -736, 180, 52, '#0d0e13', 5, 8) + T(0, -697, '1040', 42, '#ffb02e', 'letter-spacing="3"') + [-280, 280].map(q => `<circle cx="${q}" cy="-716" r="11" fill="#ff5a3a" stroke="${INK}" stroke-width="4"/>`).join('');
    b += P('M-321,-400 H321 V-318 H-321 Z', '#2f6fd0', 6) + S('M-319,-307 H319', '#f2b33a', 9) + T(0, -345, 'VIAÇÃO SERRA DO CURRAL', 36, '#fff', 'letter-spacing="1"');
    b += R(-190, -286, 380, 130, '#b9c0c9', 5, 8) + S('M-170,-262 H170 M-170,-240 H170 M-170,-218 H170 M-170,-196 H170 M-170,-174 H170', '#5c6470', 7) + P('M-300,-270 h84 v46 h-84 Z', '#f2d24a', 4) + T(-258, -240, 'DEVAGAR', 15, '#1a1a1a');
    b += P('M-326,-134 H326 V-66 Q0,-46 -326,-66 Z', '#3a3f4c', 7) + R(-76, -124, 152, 44, '#d8dade', 4, 5) + T(0, -92, 'ULT-1040', 25, '#1a1d26') + S('M-240,-150 q30,-22 70,-4 M120,-292 q40,16 60,-6 M230,-180 q30,10 50,-8', '#8d8674', 6, 'opacity=".7"');
    const fr = o.freio ?? 0.6; for (const sx of [-1, 1]) b += R(sx * 272 - 36, -294, 72, 140, '#3a1414', 5, 12) + `<rect x="${sx * 272 - 26}" y="-284" width="52" height="56" rx="8" fill="#ff4a34" opacity="${0.45 + 0.55 * fr}"/><rect x="${sx * 272 - 26}" y="-222" width="52" height="28" rx="6" fill="#ffae3a" opacity=".7"/><rect x="${sx * 272 - 26}" y="-188" width="52" height="26" rx="6" fill="#d8dade" opacity=".7"/>` + glow(sx * 272, -256, 190, 'rd', 0.3 + 0.5 * fr);
    return G(x, y, s, b);
  }
  function sacos(x0, x1, y, rows, h, seed, cols = ['#b5a57e', '#857650']) { const r = rng(seed); r(); let s = ''; const w = h * 2.3;
    for (let j = 0; j < rows; j++) for (let x = x0 - (j % 2) * w * 0.5; x < x1 - w * 0.25; x += w * 0.96) { const d = (r() - 0.5) * h * 0.12, yy = y - (j + 1) * h * 0.86 + d, ww = w * (0.98 + r() * 0.06), q = h * 0.32;
      s += P(`M${Q(x + q)},${Q(yy)} Q${Q(x + ww / 2)},${Q(yy - h * 0.12)} ${Q(x + ww - q)},${Q(yy)} Q${Q(x + ww + q * 0.4)},${Q(yy + h * 0.5)} ${Q(x + ww - q)},${Q(yy + h)} Q${Q(x + ww / 2)},${Q(yy + h * 1.08)} ${Q(x + q)},${Q(yy + h)} Q${Q(x - q * 0.4)},${Q(yy + h * 0.5)} ${Q(x + q)},${Q(yy)} Z`, cols[(j + (r() > 0.75 ? 1 : 0)) % 2 ? 1 : 0], Math.max(2.5, h * 0.09)) + S(`M${Q(x + q * 1.3)},${Q(yy + h * 0.22)} Q${Q(x + ww / 2)},${Q(yy + h * 0.1)} ${Q(x + ww - q * 1.4)},${Q(yy + h * 0.22)}`, '#e6d9b4', Math.max(1.5, h * 0.06), 'opacity=".6"') + (h > 40 ? S(`M${Q(x + ww - q * 1.2)},${Q(yy + h * 0.2)} v${Q(h * 0.6)} M${Q(x + ww * 0.3)},${Q(yy + h * 0.6)} h${Q(ww * 0.2)}`, '#5c5136', 3) : ''); }
    return s; }
  // concertina em cima do muro
  const arame = (x0, x1, y, r = 26, w = 4) => { let d = '', f = ''; for (let x = x0, i = 0; x < x1; x += r * 1.15, i++) { d += `M${Q(x)},${y} a${r},${r * 1.15} 0 1 1 1,0 `; f += `M${Q(x - r * 0.8)},${Q(y - r * 1.9)} l${Q(r * 0.3)},${Q(-r * 0.3)} m${Q(r * 1.1)},${Q(r * 0.8)} l${Q(r * 0.36)},${Q(-r * 0.1)} `; }
    return S(d, INK, w * 2) + S(d, '#8d97ac', w * 0.8) + S(f, '#c9d3e6', w * 0.7) + S(`M${x0 - r},${y - r * 1.1} H${x1 + r}`, '#5a6278', w * 0.8); };
  const pneus = (x, y, s, n, r = 0) => G(x, y, s, [...Array(n)].map((_, i) => `<ellipse cx="${(i % 2) * 8}" cy="${-22 - i * 40}" rx="78" ry="30" fill="#1f222b" stroke="${INK}" stroke-width="6"/>` + S(`M${-62 + (i % 2) * 8},${-20 - i * 40} q62,28 126,0`, '#4a5060', 5) + S(`M${-44 + (i % 2) * 8},${-6 - i * 40} l6,-8 M${-10 + (i % 2) * 8},${2 - i * 40} l4,-9 M${30 + (i % 2) * 8},${-1 - i * 40} l-2,-9`, '#0d0e13', 5)).join('') + `<ellipse cx="${((n - 1) % 2) * 8}" cy="${-34 - (n - 1) * 40}" rx="38" ry="13" fill="#0a0b10" stroke="#3a3f4c" stroke-width="4"/>`, r);
  const tambor = (x, y, s, col, tx) => G(x, y, s, `<ellipse cx="0" cy="4" rx="80" ry="14" fill="#000" opacity=".4"/>` + obj('M-66,-190 V-10 Q0,14 66,-10 V-190 Z', col[0], col[1], 14) + `<ellipse cx="0" cy="-190" rx="66" ry="18" fill="${col[1]}" stroke="${INK}" stroke-width="6"/><circle cx="26" cy="-192" r="8" fill="${INK}"/>` + S('M-66,-130 Q0,-110 66,-130 M-66,-64 Q0,-44 66,-64', INK, 5) + S('M-50,-170 V-30', '#fff', 6, 'opacity=".25"') + (tx ? T(4, -84, tx, 26, '#1a1a1a') : ''));
  const mato = (t, x, y, s, seed, col = '#2c5244', col2 = '#48785c') => { const r = rng(seed); r(); let a = '', b = ''; for (let i = 0; i < 15; i++) { const q = -90 + i * 13 + r() * 8, h = 60 + r() * 110, w = (q / 90) * 46 + Math.sin(t * 1.2 + i * 0.7 + seed) * 7; const d = `M${Q(q)},4 Q${Q(q + w * 0.2)},${Q(-h * 0.6)} ${Q(q + w)},${Q(-h)} `; if (i % 3) a += d; else b += d; } return G(x, y, s, S(a, INK, 13) + S(a, col, 8) + S(b, INK, 12) + S(b, col2, 7)); };
  const mariposa = (t, x, y, i, r = 60, s = 0.6) => { const a = t * (2.1 + i * 0.37) + i * 2.1, f = Math.abs(Math.sin(t * 24 + i)); return `<g transform="translate(${Q(x + Math.cos(a) * r)},${Q(y + Math.sin(a * 1.4) * r * 0.5)}) scale(${s})"><path d="M0,0 L${Q(-16 * f - 3)},-10 L${Q(-12 * f - 2)},7 Z M0,0 L${Q(16 * f + 3)},-10 L${Q(12 * f + 2)},7 Z" fill="#efe6c8" stroke="#5a4a34" stroke-width="2"/></g>`; };
  const bafo = (t, x, y, s, ph) => { const k = (t * 0.32 + ph) % 1; if (k > 0.6) return ''; const q = k / 0.6; return `<g opacity="${(0.24 * Math.sin(q * Math.PI)).toFixed(2)}" fill="#e6f4ff"><circle cx="${Q(x + 34 * s * q)}" cy="${Q(y - 26 * s * q)}" r="${Q((14 + 34 * q) * s)}"/><circle cx="${Q(x + (30 + 52 * q) * s)}" cy="${Q(y - 44 * s * q)}" r="${Q((9 + 24 * q) * s)}"/></g>`; };
  // torre de holofotes do pátio; (x,y) = centro do quadro de lâmpadas
  const torre = (x, y, s, h, inc = 0, op = 1) => { let b = S(`M-9,30 V${h} M9,30 V${h}`, INK, 12) + S(`M-9,30 V${h} M9,30 V${h}`, '#39415c', 6) + S([...Array(Math.floor(h / 70))].map((_, i) => `M-9,${50 + i * 70} L9,${85 + i * 70} L-9,${120 + i * 70}`).join(' '), '#39415c', 4) + P('M-118,-46 H118 V46 H-118 Z', '#1b1f2e', 6);
    for (let i = 0; i < 6; i++) b += `<rect x="${-108 + (i % 3) * 74}" y="${-38 + Math.floor(i / 3) * 40}" width="66" height="34" rx="6" fill="#f4fdff" stroke="${INK}" stroke-width="4"/>`;
    return G(x, y, s, b + cone(`M-110,40 H110 L${Q(470 + inc)},${h * 0.95} H${Q(-470 + inc)} Z`, 'wh', 0.24 * op) + glow(0, 0, 430, 'wh', 0.7 * op, 300)); };

  // =====================================================================
  // GARAGEM (exterior)
  // =====================================================================
  const PX = 580, PL = 300, PR = 860, PT = 880, CH = 1310;   // portão
  function patio(t, abre) { // dentro do vão do portão
    let s = R(PL - 10, PT - 60, 590, 500, '#2c3a5c', 0) + P(`M${PL - 10},1150 H${PR + 20} V1330 H${PL - 10} Z`, '#59658a', 4) + S(`M400,1330 L470,1150 M760,1330 L690,1150 M${PX},1330 V1150`, '#d8c98a', 5, 'opacity=".6"');
    s += [[330, 1176, 0.3, 'RECOLHE', '2217'], [832, 1176, 0.3, 'GARAGEM', '2203'], [480, 1160, 0.22, 'RESERVA', '1988'], [685, 1160, 0.22, 'RECOLHE', '2041']].map(([x, y, z, l, n]) => frente(t, x, y, z, { led: l, id: n, placa: 'SCG ' + n, braco: false })).join('');
    s += glow(PX, 1040, 300, 'wh', 0.55, 240) + CID.vulto(0, 560, 1200, 0.2, 1, '#141a2c') + CID.vulto(0, 610, 1204, 0.2, 2, '#141a2c');
    return s; }
  function portao(t, k, termo) {
    let g = obj(rect(PL, PT, PR - PL, CH - PT - 4), '#7f8ca4', '#4d5872', 16);
    g += S([...Array(18)].map((_, i) => `M${PL + 16 + i * 31},${PT + 10} V${CH - 14}`).join(' '), '#5a6680', 6) + S([...Array(18)].map((_, i) => `M${PL + 21 + i * 31},${PT + 10} V${CH - 14}`).join(' '), '#a9b6cc', 2.5, 'opacity=".7"');
    g += P(`M${PL},${PT + 128} H${PR} V${PT + 150} H${PL} Z M${PL},${CH - 74} H${PR} V${CH - 52} H${PL} Z M${PX - 13},${PT} H${PX + 13} V${CH - 6} H${PX - 13} Z`, '#66728c', 5);
    g += S(`M330,1200 q20,40 8,90 M790,960 q14,50 -4,96 M690,1120 q10,60 2,120 M440,900 q8,40 0,80`, '#8a5a3c', 9, 'opacity=".5"') + S('M340,1236 q40,-16 80,-4 M700,1240 q50,14 120,-2', '#9aa6bc', 5, 'opacity=".6"');
    g += G(430, 1090, 1, R(-92, -50, 184, 92, '#f2ede0', 5, 6) + T(0, -18, 'ENTRADA SÓ DE', 19, '#1d2740') + T(0, 6, 'ÔNIBUS', 27, '#c0303a') + T(0, 29, 'BUZINE 1 VEZ', 17, '#1d2740') + S('M-78,24 H78', '#c0303a', 6), -2);
    g += G(735, 1088, 1, `<circle r="46" fill="#f4f0e8" stroke="#c0303a" stroke-width="11"/>` + T(0, 13, 'E', 42, '#1d1d24') + S('M-32,-32 L32,32', '#c0303a', 9));
    g += S('M330,1208 l26,-46 l18,44 M390,1206 v-46 M412,1160 v46 h24 M452,1160 v46 M470,1206 l0,-44 h26 M470,1184 h20 M470,1206 h26 M514,1206 v-44 l28,44 v-44 M590,1166 a22,22 0 1 0 4,34 M620,1162 v44 M640,1206 a21,22 0 1 1 1,0', '#e8604a', 0);
    g += T(PX, 1206, 'SILÊNCIO', 58, '#e8604a', 'transform="rotate(-2 580 1206)" opacity=".8" letter-spacing="6"') + S('M452,1216 v40 M640,1212 v54 M738,1206 v30', '#e8604a', 6, 'opacity=".7"');
    if (termo != null) g += G(640, 1010, 1, R(-46, -30, 92, 60, '#f4f0e8', 5, 8) + R(-37, -21, 74, 42, '#8fb89a', 3, 4) + T(0, 12, termo + '°', 32, '#12301c'));
    const jit = k > 0.01 && k < 0.99 ? Math.sin(t * 41) * 2 : 0;
    return clip(rect(PL, PT, PR - PL, CH - PT), patio(t, k) + `<g transform="translate(${Q(-(PR - PL + 6) * k)},${Q(jit)})">${g}</g>`); }
  // guarita: torre à direita do portão; plataforma em y=700
  function gente(t, o) { // Válter, g1 e g2 pequenos
    const g = o.gente ?? 1; if (g <= 0) return ''; const v = o.valter || {}, w = i => Math.sin(t * 1.4 + i) * 2;
    const ch = (who, x, y, sc, d) => drawChar({ who, light: LH, x, y, scale: sc, legs: false, t, ...d });
    let s = ch(G1(), 942, 676, 0.225, { pose: { ...POSES.radio, torso: 2 + w(0) * 0.5 }, hold: 'radio', face: { look: [-0.4, 0.6] }, ...(o.g1 || {}) }) + ch(G2(), 1130, 676, 0.215, { pose: { ...POSES.flash, uaR: 40, faR: 44, head: -4 + w(2) * 0.6 }, face: { look: [-0.5, 0.6], turn: -0.4 }, flip: false, ...(o.g2 || {}) });
    s += ch(VALTER(), 1036, 680, 0.262, { prop: v.sinal ? sinal(t, v.sinal) : null, propRot: 24, pose: { ...POSES.idle, head: 4 + w(1) * 0.4, ...(v.sinal ? RIG.arm('R', 190, -350) : RIG.arm('R', 40, -30)), ...RIG.arm('L', -40, -26) }, face: { brow: 'angry', look: [-0.6, 0.6], turn: -0.3, mouth: v.boca || 0 }, light: v.sinal ? LV : LH, ...v });
    if (v.sinal) s += glow(1092, 570, 230, 'rd', 0.8 * v.sinal * pulso(t));
    return `<g opacity="${clamp(g)}">${s}</g>`; }
  function guaritaPeq(t, o) {
    let s = obj(rect(912, 720, 246, CH - 716), '#8088a6', '#525a7a', 22) + S('M912,800 H1158 M912,880 H1158 M912,960 H1158 M912,1040 H1158 M912,1120 H1158 M912,1200 H1158 M990,722 v78 M1080,802 v78 M970,882 v78 M1060,962 v78 M990,1042 v78 M1090,1122 v78', '#69719a', 4);
    s += P(`M912,1220 H1158 V${CH} H912 Z`, '#2f5fb0', 5) + S('M912,1212 H1158', '#f2b33a', 9);
    s += R(976, 1010, 120, 210, '#3a4358', 6, 4) + S('M994,1030 h84 M994,1050 h84 M1076,1126 v24', '#242b3c', 6) + R(984, 906, 106, 66, '#ffd98a', 6, 4) + S('M1037,906 v66 M984,939 h106', '#3a4358', 6) + glow(1037, 939, 130, 'am', 0.4) + T(1037, 880, 'PORTARIA', 27, '#e6ebf6', 'letter-spacing="2"');
    // fundo da cabine (luz de dentro), gente, sacos, cobertura
    s += R(886, 440, 296, 262, '#33436a', 0) + glow(1034, 500, 240, 'am', 0.5, 150) + S('M900,440 V700 M1168,440 V700', INK, 20) + S('M900,440 V700 M1168,440 V700', '#8a94b0', 11);
    s += gente(t, o);
    s += P('M872,692 H1196 V726 H872 Z', '#4a5270', 6) + sacos(874, 1196, 694, 2, 26, 5) + S('M896,560 H1172', '#6a7494', 0);
    s += P('M850,440 L1034,372 L1218,440 V462 H850 Z', '#5f6a86', 7) + S('M900,424 v34 M950,406 v52 M1000,388 v70 M1068,388 v70 M1118,406 v52 M1168,424 v34', '#454e68', 5) + S('M1034,460 v24', INK, 5) + `<circle cx="1034" cy="490" r="10" fill="#fff0b8"/>` + glow(1034, 490, 110, 'am', 0.8);
    s += S('M1150,398 V230 M1132,270 h36 M1138,300 h24', '#20263c', 6) + `<circle cx="1150" cy="228" r="6" fill="#ff5a4a" opacity="${Math.sin(t * 2.4) > 0 ? 1 : 0.2}"/>` + glow(1150, 228, 40, 'rd', Math.sin(t * 2.4) > 0 ? 0.8 : 0.1);
    s += P('M1186,520 l54,-26 v64 l-54,-22 Z', '#9aa3b8', 5) + R(1166, 514, 22, 26, '#4a5270', 4);
    return s; }
  function holofote(t, o) { const p = o.holofote ?? Math.sin(t * 0.55), op = o.holoOp ?? 1, x = PX + p * 560, y = 1530 + Math.abs(p) * 40, lx = 880, ly = 424, a = Math.atan2(y - ly, x - lx), n = [-Math.sin(a), Math.cos(a)];
    return { feixe: op ? `<linearGradient id="gaHol" gradientUnits="userSpaceOnUse" x1="${lx}" y1="${ly}" x2="${Q(x)}" y2="${Q(y)}"><stop offset="0" stop-color="#f4fdff" stop-opacity=".75"/><stop offset=".6" stop-color="#dff4ff" stop-opacity=".22"/><stop offset="1" stop-color="#dff4ff" stop-opacity=".07"/></linearGradient><path d="M${Q(lx + n[0] * 14)},${Q(ly + n[1] * 14)} L${Q(x + n[0] * 170)},${Q(y + n[1] * 170 * 0.55)} L${Q(x - n[0] * 170)},${Q(y - n[1] * 170 * 0.55)} L${Q(lx - n[0] * 14)},${Q(ly - n[1] * 14)} Z" fill="url(#gaHol)" opacity="${op}" ${SCR}/>` : '',
      chao: op ? `<ellipse cx="${Q(x)}" cy="${Q(y)}" rx="200" ry="62" fill="#dff0ff" opacity="${0.22 * op}"/>` + glow(x, y, 320, 'wh', 0.35 * op, 110) : '',
      caixa: G(lx, ly, 1, R(-34, -26, 60, 52, '#2a3044', 6, 8) + `<ellipse cx="30" cy="0" rx="12" ry="27" fill="#f4fdff" stroke="${INK}" stroke-width="5"/>`, a * 57.3) + glow(lx, ly, 150, 'wh', 0.8 * op) }; }

  function garagem(t, c, o = {}) {
    const kb = o.bus ?? 1, kp = o.portao ?? 0; let s = DEFS;
    s += par(c, 0.2, sky(-1800, -1100, 4800, 3200) + moon(250, 250, 50) + [[80, 420, 380], [900, 180, 320], [600, 560, 420]].map(([x, y, w]) => `<ellipse cx="${x + t * 5}" cy="${y}" rx="${w}" ry="22" fill="#3a4680" opacity=".45"/>`).join(''));
    // morro com casas e caixa-d'água
    s += par(c, 0.4, P('M-1200,1000 V720 Q-700,560 -300,640 Q100,520 420,610 Q800,500 1200,600 Q1600,540 2300,700 V1000 Z', '#1a2248', 5) + [...Array(46)].map((_, i) => { const r = rng(i * 17 + 9); r(); const x = -500 + r() * 2100, y = 660 + r() * 190, w = 46 + r() * 50, h = 40 + r() * 46; return R(x, y, w, h, ['#28315e', '#2f2f58', '#26385f'][i % 3], 3) + (r() > 0.72 ? R(x + 10, y + 12, 13, 14, '#ffd36b', 0) : R(x + 10, y + 12, 13, 14, '#131a38', 0)); }).join('') + P('M96,560 h110 v-90 q-55,-30 -110,0 Z M112,560 L104,690 M190,560 L198,690', '#2a3260', 5) + T(151, 530, 'ÁGUA', 24, '#5a68a4'));
    s += par(c, 0.55, G(-500, 940, 0.42, cityRow(t, 0, '#202a58')));
    // pátio por cima do muro: galpão da oficina, tanque, ônibus e holofotes
    let y = torre(60, 330, 1, 700, 120) + torre(742, 250, 0.86, 800, -60) + torre(-520, 400, 0.9, 600, 60) + torre(1560, 360, 0.9, 640, -60);
    y += '<g transform="translate(420,-70)">' + obj('M-700,900 V640 Q-380,480 -60,640 V900 Z', '#5b6890', '#3c4768', 16) + S('M-660,650 Q-380,512 -100,650', '#8b9ac4', 6) + [0, 1, 2, 3, 4].map(i => R(-640 + i * 112, 680, 84, 56, '#ffe0a0', 5) + S(`M${-598 + i * 112},680 v56`, '#3c4768', 5)).join('') + T(-380, 640, 'OFICINA', 44, '#dfe7f8', 'letter-spacing="8"') + glow(-380, 710, 340, 'am', 0.3, 110) + '</g>';
    y += [[-440, 'RECOLHE', '1990'], [-140, 'RECOLHE', '1988'], [138, 'GARAGEM', '2203'], [420, 'RESERVA', '2217'], [700, 'RECOLHE', '2231']].map(([x, l, n], i) => frente(t, x, 1004 + (i % 2) * 16, 0.42, { led: l, id: n, braco: false, aceso: i === 1 })).join('') + [[1310, 'RECOLHE', '2041'], [1500, 'GARAGEM', '2077']].map(([x, l, n]) => frente(t, x, 1008, 0.42, { led: l, id: n, braco: false })).join('');
    s += par(c, 0.88, y);
    // muro
    let m = P(`M-1400,830 H${PL - 40} V${CH} H-1400 Z M${PR + 40},830 H2600 V${CH} H${PR + 40} Z`, '#7780a2', 7);
    m += P(`M-1400,830 H${PL - 40} V852 H-1400 Z M${PR + 40},830 H2600 V852 H${PR + 40} Z`, '#a3adcc', 5) + P(`M-1400,1180 H${PL - 40} V${CH} H-1400 Z M${PR + 40},1180 H2600 V${CH} H${PR + 40} Z`, '#2f5fb0', 5) + S(`M-1400,1170 H${PL - 40} M${PR + 40},1170 H2600`, '#f2b33a', 10);
    m += S('M-1080,852 V1170 M-780,852 V1170 M-480,852 V1170 M-180,852 V1170 M120,852 V1170 M1300,852 V1170 M1600,852 V1170 M1900,852 V1170', '#606a8e', 9) + S('M-60,900 v80 q6,50 -6,90 M190,856 q10,60 0,120 M1240,856 q-8,70 4,130 M-300,860 q8,60 0,110 M1500,860 q8,60 0,90', '#545d80', 13, 'opacity=".7"');
    m += S([[-150, 930], [-40, 1100], [60, 950], [1230, 1090], [1400, 940], [-380, 1080], [200, 1080]].map(([x, y]) => `M${x},${y} h54 M${x + 27},${y} v20 M${x - 20},${y + 20} h60 M${x + 6},${y + 20} v18 h40`).join(' '), '#5e6789', 4) + S('M150,1168 l-14,-60 l20,-40 l-10,-50 M1270,1168 l16,-70 l-18,-36', '#434b6b', 5);
    m += G(-20, 1026, 1, S('M-104,20 q14,-54 40,0 t40,-4 q14,-46 38,0 t44,-8 q8,-30 32,0', '#c94f7a', 11, 'opacity=".75"')) + G(1420, 1050, 1, R(-96, -60, 192, 100, '#f2ede0', 5) + T(0, -20, 'PROIBIDO', 32, '#c0303a') + T(0, 12, 'COLAR CARTAZ', 21, '#1d2740')) + G(-330, 1010, 1, R(-70, -90, 140, 180, '#e4ddc6', 4) + T(0, -50, 'VAGA', 34, '#1d2740') + T(0, -20, 'MOTORISTA', 20, '#c0303a') + S('M-50,4 h100 M-50,24 h90 M-50,44 h96', '#8a887c', 5), 2);
    s += m + arame(-1380, PL - 50, 832) + arame(1200, 2580, 832);
    // pórtico, placa e portão
    s += portao(t, kp, o.termo);
    if (kp > 0.02) s += cone(`M${Q(PR - 560 * kp)},${PT} H${PR} L${PR + 140},1700 H${Q(PR - 560 * kp - 140)} Z`, 'wh', 0.4 * kp) + P(`M${Q(PR - 556 * kp)},${CH} H${PR} L${PR + 150},1560 H${Q(PR - 556 * kp - 150)} Z`, '#dff0ff', 0, `opacity="${0.22 * kp}"`);
    s += obj(rect(PL - 52, 800, 56, CH - 800), '#8a94b4', '#5c6688', 12) + obj(rect(PR - 4, 800, 56, CH - 800), '#8a94b4', '#5c6688', 12) + [PL - 52, PR - 4].map(x => clip(rect(x, 1130, 56, 176), R(x, 1130, 56, 176, '#f2c230', 0) + S([0, 1, 2, 3, 4].map(i => `M${x - 10},${1170 + i * 48} l80,-50`).join(' '), '#1a1a20', 18))).join('');
    s += obj(rect(PL - 70, 830, PR - PL + 140, 54), '#8a94b4', '#5c6688', 10) + S(`M${PL - 60},842 H${PR + 60}`, '#c4cde4', 4) + arame(PL - 40, PR + 30, 676, 22, 3.5);
    s += S('M330,690 v140 M830,690 v140', INK, 14) + obj(rect(262, 678, 636, 146, 10), '#f0ece0', '#b9b6ac', 10) + P('M262,776 H898 V814 Q898,824 888,824 H272 Q262,824 262,814 Z', '#2f5fb0', 5) + S('M262,772 H898', '#f2b33a', 7) + P('M284,756 L320,704 L340,730 L360,696 L396,756 Z', '#2f5fb0', 4) + P('M351,712 L360,696 L372,716 L361,722 Z', '#fff', 0) + T(644, 726, 'VIAÇÃO SERRA', 40, '#1d3c70', 'letter-spacing="1"') + T(644, 762, 'DO CURRAL', 34, '#c0303a', 'letter-spacing="6"') + T(580, 811, 'GARAGEM SÃO GABRIEL', 33, '#fff', 'letter-spacing="3"');
    s += [330, 580, 830].map((x, i) => S(`M${x},680 v-26 q0,-14 16,-14 h14`, INK, 7) + P(`M${x + 10},630 h42 l8,22 h-58 Z`, '#2a3044', 4) + (i === 2 && Math.sin(t * 21) > 0.2 ? '' : cone(`M${x + 6},652 h50 l70,130 h-190 Z`, 'am', 0.5) + glow(x + 30, 652, 60, 'am', 0.8))).join('');
    // chão
    s += P(`M-1600,${CH} H2800 V${CH + 44} H-1600 Z`, '#717a98', 6) + P(`M-1600,${CH + 44} H2800 V3400 H-1600 Z`, '#2b3148', 6) + P(`M${PL - 20},${CH} H${PR + 20} L${PR + 70},${CH + 48} H${PL - 70} Z`, '#59617e', 5) + S(`M-1500,${CH + 14} h240 M-900,${CH + 16} h300 M-200,${CH + 14} h260 M1220,${CH + 16} h340`, '#98a2c0', 4);
    s += P('M-1600,1640 H2800 V1654 H-1600 Z', '#d8c98a', 0, 'opacity=".28"') + S('M430,1360 q-30,160 -120,420 M720,1360 q30,160 120,420', '#1e2336', 18, 'opacity=".7"') + S('M-200,1480 q140,30 260,0 t240,16 M880,1720 q120,-26 260,4 l60,40', '#1d2234', 7) + `<ellipse cx="140" cy="1700" rx="80" ry="22" fill="#1a1f30" stroke="#444c68" stroke-width="6"/>` + S('M96,1696 h88 M106,1708 h70', '#444c68', 5);
    s += poca(960, 1560, 190, 26, S('M900,1530 V1590', '#ffe9b0', 26, 'opacity=".5"') + S('M1010,1530 V1590', '#eafaff', 46, 'opacity=".4"')) + poca(240, 1880, 230, 34, S('M200,1840 V1920', '#eafaff', 60, 'opacity=".35"'));
    s += guaritaPeq(t, o);
    const H = holofote(t, o); s += H.chao;
    s += mato(t, 200, CH + 10, 0.7, 3) + mato(t, 1230, CH + 10, 0.8, 8) + mato(t, -160, CH + 14, 0.9, 12) + mato(t, 1500, CH + 14, 0.8, 15) + pneus(120, CH + 40, 0.8, 4) + pneus(20, CH + 52, 0.8, 2) + tambor(1250, CH + 60, 0.72, ['#c8862a', '#8a5a18'], 'ÓLEO') + tambor(1340, CH + 74, 0.74, ['#3f6a9a', '#294868']) + G(214, CH + 64, 0.8, P('M-46,0 H46 V-12 H16 L6,-104 H-6 L-16,-12 H-46 Z', '#f0702a', 6) + P('M-14,-34 L-10,-64 H10 L14,-34 Z', '#f4f0e8', 4));
    s += fog(t, 1350, 7, 9, 0.7, 2800, -800, 90);
    // repetidores lentos na rua (só se pedir)
    const rep = o.repetidores || 0, zs = []; for (let i = 0; i < rep; i++) { const r = rng(i * 91 + 13); r(); const sd = i % 2 ? 1 : -1, yy = 1420 + r() * 420; zs.push([PX + sd * (380 + r() * 620), yy, i]); }
    zs.sort((a, b) => a[1] - b[1]).forEach(([x, yy, i]) => { const sc = (yy - 1000) / 850 * 0.42; s += drawChar({ who: ZF(i), pose: { ...POSES.slump, torso: 4 + Math.sin(t * 0.5 + i) * 2, head: 14 + Math.sin(t * 0.35 + i * 2) * 5 }, face: { mouth: 0.2 }, light: LH, x, y: yy - 420 * sc, scale: sc, flip: x > PX, t }); });
    // ônibus chegando (0..1) e entrando (1..2)
    const bus = () => { const yb = kb <= 1 ? lerp(3300, 1480, 1 - Math.pow(1 - clamp(kb), 2.2)) : lerp(1480, 1240, sstep(1, 2, kb)), sc = (yb - 1000) / 850, sh = kb > 0 && kb < 1 || kb > 1 && kb < 2 ? Math.sin(t * 17) * 2 * sc : 0, fr = o.freio ?? (kb >= 1 && kb < 1.02 ? 1 : 0.35);
      if (kb > 1.98 || kb <= 0) return ''; const fl = o.farol ?? 1;
      const luz = kb <= 1.4 ? `<g opacity="${Q(fl * sstep(0.25, 0.9, kb) * 100) / 100}">` + glow(PX - 120, 1130, 230, 'am', 0.75, 190) + glow(PX + 120, 1130, 230, 'am', 0.75, 190) + '</g>' : '';
      return luz + tras(t, PX + (1 - clamp(kb)) * -60, yb + sh, sc, { freio: fr, lit: o.lit ?? 0.35 }) + `<g opacity=".5">${[0, 1, 2].map(i => { const q = (t * 0.7 + i / 3) % 1; return `<circle cx="${Q(PX - 250 * sc - q * 40)}" cy="${Q(yb - 40 * sc - q * 60)}" r="${Q((20 + q * 50) * sc)}" fill="#c9d2e6" opacity="${Q((1 - q) * 40) / 100}"/>`; }).join('')}</g>`; };
    if (kb < 1.55) s += bus(); else s += clip(rect(PL, PT, PR - PL, CH + 60 - PT), bus());
    s += H.feixe + H.caixa + [0, 1, 2].map(i => mariposa(t, 1034, 500, i, 54)).join('');
    s += [4, 9].map(q => papel(t, q, -600, 1600 + q * 20, 2400)).join('');
    // primeiro plano
    s += par(c, 1.18, tambor(20, 2090, 1.35, ['#a83a30', '#6c221c'], 'VAZIO') + pneus(-130, 2130, 1.4, 3) + mato(t, 190, 2150, 1.5, 21, '#1c3a34', '#2f5a48') + mato(t, 1120, 2130, 1.9, 27, '#1c3a34', '#2f5a48') + mato(t, 960, 2170, 1.3, 33, '#1c3a34', '#2f5a48') + pneus(1250, 2150, 1.3, 2));
    s += par(c, 1.2, fog(t * 1.4, 2080, 5, 31, 0.5, 2800, -800, 130));
    return s;
  }

  // =====================================================================
  // GUARITA (contra-plongée médio)
  // =====================================================================
  function trio(t, o, yb) {
    const v = o.valter || {}, a = o.g1 || {}, b = o.g2 || {}, w = Math.sin(t * 1.5) * 1.2, w2 = Math.sin(t * 1.3 + 2) * 1.4; let s = '';
    if (o.g1 !== null) s += drawChar({ who: G1(), light: LH, x: 180, y: yb + 30, scale: 0.8, legs: false, t, hold: 'radio', radioAmp: o.radio ?? 0.6, ...a, pose: { ...POSES.radio, uaR: -30, faR: 170, torso: 3 + w2 * 0.5, head: 4, ...(a.pose || {}) }, face: { brow: 'worry', look: [0.3, 0.8], turn: 0.3, blink: blinkAt(t, 0.7), ...(a.face || {}) } }) + bafo(t, 236, yb - 270, 1, 0.2);
    if (o.g2 !== null) s += drawChar({ who: G2(), light: { ...LH, dir: [-0.5, -0.85] }, x: 915, y: yb + 34, scale: 0.77, legs: false, t, ...b, pose: { ...POSES.idle, ...RIG.arm('L', -60, -160), ...RIG.arm('R', 40, -90), front: 1, torso: -2 + w * 0.5, head: 3, ...(b.pose || {}) }, face: { brow: 'fear', wide: 0.3, look: [-0.4, 0.8], turn: -0.35, blink: blinkAt(t, 1.5), ...(b.face || {}) } });
    const on = v.sinal ?? 0, pu = on * pulso(t);
    s += drawChar({ who: VALTER(), light: on ? LV : LH, x: 540, y: yb, scale: 1, legs: false, t, prop: v.semSinal ? null : sinal(t, on), propRot: v.propRot ?? -24, ...v, pose: { ...POSES.idle, ...RIG.arm('L', -96, -30), ...(v.semSinal ? RIG.arm('R', 96, -30) : RIG.arm('R', 196, -330)), torso: 1 + w * 0.5, head: 3 + w * 0.6, ...(v.pose || {}) }, face: { brow: 'angry', look: [0, 0.75], mouth: v.boca || 0, blink: blinkAt(t), ...(v.face || {}) } });
    if (v.boca == null || v.boca < 0.1) s += bafo(t, 560, yb - 350, 1.2, 0.6);
    return { s, pu }; }
  function guarita(t, c, o = {}) {
    let s = DEFS;
    s += par(c, 0.2, sky(-1000, -900, 3100, 3000) + moon(905, 330, 44) + [[200, 260, 360], [820, 520, 380]].map(([x, y, w]) => `<ellipse cx="${x + t * 6}" cy="${y}" rx="${w}" ry="24" fill="#3a4680" opacity=".5"/>`).join(''));
    s += par(c, 0.6, torre(-10, 560, 1.15, 900, 160, 0.9) + torre(1110, 640, 1, 900, -160, 0.9) + S('M-400,870 Q200,960 1500,820 M-400,900 Q240,1000 1500,860', '#0c1024', 5));
    // cobertura de zinco vista de baixo
    let r = P('M-60,250 L150,396 H930 L1140,250 L1140,120 H-60 Z', '#3d4763', 9) + S([...Array(13)].map((_, i) => `M${-40 + i * 97},130 L${165 + i * 62.5},392`).join(' '), '#55617f', 7) + S([...Array(13)].map((_, i) => `M${-28 + i * 97},130 L${172 + i * 62.5},392`).join(' '), '#2c344c', 4) + P('M150,390 H930 V420 H150 Z', '#6a5238', 7) + P('M-70,226 L146,384 L146,420 L-70,268 Z M1150,226 L934,384 V420 L1150,268 Z', '#5a4530', 7);
    r += S('M540,416 v44', INK, 7) + P('M500,462 Q540,430 580,462 Z', '#2a3044', 6) + `<circle cx="540" cy="474" r="17" fill="#fff3c4"/>`;
    s += par(c, 0.94, r) + glow(540, 474, 330, 'am', 0.55, 220);
    // postes da cabine, fio de luzinhas, prancheta, corneta
    s += obj(rect(118, 400, 40, 720), '#7a6044', '#523f2c', 10) + obj(rect(922, 400, 40, 720), '#7a6044', '#523f2c', 10) + S('M126,470 v600 M930,480 v560', '#a3845e', 4, 'opacity=".6"');
    s += G(1006, 640, 1, P('M-46,-10 L58,-64 V60 L-46,18 Z', '#a3acc0', 6) + `<ellipse cx="58" cy="-2" rx="16" ry="62" fill="#5a6378" stroke="${INK}" stroke-width="6"/>` + R(-70, -14, 26, 36, '#4a5270', 5)) + G(70, 640, 1, R(-46, -60, 92, 128, '#8a6238', 5, 6) + R(-37, -44, 74, 104, '#f2ede0', 3) + R(-16, -68, 32, 18, '#c9ccd2', 4, 4) + T(0, -24, 'TURNO', 17, '#c0303a') + S('M-28,-8 h56 M-28,8 h50 M-28,24 h56 M-28,40 h40', '#7a7f8c', 4), -4);
    const q = trio(t, o, 1010); s += q.s;
    if (q.pu) s += glow(740, 660, 620, 'rd', 0.4 * q.pu, 560);
    // parapeito de sacos: rádio PX, garrafa térmica e caneca
    s += sacos(-50, 1150, 1180, 2, 92, 4);
    s += G(330, 1026, 1, R(-92, -84, 184, 88, '#2d3340', 6, 8) + R(-78, -70, 74, 34, '#7dffb0', 4, 4) + T(-41, -45, '27.185', 20, '#0e3a22') + `<circle cx="30" cy="-52" r="16" fill="#4a5264" stroke="${INK}" stroke-width="4"/><circle cx="68" cy="-52" r="12" fill="#4a5264" stroke="${INK}" stroke-width="4"/>` + S('M-76,-20 h60 M-76,-10 h60', '#4a5264', 5) + S('M80,-84 L112,-260', INK, 8) + S('M80,-84 L112,-260', '#aab4c8', 3) + T(40, -12, 'PX', 20, '#ffb02e') + glow(-41, -52, 100, 'gr', 0.45), -2) + G(752, 1026, 1, R(-30, -112, 60, 116, '#c0303a', 6, 10) + R(-24, -138, 48, 30, '#d8dade', 5, 6) + S('M-18,-96 v84', '#f08a7a', 6) + S('M30,-90 q30,10 26,40 t-26,30', INK, 9) + R(62, -48, 50, 52, '#e8e4dc', 5, 6) + S('M112,-38 q24,8 0,30', INK, 7));
    // lanterna do g2 varrendo para baixo
    if (o.lanterna !== false) { const a = 118 + Math.sin(t * 0.8) * 9; s += G(868, 906, 0.92, feixeLanterna(a, 900, { abre: 0.2 }) + G(0, 0, 1, propLanterna({ on: 1 }), a)) + G(868, 906, 0.78, `<g transform="rotate(${Q(a)})">` + P('M-46,-24 Q-52,-34 -40,-36 L-6,-34 Q4,-28 -4,-20 L-6,22 Q-26,32 -44,22 Z', CAST[G2()].skin[0], 6) + S('M-42,-18 H-8 M-42,-4 H-8 M-42,10 H-8', CAST[G2()].skin[1], 4) + '</g>'); }
    // piso da plataforma por baixo e a torre
    s += P('M-80,1176 H1160 V1216 H-80 Z', '#6a5238', 8) + P('M-80,1216 H1160 L980,1420 H100 Z', '#3a3040', 8) + S([...Array(9)].map((_, i) => `M${-40 + i * 145},1220 L${130 + i * 102},1416`).join(' '), '#574860', 9) + S('M-20,1284 H1100 M40,1350 H1040', '#241c2c', 7);
    s += P('M100,1420 H980 V1450 H100 Z', '#6a5238', 7) + obj('M170,1450 H910 L950,2400 H130 Z', '#7780a2', '#4d5678', 26) + S('M164,1560 H916 M158,1680 H922 M152,1800 H928 M340,1452 v108 M640,1452 v108 M470,1562 v116 M760,1562 v116 M300,1682 v116', '#606a8e', 5);
    s += G(540, 1640, 1, obj(rect(-330, -80, 660, 170, 10), '#f0ece0', '#b9b6ac', 10) + T(0, -6, 'GARAGEM', 72, '#1d3c70', 'letter-spacing="8"') + T(0, 62, 'SÃO GABRIEL', 52, '#c0303a', 'letter-spacing="6"'), -1);
    s += par(c, 1.1, arame(-260, 1400, 1900, 70, 8)) + glow(540, 1930, 900, 'am', 0.3, 330);   // farol do ônibus vindo de baixo
    s += [0, 1, 2, 3].map(i => mariposa(t, 540, 490, i, 100, 0.9)).join('');
    return s;
  }

  // =====================================================================
  // CABINE: para-brisa visto do lugar do motorista (usada em sinalizador e placa)
  // =====================================================================
  const VID = 'M-30,250 Q540,150 1110,250 L1150,1330 Q540,1400 -70,1330 Z';
  const GOTAS = (() => { const r = rng(404); r(); let d = '', g = []; const dentro = (x, y) => Math.hypot(x - 250, y - 1400) < 840 && x > 60 || Math.hypot(x - 820, y - 1400) < 840 && x < 1010;
    for (let i = 0; i < 620; i++) { const x = -60 + r() * 1200, y = 215 + r() * 1130, z = r(); if (dentro(x, y) ? z > 0.09 : false) continue; const q = 2 + r() * r() * 9; d += `M${Q(x - q)},${Q(y)}a${Q(q)},${Q(q * 1.15)} 0 1 0 ${Q(2 * q)},0a${Q(q)},${Q(q * 1.15)} 0 1 0 ${Q(-2 * q)},0z`; if (q > 5.5) g.push([x, y, q]); } return { d, g }; })();
  function cabine(t, c, fora, o = {}) {
    const verm = o.verm || 0; let s = DEFS + clip('M-700,100 H1800 V1420 H-700 Z', fora);
    // orvalho
    s += clip(VID, P(GOTAS.d, verm ? '#ff9a88' : '#cfe4f6', 0, `opacity="${0.34 + 0.2 * verm}"`) + S(GOTAS.g.map(([x, y, q]) => `M${Q(x - q * 0.4)},${Q(y - q * 0.4)} l.1,.1`).join(' '), '#fff', 4, 'opacity=".8"') + S(GOTAS.g.slice(0, 7).map(([x, y], i) => { const k = (t * 0.05 + i * 0.37) % 1; return `M${Q(x)},${Q(y)} q${i % 2 ? 6 : -6},${Q(k * 90)} 0,${Q(k * 190)}`; }).join(' '), '#cfe4f6', 5, 'opacity=".45"') + P('M80,1360 L420,180 H560 L220,1360 Z M700,1360 L900,190 H940 L740,1360 Z', '#cfe6ff', 0, 'opacity=".05"')) ;
    // moldura, teto, colunas
    s += `<path d="M-900,-900 H2000 V2900 H-900 Z ${VID}" fill-rule="evenodd" fill="#12151f"/>` + P(VID, 'none', 14) + S('M-30,250 Q540,150 1110,250', '#3a4258', 6, 'transform="translate(0,-12)"');
    s += P('M-900,-200 H2000 V170 Q540,60 -900,170 Z', '#1d2231', 8) + S('M-500,140 Q540,40 1600,140', '#39425a', 5) + G(540, 118, 1, R(-170, -36, 340, 58, '#0d0e13', 5, 10) + T(0, 8, 'PARADA SOLICITADA', 26, '#5a2420'));
    // terço
    const a = Math.sin(t * 1.1) * 4; s += `<g transform="translate(330,196) rotate(${Q(a)})">` + S('M0,0 Q-26,70 0,130 Q26,70 0,0', '#e8d3a0', 3) + [...Array(12)].map((_, i) => { const u = i / 12 * Math.PI * 2; return `<circle cx="${Q(Math.sin(u) * 17)}" cy="${Q(66 - Math.cos(u) * 58)}" r="5" fill="#d8a860" stroke="${INK}" stroke-width="2"/>`; }).join('') + S('M0,130 v52 M-15,148 h30', INK, 13) + S('M0,130 v52 M-15,148 h30', '#e8c25a', 7) + '</g>';
    // limpadores
    s += S('M250,1366 L60,900 M820,1366 L1000,890', INK, 16) + S('M250,1366 L60,900 M820,1366 L1000,890', '#39404f', 7);
    // painel
    s += P('M-900,1330 Q540,1400 2000,1330 V3000 H-900 Z', '#191d29', 9) + S('M-300,1364 Q540,1428 1400,1362', verm ? '#a8443c' : '#4a566e', 7) + P('M130,1560 Q540,1370 950,1560 L990,1900 H90 Z', '#222735', 8);
    s += [[330, 1590], [750, 1590]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="98" fill="#0b0d14" stroke="${INK}" stroke-width="9"/><circle cx="${x}" cy="${y}" r="82" fill="none" stroke="#5fc9b4" stroke-width="6" stroke-dasharray="4 13"/>` + S(i ? `M${x},${y} l-8,-64` : `M${x},${y} l${Q(-58 + 70 * (o.vel ?? 0))},${Q(34 - 80 * (o.vel ?? 0))}`, '#ff8a3a', 7) + glow(x, y, 150, 'gr', 0.25)).join('');
    s += R(40, 1440, 150, 62, '#0b0d14', 6, 8) + T(115, 1484, (o.temp ?? 14) + '°C', 40, '#7dffb0') + glow(115, 1470, 120, 'gr', 0.25) + G(1010, 1470, 1, R(-56, -40, 112, 76, '#f2e27a', 4) + T(0, -12, 'OURO PRETO', 15, '#33261a') + T(0, 12, 'JÚLIA', 26, '#c0303a'), 5);
    // volante + mãos do Bento
    const g = (o.volante || 0) + Math.sin(t * 0.9) * 0.8, B = CAST.bento;
    s += `<g transform="translate(540,1900) rotate(${Q(g)})"><circle r="420" fill="none" stroke="${INK}" stroke-width="74"/><circle r="420" fill="none" stroke="#2b303d" stroke-width="58"/><path d="M-370,-200 A420,420 0 0 1 370,-200" fill="none" stroke="${verm ? '#b8544a' : '#5a657c'}" stroke-width="9" transform="translate(0,-10)"/>${P('M-400,-20 Q0,-90 400,-20 L390,50 Q0,0 -390,50 Z', '#2b303d', 8)}<circle r="120" fill="#333949" stroke="${INK}" stroke-width="8"/>${T(0, 16, '1040', 48, '#8fa0c0')}`;
    if (o.maos !== false) for (const sx of [-1, 1]) s += `<g transform="rotate(${sx * 47}) translate(0,-420)"><g transform="scale(${sx},1)"><g transform="rotate(-52 -10 40)">` + P('M-64,40 L46,40 L150,700 H-70 Z', B.top[0], 9) + S('M-40,170 q60,16 104,-8 M-46,240 q60,18 124,-10 M-40,330 q50,20 130,-6', B.top[1], 7) + P('M-72,84 L56,78 L62,124 L-70,130 Z', B.top[1], 7) + '</g>' + P('M-66,-48 C-84,-20 -78,40 -62,78 Q-10,100 40,70 C64,20 58,-30 44,-50 Q-10,-74 -66,-48 Z', B.skin[0], 8) + S('M-38,-58 q-8,30 -2,56 M-8,-62 q-4,30 0,58 M22,-58 q6,28 2,52', B.skin[1], 6) + P('M44,-8 Q84,6 74,42 Q56,56 34,40 Z', B.skin[0], 7) + '</g></g>';
    return s + '</g>';
  }

  function sinalizador(t, c, o = {}) {
    const on = o.on ?? 1, pu = on * pulso(t), sk = CAST[VALTER()].skin; let f = '';
    f += par(c, 0.3, sky(-900, -700, 2900, 2600)) + par(c, 0.6, torre(120, 420, 0.95, 900, 140, 0.8) + torre(980, 360, 0.95, 900, -140, 0.8));
    f += par(c, 0.75, frente(t, 130, 1360, 0.72, { led: 'RECOLHE', id: '2217', braco: false }) + frente(t, 950, 1360, 0.72, { led: 'GARAGEM', id: '2203', braco: false, aceso: 1 }));
    // muro baixo da guarita, sacos e vigias
    const g = (who, x, sc, d) => drawChar({ who, light: on ? { dir: [x < 540 ? 0.9 : -0.9, 0.1], rim: '#ff6a58', rimW: 9 } : LH, x, y: 1030, scale: sc, legs: false, t, ...d });
    f += par(c, 0.9, S('M60,430 V1100 M1020,430 V1100', INK, 34) + S('M60,430 V1100 M1020,430 V1100', '#7a6044', 22) + P('M-100,400 H1180 V446 H-100 Z', '#4a5270', 8) + arame(-160, 1260, 398, 34, 5)
      + g(G1(), 196, 0.62, { hold: 'radio', radioAmp: 0.6, pose: { ...POSES.radio, uaR: -30, faR: 170, head: 4 }, face: { brow: 'worry', turn: 0.3, look: [0.3, 0.3], blink: blinkAt(t, 0.7) }, ...(o.g1 || {}) }) + g(G2(), 892, 0.6, { pose: { ...POSES.idle, ...RIG.arm('L', -40, -110), ...RIG.arm('R', 40, -110), front: 1, head: 3 }, face: { brow: 'fear', wide: 0.3, turn: -0.3, look: [-0.3, 0.3], blink: blinkAt(t, 1.5) }, ...(o.g2 || {}) }));
    const w = Math.sin(t * 1.5), vx = 540, vy = 1060, sc = 1.08, gy = vy - 226 * sc + w * 3, gx = vx + 4;
    f += glow(vx, 640, 560, 'rd', 0.3 * pu, 620);
    f += drawChar({ who: VALTER(), light: on ? LV : LH, x: vx, y: vy, scale: sc, legs: false, t, pose: { ...POSES.idle, ...RIG.arm('L', -34, -196), ...RIG.arm('R', 40, -190), front: 1, torso: w * 0.5, head: 2 + w * 0.6, headY: -4, ...(o.pose || {}) }, face: { brow: 'angry', look: [0, 0.25], mouth: o.boca ?? 0, blink: blinkAt(t), ...(o.face || {}) } });
    // sinalizador de mão em escorço: tubo vermelho apontado pra nós, dois punhos pequenos fechados no cabo
    let p = obj('M-34,0 L-27,230 Q0,242 27,230 L34,0 Z', '#d8352a', '#8c1d17', 8) + S('M-18,36 L-13,100', '#ff9a8a', 7) + P('M-28,212 L-27,232 Q0,244 27,232 L28,212 Z', '#2b2f3a', 6);
    const punho = y => G(0, y, 1, P('M-38,-20 Q-44,0 -36,22 Q0,32 34,22 Q46,2 38,-20 Q0,-30 -38,-20 Z', sk[0], 7) + S('M-12,-22 Q-16,0 -12,25 M10,-23 Q8,0 11,25', sk[1], 4) + P('M36,-16 Q10,-24 -10,-12 Q-12,0 2,0 Q22,-6 38,0 Z', sk[0], 5), 0);
    p += punho(136) + `<g transform="translate(0,186) scale(-1,1)">${punho(0)}</g>`;
    p += `<circle r="38" fill="#8c1d17" stroke="${INK}" stroke-width="8"/><circle r="28" fill="${on > 0.05 ? '#ffcf9a' : '#f2ead8'}" stroke="${INK}" stroke-width="5"/><circle r="17" fill="${on > 0.05 ? '#ff5a40' : '#5a4a44'}" stroke="${INK}" stroke-width="4"/>`;
    if (on > 0.05) { p += `<circle r="${Q(22 + 9 * pu)}" fill="#fff3e8"/>` + S([...Array(12)].map((_, i) => { const a = i * 0.5236 + Math.floor(t * 15) * 0.7, l = 66 + 52 * Math.abs(Math.sin(i * 7.1 + Math.floor(t * 15))); return `M${Q(Math.cos(a) * 34)},${Q(Math.sin(a) * 34)} L${Q(Math.cos(a) * l)},${Q(Math.sin(a) * l)}`; }).join(' '), '#ffb09a', 5, `opacity="${Q(pu * 90) / 100}"`); }
    f += G(gx, gy, 1.12, p);
    if (on > 0.05) { f += glow(gx, gy, 430, 'rd', 0.45 * pu) + glow(gx, gy, 66, 'wh', 0.7 * pu);
      for (let i = 0; i < 9; i++) { const k = (t * 0.28 + i / 9) % 1; f += glow(gx + 130 + Math.sin(k * 6 + i * 2) * 40 + k * 200, gy - 30 - k * 640, 60 + k * 150, 'rd', (1 - k) * k * 2 * on); }
      f += S([...Array(16)].map((_, i) => { const k = (t * (0.9 + (i % 5) * 0.13) + i * 0.177) % 1, a = i * 2.4; return `M${Q(gx + Math.cos(a) * k * 300)},${Q(gy + Math.sin(a) * k * 200 + k * k * 240)} l${Q(Math.cos(a) * 9)},9`; }).join(' '), '#ffd0a8', 5, `opacity="${on}"`); }
    f += sacos(-60, 1150, 1230, 2, 88, 6) + P('M-300,1224 H1400 V1262 H-300 Z', '#59617e', 7) + P('M-300,1262 H1400 V1500 H-300 Z', '#7780a2', 7) + (on ? glow(gx, 1180, 620, 'rd', 0.4 * pu, 130) : '');
    let s = cabine(t, c, f, { verm: pu, maos: o.maos, vel: 0, temp: o.temp, volante: 0 });
    if (on) s += glow(540, 1390, 760, 'rd', 0.42 * pu, 200) + `<path d="${VID}" fill="#ff2a1a" opacity="${Q(0.1 * pu * 100) / 100}"/>`;
    return s;
  }

  function placa(t, c, o = {}) {
    const k = o.k ?? 0, v = o.vel ?? 1, VX = 540, VY = 800, d0 = t * 1.6 * v; let f = '';
    const pt = (x, d) => [VX + x / d, VY + 560 / d];
    f += par(c, 0.25, sky(-900, -700, 2900, 2500) + moon(300, 420, 40)) + par(c, 0.4, P('M-900,830 V720 L-500,650 L-200,700 L100,610 L330,670 L520,590 L760,680 L960,620 L1300,700 L1900,660 V830 Z', '#161d40', 5) + G(-300, 860, 0.3, cityRow(t, 0, '#202a58')) + glow(700, 800, 560, 'am', 0.3, 120) + glow(620, 790, 180, 'wh', 0.45, 70));
    f += P(`M-900,${VY} H2000 V1600 H-900 Z`, '#18233a', 0) + P(`M${VX - 8},${VY} H${VX + 8} L${VX + 1040},1500 H${VX - 1040} Z`, '#31384f', 6);
    f += P(`M${VX - 7},${VY} L${VX - 930},1500 H${VX - 890} L${VX - 5},${VY} Z M${VX + 7},${VY} L${VX + 930},1500 H${VX + 890} L${VX + 5},${VY} Z`, '#d8d8c8', 0, 'opacity=".65"');
    let dash = ''; for (let i = 0; i < 12; i++) { const z = i - (d0 % 1) + 0.35; if (z < 0.4) continue; const a = z * 0.9, b = a + 0.4, [xa, ya] = pt(-14, a), [xb, yb] = pt(-14, b); dash += `M${Q(xa)},${Q(ya)} L${Q(xb)},${Q(yb)} L${Q(xb + 28 / b)},${Q(yb)} L${Q(xa + 28 / a)},${Q(ya)} Z `; } f += P(dash, '#f2c23a', 0, 'opacity=".9"');
    // farol no asfalto
    f += glow(VX - 150, 1180, 430, 'am', 0.5, 230) + glow(VX + 170, 1180, 430, 'am', 0.5, 230) + glow(VX, 1000, 260, 'am', 0.45, 90);
    // beira da estrada: postes, árvores, defensa (de trás para a frente)
    const kd = Math.pow(1 - clamp(k), 1.5) * 8 + 1; let placaOk = false;
    const SIGN = () => { const [, gy] = pt(0, kd), z = 1 / kd, x = VX + 10 * z, y = VY - 200 * z;
      let p = S('M-1010,-150 V760 M1010,-150 V760', INK, 46) + S('M-1010,-150 V760 M1010,-150 V760', '#8a94ac', 30) + S('M-1010,-150 H1010 M-1010,-80 H1010', INK, 26) + S('M-1010,-150 H1010 M-1010,-80 H1010', '#8a94ac', 14) + S([...Array(20)].map((_, i) => `M${-1000 + i * 100},-150 l50,70 l50,-70`).join(' '), '#6d7690', 7) + S('M-250,-190 v-60 M250,-190 v-60', INK, 12) + P('M-300,-262 h100 l-12,20 h-76 Z M200,-262 h100 l-12,20 h-76 Z', '#2a3044', 5) + glow(-250, -215, 190, 'wh', 0.4, 90) + glow(250, -215, 190, 'wh', 0.4, 90) + obj(rect(-330, -190, 660, 380, 26), '#1f7a4c', '#14573a', 8) + `<rect x="-314" y="-174" width="628" height="348" rx="18" fill="none" stroke="#f2f6f2" stroke-width="8"/>`;
      p += T(-36, -78, 'SÃO GABRIEL', 66, '#fff', 'letter-spacing="1"') + S('M258,-62 V-112 M232,-88 L258,-122 L284,-88', '#fff', 13) + S('M-300,-34 H300', '#f2f6f2', 6) + `<text x="-290" y="48" font-family="M9" font-size="46" fill="#fff">Anel Rodoviário</text><text x="290" y="48" text-anchor="end" font-family="M9" font-size="46" fill="#fff">3 km</text><text x="-290" y="126" font-family="M9" font-size="46" fill="#fff">Ouro Preto</text><text x="290" y="126" text-anchor="end" font-family="M9" font-size="46" fill="#fff">98 km</text>`;
      p += S('M-330,-60 l30,18 M250,186 l20,-26 M-120,176 q20,-30 60,-24', '#14573a', 6) + S('M150,170 q16,-40 40,0 t38,-4', '#e6e6ec', 7, 'opacity=".5"') + P('M-330,190 L-110,-190 H20 L-200,190 Z', '#fff', 0, `opacity="${0.12 + 0.1 * clamp(k)}"`);
      return G(x, y, z, p) + glow(x, y, 520 * z, 'gr', 0.18 + 0.12 * clamp(k), 330 * z); };
    for (let i = 13; i >= 0; i--) { const z = i - (d0 % 1), a = z * 0.72 + 0.55; if (!placaOk && a < kd) { f += SIGN(); placaOk = true; } if (a < 0.6) continue; const n = i + Math.floor(d0), sc = 1 / a, op = clamp(1.25 - a / 10, 0.25, 1); 
      for (const sd of [-1, 1]) { const [x, y] = pt(sd * 960, a), r = rng((n * 2 + (sd > 0 ? 1 : 0)) * 77 + 5); r(); const q = r();
        const [x2, y2] = pt(sd * 860, a), [x3, y3] = pt(sd * 860, a + 0.72); f += P(`M${Q(x2)},${Q(y2 - 74 * sc)} L${Q(x3)},${Q(y3 - 74 / (a + 0.72))} L${Q(x3)},${Q(y3 - 42 / (a + 0.72))} L${Q(x2)},${Q(y2 - 42 * sc)} Z`, '#8a94ac', 2 + 2 * sc) + S(`M${Q(x2)},${Q(y2 - 60 * sc)} V${Q(y2)}`, '#5a6480', 14 * sc + 1);
        f += n % 4 === 0 ? G(x, y, sc, S('M0,0 V-760', INK, 26) + S('M0,0 V-760', '#3a4360', 15) + S(`M0,-750 q${-sd * 60},-50 ${-sd * 170},-40`, '#3a4360', 13) + (n % 8 ? P(`M${-sd * 150},-800 h${-sd * 70} v20 h${sd * 70} Z`, '#2a3044', 5) : glow(-sd * 180, -780, 220, 'am', 0.9) + cone(`M${-sd * 150},-780 H${-sd * 210} L${-sd * 420},0 H${sd * 60} Z`, 'am', 0.2)))
          : G(x + sd * (90 + q * 160) * sc, y, sc * (0.8 + q * 0.5), q > 0.45 ? P('M-16,0 L-10,-220 H12 L18,0 Z', '#241d2c', 5) + P('M-170,-250 Q-190,-380 -80,-390 Q-20,-480 70,-410 Q180,-400 160,-270 Q120,-190 20,-210 Q-110,-180 -170,-250 Z', q > 0.7 ? '#1d3b3a' : '#24344a', 7) + S('M-110,-300 q30,-40 70,-20 M20,-350 q40,-26 70,10', '#3a6460', 8) : mato(t, 0, 0, 1.5, n * 3 + sd, '#23463e', '#3a6a54')); }
    }
    if (!placaOk) f += SIGN();
    f += fog(t * 2, 930, 6, 5, 0.55, 2400, -600, 60);
    return cabine(t, c, f, { maos: o.maos, vel: 0.35 * v, temp: o.temp, volante: o.volante });
  }

  // =====================================================================
  // PLANTA em papel azul, giz branco
  // =====================================================================
  const giz = (d, k, col = '#eef4ff', w = 8) => { k = clamp(k); if (k <= 0) return ''; const da = `pathLength="100" stroke-dasharray="${Q(k * 100)} 200"`; return S(d, col, w, da + ' opacity=".92"') + S(d, col, w * 0.45, `${da} transform="translate(${w * 0.5},${-w * 0.4})" opacity=".45"`) + (k >= 1 ? S(d, '#1c3f86', w * 0.35, 'stroke-dasharray="2 23 6 11 1 37 4 19 2 47" opacity=".55"') : ''); };
  const quad = (x, y, w, h) => `M${x},${y} L${x + w},${y - 4} L${x + w + 3},${y + h} L${x - 3},${y + h + 3} Z`;
  const circ = (x, y, r) => `M${x + r},${y} A${r},${r} 0 1 1 ${x + r - 2},${y - 6}`;
  const esc = (x, y, s, z, k, col = '#eef4ff', an = 'middle', ex = '') => k <= 0 ? '' : `<text x="${x}" y="${y}" text-anchor="${an}" font-family="M9" font-size="${z}" fill="${col}" opacity="${Q(clamp(k) * 95) / 100}" ${ex}>${s}</text>`;
  function planta(t, c, o = {}) {
    const k = o.k ?? 1, e = (a, b) => clamp((k - a) / (b - a)), Y = '#ffd75a', B = '#a8dcff', V = '#ff9a8a'; let s = DEFS;
    s += R(-900, -900, 2900, 3900, '#2a2230', 0) + S('M-900,60 H2000 M-900,1560 H2000 M-900,1820 H2000', '#1c1622', 10) + `<path d="M-10,150 L1100,170 L1090,1830 L-16,1846 Z" fill="#000" opacity=".45"/>`;
    const pp = 'M-24,128 L540,120 L1102,130 L1096,700 L1104,1240 L1096,1806 L540,1814 L-20,1806 L-14,1240 L-22,700 Z';
    let m = R(-60, 90, 1220, 1760, '#24509c', 0) + `<g opacity=".5"><ellipse cx="260" cy="420" rx="420" ry="170" fill="#2c5cb0" transform="rotate(-12 260 420)"/><ellipse cx="820" cy="1180" rx="440" ry="210" fill="#1f468c" transform="rotate(-10 820 1180)"/></g>`;
    m += S([...Array(20)].map((_, i) => `M${-20 + i * 58},100 V1840`).join(' ') + [...Array(30)].map((_, i) => `M-40,${130 + i * 58} H1130`).join(' '), '#5d86cf', 2, 'opacity=".45"') + S('M348,100 V1840 M732,100 V1840 M-40,700 H1130 M-40,1240 H1130', '#17387a', 6, 'opacity=".55"') + S('M352,100 V1840 M736,100 V1840 M-40,704 H1130 M-40,1244 H1130', '#6f98de', 2.5, 'opacity=".6"');
    // muro (tijolinho no contorno) e rua
    m += giz('M150,1130 L146,400 L934,394 L938,1130 L700,1132', e(0, 0.18), '#eef4ff', 13) + giz('M150,1130 L420,1132', e(0.16, 0.2), '#eef4ff', 13) + giz('M176,1104 L172,426 L908,420 L912,1104 L726,1106 M176,1104 L394,1106', e(0.05, 0.2), '#eef4ff', 5);
    for (let i = 0; i < 14; i++) m += giz(`M${166 + i * 56},394 l14,-26 M${166 + i * 56},368 l14,26`, e(0.12 + i * 0.006, 0.16 + i * 0.006), '#eef4ff', 4);
    m += esc(128, 760, 'MURO ALTO', 38, e(0.18, 0.23), Y, 'middle', 'transform="rotate(-90 128 760)" letter-spacing="6"') + giz('M96,404 V1126 M84,418 l12,-16 l12,16 M84,1112 l12,16 l12,-16', e(0.18, 0.24), Y, 5);
    // portão e guarita
    m += giz('M420,1096 V1168 M700,1096 V1168', e(0.24, 0.27), Y, 14) + giz('M426,1132 H694', e(0.26, 0.31), Y, 18) + giz('M440,1118 l22,28 M480,1118 l22,28 M520,1118 l22,28 M560,1118 l22,28 M600,1118 l22,28 M640,1118 l22,28', e(0.29, 0.34), Y, 5) + esc(552, 1080, 'PORTÃO DE AÇO', 29, e(0.32, 0.37), Y) + giz(quad(716, 1052, 84, 84) + ' M716,1052 L800,1136 M800,1052 L716,1136', e(0.34, 0.39), '#eef4ff', 7) + esc(811, 1086, 'GUARITA', 17, e(0.38, 0.41), '#eef4ff', 'start');
    // tanque
    const pu = k > 0.62 ? 1 + 0.015 * Math.sin(t * 4) : 1;
    m += `<g transform="translate(716,650) scale(${pu}) translate(-716,-650)">` + giz(circ(716, 650, 158), e(0.42, 0.5), Y, 14) + giz(circ(716, 650, 136), e(0.45, 0.52), Y, 6) + giz('M606,742 Q642,722 680,742 T760,742 T828,740', e(0.5, 0.55), Y, 7) + giz('M644,772 q24,-14 50,0 t50,0 t46,-2', e(0.52, 0.56), Y, 5) + esc(716, 664, '12.000 L', 51, e(0.54, 0.6), '#fff') + esc(716, 706, 'DE DIESEL', 33, e(0.58, 0.63), Y, 'middle', 'letter-spacing="3"') + giz('M716,540 C734,564 738,572 738,582 A22,20 0 0 1 694,582 C694,572 698,564 716,540 Z', e(0.55, 0.61), Y, 6) + '</g>';
    // oficina e lavador (no fundo, junto do muro de trás), escritório
    m += giz(quad(206, 452, 262, 168), e(0.65, 0.71), B, 9) + giz('M206,452 L337,500 L468,448 M337,500 V620', e(0.69, 0.73), B, 5) + esc(337, 660, 'OFICINA', 36, e(0.71, 0.76), B, 'middle', 'letter-spacing="3"') + giz('M286,566 l56,-56 a22,22 0 1 1 22,22 l-56,56 a15,15 0 1 1 -22,-22 Z', e(0.7, 0.76), '#eef4ff', 6) + giz(quad(590, 440, 300, 40) + ' M620,440 v40 M660,440 v40 M700,440 v40 M740,440 v40 M780,440 v40 M820,440 v40 M860,440 v40', e(0.74, 0.79), B, 4) + esc(532, 472, 'LAVADOR', 18, e(0.76, 0.8), B);
    // fila de ônibus
    for (let i = 0; i < 8; i++) { const x = 206 + i * 42, a = e(0.77 + i * 0.008, 0.81 + i * 0.008); m += giz(`M${x},720 h30 v132 h-30 Z M${x + 4},728 h22 v16 h-22 Z`, a, '#eef4ff', 5) + giz(`M${x},884 h30 v132 h-30 Z M${x + 4},892 h22 v16 h-22 Z`, a, '#eef4ff', 5); }
    m += esc(784, 930, '41 ÔNIBUS', 34, e(0.85, 0.9), '#eef4ff', 'middle', 'letter-spacing="2"') + giz('M640,918 H572 M588,904 L570,918 L588,932', e(0.85, 0.9), '#eef4ff', 6) + giz(quad(790, 966, 100, 66) + ' M790,966 L890,1032', e(0.83, 0.88), B, 5);
    // título e o 1040 chegando
    m += esc(540, 268, 'GARAGEM', 66, e(0.02, 0.08), '#fff', 'middle', 'letter-spacing="12"') + esc(540, 322, 'SÃO GABRIEL', 40, e(0.05, 0.11), B, 'middle', 'letter-spacing="10"') + giz('M250,342 H830', e(0.08, 0.14), '#eef4ff', 5);
    const go = sstep(0.9, 1, k) * 60;
    m += giz('M60,1236 H1040 M60,1660 H1040', e(0.8, 0.88), '#c9dcff', 6) + `<g transform="translate(470,${Q(1420 - go)})">` + giz('M0,16 Q0,0 16,0 H164 Q180,0 180,16 V270 H0 Z M18,22 H162 V66 H18 Z M18,230 H162 V256 H18 Z', e(0.84, 0.92), B, 9) + esc(90, 168, '1040', 54, e(0.88, 0.93), '#fff') + '</g>' + giz(`M560,${Q(1392 - go)} V1300 M526,1322 L560,1282 L594,1322`, e(0.92, 0.98), '#8fffb0', 13) + giz('M700,1500 h70 M700,1560 h50 M420,1500 h-70 M420,1560 h-50', e(0.94, 1), '#c9dcff', 6);
    m += giz('M930,1700 V1780 M930,1690 l-14,26 M930,1690 l14,26', e(0, 0.05), '#eef4ff', 6) + esc(930, 1678, 'N', 34, e(0, 0.05)) + `<text x="70" y="1770" font-family="M9" font-size="26" fill="#a8c4f4">VIAÇÃO SERRA DO CURRAL · PLANTA BAIXA</text>`;
    s += clip(pp, m) + P(pp, 'none', 7) + P('M1102,130 L1024,128 L1100,206 Z', '#7fa4e6', 5) + dustQ(t, [[40, 240], [1040, 240], [1040, 1500], [40, 1500]], 18, 21, '#eef4ff');
    // fita crepe, giz
    s += G(20, 150, 1, P('M-70,-22 H70 L64,0 L70,22 H-70 L-64,0 Z', '#e6d9b0', 4, 'opacity=".92"'), -38) + G(1030, 1790, 1, P('M-70,-22 H70 L64,0 L70,22 H-70 L-64,0 Z', '#e6d9b0', 4, 'opacity=".92"'), -36) + G(180, 1700, 1, obj(rect(-70, -13, 140, 26, 10), '#f6f6f2', '#c4c4c0', 5), -18) + G(330, 1730, 1, obj(rect(-40, -13, 80, 26, 10), '#ffd75a', '#c9a02a', 5), 24);
    return s;
  }

  // =====================================================================
  // SAÍDA do lava-jato
  // =====================================================================
  function saida(t, c, o = {}) {
    const k = o.k ?? 0.5, v = o.vel ?? 1; let s = DEFS;
    s += par(c, 0.2, sky(-1100, -900, 3300, 2800) + moon(860, 270, 46) + [[260, 330, 360], [820, 480, 300]].map(([x, y, w]) => `<ellipse cx="${x + t * 5}" cy="${y}" rx="${w}" ry="22" fill="#3a4680" opacity=".45"/>`).join('')) + par(c, 0.4, G(-420, 960, 0.6, cityRow(t, 0, '#1d2752')));
    // prédio do lava-jato
    let b = obj('M-120,560 H1200 V1262 H-120 Z', '#5f7fa6', '#3c5474', 20) + P('M-150,540 H1230 V584 H-150 Z', '#88a6c8', 7) + S('M-120,640 H190 M890,640 H1200 M-120,1160 H190 M890,1160 H1200', '#4a688e', 6);
    b += G(44, 880, 1, `<g transform="rotate(-2)">` + obj(rect(-112, -170, 224, 330, 10), '#f4ecd6', '#c9bd9c', 10) + R(-112, -170, 224, 54, '#c0303a', 5, 8) + T(0, -132, 'PREÇOS', 36, '#fff') + [['MOTO', '15'], ['CARRO', '35'], ['VAN', '60'], ['ÔNIBUS', '120'], ['CERA', '+20']].map(([q, z], i) => `<text x="-98" y="${-80 + i * 46}" font-family="M9" font-size="28" fill="#22304a">${q}</text><text x="98" y="${-80 + i * 46}" text-anchor="end" font-family="M9" font-size="30" fill="#c0303a">${z}</text>`).join('') + T(0, 146, 'FIADO SÓ AMANHÃ', 19, '#22304a') + '</g>') + G(1010, 850, 1, R(-70, -110, 140, 180, '#fff4dc', 5, 8) + T(0, -66, 'ABRIMOS', 24, '#1f5fc4') + T(0, -26, '7H', 46, '#c0303a') + T(0, 8, 'SEG A SÁB', 20, '#22304a') + T(0, 46, 'TOCA O SINO', 17, '#22304a'));
    b += S('M250,500 V566 M830,500 V566', INK, 14) + G(540, 392, 0.86, `<g transform="rotate(-1.5)">` + obj('M-470,-150 Q-470,-180 -440,-180 H440 Q470,-180 470,-150 V130 Q470,160 440,160 H-440 Q-470,160 -470,130 Z', '#1f5fc4', '#123a80', 14) + S('M-448,-158 H448 V138 H-448 Z', '#8a7430', 8) + `<text y="-46" text-anchor="middle" font-family="M9" font-size="112" fill="#c9d3ea" stroke="${INK}" stroke-width="12" paint-order="stroke" letter-spacing="4">LAVA-JATO</text><text x="30" y="96" text-anchor="middle" font-family="M9" font-size="118" fill="#c79a24" stroke="${INK}" stroke-width="14" paint-order="stroke" letter-spacing="6">JATO BOM</text>` + G(-396, 52, 1, P('M0,-60 C24,-22 40,-2 40,24 A40,40 0 0 1 -40,24 C-40,-2 -24,-22 0,-60 Z', '#8fdcff', 6)) + '</g>');   // mesmo letreiro de SETS.lavajato, apagado
    // túnel aberto: escovas dos dois lados, luz fraca
    const vao = 'M190,650 H890 V1262 H190 Z'; let u = R(180, 640, 720, 640, '#141a2a', 0) + P('M320,760 H760 V1180 H320 Z', '#202a42', 5) + P('M190,650 L320,760 V1180 L190,1262 Z M890,650 L760,760 V1180 L890,1262 Z', '#1b2338', 5) + P('M190,1262 L320,1180 H760 L890,1262 Z', '#38425e', 5);
    for (const [x, z, co, cd] of [[366, 0.62, '#c0404a', '#7d222c'], [714, 0.62, '#c0404a', '#7d222c'], [264, 1, '#3f7fd0', '#274f8c'], [816, 1, '#3f7fd0', '#274f8c']]) u += G(x, 1240 - (1 - z) * 120, z, S('M0,-560 V0', INK, 22) + obj([...Array(8)].map((_, i) => `M-62,${-70 * i - 4} L-74,${-70 * i - 36} L-62,${-70 * i - 66} H62 L74,${-70 * i - 36} L62,${-70 * i - 4} Z`).join(' '), co, cd, 14) + S([...Array(8)].map((_, i) => `M-40,${-70 * i - 12} v-46 M-8,${-70 * i - 12} v-46 M26,${-70 * i - 12} v-46`).join(' '), cd, 5));
    u += glow(540, 880, 420, 'gr', 0.14, 300);
    u += [...Array(18)].map((_, i) => P(`M${192 + i * 39},730 h34 l${Q(Math.sin(t * 0.9 + i) * 4)},${96 + (i % 3) * 12} h-34 Z`, i % 2 ? '#2458a8' : '#a83a30', 4)).join('');
    b += clip(vao, u) + P('M176,640 H904 V664 H176 Z', '#2a3044', 6);
    // porta de aço enrolada no alto
    b += obj('M176,648 H904 V744 H176 Z', '#8a94ac', '#59627c', 10) + S('M182,668 H898 M182,688 H898 M182,708 H898 M182,728 H898', '#59627c', 5) + S('M520,744 v26 h40 v-26', INK, 8) + S('M230,670 l30,50 M250,664 l30,56 M800,676 l-24,46', '#4a5268', 5) + obj(rect(160, 640, 34, 622), '#e8842e', '#a8541a', 5) + obj(rect(886, 640, 34, 622), '#e8842e', '#a8541a', 5) + S([...Array(8)].map((_, i) => `M164,${702 + i * 72} h26 M890,${702 + i * 72} h26`).join(' '), '#1a1a20', 26, 'style="stroke-linecap:butt"');
    b += [40, 1040].map(x => S(`M${x},584 v24`, INK, 7) + P(`M${x - 34},632 L${x - 20},606 H${x + 20} L${x + 34},632 Z`, '#2a3044', 5) + cone(`M${x - 30},632 H${x + 30} L${x + 190},1262 H${x - 190} Z`, 'am', 0.24) + glow(x, 634, 110, 'am', 0.8)).join('');
    s += b;
    // chão molhado
    s += P('M-1200,1256 H2300 V3200 H-1200 Z', '#2b3148', 6) + P('M190,1258 H890 L1240,2400 H-160 Z', '#363e58', 0) + S('M190,1262 L-160,2400 M890,1262 L1240,2400', '#4a5474', 7) + S('M360,1290 q-20,240 -130,620 M720,1290 q20,240 130,620', '#222840', 18, 'opacity=".7"') + R(196, 1262, 688, 22, '#1a1f30', 5) + S([...Array(22)].map((_, i) => `M${212 + i * 31},1264 v18`).join(' '), '#4a5474', 5);
    s += poca(300, 1440, 170, 24, S('M250,1410 V1470', '#ffe9b0', 40, 'opacity=".4"')) + poca(860, 1660, 200, 32, S('M840,1620 V1700', '#ffe9b0', 50, 'opacity=".45"')) + fog(t, 1290, 7, 9, 0.9, 2400, -650, 90);
    // gente parada e ônibus, em ordem de profundidade
    const yb = lerp(1236, 1830, k), sb = (yb - 760) / 860, L = [];
    const ZP = [[92, 1330], [988, 1340], [-30, 1390], [1110, 1400], [196, 1420], [934, 1450], [36, 1520], [1066, 1560], [-60, 1640], [150, 1660], [1140, 1680], [30, 1840], [1050, 1850]];
    ZP.forEach(([x, y], i) => { const sc = (y - 760) / 860 * 0.5, a = t * 0.35 * v + i * 1.7, pos = POSES[i % 3 ? 'slump' : 'idle'], dir = x < 540 ? 1 : -1, passou = clamp((yb - y + 160) / 300);
      const meia = 300 * (y - 760) / 860 + 90; x = 540 + (x < 540 ? -1 : 1) * Math.max(Math.abs(x - 540), meia + 40);
      L.push([y, () => drawChar({ who: ZF(i * 5 + 1), pose: { ...pos, torso: pos.torso * 0.6 + Math.sin(a) * 1.8, head: (pos.head || 0) * 0.55 + Math.sin(a * 0.8 + 1) * 4, uaL: 10 + Math.sin(a) * 6, uaR: -12 + Math.sin(a + 1) * 6, thL: 4 + Math.sin(a) * 3, thR: -4 + Math.sin(a) * 3 }, face: { mouth: 0.22, look: [dir * 0.5, 0], turn: dir * (0.15 + 0.4 * passou) }, light: { dir: [dir * 0.8, 0.1], rim: '#ffe2a0', rimW: 9 }, x: x + Math.sin(a * 0.5) * 6 * v, y: y - 420 * sc, scale: sc, flip: i % 2 === 0, t })]); });
    const sh = v ? Math.sin(t * 15) * 1.6 : 0;
    L.push([yb, () => { const w = 262 * sb, y = yb - 161 * sb; return frente(t, 540, yb + sh, sb, { lit: o.lit ?? 0.3, farol: 0.6, quem: o.motorista === false ? null : 'bento', face: o.face })
      + `<g ${SCR}>` + [-1, 1].map(q => `<path d="M${Q(540 + q * w - 22 * sb)},${Q(y)} H${Q(540 + q * w + 22 * sb)} L${Q(540 + q * (w + 70 * sb) + 190 * sb)},${Q(yb + 330 * sb)} H${Q(540 + q * (w + 70 * sb) - 190 * sb)} Z" fill="url(#cv_am)" opacity=".34"/>`).join('') + '</g>' + glow(540, yb + 130 * sb, 560 * sb, 'am', 0.34, 110 * sb); }]);
    L.sort((p, q) => p[0] - q[0]).forEach(p => { s += p[1](); });
    // vapor rasteiro
    s += fog(t * 0.8, 1560, 8, 23, 0.6, 2600, -750, 80) + par(c, 1.15, fog(t, 1900, 8, 41, 0.75, 2800, -800, 130));
    s += par(c, 1.2, G(-30, 2050, 1.3, P('M-60,0 L-46,-150 H46 L60,0 Z', '#d8a82a', 7) + T(0, -84, 'PISO', 28, '#1a1a1a') + T(0, -52, 'MOLHADO', 21, '#1a1a1a')) + G(1120, 2060, 1.2, obj('M-70,-130 L-54,0 H54 L70,-130 Z', '#2f8fc0', '#1d5f86', 10) + P('M-70,-130 Q-40,-178 -10,-150 Q20,-190 46,-150 Q72,-156 70,-130 Z', '#eafaff', 6)));
    return s;
  }

  // =====================================================================
  // BANCO VAZIO
  // =====================================================================
  function bancovazio(t, c, o = {}) {
    const luz = o.luz ?? 1, pu = luz * pulso(t), item = o.item || 'ambos'; let s = DEFS + R(-900, -900, 2900, 3900, '#1a2130', 0);
    s += P('M-900,-300 H2000 V250 H-900 Z', '#252e42', 7) + S('M-900,220 H2000', '#3d4964', 6) + R(330, 130, 420, 66, '#0d0e13', 5, 10) + T(540, 176, 'ÚLTIMA LINHA', 38, '#6b5326', 'letter-spacing="3"');
    // vidro traseiro
    const vd = rect(60, 290, 960, 440, 40); s += clip(vd, sky(40, 120, 1000, 900) + par(c, 0.4, G(-200, 760, 0.34, cityRow(t, 0, '#1d2752')) + moon(800, 380, 26)) + par(c, 0.6, R(-300, 690, 1700, 100, '#20273c', 4) + S('M250,700 V400 q0,-20 30,-20 h30', '#151a2c', 12) + glow(320, 384, 150, 'am', 0.9) + cone('M306,384 H336 L420,720 H200 Z', 'am', 0.25) + CID.vulto(t * 0.3, 640, 712, 0.34, 1, '#10142a') + CID.vulto(t * 0.3, 720, 706, 0.28, 3, '#10142a')) + fog(t, 690, 4, 7, 0.8, 1500, -200, 50)
      + (() => { const r = rng(55); r(); let d = ''; for (let i = 0; i < 170; i++) { const x = 66 + r() * 948, y = 296 + r() * 430, q = 1.5 + r() * r() * 7; d += `M${Q(x - q)},${Q(y)}a${Q(q)},${Q(q)} 0 1 0 ${Q(2 * q)},0a${Q(q)},${Q(q)} 0 1 0 ${Q(-2 * q)},0z`; } return P(d, '#cfe4f6', 0, 'opacity=".4"'); })() + P('M160,740 L360,280 H480 L280,740 Z', '#cfe6ff', 0, 'opacity=".07"') + (luz ? glow(540, 520, 520, 'rd', 0.25 * pu, 240) : ''))
      + P(vd, 'none', 20) + `<path d="${rect(48, 278, 984, 464, 48)}" fill="none" stroke="#39435a" stroke-width="8"/>` + G(540, 312, 1, R(-150, -20, 300, 40, '#c0303a', 4, 5) + T(0, 10, 'SAÍDA DE EMERGÊNCIA', 22, '#fff'));
    s += P('M-900,742 H2000 V800 H-900 Z', '#2c364c', 6) + P('M40,290 L-400,120 V1700 L40,1240 Z M1040,290 L1480,120 V1700 L1040,1240 Z', '#232c40', 7) + S('M10,330 V1200 M1070,330 V1200', '#3d4964', 5);
    // encosto e assento: cinco lugares, estampa
    for (let i = 0; i < 5; i++) { const x = 34 + i * 203, m = i === 2, d = rect(x, 772, 196, 360, 34); s += obj(d, m ? '#3767b4' : '#2e5aa0', '#1d3c70', 16) + clip(d, S([0, 1, 2, 3, 4].map(q => `M${x + 20 + (q % 2) * 70},${880 + q * 48} l22,-16 l22,16 l22,-16`).join(' '), '#6f9be0', 6, 'opacity=".45"') + S(`M${x + 130},830 l18,12 l-18,12 M${x + 40},1080 l18,12 l-18,12`, '#f2b33a', 6, 'opacity=".55"')) + S(`M${x + 26},800 H${x + 170}`, '#8ab0ee', 6, 'opacity=".55"') + P(`M${x + 34},762 h128 q14,0 14,16 v14 h-156 v-14 q0,-16 14,-16 Z`, '#d8b030', 5); }
    for (let i = 0; i < 5; i++) { const x0 = 20 + i * 208, a = 34 + i * 203; s += obj(`M${a},1126 H${a + 196} L${x0 + 208},1262 Q${x0 + 208},1330 ${x0 + 190},1332 H${x0 + 14} Q${x0 - 4},1330 ${x0 - 2},1262 Z`, i === 2 ? '#3f72c4' : '#3464ae', '#1f4079', 16) + S(`M${x0 + 6},1260 Q${x0 + 104},1274 ${x0 + 200},1260`, '#1a3666', 6) + S(`M${a + 14},1146 H${a + 180}`, '#8ab0ee', 5, 'opacity=".45"'); }
    s += `<ellipse cx="540" cy="1196" rx="78" ry="30" fill="#1a3666" opacity=".45"/>`;
    s += P('M-100,1332 H1180 V1560 H-100 Z', '#1c2334', 7) + S([...Array(12)].map((_, i) => `M${120 + i * 78},1400 v90`).join(' '), '#0d111c', 16) + P('M-900,1560 H2000 V3000 H-900 Z', '#2a3042', 7) + S('M-200,1640 H1300 M-260,1740 H1360 M-300,1860 H1400', '#394158', 5) + S('M420,1560 L300,2200 M660,1560 L780,2200', '#d8b030', 7, 'opacity=".6"');
    // luz vermelha vindo da frente, com a sombra do ferro
    if (luz) { s += `<g opacity="${Q(pu * 100) / 100}">` + `<g ${SCR}><path d="M110,800 L970,770 L1010,1332 L70,1332 Z M400,790 L440,790 L420,1332 L372,1332 Z M716,780 L738,780 L770,1332 L742,1332 Z" fill-rule="evenodd" fill="#ff2a18" opacity=".34"/></g>` + glow(540, 1060, 640, 'rd', 0.42, 430) + glow(540, 1700, 700, 'rd', 0.35, 170) + '</g>'; }
    // o que ficou: lanterna reserva e crachá
    if (item !== 'cracha') s += `<ellipse cx="424" cy="1232" rx="104" ry="16" fill="#0a1020" opacity=".55"/>` + G(420, 1206, 1.05, propLanterna({ on: 0 }), -7) + (o.pisca ? G(498, 1196, 1.05, feixeLanterna(-7, 420, { abre: 0.3 }), 0) : '');
    if (item !== 'lanterna') { s += `<path d="M600,1220 l150,-14 l24,34 l-150,16 Z" fill="#0a1020" opacity=".5"/>` + S('M640,1168 C590,1110 640,1040 700,1060 C760,1084 716,1140 672,1150', INK, 15) + S('M640,1168 C590,1110 640,1040 700,1060 C760,1084 716,1140 672,1150', '#c0303a', 8);
      s += G(668, 1196, 1, R(-13, -56, 26, 24, '#c9ccd2', 4, 4) + obj(rect(-92, -38, 184, 116, 12), '#f4f1e8', '#c4c0b4', 6) + P('M-92,-26 Q-92,-38 -80,-38 H80 Q92,-38 92,-26 V-8 H-92 Z', '#c0303a', 4) + T(0, -15, 'SHOPPING · SEGURANÇA', 13.5, '#fff') + R(-80, 2, 52, 64, '#a8bcd0', 3, 4) + `<circle cx="-54" cy="28" r="15" fill="#b98262" stroke="${INK}" stroke-width="3"/><path d="M-78,66 Q-76,44 -54,44 Q-32,44 -30,66 Z" fill="#2a2a30" stroke="${INK}" stroke-width="3"/><path d="M-63,34 q9,-6 18,0" stroke="#3a2a22" stroke-width="5" fill="none"/>` + `<text x="-16" y="26" font-family="M9" font-size="18" fill="#1d1d24">OSVALDO</text>` + S('M-16,40 h92 M-16,54 h64', '#8a887c', 5) + P('M-60,78 L40,-38 H64 L-36,78 Z', '#fff', 0, 'opacity=".35"'), 7); }
    // ferros e alças em primeiro plano
    s += par(c, 1.12, [130, 950].map(x => S(`M${x},-200 V1900`, INK, 40) + S(`M${x},-200 V1900`, '#c9962a', 28) + S(`M${x - 8},-200 V1900`, '#ffe08a', 6)).join('') + S('M-300,236 H1400', INK, 34) + S('M-300,236 H1400', '#c9962a', 22) + [300, 780].map((x, i) => { const a = Math.sin(t * 1.2 + i) * 3; return G(x, 240, 1, S('M0,0 V96', INK, 20) + S('M0,0 V96', '#d8dade', 12) + `<path d="M-38,150 Q-38,96 0,96 Q38,96 38,150 Q38,176 0,176 Q-38,176 -38,150 Z" fill="none" stroke="${INK}" stroke-width="20"/><path d="M-38,150 Q-38,96 0,96 Q38,96 38,150 Q38,176 0,176 Q-38,176 -38,150 Z" fill="none" stroke="#eef0f4" stroke-width="11"/>`, a); }).join(''));
    s += dustQ(t, [[100, 500], [980, 500], [980, 1300], [100, 1300]], 16, 61, luz ? '#ffb8a8' : '#eaf3ff');
    return s;
  }

  const ref = { x: 540, y: 960 };
  SETS.garagem = { draw: garagem, ref: { x: 580, y: 1100 }, grade: '#14204a' };
  SETS.guarita = { draw: guarita, ref, grade: '#182450' };
  SETS.sinalizador = { draw: sinalizador, ref, grade: '#2a1c3e' };
  SETS.planta = { draw: planta, ref, grade: '#3a5a9a' };
  SETS.saida = { draw: saida, ref: { x: 540, y: 1100 }, grade: '#14284a' };
  SETS.placa = { draw: placa, ref, grade: '#14204a', shake: true };
  SETS.bancovazio = { draw: bancovazio, ref, grade: '#1c2240' };
  window.GAR = { frente, tras, sacos, arame, torre, tambor, pneus, mato, cabine };
})();
