// ÚLTIMA LINHA — EP. 06 "Catorze graus". Azul = frio, lento; laranja = calor, rápido. O coração é o plano `perseguicao`.
EP.n = '06'; EP.tag = 'EP. 06/45';
keywords(['escapou', 'metade', 'retrovisor', 'arrancado', 'estranha', 'corriam', 'lentos', 'parando', 'catorze', 'graus', 'centro', 'fogo', 'rapido', 'conclusao', 'assustou', 'frio', 'calor', 'rapidos', 'sol', 'cinco', 'quarenta', 'duas', 'horas', 'esquentar', 'dirigindo', 'esconderijo']);

function anchors() {
  A.escapou = Wt('escapou'); A.postoEnd = WtEnd('posto'); A.tanque = Wt('tanque'); A.metade = Wt('metade'); A.retro = Wt('retrovisor'); A.arrancado = Wt('arrancado');
  A.marta = Wt('marta'); A.reparou = Wt('reparou'); A.estranha = Wt('estranha'); A.olhava = Wt('olhava'); A.tras = WtEnd('tras');
  A.repet = Wt('repetidores'); A.corriam = Wt('corriam'); A.comecoEnd = WtEnd('comeco'); A.metros = Wt('metros'); A.ficavam = Wt('ficavam'); A.lentos = Wt('lentos'); A.quase = Wt('quase'); A.parando = Wt('parando'); A.parandoEnd = WtEnd('parando');
  A.termo = Wt('termometro'); A.catorze = Wt('catorze'); A.kaua = Wt('kaua'); A.lembrou = Wt('lembrou'); A.centro = Wt('centro'); A.fogo = Wt('fogo'); A.andavam = Wt('andavam'); A.rapido = Wt('rapido');
  A.conclusao = Wt('conclusao'); A.assustou = Wt('assustou'); A.porque = Wt('porque'); A.frio = Wt('frio'); A.lentos2 = Wt('lentos', 2); A.calor = Wt('calor'); A.rapidos = Wt('rapidos');
  A.sol = Wt('sol'); A.nascia = Wt('nascia'); A.cinco = Wt('cinco'); A.faltavam = Wt('faltavam'); A.menos = Wt('menos'); A.horas = Wt('horas'); A.esquentar = Wt('esquentar');
  A.pergunta = Wt('voce'); A.dirigindo = Wt('dirigindo'); A.ou = Wt('ou'); A.esconderijo = Wt('esconderijo'); A.end = WORDS[WORDS.length - 1][2];
}

function buildShots() {
  const lin = (ks, t) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) return lerp(ks[i - 1][1], ks[i][1], (t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0])); return ks[ks.length - 1][1]; };
  const T = { braco: A.retro - 0.25, vidro: A.marta - 0.2, pista: A.estranha - 0.1, vidro2: A.olhava - 0.1, persegue: A.repet - 0.4, painel: A.termo - 0.3, kaua: A.kaua - 0.3, centro: A.centro - 0.35, medo: A.conclusao - 0.35, fc: A.porque - 0.2, nasc: A.sol - 0.3, hora: A.faltavam - 0.25, perg: A.pergunta - 0.3 };
  const treme = (t, a = 1) => (Math.sin(t * 41) + Math.sin(t * 29)) * 0.5 * a;     // arrepio de frio/medo

  // marcador de combustível em destaque: o ponteiro sobe e trava na metade
  const marcador = t => { const p = pop(A.tanque - 0.1, t); if (p <= 0) return ''; const v = 0.5 * sstep(A.tanque, A.metade + 0.1, t) + Math.sin(t * 17) * 0.006, q = -80 + 160 * v; let e = '';
    for (let i = 0; i <= 8; i++) { const a = (-80 + 20 * i) * Math.PI / 180, r = i % 4 ? 112 : 100; e += `M${Math.sin(a) * r},${-Math.cos(a) * r} L${Math.sin(a) * 126},${-Math.cos(a) * 126} `; }
    const X = (x, y, s, f, tx) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="M9" font-size="${s}" fill="${f}">${tx}</text>`;
    return `<g transform="translate(800,385) scale(${p * 0.95})"><circle r="150" fill="#10151f" stroke="${INK}" stroke-width="16"/><circle r="146" fill="none" stroke="#ffb347" stroke-width="6"/><path d="${e}" stroke="#e8f4ff" stroke-width="7"/><path d="M-95,-17 A97,97 0 0 1 -72,-65" stroke="#e0302a" stroke-width="13" fill="none"/>${X(-78, 34, 36, '#ff6a5a', 'R')}${X(78, 34, 36, '#cfe4ff', 'C')}<g transform="rotate(${q})"><path d="M-9,20 L0,-108 L9,20 Z" fill="#ff5a3a" stroke="${INK}" stroke-width="4"/></g><circle r="16" fill="#2a2e39" stroke="${INK}" stroke-width="5"/>${X(0, 88, 34, '#fff4e0', 'METADE')}</g>`; };

  // o que a Marta vê: distância, velocidade e frio andam juntos, presos às palavras
  const vel = t => lin([[A.comecoEnd - 0.1, 1], [A.metros, 0.62], [A.lentos, 0.28], [A.quase, 0.13], [A.parandoEnd, 0.02]], t);
  const dist = t => lin([[A.corriam, 10], [A.comecoEnd, 20], [A.metros, 40], [A.lentos, 60], [A.parandoEnd, 80]], t);
  const frio = t => sstep(A.comecoEnd - 0.1, A.quase + 0.1, t);
  const metros = t => { const p = pop(A.corriam - 0.05, t); return p > 0 ? `<g transform="translate(90,340) rotate(-3) scale(${p})"><rect x="-10" y="-70" width="270" height="100" fill="#0d0a12" opacity=".82" stroke="${frio(t) > 0.5 ? '#7fd0ff' : '#ffb347'}" stroke-width="4"/><text x="122" y="4" text-anchor="middle" font-family="M9" font-size="66" fill="#fff4e0">${Math.round(dist(t))} M</text></g>` : ''; };

  // tela dividida: cada lado fica apagado até a palavra dele
  const apaga = (t, dir, w) => { const op = 0.8 * (1 - sstep(w - 0.12, w + 0.14, t)); if (op < 0.01) return ''; const d = y => 540 + (960 - y) * 0.17;
    return `<path mask="url(#mTermo)" d="M${d(-600)},-600 L${d(2600)},2600 H${dir * 2600} V-600 Z" fill="#070812" opacity="${op}"/>`; };
  const lados = t => `<defs><mask id="mTermo" maskUnits="userSpaceOnUse" x="-3000" y="-1000" width="7000" height="4200"><rect x="-3000" y="-1000" width="7000" height="4200" fill="#fff"/><rect x="372" y="194" width="336" height="132" rx="22" fill="#000"/><path d="M478,420 A62,62 0 0 1 602,420 V1010 A104,104 0 1 1 478,1010 Z" fill="#000"/></mask></defs>` + apaga(t, -1, A.frio) + apaga(t, 1, A.calor);

  // na capa o título fica onde está a placa dos graus: cobre a placa com o fundo de cada lado
  const dv = y => 540 + (960 - y) * 0.17, gr = (id, a, b, y) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${y}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const semPlaca = `<defs>${gr('cpA', '#122c63', '#356db8', 900)}${gr('cpB', '#6a2020', '#e35d1c', 825)}</defs><path d="M355,180 H${dv(180)} L${dv(366)},366 H355 Z" fill="url(#cpA)"/><path d="M${dv(180)},180 H735 V366 H${dv(366)} Z" fill="url(#cpB)"/><path d="M${dv(170)},170 L${dv(374)},374" stroke="${INK}" stroke-width="26"/><path d="M${dv(168)},168 L${dv(376)},376" stroke="#fff4e0" stroke-width="12"/>`;

  SHOTS = [
    { id: 'fuga', t0: 0, set: 'fuga', dis: 0, cam: t => { const b = 9 * Math.exp(-t * 1.6), c = camKeys([[0, 425, 850, 1.75], [A.postoEnd, 500, 890, 1.25], [T.braco + 0.5, 575, 830, 1.38]], t); return { ...c, x: c.x + Math.sin(t * 47) * b, y: c.y + Math.sin(t * 39) * b }; },
      o: t => ({ k: lin([[0, 0.28], [A.postoEnd, 0.76], [T.braco + 0.5, 1]], t), faisca: 1, vel: 1 }), hud: marcador },

    { id: 'braco', t0: T.braco, set: 'bracoretro', dis: 0.45, cam: t => camKeys([[T.braco, 600, 860, 1.25], [A.arrancado, 680, 800, 1.65], [T.vidro + 0.5, 700, 800, 1.85]], t),
      o: t => ({ faisca: 1, vento: 1 }) },

    { id: 'marta', t0: T.vidro, set: 'vidrotras', dis: 0.5, cam: t => camKeys([[T.vidro, 540, 960, 1.1], [A.reparou, 540, 960, 1.15], [T.pista + 0.4, 490, 955, 1.5]], t),
      o: t => { const v = sstep(A.reparou, A.reparou + 0.45, t), p = sstep(A.olhava - 0.1, A.olhava + 0.6, t); return { bafo: 0.6 + 0.3 * p, lit: 0.6, face: { look: [lerp(-0.5, 0.25, v) + 0.15 * Math.sin(t * 1.7), lerp(0.3, 0, v)], turn: lerp(-0.35, 0.12, v), brow: 'worry', wide: 0.45 * v + 0.2 * p, mouth: 0.18 * p, blink: blinkAt(t, 0.4) } }; } },

    { id: 'pista', t0: T.pista, set: 'perseguicao', dis: 0.25, cam: t => camKeys([[T.pista, 470, 800, 1.5], [T.vidro2 + 0.4, 430, 770, 2.05]], t),
      o: t => ({ vel: 1, dist: lerp(9, 6, sstep(T.pista, T.vidro2, t)), frio: 0, pista: 0.6 }) },

    { id: 'marta2', t0: T.vidro2, set: 'vidrotras', dis: 0.25, cam: t => camKeys([[T.vidro2, 480, 960, 2.0], [T.persegue + 0.6, 560, 935, 1.7]], t),
      o: t => { const p = sstep(A.olhava, A.olhava + 0.4, t); return { bafo: 0.9, lit: 0.6, pose: { head: lerp(5, -7, p) }, face: { look: [lerp(0.6, -0.2, p), 0], turn: lerp(0.3, -0.1, p), brow: 'fear', wide: 0.4 + 0.4 * p, mouth: 0.1 + 0.25 * p, blink: blinkAt(t, 0.4) } }; } },

    { id: 'perseguicao', t0: T.persegue, set: 'perseguicao', dis: 0.6, cam: t => camKeys([[T.persegue, 540, 930, 1.05], [A.comecoEnd, 520, 850, 1.4], [A.lentos, 540, 830, 2.0], [T.painel + 0.5, 540, 815, 3.3]], t),
      o: t => ({ vel, dist: dist(t), frio: frio(t), pista: 0.3 }), hud: metros },

    { id: 'painel', t0: T.painel, set: 'painel', dis: 0.5, cam: t => camKeys([[T.painel, 330, 930, 1.6], [A.termo + 0.5, 200, 994, 3.0], [T.kaua + 0.5, 212, 994, 3.1]], t),
      o: t => ({ clock: '04:14', temp: '14°C', tank: 0.5, speed: 62 + Math.sin(t) }),
      over: t => { const k = sstep(A.catorze - 0.05, A.catorze + 0.2, t); return k > 0 ? `<rect x="206" y="1014" width="114" height="56" rx="10" fill="none" stroke="#7fd0ff" stroke-width="5" opacity="${k * (0.75 + 0.25 * Math.sin(t * 7))}"/><ellipse cx="263" cy="1042" rx="${120 + 60 * k}" ry="70" fill="#5ac0ff" opacity="${0.16 * k}" style="mix-blend-mode:screen"/>` : ''; } },

    { id: 'kaua', t0: T.kaua, set: 'onibus', dis: 0.5, cam: t => camKeys([[T.kaua, 725, 1070, 2.6], [T.centro + 0.6, 745, 1055, 3.5]], t),
      o: t => { const l = sstep(A.lembrou - 0.15, A.lembrou + 0.2, t); return { flicker: false, noPoles: true, lights: 0.8, pax: { kaua: { pose: { ...POSES.hug, head: lerp(7, -3, l) + treme(t, 0.8) }, face: { look: [lerp(0.5, -0.35, l), lerp(0.7, -0.5, l)], turn: lerp(0.3, -0.15, l), brow: 'worry', wide: 0.55 * l, mouth: 0.22 * l, blink: blinkAt(t, 0.2) } } } }; } },

    { id: 'centro', t0: T.centro, set: 'centro', dis: 0.6, cam: t => { const c = camKeys([[T.centro, 540, 960, 1.02], [A.fogo, 560, 920, 1.2], [A.rapido, 640, 870, 1.6], [T.medo + 0.5, 650, 860, 1.75]], t); return { ...c, x: c.x + Math.sin(t * 9) * 5, y: c.y + Math.sin(t * 11) * 6 }; },
      o: t => ({ vel: 1, calor: 1, corre: t + 0.9 }), labels: [[A.centro, 'CENTRO, ANTES']] },

    { id: 'medo', t0: T.medo, set: 'onibus', dis: 0.5, cam: t => camKeys([[T.medo, 540, 1190, 1.05], [A.assustou - 0.04, 540, 1190, 1.08], [A.assustou + 0.2, 535, 1200, 1.36], [T.fc + 0.5, 535, 1195, 1.42]], t),
      o: t => { const s = d => sstep(A.assustou + d - 0.1, A.assustou + d + 0.22, t), z = s(0), k = s(0.03), n = s(0.08), m = s(0), b = s(0.05);
        const f = (q, l0, l1, off, x = {}) => ({ look: [lerp(l0, l1, q), 0], turn: lerp(l0, l1, q) * 0.5, brow: q > 0.4 ? 'fear' : 'worry', wide: 0.75 * q, mouth: 0.3 * q, blink: q > 0.3 && q < 1 ? 0 : blinkAt(t, off), ...x });
        return { flicker: false, noPoles: true, lights: 0.85, pax: {
          zelia: { prop: 'bolsa', pose: { ...POSES.shrink, head: lerp(4, -4, z) + treme(t, 0.7 * z) }, face: f(z, 0.2, 0.85, 0.5, { mouth: 0.08 * z }) },
          kaua: { pose: { ...mix(POSES.idle, POSES.hug, k), head: lerp(-6, 5, k) + treme(t, 1.2 * k) }, face: f(k, 0.4, -0.8, 1.1) },
          nina: { pose: { ...POSES.idle, head: lerp(5, -5, n) }, face: f(n, 0.1, -0.6, 1.7) },
          marta: { pose: { ...POSES.idle, head: lerp(0, 4, m) }, face: f(m, 0.7, 0.2, 2.3, { brow: 'worry' }) } },
          bento: { face: f(b, 0, -0.6, 0.9, { mouth: 0.3 * b, wide: 0.9 * b }) } }; } },

    { id: 'friocalor', t0: T.fc, set: 'friocalor', dis: 0.45, cam: t => camKeys([[T.fc, 540, 950, 1.0], [A.frio, 510, 965, 1.05], [A.lentos2, 490, 972, 1.08], [A.calor + 0.15, 580, 972, 1.08], [T.nasc + 0.6, 560, 960, 1.03]], t),
      o: t => ({ temp: Math.round(lerp(14, 31, sstep(A.calor, A.rapidos, t))) }), over: (t, c) => c.capa ? semPlaca : lados(t) },

    { id: 'nascente', t0: T.nasc, set: 'nascente', dis: 0.7, cam: t => camKeys([[T.nasc, 540, 960, 1.02], [T.hora + 0.5, 560, 745, 1.3]], t),
      o: t => ({ k: lin([[T.nasc, 0.1], [T.hora + 0.5, 0.62]], t) }), labels: [[A.cinco - 0.1, 'NASCER DO SOL 5:41']] },

    { id: 'hora', t0: T.hora, set: 'painel', dis: 0.45, cam: t => camKeys([[T.hora, 195, 994, 3.1], [T.perg + 0.5, 205, 994, 3.0]], t),
      o: t => ({ clock: '04:15', temp: '14°C', tank: 0.5, speed: 62 + Math.sin(t) }), labelRight: true, labels: [[A.menos, 'MENOS DE 2 H']] },

    { id: 'pergunta', t0: T.perg, set: 'onibus', dis: 0.45, cam: t => camKeys([[T.perg, 790, 1330, 1.7], [A.ou + 0.4, 810, 1335, 2.0]], t),
      o: t => { const ol = 1 - sstep(A.pergunta - 0.2, A.pergunta + 0.1, t), e = sstep(A.ou - 0.05, A.ou + 0.35, t); return { flicker: false, noPoles: true, lights: 0.75,
        pax: { zelia: { prop: 'bolsa', pose: { ...POSES.shrink }, face: { look: [0.8, 0], turn: 0.4, brow: 'worry', wide: 0.3, blink: blinkAt(t, 0.6) } }, kaua: { pose: { ...POSES.hug, head: 4 + treme(t, 0.7) }, face: { look: [-0.7, -0.1], turn: -0.4, brow: 'fear', wide: 0.35, blink: blinkAt(t, 1.2) } } },
        bento: { face: { look: [-0.3 * ol, 0.6 * ol], turn: -0.2 * ol, brow: e > 0.5 ? 'worry' : 'neutral', wide: 0.1 + 0.2 * e, mouth: speaking(t), blink: blinkAt(t, 0.35) } } }; } },

    { id: 'ameaca', t0: A.ou - 0.1, set: 'perseguicao', dis: 0.3, cam: t => camKeys([[A.ou - 0.1, 540, 850, 1.7], [A.end + 1.4, 540, 800, 2.9]], t),
      o: t => ({ vel: 0.03, dist: lerp(38, 48, sstep(A.ou, A.end + 1.4, t)), frio: 0.75, pista: 0.3 }) },
  ];
  EP.thumb = { shot: 'friocalor', t: A.rapidos + 0.3, cam: { x: 555, y: 735, z: 1.14, r: 0, capa: true }, l1: 'E QUANDO', l2: 'ESQUENTAR?' };
}
