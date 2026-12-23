// ÚLTIMA LINHA — EP. 07 "O lava-jato". Escovas SEMPRE paradas (giro 0). Pastel sem lenço, dentro do túnel e fora do ônibus. Sem sol até "o sol subiu".
EP.n = '07'; EP.tag = 'EP. 07/45';
keywords(['clareando', 'tunel', 'lava-jato', 'escovas', 'gigantes', 'porta', 'aco', 'marta', 'inventario', 'baixa', 'dois', 'litros', 'nove', 'pacotes', 'faca', 'caixa', 'som', 'kit', 'metade', 'sol', 'passos', 'correndo', 'rapido', 'arranhou', 'lataria', 'dentro', 'acendeu', 'lanterna', 'vira-lata', 'caramelo', 'rabo', 'cachorro', 'onibus']);

function anchors() {
  A.enfiou = Wt('enfiou'); A.dentro = Wt('dentro'); A.tunel = Wt('tunel'); A.lavajato = Wt('lava-jato'); A.entre = Wt('entre'); A.escovas = Wt('escovas'); A.gigantesEnd = WtEnd('gigantes');
  A.baixou = Wt('baixou'); A.porta = Wt('porta'); A.aco = Wt('aco'); A.deles = WtEnd('deles'); A.marta = Wt('marta'); A.baixaEnd = WtEnd('baixa');
  A.dois = Wt('dois'); A.litros = Wt('litros'); A.aguaEnd = WtEnd('agua'); A.nove = Wt('nove'); A.pacotes = Wt('pacotes'); A.biscoitoEnd = WtEnd('biscoito'); A.faca = Wt('faca'); A.zelia = Wt('zelia'); A.caixa = Wt('caixa'); A.nina1 = Wt('nina'); A.kit = Wt('kit'); A.sem = Wt('sem'); A.metade = Wt('metade'); A.coisasEnd = WtEnd('coisas');
  A.la = Wt('la'); A.sol = Wt('sol'); A.subiu = Wt('subiu'); A.barulho = Wt('barulho'); A.passos = Wt('passos'); A.correndo = Wt('correndo'); A.passar = Wt('passar'); A.cada = Wt('cada'); A.rapidoEnd = WtEnd('rapido');
  A.entao = Wt('entao'); A.arranhou = Wt('arranhou'); A.lataria = Wt('lataria'); A.dentro2 = Wt('dentro', 2); A.tunel2End = WtEnd('tunel', 2); A.quando = Wt('quando'); A.nina = Wt('nina', 2); A.acendeu = Wt('acendeu'); A.lanterna = Wt('lanterna');
  A.cara = Wt('cara'); A.viralata = Wt('vira-lata'); A.caramelo = Wt('caramelo'); A.abanando = Wt('abanando'); A.raboEnd = WtEnd('rabo');
  A.pergunta = Wt('voce'); A.cachorro = Wt('cachorro'); A.entrar = Wt('entrar'); A.end = WORDS[WORDS.length - 1][2];
}

function buildShots() {
  const { S, G, R, glow } = window.CID;
  const vai = (a, b, t) => sstep(a, b, t);
  const fala = (t, a, b) => { for (const w of WORDS) if (w[1] >= a - 0.01 && w[2] <= b + 0.01 && t >= w[1] && t <= w[2]) return 0.15 + 0.4 * Math.abs(Math.sin((t - w[1]) / 0.13 * Math.PI)); return 0; };
  const P = (nome, t, f = 0, x = {}) => { const p = POSES[nome]; return { ...p, torso: p.torso + Math.sin(t * 1.5 + f) * 1.2, head: p.head + Math.sin(t * 0.9 + f) * 2.4, ...x }; };
  const bafo = (t, x, y, s, ph = 0) => { const q = (((t + ph) / 2.8) % 1) / 0.55; return q > 1 ? '' : glow(x + 60 * s * q, y - 26 * s * q, (30 + 80 * q) * s, 'wh', 0.42 * Math.sin(q * Math.PI), (22 + 50 * q) * s); };
  // contagem do inventário: cada item cai na palavra
  const itens = t => vai2(t, [[A.dois, 0], [A.dois + 0.3, 1], [A.litros + 0.05, 1], [A.litros + 0.35, 2], [A.nove, 2], [A.biscoitoEnd - 0.1, 11], [A.faca - 0.05, 11], [A.faca + 0.3, 12], [A.caixa - 0.05, 12], [A.caixa + 0.3, 13], [A.kit - 0.05, 13], [A.kit + 0.3, 14]]);
  function vai2(t, k) { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t <= k[i][0]) return lerp(k[i - 1][1], k[i][1], (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); return k[k.length - 1][1]; }
  // grupo no túnel. s = susto 0..1 (todos viram pro mesmo lado)
  const grupo = (t, s, m = 0) => { const L = (a, b) => lerp(a, b, s), br = s > 0.3 ? 'fear' : 'worry';
    const f = (ph, lx, ly, tu) => ({ look: [L(lx, -1), L(ly, 0.35)], turn: L(tu, -0.65), brow: br, wide: L(0.15, 0.8), mouth: 0.22 * s, smile: -0.8 * s, blink: s > 0.2 ? 0 : blinkAt(t, ph) });
    return { marta: { pose: P('idle', t, 0.4), face: f(0.9, 0.7, -0.1, 0.35) }, zelia: { pose: mix(P('idle', t, 1.7), P('hug', t, 1.7), s), face: { ...f(0.3, 0.3, -0.5, 0.1), brow: s > 0.3 ? 'fear' : 'neutral' } },
      bento: { pose: mix(P('idle', t, 2.6), P('finger', t, 2.6, { faR: 6, uaR: -8 }), m), face: f(1.4, -0.3, -0.4, -0.1) }, nina: { pose: P('hug', t, 3.3), face: f(2.1, -0.6, -0.3, -0.3) }, kaua: { pose: mix(P('idle', t, 4.4), P('shrink', t * 1.6, 4.4), Math.max(s, 0.4 * m)), face: { ...f(0.1, -0.8, -0.4, -0.4), brow: 'fear' } } }; };
  const treme = (c, t, t0, a) => { const d = t - t0, k = d > 0 ? a * Math.exp(-d * 6) : 0; return { ...c, x: c.x + Math.sin(t * 83) * k, y: c.y + Math.sin(t * 71) * k }; };
  // lataria do 1040 (a fala diz "lataria"): canto de trás do ônibus no lugar da lata, com quatro riscos novos; k = quanto o facho já clareou
  const lataria = k => `<defs><linearGradient id="e7l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#03040a" stop-opacity=".96"/><stop offset=".62" stop-color="#03040a" stop-opacity=".7"/><stop offset="1" stop-color="#03040a" stop-opacity=".12"/></linearGradient></defs>`
    + R(-900, 1400, 1250, 60, '#05060c', 0, 0, 'opacity=".55"') + obj('M-900,-500 H300 Q392,-500 392,-400 V1330 Q392,1400 330,1400 H-900 Z', '#e9ecef', '#a9b0b8', 20)
    + R(-900, 330, 1190, 380, '#1c2a3a', 10, 26) + S('M60,360 L-60,680 M150,360 L30,680', '#5f7890', 14, 'opacity=".5"') + R(-900, 1010, 1290, 120, '#2f6fd0', 6) + S('M-900,1150 H390', '#f2b33a', 14) + R(318, 880, 50, 100, '#c0303a', 6, 10)
    + S('M150,1180 l-26,150 M190,1172 l-28,166 M230,1172 l-28,166 M270,1180 l-24,146', '#4a5462', 13) + S('M154,1184 l-26,142 M194,1176 l-28,158 M234,1176 l-28,158 M274,1184 l-24,138', '#ffffff', 5)
    + R(-900, -900, 1296, 2310, 'url(#e7l)', 0) + R(-900, -900, 1296, 2310, '#03040a', 0, 0, `opacity="${(0.95 * (1 - k)).toFixed(2)}"`);
  const MAO = t => { const k = vai(A.cachorro - 0.25, A.cachorro + 0.25, t); return [lerp(120, 270, k), lerp(-30, -276 + 9 * Math.sin(t * 7), k), 1]; };   // a mão da Nina vai fazer carinho
  const TF = A.faca - 0.2, TP = A.barulho - 0.25, T1 = A.entre - 0.3, T2 = A.baixou - 0.35, T3 = A.marta - 0.3, T4 = A.dois - 0.35, T5 = A.kit - 0.35, T6 = A.la - 0.3, T7 = A.passar - 0.25, T8 = A.arranhou, T9 = A.dentro2 - 0.1, T10 = A.nina - 0.15, T11 = A.lanterna - 0.05, T12 = A.pergunta - 0.35;
  // Pastel: congela com a luz na cara, inclina a cabeça e desanda a abanar o rabo
  const dog = t => { const fel = vai(A.viralata - 0.25, A.caramelo, t); return { pose: 'em pe', rabo: 0.35 + 1.65 * fel, face: { alerta: 1 - 0.45 * fel, look: [lerp(-0.5, 0, vai(T11 + 0.5, T11 + 0.9, t)), 0], turn: lerp(-0.3, 0, fel), inclina: 0.8 * vai(A.cara, A.cara + 0.35, t) * (1 - vai(A.caramelo + 0.1, A.caramelo + 0.5, t)) - 0.6 * vai(A.abanando + 0.1, A.abanando + 0.5, t), ofega: 0.15 + 0.85 * fel, blink: blinkAt(t, 0.5) } }; };

  SHOTS = [
    { id: 'entrada', t0: 0, set: 'lavajato', dis: 0, cam: t => camKeys([[0, 540, 960, 0.98], [A.enfiou, 540, 1050, 1.35], [T1 + 0.5, 540, 1000, 1.65]], t),
      o: t => ({ k: lerp(0.5, 1, clamp(t / (T1 + 0.4))), hora: 0.18 + 0.1 * clamp(t / T1) }), labels: [[A.enfiou, '05:40']] },
    { id: 'escovas', t0: T1, set: 'tunel', dis: 0.55, cam: t => camKeys([[T1, 300, 848, 1.7], [A.gigantesEnd, 690, 838, 1.5], [T2 + 0.5, 680, 838, 1.48]], t),
      o: t => ({ fresta: false, sol: 0, luz: 0.55, farol: 1 - 0.7 * vai(A.gigantesEnd - 0.2, A.gigantesEnd + 0.4, t), lit: 0.6, bento: { pose: P('idle', t), face: { look: [lerp(-0.9, 0.9, vai(A.entre, A.gigantesEnd, t)), -0.3], turn: lerp(-0.4, 0.4, vai(A.entre, A.gigantesEnd, t)), brow: 'worry', blink: blinkAt(t) } } }) },
    { id: 'porta', t0: T2, set: 'portaaco', dis: 0.5, cam: t => treme(camKeys([[T2, 540, 900, 1.02], [A.aco + 0.25, 540, 960, 1.12], [T3 + 0.5, 540, 1130, 1.45]], t), t, A.aco + 0.25, 14),
      o: t => ({ k: Math.pow(clamp((t - A.baixou) / (A.aco + 0.25 - A.baixou)), 1.35), dia: 0, sombras: 0 }), labels: [[A.deles - 0.15, 'TRANCADOS']] },
    { id: 'marta', t0: T3, set: 'tunel', dis: 0.55, cam: t => camKeys([[T3, 560, 900, 1.35], [T4 + 0.5, 545, 850, 1.7]], t),
      o: t => { const cz = vai(A.marta + 0.6, A.marta + 1.1, t); return { fresta: false, sol: 0, luz: 0.5, lampada: true, gente: { bento: { x: 185, y: 1390, s: 0.74, pose: P('idle', t, 2), face: { look: [0.9, 0.2], turn: 0.5, brow: 'worry', blink: blinkAt(t, 1.1) } }, kaua: { x: 905, y: 1390, s: 0.74, pose: P('hug', t, 4), face: { look: [-0.9, 0.3], turn: -0.5, brow: 'fear', blink: blinkAt(t, 0.4) } },
        marta: { x: 545, y: 1530, s: 1.0, pose: mix(P('idle', t), P('finger', t, 0, { uaR: -8, faR: 6 }), cz), face: { look: [lerp(0.3, 0, cz), lerp(0.2, 0.75, cz)], turn: 0.15 * Math.sin(t), brow: 'neutral', mouth: fala(t, A.marta, A.baixaEnd), blink: blinkAt(t, 0.7) } } } }; },
      over: t => bafo(t, 560, 830, 0.7) },
    { id: 'itens', t0: T4, set: 'inventario', dis: 0.5, cam: t => camKeys([[T4, 300, 620, 1.75], [A.aguaEnd, 330, 600, 1.6], [A.nove + 0.35, 640, 640, 1.3], [A.biscoitoEnd, 690, 715, 1.45], [TF + 0.05, 670, 720, 1.42]], t),
      o: t => ({ itens: itens(t), luz: 0.75 }), labels: [[A.litros, '2 LITROS'], [A.pacotes, '9 PACOTES']] },
    { id: 'faca', t0: TF, set: 'inventario', dis: 0, cam: t => camKeys([[TF, 670, 720, 1.42], [A.faca + 0.12, 330, 940, 1.75], [A.zelia, 330, 950, 1.85], [A.caixa + 0.15, 370, 1150, 1.9], [T5, 400, 1140, 1.85]], t),
      o: t => ({ itens: itens(t), luz: 0.75 }) },
    { id: 'kit', t0: T5, set: 'inventario', dis: 0, cam: t => camKeys([[T5, 400, 1140, 1.85], [A.kit + 0.25, 740, 1100, 1.8], [A.sem, 755, 1150, 1.95], [T6 + 0.6, 750, 1155, 2.2]], t),
      o: t => ({ itens: itens(t), luz: 0.75 }), labels: [[A.metade, 'PELA METADE']] },
    { id: 'sol', t0: T6, set: 'fresta', dis: 0.6, cam: t => camKeys([[T6, 540, 1010, 1.3], [TP + 0.5, 540, 960, 1.12]], t),
      o: t => ({ k: 0.05 + 0.95 * vai(A.sol - 0.1, A.barulho, t), vel: 0.5, n: 0 }), labels: [[A.sol, '06:10']] },
    { id: 'passos', t0: TP, set: 'fresta', dis: 0.45, cam: t => camKeys([[TP, 540, 960, 1.12], [T7 + 0.5, 570, 940, 1.45]], t),
      o: t => ({ k: 1, vel: q => 0.6 + 1.0 * clamp((q - A.barulho) / 2.4), n: 9 }) },
    { id: 'rostos', t0: T7, set: 'tunel', dis: 0.55, cam: t => camKeys([[T7, 700, 950, 1.5], [A.rapidoEnd, 540, 960, 1.16], [T8, 538, 950, 1.25]], t),
      o: t => ({ sol: 0.12, luz: 0.5 - 0.1 * vai(A.entao - 0.3, A.entao + 0.4, t), gente: grupo(t, 0, vai(A.cada, A.cada + 0.5, t)) }),
      // vultos dos corredores cortando a faixa de sol, cada vez mais juntos
      over: t => { let s = ''; for (let i = 0; i < 16; i++) { const u = i / 15, c0 = lerp(T7 - 0.2, A.rapidoEnd + 0.1, 1 - Math.pow(1 - u, 1.6)), q = (t - c0) / lerp(0.6, 0.28, u); if (q > 0 && q < 1) s += R(lerp(-500, 1500, q), -200, 300, 2300, '#060a18', 0, 0, `opacity="${(0.42 * Math.sin(q * Math.PI)).toFixed(2)}" transform="skewX(-8)"`); } return s; } },
    { id: 'viram', t0: T8, set: 'tunel', dis: 0, cam: t => treme(camKeys([[T8, 540, 950, 1.04], [T8 + 0.22, 540, 940, 1.1], [T9 + 0.2, 540, 940, 1.12]], t), t, T8, 18),
      o: t => ({ sol: 0.12, luz: 0.42 - 0.34 * vai(A.lataria, T9, t), gente: grupo(t, vai(T8 + 0.02, T8 + 0.3, t)) }),
      over: t => R(-900, -900, 2900, 3800, '#04050c', 0, 0, `opacity="${(0.72 * vai(A.lataria, T9, t)).toFixed(2)}"`) },
    { id: 'olhos', t0: T9, set: 'cao', dis: 0, cam: t => camKeys([[T9, 640, 1090, 1.25], [T10 + 0.2, 680, 1060, 1.75]], t), o: t => ({ facho: 0, olhos: false, pastel: dog(t) }), over: t => { const [x, y] = LAVAJATO.rostoCao(dog(t)), e = vai(T9 + 0.12, T9 + 0.4, t), b = Math.max(0.08, 1 - blinkAt(t, 0) - (Math.abs(t - T9 - 0.95) < 0.07 ? 0.9 : 0));
        return R(-900, -900, 2900, 3800, '#03040a', 0, 0, 'opacity="0.9"') + `<g opacity="${e.toFixed(2)}">` + [-1, 1].map(q => glow(x + q * 40, y, 54, 'am', 0.8) + `<ellipse cx="${x + q * 40}" cy="${y}" rx="12" ry="${(14 * b).toFixed(1)}" fill="#ffe9a0"/>`).join('') + '</g>'; } },
    { id: 'lanterna', t0: T10, set: 'tunel', dis: 0.25, cam: t => camKeys([[T10, 560, 960, 1.3], [T11 + 0.2, 610, 965, 1.5]], t),
      o: t => { const on = t >= A.acendeu ? 1 : 0; return { sol: 0.12, luz: 0.1 + 0.25 * on, bento: false, gente: { nina: { x: 420, y: 1530, s: 1.0, pose: mix(P('idle', t), P('flash', t, 0, { uaR: -22, faR: -66, head: 2 }), vai(T10 - 0.3, A.acendeu - 0.05, t)), prop: propLanterna({ on }).replace(/<\/g>\s*$/, (on ? `<g transform="translate(74,0)" opacity=".8">${feixeLanterna(0, 1100, { abre: 0.5 })}</g>` : '') + '</g>'), face: { look: [0.9, 0.2], turn: 0.5, brow: on ? 'fear' : 'worry', wide: 0.3 + 0.5 * on, mouth: 0.2 * on, blink: 0 } } } }; },
      over: t => t < A.acendeu ? R(-900, -900, 2900, 3800, '#03040a', 0, 0, 'opacity="0.65"') : '' },
    { id: 'pastel', t0: T11, set: 'cao', dis: 0.2, cam: t => camKeys([[T11, 660, 1060, 1.3], [A.cara, 680, 1050, 1.75], [A.viralata, 680, 1050, 1.8], [A.abanando, 590, 1130, 1.25], [T12 + 0.4, 570, 1120, 1.35]], t),
      o: t => ({ facho: vai(T11 - 0.25, T11 + 0.4, t), calor: vai(A.cara, A.caramelo, t), pastel: dog(t) }), over: t => lataria(vai(T11 - 0.25, T11 + 0.35, t)) },
    { id: 'pergunta', t0: T12, set: 'cao', dis: 0.5, cam: t => camKeys([[T12, 510, 1090, 1.12], [A.end + 0.8, 520, 1080, 1.27]], t),
      o: t => ({ facho: 1, calor: 1, pastel: { pose: 'sentado', x: 740, y: 1500, s: 1.3, flip: true, rabo: 1.6, face: { alerta: 0.6, look: [0.2, -0.1], ofega: 0.9, inclina: 0.7 * vai(A.cachorro - 0.1, A.cachorro + 0.3, t), blink: blinkAt(t, 0.8) } } }),
      over: t => lataria(1) + drawChar({ who: 'nina', x: 340, y: 1440, scale: 1.1, t, pose: { ...P('idle', t), ...RIG.arm('R', ...MAO(t)) }, face: { look: [0, 0], turn: 0, smile: 0.7, mouth: 0, blink: blinkAt(t) }, light: { dir: [0.7, -0.6], rim: '#ffe9b0', rimW: 8 } }) },
  ];
  const tc = A.dentro2 + 0.6, [ex, ey] = LAVAJATO.rostoCao(dog(tc));
  EP.thumb = { shot: 'olhos', t: tc, cam: { x: ex, y: ey - 40 / 2.8, z: 2.8, r: 0 }, l1: 'TEM ALGO', l2: 'NO TÚNEL' };
}
