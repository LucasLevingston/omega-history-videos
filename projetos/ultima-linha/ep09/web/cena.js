// ÚLTIMA LINHA — EP. 09 "A garagem". Fim do arco 1: barulho e sol → noite fria e silêncio → portão fechado → luz vermelha.
// O homem do sinalizador fala UMA frase (falaDele, entre A.quantos e A.mordidosEnd); a pergunta final é do Bento (speaking). O nome dele não aparece na tela.
EP.n = '09';
keywords(['escova', 'barulhenta', 'rua', 'inteira', 'noite', 'esfriou', 'repetidores', 'lentos', 'ideia', 'motorista', 'garagem', 'gabriel', 'muro', 'portao', 'aco', 'doze', 'mil', 'litros', 'diesel', 'fechado', 'luzes', 'acesas', 'gente', 'guarita', 'colete', 'laranja', 'sinalizador', 'pergunta', 'voz', 'conhecia', 'quantos', 'mordidos', 'verdade', 'osvaldo']);

function anchors() {
  A.escova = Wt('escova'); A.barulhenta = Wt('barulhenta'); A.atraiu = Wt('atraiu'); A.rua = Wt('rua'); A.inteiraEnd = WtEnd('inteira'); A.grupo = Wt('grupo'); A.sair = Wt('sair'); A.noite = Wt('noite'); A.esfriou = Wt('esfriou'); A.repetidores = Wt('repetidores'); A.lentos = Wt('lentos'); A.novoEnd = WtEnd('novo');
  A.bento = Wt('bento'); A.ideia = Wt('ideia'); A.motorista = Wt('motorista'); A.teriaEnd = WtEnd('teria'); A.garagem = Wt('garagem'); A.gabriel = Wt('gabriel'); A.muro = Wt('muro'); A.portao = Wt('portao'); A.aco = Wt('aco'); A.doze = Wt('doze'); A.litros = Wt('litros'); A.dieselEnd = WtEnd('diesel');
  A.chegaram = Wt('chegaram'); A.portao2 = Wt('portao', 2); A.fechado = Wt('fechado'); A.mas = Wt('mas'); A.luzes = Wt('luzes'); A.acesas = Wt('acesas'); A.gente = Wt('gente'); A.guarita = Wt('guarita'); A.guaritaEnd = WtEnd('guarita');
  A.homem = Wt('homem'); A.colete = Wt('colete'); A.apontou = Wt('apontou'); A.sinalizador = Wt('sinalizador'); A.brisaEnd = WtEnd('para-brisa'); A.fez = Wt('fez'); A.perg = Wt('pergunta'); A.pergEnd = WtEnd('pergunta'); A.voz = Wt('voz'); A.conhecia = Wt('conhecia'); A.bemEnd = WtEnd('bem');
  A.quantos = Wt('quantos'); A.mordidos = Wt('mordidos'); A.mordidosEnd = WtEnd('mordidos');
  A.pergunta = Wt('voce', 1, A.mordidosEnd); A.falaria = Wt('falaria'); A.verdade = Wt('verdade'); A.sobre = Wt('sobre'); A.osvaldo = Wt('osvaldo'); A.end = WORDS[WORDS.length - 1][2];
}

function buildShots() {
  const { S, G, R, P: F, glow, DEFS } = window.CID;
  const vai = (a, b, t) => sstep(a, b, t);
  const P = (nome, t, f = 0, x = {}) => { const p = POSES[nome]; return { ...p, torso: p.torso + Math.sin(t * 1.5 + f) * 1.2, head: p.head + Math.sin(t * 0.9 + f) * 2.4, ...x }; };
  const treme = (c, t, t0, a) => { const d = t - t0, k = d > 0 ? a * Math.exp(-d * 6) : 0; return { ...c, x: c.x + Math.sin(t * 83) * k, y: c.y + Math.sin(t * 71) * k }; };
  const pulso = t => 0.78 + 0.22 * Math.sin(t * 17) * Math.sin(t * 6.1);
  // a fala dele: boca só dentro das palavras entre "Quantos" e "mordidos?"
  const falaDele = t => { for (const w of WORDS) { if (w[1] < A.quantos - 0.01 || w[2] > A.mordidosEnd + 0.01) continue; if (t >= w[1] && t <= w[2]) { const d = w[2] - w[1], k = (t - w[1]) / Math.max(0.08, d); return 0.2 + 0.65 * Math.abs(Math.sin(k * Math.PI * Math.max(1, Math.round(d / 0.15)))); } } return 0; };

  const T2 = A.atraiu - 0.1, T3 = A.inteiraEnd + 0.1, T4 = A.sair - 0.15, T5 = A.repetidores - 0.35, T6 = A.bento - 0.3, T7 = A.motorista - 0.35, T8 = A.garagem - 0.3, T9 = A.dieselEnd - 0.05, T10 = A.portao2 - 0.25, T11 = A.mas - 0.1,
    T12 = A.gente - 0.4, T13 = A.homem - 0.25, T14 = A.apontou - 0.05, T15 = A.voz - 0.2, T16 = A.quantos - 0.12, T17 = A.mordidosEnd + 0.04, T18 = A.verdade - 0.1;   // o banco vazio respira; a pergunta final é um plano só

  // ---------- túnel: a escova vermelha (a mesma do ep. 08) ----------
  const VERM = ['#e23b34', '#9a1f24', '#ff9a8a'];
  const escovaLigada = t => { let d = ''; const r = rng(77);
    for (let i = 0; i < 34; i++) { const u = (t * (1.3 + r() * 0.8) + r()) % 1, y0 = 400 + r() * 760, L = 120 + r() * 420, dy = (r() - 0.6) * 160; d += `M${(230 + L * u).toFixed(0)},${(y0 + dy * u + 260 * u * u).toFixed(0)} l${(20 + 26 * (1 - u)).toFixed(0)},${(dy * 0.08 + 26 * u).toFixed(0)} `; }
    return LAVAJATO.escova(118 + Math.sin(t * 41) * 2, 330, 1176, 138, VERM, 430 * t + 200, 7) + S(d, '#d9f6ff', 8, 'opacity=".85"') + glow(250, 800, 300, 'wh', 0.25, 520); };
  const ouvidos = (t, f) => ({ ...P('idle', t, f), ...RIG.arm('L', -92, -372), ...RIG.arm('R', 92, -372), front: 1, headY: 10 });
  const barulho = t => { const k = vai(A.barulhenta - 0.2, A.barulhenta + 0.2, t), j = Math.sin(t * 23);
    return { sol: 0.62, luz: 0.6, bento: false, gente: {
      zelia: { x: 420, y: 1460, s: 0.78, pose: P('hug', t, 1.7, { head: 6 + j }), face: { look: [-0.9, 0], turn: -0.45, brow: 'angry', closed: false, blink: blinkAt(t, 0.3) } },
      bento: { x: 680, y: 1430, s: 0.8, pose: mix(P('idle', t, 2.6), P('point', t, 2.6, { uaR: -64, faR: -14 }), k), face: { look: [lerp(-0.9, 0.9, k), 0], turn: lerp(-0.5, 0.4, k), brow: 'worry', wide: 0.3, mouth: 0.35 * k * Math.abs(Math.sin(t * 13)) } },
      kaua: { x: 925, y: 1400, s: 0.74, pose: mix(P('scared', t, 4), ouvidos(t, 4), k), face: { look: [-0.7, 0.2], turn: -0.3, brow: 'fear', wide: 0.6 * (1 - k), mouth: 0.3 } } } }; };

  // o Kauã roça nas cerdas paradas ao correr pro ônibus (sem destaque: a câmera olha pra Marta e Nina, que esperam)
  const embarque = t => { const h = clamp((t - T3) / (T4 - T3 + 0.4)); return { sol: 0.98, luz: 0.42, bento: false, gente: {
    marta: { x: 660, y: 1430, s: 0.76, pose: mix(P('idle', t, 0.4), P('point', t, 0.4, { uaR: -50, faR: -30 }), vai(0.1, 0.5, h)), face: { look: [-0.7, 0], turn: -0.4, brow: 'worry', mouth: 0.3 * Math.abs(Math.sin(t * 12)), blink: blinkAt(t, 0.9) } },
    nina: { x: 890, y: 1420, s: 0.74, pose: P('scared', t, 3.3), face: { look: [lerp(-0.8, 0.8, vai(0.3, 0.7, h)), 0], turn: -0.2, brow: 'fear', blink: blinkAt(t, 2.1) } } } }; };
  const kauaCerdas = t => { const h = clamp((t - T3) / (T4 - T3 + 0.4)), x = lerp(215, 445, h), k = (Math.sin(t * 11) + 1) / 2, s = 0.8, roca = Math.sin(clamp(h * 1.6) * Math.PI);
    return LAVAJATO.escova(118, 330, 1176, 138, VERM, 12 * roca + Math.sin(t * 9) * 2, 7)
      + drawChar({ who: 'kaua', x, y: 1470 - 415 * s, scale: s, t, light: { dir: [0.6, -0.6], rim: '#ffb060', rimW: 8 }, pose: { ...mix(POSES.walkA, POSES.walkB, k), uaL: 16 + 14 * k, faL: -36, uaR: -20 - 14 * k, faR: 44, head: 6, headY: 8 }, face: { look: [0.8, 0.1], turn: 0.5, brow: 'fear', wide: 0.3, mouth: 0.25 } }); };

  // ---------- ônibus ----------
  const andando = { moving: true, lights: 0.45, flicker: false, noPoles: true, catraca: false };
  const parado = { moving: false, lights: 0.4, flicker: false, noPoles: true, catraca: false };
  const vol = { uaL: 30, faL: -60, uaR: -30, faR: 60 };
  const LR = { dir: [-0.5, -0.3], rim: '#ff6a58', rimW: 11 };
  const caoBordo = (t, o = {}) => PASTEL.draw({ x: 505, y: 1700, scale: 0.72, pose: 'sentado', t, lenco: true, rabo: 1.3, light: { dir: [0.3, -0.9], rim: '#a8fff0', rimW: 7 }, face: { alerta: 0.9, look: [0.7, -0.4], turn: 0.3, ofega: 0.6, blink: blinkAt(t, 0.6) }, ...o });
  const vermelho = t => DEFS + glow(540, 1500, 1100, 'rd', 0.55 * pulso(t), 900) + glow(820, 1250, 520, 'rd', 0.35 * pulso(t));
  const reage = (t, f) => ({ light: LR, face: { brow: 'fear', ...f } });

  // um deles, colado no vidro de quem passa: quase parado, só a cabeça acompanha o ônibus
  const pertinho = t => { const h = clamp((t - T5) / (T6 + 0.6 - T5)); return drawChar({ who: 'f3', x: lerp(-60, 500, vai(0.15, 0.95, h)), y: 1475, scale: 0.86, t, light: { dir: [0.9, 0.1], rim: '#ffe2a0', rimW: 10 }, pose: { ...POSES.slump, torso: 3 + Math.sin(t * 0.7) * 1.5, head: lerp(16, 5, h), headY: 6 }, face: { look: [lerp(0, 0.7, h), 0], turn: lerp(0.1, 0.5, h), mouth: 0.22 } }); };

  // ---------- garagem ----------
  const vig = t => ({ g1: { face: { brow: 'worry', look: [0.2, 0.8], turn: 0.2, blink: blinkAt(t, 0.7) } }, g2: { face: { brow: 'fear', wide: 0.3, look: [-0.4, 0.8], turn: -0.3, blink: blinkAt(t, 1.5) } } });
  const plK = t => camKeys([[T8, 0, 0, 0], [A.garagem + 0.4, 0.1, 0, 0], [A.muro + 0.1, 0.23, 0, 0], [A.portao - 0.1, 0.25, 0, 0], [A.aco + 0.1, 0.41, 0, 0], [A.doze - 0.15, 0.44, 0, 0], [A.litros + 0.2, 0.63, 0, 0], [A.dieselEnd, 0.8, 0, 0], [T9 + 0.6, 0.9, 0, 0]], t).x;
  const fogo = A.sinalizador + 0.05;                           // o instante em que o sinalizador acende

  const bentoFinal = (t, z0, z1, a, b) => ({ set: 'onibus', still: true, cam: q => camKeys([[a, 800, 1395, z0], [b, 815, 1375, z1]], q),
    o: q => { const v = vai(A.verdade - 0.1, A.verdade + 0.2, q), os = vai(A.osvaldo - 0.1, A.osvaldo + 0.25, q);
      return { ...parado, bento: { light: LR, pose: P('idle', q, 0, { ...vol, head: 3 * v - 5 * os }), face: { look: [0, 0], turn: 0.12 * v - 0.18 * os, brow: 'worry', wide: 0.2 + 0.25 * os, smile: -0.4, mouth: speaking(q), blink: blinkAt(q) } },
        pax: { zelia: reage(q, { look: [0.9, 0], turn: 0.45, brow: 'worry', blink: blinkAt(q, 0.5) }), kaua: reage(q, { look: [-0.7, 0.2], turn: -0.4, wide: 0.5, blink: blinkAt(q, 1.2) }), nina: reage(q, { look: [-0.5, 0], wide: 0.3 }), marta: reage(q, { look: [0.6, 0], wide: 0.3 }) } }; }, over: vermelho });

  SHOTS = [
    { id: 'escova', t0: 0, set: 'tunel', dis: 0, cam: t => { const c = camKeys([[0, 300, 800, 1.55], [A.barulhenta, 470, 880, 1.24], [T2 + 0.3, 560, 920, 1.16]], t); return { ...c, x: c.x + Math.sin(t * 61) * 3, y: c.y + Math.sin(t * 53) * 3 }; }, o: barulho, over: escovaLigada },
    { id: 'porta', t0: T2, set: 'portaaco', dis: 0, cam: t => { const b = Math.pow(Math.max(0, Math.sin(t * 9.3)), 6) * 9, c = treme(camKeys([[T2, 540, 860, 1.5], [A.rua, 540, 930, 1.2], [T3 + 0.4, 540, 950, 1.08]], t), t, T2, 22); return { ...c, y: c.y + b }; }, o: t => ({ k: 1, sombras: 1, batida: 1, dia: 1 }), over: t => glow(540, 900, 760, 'am', 0.4 + 0.14 * Math.sin(t * 9.3)) },
    { id: 'cerdas', t0: T3, set: 'tunel', dis: 0.4, cam: t => camKeys([[T3, 500, 930, 1.22], [T4 + 0.5, 570, 940, 1.36]], t), o: embarque, over: kauaCerdas },
    { id: 'anoitece', t0: T4, set: 'ruadia', dis: 0.5, cam: t => camKeys([[T4, 640, 960, 1.18], [A.noite, 700, 900, 1.28], [T5 + 0.6, 780, 860, 1.42]], t), o: t => ({ n: 9, hora: q => 0.12 + 0.88 * clamp((q - T4 - 0.1) / (A.esfriou + 0.1 - T4)) }) },
    { id: 'saida', t0: T5, set: 'saida', dis: 0.6, cam: t => camKeys([[T5, 540, 1090, 1.04], [A.lentos, 640, 1090, 1.2], [T6 + 0.6, 740, 1090, 1.36]], t), over: pertinho,
      o: t => ({ k: lerp(0.08, 0.95, clamp((t - T5) / (T6 + 0.6 - T5))), vel: 0.1, lit: 0.3, face: { look: [Math.sin(t * 1.7) * 0.8, 0], turn: Math.sin(t * 1.7) * 0.3, brow: 'worry', wide: 0.3 } }) },
    { id: 'ideia', t0: T6, set: 'onibus', dis: 0.5, cam: t => camKeys([[T6, 800, 1330, 1.5], [A.ideia - 0.1, 810, 1330, 1.62], [T7 + 0.4, 815, 1335, 1.95]], t),
      o: t => { const e = vai(A.ideia - 0.2, A.ideia + 0.12, t); return { ...andando, bento: { pose: P('idle', t, 0, { ...vol, head: lerp(9, -4, e), headY: lerp(8, -4, e) }), face: { look: [lerp(-0.5, 0.35, e), lerp(0.7, -0.5, e)], turn: lerp(-0.25, 0.1, e), brow: e > 0.5 ? 'neutral' : 'worry', wide: 0.5 * e, smile: 0.45 * vai(A.ideia + 0.1, A.ideia + 0.6, t), blink: t > A.ideia - 0.1 && t < A.ideia + 0.5 ? 0 : blinkAt(t) } }, pax: { zelia: { face: { look: [0.6, 0.2], brow: 'neutral', blink: blinkAt(t, 0.5) } } } }; }, over: () => DEFS },
    { id: 'todos', t0: T7, set: 'onibus', dis: 0.4, cam: t => camKeys([[T7, 520, 1260, 1.16], [T8 + 0.5, 560, 1240, 1.3]], t),
      o: t => { const e = vai(T7 + 0.1, T7 + 0.6, t), f = (lx, tu, ph, x = {}) => ({ look: [lx * e, 0.1], turn: tu * e, brow: 'neutral', wide: 0.3 * e, blink: blinkAt(t, ph), ...x });
        return { ...andando, bento: { pose: P('idle', t, 0, { ...vol, head: -4 }), face: { look: [-0.7, 0], turn: -0.35, smile: 0.4, mouth: 0.3 * Math.abs(Math.sin(t * 11)), blink: blinkAt(t) } }, pax: { zelia: { pose: P('idle', t, 1.7, { head: 5 * e }), face: f(0.9, 0.5, 0.5, { smile: 0.25 * e }) }, kaua: { pose: P('idle', t, 4, { torso: -5 * e, head: -5 * e }), face: f(0.5, 0.2, 1.1, { mouth: 0.2 * e }) }, nina: { face: f(0.4, 0.2, 1.9) }, marta: { face: f(0.7, 0.35, 0.2) } } }; }, over: t => DEFS + caoBordo(t) },
    { id: 'planta', t0: T8, set: 'planta', dis: 0.6, cam: t => camKeys([[T8, 540, 900, 1.02], [A.gabriel, 540, 700, 1.3], [A.muro + 0.3, 330, 800, 1.45], [A.portao, 520, 1020, 1.4], [A.aco + 0.1, 560, 1030, 1.5], [A.doze - 0.35, 562, 1025, 1.52], [A.doze - 0.05, 700, 740, 1.65], [A.litros + 0.3, 712, 745, 1.75], [T9 + 0.6, 560, 705, 1.12]], t), o: t => ({ k: plK(t) }) },
    { id: 'placa', t0: T9, set: 'placa', dis: 0.5, cam: t => camKeys([[T9, 540, 900, 1.06], [T10 + 0.4, 550, 700, 1.36]], t), o: t => ({ k: lerp(0.35, 1, clamp((t - T9) / (T10 + 0.1 - T9))), vel: 1, temp: 14 }), labels: [[T9 + 0.25, '21:30']] },
    { id: 'portao', t0: T10, set: 'garagem', dis: 0.5, cam: t => camKeys([[T10, 580, 1080, 0.82], [A.fechado, 580, 945, 1.12], [T11 + 0.4, 580, 960, 1.28]], t), o: t => ({ bus: lerp(0.55, 1, clamp((t - T10) / (A.fechado - T10))), holofote: lerp(0.9, 0, vai(T10, A.fechado, t)), gente: 1, ...vig(t) }) },
    { id: 'luzes', t0: T11, set: 'garagem', dis: 0.4, cam: t => camKeys([[T11, 30, 800, 1.9], [A.acesas, 210, 780, 1.75], [T12 + 0.4, 620, 740, 1.6]], t), o: t => ({ bus: 1, holofote: Math.sin(t * 0.9) * 0.5, ...vig(t) }), over: t => { const k = vai(A.luzes - 0.2, A.luzes + 0.2, t); return glow(60, 640, 420, 'am', 0.65 * k, 170) + glow(320, 800, 460, 'am', 0.4 * k, 130); } },
    { id: 'guarita', t0: T12, set: 'guarita', dis: 0.45, cam: t => camKeys([[T12, 540, 1060, 1.0], [A.guarita, 540, 900, 1.2], [T13 + 0.3, 540, 860, 1.26]], t), o: t => ({ radio: 0.8, valter: { semSinal: true, pose: { ...POSES.turnBack, headFront: 0 }, boca: 0.2 } }) },
    { id: 'colete', t0: T13, set: 'guarita', dis: 0.3, cam: t => camKeys([[T13, 540, 780, 1.5], [A.colete, 540, 725, 1.8], [T14 + 0.2, 540, 700, 1.95]], t), o: t => { const b = vai(A.colete, T14, t); return { valter: { sinal: 0, propRot: lerp(-50, -24, b), pose: { ...P('idle', t, 1), ...RIG.arm('L', -96, -30), ...RIG.arm('R', lerp(120, 196, b), lerp(-60, -300, b)) }, face: { brow: 'angry', look: [0, 0.8], blink: blinkAt(t, 0.2) } } }; } },
    { id: 'sinalizador', t0: T14, set: 'sinalizador', dis: 0, cam: t => treme(camKeys([[T14, 540, 900, 1.04], [fogo - 0.05, 540, 850, 1.14], [fogo + 0.25, 540, 800, 1.42], [A.brisaEnd, 540, 790, 1.5], [T15 + 0.4, 540, 730, 1.72]], t), t, fogo, 30), o: t => ({ on: t < fogo ? 0 : Math.min(1, 0.55 + (t - fogo) * 3), face: { brow: 'angry', look: [0, 0.3], blink: blinkAt(t, 0.8) }, temp: 14 }) },
    { id: 'reconhece', t0: T15, set: 'onibus', dis: 0, still: true, cam: t => treme(camKeys([[T15, 560, 1230, 1.16], [A.conhecia - 0.2, 760, 1330, 1.55], [T16 + 0.1, 812, 1340, 2.05]], t), t, T15, 10),
      o: t => { const e = vai(A.conhecia - 0.45, A.conhecia, t), g = vai(T15 + 0.1, T15 + 0.5, t); return { ...parado, bento: { light: LR, pose: P('idle', t, 0, { ...vol, torso: -3 * (1 - e), head: lerp(6, -3, e), headY: lerp(10, -3, e) }), face: { look: [lerp(0.5, 0, e), lerp(-0.4, -0.45, e)], turn: lerp(0.3, 0, e), brow: e > 0.5 ? 'worry' : 'fear', wide: lerp(0.3, 0.9, e), mouth: 0.3 * e, smile: -0.6 * e, blink: e > 0.1 ? 0 : blinkAt(t) } },
        pax: { zelia: { ...reage(t, { look: [0.8, -0.2], turn: 0.4 * g, mouth: 0.3 * g, smile: -0.6, blink: blinkAt(t, 0.5) }), pose: P('hug', t, 1.7) }, kaua: { ...reage(t, { look: [0, -0.2], wide: 0.7, mouth: 0.45 * g, smile: -0.7 }), pose: mix(P('idle', t, 4), P('shrink', t, 4), g) }, nina: reage(t, { look: [0.1, -0.1], wide: 0.6, mouth: 0.35 * g, smile: -0.6 }), marta: reage(t, { look: [0.4, -0.1], wide: 0.5, mouth: 0.3 * g, smile: -0.6 }) } }; }, over: t => caoBordo(t, { light: LR, rabo: 0, face: { alerta: 1, look: [0, -0.3], turn: 0, ofega: 0 } }) + vermelho(t) },
    { id: 'quantos', t0: T16, set: 'sinalizador', dis: 0, cam: t => camKeys([[T16, 540, 760, 1.5], [A.mordidos, 540, 720, 1.75], [T17 + 0.1, 540, 710, 1.85]], t), o: t => ({ on: 1, boca: falaDele(t), face: { brow: 'angry', look: [0, 0.15], blink: 0 }, pose: { head: 2 + 3 * Math.sin((t - T16) * 2.4) }, temp: 14 }) },
    { id: 'banco', t0: T17, set: 'bancovazio', dis: 0, quiet: true, cam: t => camKeys([[T17, 640, 1100, 1.3], [T18 + 0.2, 668, 1180, 1.75]], t), o: t => ({ item: 'cracha', luz: 1 }) },
    { id: 'pergunta', t0: T18, dis: 0, ...bentoFinal(0, 1.5, 1.84, T18, A.end + 0.9) },
  ];
  EP.thumb = { shot: 'reconhece', t: A.conhecia + 0.2, cam: { x: 750, y: 1272, z: 2.0, r: 0 }, l1: 'ELE CONHECIA', l2: 'ESSA VOZ' };
}
