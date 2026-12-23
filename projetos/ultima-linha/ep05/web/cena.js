// ÚLTIMA LINHA — EP. 05 "O frentista". Metrônomo do episódio: o vai e vem do pano (CIC s por ida e volta, fase presa ao relógio; o mix.py usa o mesmo valor).
EP.n = '05'; EP.tag = 'EP. 05/45';
keywords(['combustivel', 'posto', 'frentista', 'trabalhando', 'pano', 'outro', 'rasgado', 'brancos', 'oposto', 'silencio', 'litros', 'visor', 'vigiava', 'vinte', 'celular', 'zelia', 'sinal', 'alto', 'musica', 'neto', 'toque', 'parou', 'rosto', 'deles', 'loja', 'viraram', 'arrancaria', 'terminaria', 'tanque']);
const CIC = 1.6, TAU = Math.PI * 2, META = 40;   // 40 L ≈ 98 km até Ouro Preto; faltam 20 = metade

function anchors() {
  A.cic = CIC;
  A.combustivel = Wt('combustivel'); A.entrou = Wt('entrou'); A.posto = Wt('posto'); A.anel = Wt('anel'); A.frentista = Wt('frentista'); A.trabalhando = Wt('trabalhando'); A.pano = Wt('pano'); A.lado = Wt('lado'); A.uniforme = Wt('uniforme'); A.olhos = Wt('olhos'); A.brancosEnd = WtEnd('brancos');
  A.parouBus = Wt('parou'); A.oposto = Wt('oposto'); A.kaua = Wt('kaua'); A.encheu = Wt('encheu'); A.silencio = Wt('silencio'); A.contando = Wt('contando'); A.visor = Wt('visor'); A.marta = Wt('marta'); A.vigiava = Wt('vigiava'); A.pano2 = WtEnd('pano', 2);
  A.faltavam = Wt('faltavam'); A.vinteL = Wt('vinte'); A.litrosEnd = WtEnd('litros', 2); A.celular = Wt('celular'); A.zelia = Wt('zelia'); A.sinal = Wt('sinal'); A.tocou = Wt('tocou'); A.musica = Wt('musica'); A.neto = Wt('neto'); A.toqueEnd = WtEnd('toque');
  A.frentista3 = Wt('frentista', 3); A.parouPano = Wt('parou', 2); A.virou = Wt('virou'); A.rosto = WtEnd('rosto'); A.deles = WtEnd('deles'); A.atras = Wt('atras'); A.loja = Wt('loja'); A.outros = Wt('outros'); A.viraram = Wt('viraram'); A.junto = WtEnd('junto');
  A.pergunta = Wt('voce'); A.terminaria = Wt('terminaria'); A.end = WORDS[WORDS.length - 1][2];
}

function buildShots() {
  const { S, G, T, R, P, clip, glow } = window.CID;
  // ---------- frentista com o rodo e o pano no chão ----------
  const fase = t => { const p = A.parouPano; return t < p ? t : p + 0.22 * (1 - Math.exp(-(t - p) / 0.22)); };
  const vai = t => -Math.cos(fase(t) / CIC * TAU);                 // -1..1, posição do pano
  const vel = t => Math.sin(fase(t) / CIC * TAU) * (t < A.parouPano ? 1 : Math.exp(-(t - A.parouPano) / 0.22));
  const virada = t => sstep(A.virou, A.virou + 0.62, t);           // rosto: devagar e certo, sem piscar
  function mopa(t, x, y, s, op = {}) {                             // (x,y) = chão entre os pés
    const k = (vai(t) + 1) / 2, v = op.look ?? virada(t), P0 = mix(POSES.mop, POSES.mopB, k);
    const pose = { ...P0, head: lerp(P0.head + 6, -3, v), headY: lerp(P0.headY || 0, 0, v), torso: lerp(P0.torso, 0, v * 0.7) };
    return `<ellipse cx="${x}" cy="${y}" rx="${190 * s}" ry="${20 * s}" fill="#000" opacity=".4"/>`
      + drawChar({ who: 'frentista', pose, face: { look: [lerp(-0.4, 0, v), lerp(0.7, 0, v)], turn: lerp(-0.75, 0, v), mouth: 0.28 * v }, light: { dir: [-0.3, -1], rim: '#dff6ff', rimW: 7 }, x: x + vai(t) * 14 * s, y: y - 445 * s, scale: s, t, prop: propRodo(t), propRot: lerp(-13, 13, k) + vel(t) * 3 });
  }
  const molhado = (t, x, y, s) => { const u = vai(t) * 95 * s; return glow(x + u, y + 6, 190 * s, 'wh', 0.35, 20 * s) + S(`M${x - 170 * s},${y + 12} q${90 * s},${10 * s} ${180 * s},0 t${170 * s},${2 * s}`, '#dff6ff', 5, 'opacity=".5"'); };
  // ---------- números da bomba: 0 → 20,00 (R$ 6,19/L), e trava em 20 ----------
  const litros = t => 20 * Math.pow(clamp((t - A.encheu) / (A.litrosEnd - A.encheu)), 0.97);
  const num = (v, n) => v.toFixed(2).padStart(n + 3, '0').replace('.', ',');
  const visorIlha = t => { const l = litros(t), m = (dy, tx) => R(-84, dy, 168, 56, '#8fb89a', 3, 4) + T(0, dy + 40, tx, 36, '#12301c'); return G(650, 1356, 0.6, m(-482, num(l * 6.19, 4)) + m(-416, num(l, 4))); };
  const FX = 455, FY = 1700, FS = 0.62;
  const naIlha = t => visorIlha(t) + molhado(t, FX, FY, FS) + mopa(t, FX, FY, FS);
  const bafo = (t, x, y, s, ph = 0) => { const k = ((t + ph) / 2.6) % 1; if (k > 0.6) return ''; const q = k / 0.6; return glow(x + 60 * s * q, y - 24 * s * q, (30 + 90 * q) * s, 'wh', 0.55 * Math.sin(q * Math.PI), (22 + 60 * q) * s); };
  const KX = 812;
  // o ônibus nunca volta nem salta entre planos: entra, vem devagar e encosta do lado oposto
  const busK = t => t < A.frentista ? lerp(0.12, 0.5, sstep(A.entrou - 0.4, A.frentista, t)) : t < A.parouBus - 0.4 ? lerp(0.5, 0.62, (t - A.frentista) / (A.parouBus - 0.4 - A.frentista)) : lerp(0.62, 1, clamp((t - A.parouBus + 0.4) / (A.oposto - A.parouBus + 0.4)));
  const posto = (t, x = {}) => ({ frentista: null, bus: 1, lit: 0, crowd: { n: 0 }, ...x });
  const parado = { moving: false, lights: 0.62, flicker: false, noPoles: true, catraca: false };
  // rostos dentro do ônibus parado
  const zeliaO = t => { const d = t - A.tocou, susto = sstep(0.05, 0.3, t - A.musica + 0.35), dep = sstep(A.neto - 0.1, A.neto + 0.35, t);
    return { ...parado, bento: { pose: { ...POSES.idle, uaL: 30, faL: -60, uaR: -30, faR: 60, head: lerp(0, -7, dep) }, face: { look: [lerp(0, -0.95, dep), 0.1], turn: lerp(0, -0.6, dep), brow: 'fear', wide: 0.6 * dep, blink: blinkAt(t, 0.9), breath: 0.8 } },
      pax: { zelia: { prop: 'bolsa', pose: { ...POSES.shrink, head: lerp(4, -4, dep) + Math.sin(t * 9) * 1.2 }, face: { look: [lerp(0, 0.85, dep), lerp(0.95, 0, dep)], turn: lerp(0, 0.4, dep), brow: 'fear', wide: 0.55 * susto, smile: -0.7 * susto, mouth: 0.32 * susto * (1 - 0.5 * dep), blink: blinkAt(t, 0.3), breath: 0.8 }, light: { dir: [0.1, 1], rim: '#9fdcff', rimW: 9 } },
        kaua: { hide: true }, nina: { face: { look: [-0.7, 0.2], turn: -0.4, brow: 'fear', wide: 0.6, blink: blinkAt(t, 1.4) } }, marta: { face: { look: [0.3, 0.2], brow: 'worry', wide: 0.3, blink: blinkAt(t, 2) } } } }; };

  SHOTS = [
    { id: 'reserva', t0: 0, set: 'painel', dis: 0, cam: t => camKeys([[0, 812, 850, 2.35], [A.entrou, 640, 930, 1.35]], t),
      o: t => ({ fuel: 1, tank: 0.03, clock: '03:45', temp: 14, moving: true, speed: 0.25, wheel: Math.sin(t * 0.9) * 6 }) },
    { id: 'chegada', t0: A.entrou - 0.15, set: 'posto', dis: 0.55, cam: t => camKeys([[A.entrou - 0.15, 480, 1070, 0.62], [A.frentista, 540, 1000, 0.82]], t),
      o: t => posto(t, { bus: busK(t), lit: 0.8, farol: 1 }), over: naIlha,
      labels: [[A.posto, '03:45'], [A.anel, 'ANEL RODOVIÁRIO']] },
    { id: 'frentista', t0: A.frentista - 0.3, set: 'posto', dis: 0.5, cam: t => camKeys([[A.frentista - 0.3, 420, 1420, 1.35], [A.lado, 455, 1440, 1.6]], t),
      o: t => posto(t, { bus: busK(t), lit: 0.8 }), over: naIlha },
    { id: 'pano', t0: A.lado - 0.35, set: 'posto', dis: 0.45, cam: t => camKeys([[A.lado - 0.35, 455, 1665, 3.6], [A.uniforme - 0.25, 455, 1645, 3.3], [A.uniforme + 0.35, 450, 1320, 2.5], [A.olhos, 445, 1240, 2.9], [A.brancosEnd + 0.5, 440, 1200, 3.7]], t),
      o: t => posto(t, { bus: busK(t), lit: 0.8 }), over: naIlha },
    { id: 'oposto', t0: A.parouBus - 0.5, set: 'posto', dis: 0.5, cam: t => camKeys([[A.parouBus - 0.5, 520, 1230, 0.86], [A.kaua, 640, 1270, 1.02]], t),
      o: t => posto(t, { bus: busK(t), lit: 0.8 * (1 - sstep(A.oposto, A.oposto + 0.35, t)) }), over: naIlha,
      labels: [[A.oposto, 'LADO OPOSTO']] },
    { id: 'kaua', t0: A.kaua - 0.25, set: 'posto', dis: 0.5, cam: t => camKeys([[A.kaua - 0.25, 775, 1150, 2.1], [A.contando, 795, 1120, 2.75]], t),
      o: t => { const olha = sstep(A.silencio - 0.5, A.silencio - 0.1, t) * (1 - sstep(A.contando - 0.35, A.contando - 0.05, t));
        return posto(t, { kaua: { x: KX, face: { brow: 'worry', look: [lerp(0.7, -1, olha), lerp(0.45, 0.1, olha)], turn: lerp(0.4, -0.6, olha), wide: 0.4 * olha, blink: blinkAt(t), breath: 0.9 } } }); },
      over: t => visorIlha(t) + bafo(t, KX + 14, 1080, 0.5) },
    { id: 'visor', t0: A.contando - 0.25, set: 'bomba', dis: 0.45, cam: t => camKeys([[A.contando - 0.25, 560, 900, 1.02], [A.marta, 440, 760, 1.32]], t),
      o: t => ({ litros: litros(t), refl: 0, fluxo: 1 }), over: t => clip(rect(40, 430, 640, 480, 22), `<g opacity=".45">${mopa(t, 618, 900, 0.4)}</g>`),
      labels: [[A.visor, `PRECISA: ${META} L`]] },
    { id: 'marta', t0: A.marta - 0.25, set: 'janela', dis: 0.5, cam: t => camKeys([[A.marta - 0.25, 560, 830, 1.12], [A.pano2, 610, 790, 1.42]], t),
      o: t => { const seg = vai(t) * 0.16, perto = sstep(A.vigiava, A.vigiava + 0.8, t); return { refl: 0, lit: 0.25, bafo: 0.8, pose: { ...POSES.idle, torso: 4 * perto - 2, head: -4 + 5 * perto, uaL: 20, faL: -150, uaR: -16, faR: 20 }, face: { brow: 'worry', look: [0.8 + seg, 0.25], turn: 0.42, wide: 0.15 + 0.3 * perto, blink: blinkAt(t) } }; },
      over: t => clip(rect(123, 283, 834, 854, 30), `<g opacity=".5">` + P('M560,300 H1000 V352 L560,392 Z', '#eafaff', 0, 'opacity=".5"') + P('M560,392 L1000,352 V384 L560,426 Z', '#2f7aff', 0, 'opacity=".6"') + glow(870, 470, 220, 'pk', 0.5, 80) + G(925, 1112, 0.78, R(-60, -600, 150, 600, '#dfe8f4', 5, 10) + R(-44, -540, 118, 110, '#8fb89a', 4, 6)) + mopa(t, 770, 1112, 0.66) + '</g>') },
    { id: 'faltam', t0: A.faltavam - 0.2, set: 'bomba', dis: 0.45, cam: t => camKeys([[A.faltavam - 0.2, 400, 740, 1.42], [A.celular, 385, 715, 1.6]], t),
      o: t => ({ litros: litros(t), refl: 0, fluxo: t < A.litrosEnd ? 1 : 0 }), over: t => clip(rect(40, 430, 640, 480, 22), `<g opacity=".45">${mopa(t, 618, 900, 0.4)}</g>`),
      labels: [[A.vinteL, 'FALTAM 20 L']] },
    { id: 'bolsa', t0: A.celular - 0.25, set: 'bolsa', dis: 0.5, still: true, cam: t => { const z = t > A.tocou ? 0.12 * Math.exp(-(t - A.tocou) * 5) : 0, c = camKeys([[A.celular - 0.25, 540, 960, 1.12], [A.tocou, 670, 900, 1.6], [A.musica + 0.4, 690, 900, 1.85]], t); return { ...c, z: c.z + z }; },
      o: t => ({ grip: 0, faca: -4, phone: t < A.tocou ? 0 : 1 }), labels: [[A.sinal, 'SEM SINAL?']] },
    { id: 'susto', t0: A.musica + 0.1, set: 'onibus', dis: 0.45, still: true, cam: t => camKeys([[A.musica + 0.1, 262, 1265, 2.3], [A.neto, 270, 1250, 2.5], [A.neto + 0.9, 760, 1360, 1.75], [A.toqueEnd + 0.5, 775, 1350, 1.9]], t), o: zeliaO },
    { id: 'virou', t0: A.frentista3 - 0.25, set: 'posto', dis: 0.45, cam: t => camKeys([[A.frentista3 - 0.25, 540, 1400, 1.25], [A.parouPano, 520, 1390, 1.4], [A.virou, 480, 1330, 1.8], [A.rosto, 450, 1210, 3.2], [A.deles + 0.4, 448, 1195, 4.1]], t),
      o: t => posto(t, { toque: t < A.deles ? 0.6 : 0, kaua: { x: KX, face: { brow: 'fear', wide: 0.7, look: [-1, 0.2], turn: -0.6, blink: 0 } } }), over: naIlha },
    { id: 'vinte', t0: A.atras - 0.25, set: 'posto', dis: 0.5,
      cam: t => { const d = t - A.viraram, tr = d > 0 ? 16 * Math.exp(-d * 5) : 0, c = camKeys([[A.atras - 0.25, -880, 1130, 0.98], [A.outros, -1200, 1170, 1.06], [A.viraram, -1250, 1180, 1.1], [A.viraram + 0.4, -1250, 1190, 1.42], [A.pergunta, -1250, 1180, 1.52]], t); return { ...c, x: c.x + Math.sin(t * 83) * tr, y: c.y + Math.sin(t * 71) * tr }; },
      o: t => posto(t, { crowd: { n: 20, k: clamp((t - A.viraram) / 0.4) } }),
      over: (t, c) => c.capa ? mopa(t, -1250, 2640, 1.55, { look: 1 }) : '',
      // a luminária falha um instante e volta com todos de frente
      hud: t => { const d = t - A.viraram, f = d < -0.14 || d > 0.4 ? 0 : d < 0 ? (d + 0.14) / 0.14 : 1 - d / 0.4; return f > 0 ? `<rect width="1080" height="1920" fill="#03040c" opacity="${0.6 * f}"/>` : ''; },
      labels: [[A.outros + 0.25, 'OUTROS 20']] },
    { id: 'pergunta', t0: A.pergunta - 0.3, set: 'onibus', dis: 0.45, still: true, cam: t => camKeys([[A.pergunta - 0.3, 810, 1360, 1.75], [A.end + 0.8, 818, 1345, 2.05]], t),
      o: t => { const ol = 1 - sstep(A.pergunta - 0.15, A.pergunta + 0.12, t), esc = sstep(A.terminaria - 0.1, A.terminaria + 0.3, t); return { ...parado, bento: { pose: { ...POSES.idle, uaL: 30, faL: -60, uaR: -30, faR: 60, head: lerp(-4, 3, esc) - 5 * ol, torso: 1.5 * Math.sin(t * 1.5) }, face: { look: [-0.9 * ol, 0], turn: -0.5 * ol, brow: 'worry', wide: 0.25, mouth: speaking(t), blink: blinkAt(t), breath: 0.7 } },
        pax: { zelia: { prop: 'bolsa', pose: { ...POSES.shrink }, face: { look: [0.8, 0], turn: 0.4, brow: 'fear', wide: 0.4, blink: blinkAt(t, 0.5) } }, kaua: { hide: true } } }; } },
  ];
  EP.thumb = { shot: 'vinte', t: A.junto, cam: { x: -1250, y: 1330, z: 1.0, r: 0, capa: true }, l1: 'ELE AINDA', l2: 'TRABALHA', o: t => posto(t, { crowd: { n: 20, k: 1 } }) };
}
