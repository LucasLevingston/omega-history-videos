// ÚLTIMA LINHA — EP. 04 "Três por cento" (03:20 → 03:40). Usa engine/cine/ultima-linha/{base,aderecos,set-onibus,set-cidade}.js
EP.n = '04'; EP.tag = 'EP. 04/45';
EP.thumb = { shot: 'celular', t: 9.55, cam: { x: 545, y: 850, z: 1.42, r: -3.01 }, l1: 'A ÚLTIMA', l2: 'MENSAGEM', o: () => ({ bat: 3, msg: 1, dead: 0 }) };
keywords(['porta', 'osvaldo', 'retrovisor', 'celular', 'três', 'cento', 'última', 'mensagem', 'mãe', 'meia', 'rede', 'caiu', 'mapa', 'único', 'lugar', 'ouro', 'preto', 'noventa', 'oito', 'quilômetros', 'filha', 'júlia', 'dormia', 'avó', 'nina', 'dj', 'caixa', 'som', 'seis', 'horas', 'atrair', 'longe', 'grupo', 'primeira', 'plano', 'luz', 'combustível', 'acendeu', 'painel']);

function anchors() {
  A.osvaldo = Wt('osvaldo'); A.sumindo = Wt('sumindo'); A.retrovisor = WtEnd('retrovisor');
  A.celular = Wt('celular'); A.vibrou = Wt('vibrou'); A.tres = Wt('três'); A.cento = Wt('cento'); A.ultima = Wt('última'); A.mensagem = Wt('mensagem'); A.mae = Wt('mãe');
  A.tresemeia = Wt('três', 2); A.rede = Wt('rede'); A.caiu = Wt('caiu'); A.inteira = WtEnd('inteira');
  A.bento = Wt('bento') - 0.18; A.abriu = Wt('abriu'); A.mapa = Wt('mapa'); A.mostrou = Wt('mostrou'); A.unico = Wt('único'); A.importava = Wt('importava');
  A.ouro = Wt('ouro'); A.preto = WtEnd('preto'); A.noventa = Wt('noventa'); A.km = WtEnd('quilômetros'); A.onde = Wt('onde'); A.julia = Wt('júlia'); A.dormia = Wt('dormia'); A.avo = WtEnd('avó');
  A.nina = Wt('nina') - 0.18; A.lembrou = Wt('lembrou'); A.caixa = Wt('caixa'); A.seis = Wt('seis'); A.podia = Wt('podia'); A.atrair = Wt('atrair'); A.coisas = Wt('coisas'); A.longe = WtEnd('longe');
  A.grupo = Wt('grupo'); A.primeira = Wt('primeira'); A.concordou = Wt('concordou'); A.plano = WtEnd('plano');
  A.foi = Wt('foi'); A.combustivel = Wt('combustível'); A.acendeu = Wt('acendeu'); A.painel = WtEnd('painel');
  A.pergunta = Wt('você') - 0.19; A.end = WORDS[WORDS.length - 1][2];
}

// ---------- luzes do episódio ----------
const LTELA = { dir: [0.25, 1], rim: '#9fdcff', rimW: 12 };        // tela do celular, de baixo
const LPISCA = k => ({ dir: [-0.8, -0.3], rim: k > 0.5 ? '#ffb347' : '#a8fff0', rimW: 8 });   // pisca-alerta com o ônibus encostado
const pisca = t => clamp(0.5 + 1.6 * Math.sin(t * Math.PI * 2 * 0.75));
const brilho = (x, y, r, cor, op) => { const id = 'br' + Math.round(x) + '_' + Math.round(y) + '_' + Math.round(r); return `<radialGradient id="${id}"><stop offset="0" stop-color="${cor}"/><stop offset="1" stop-color="${cor}" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})" opacity="${op.toFixed(2)}" style="mix-blend-mode:screen"/>`; };

// personagem sentado em primeiro plano (por cima do corredor escurecido), com o banco dele
const VEU = '<rect x="-600" y="-400" width="2400" height="2900" fill="#060b1c" opacity=".4"/>';
const frente = (x, y) => `<g transform="translate(${x},${y})">${obj('M-330,60 Q-330,0 -270,0 H270 Q330,0 330,60 V700 H-330 Z', '#1d3a6c', '#122648', 16)}<path d="M-190,2 Q-190,-44 -146,-44 H146 Q190,-44 190,2" fill="none" stroke="${INK}" stroke-width="40"/><path d="M-190,2 Q-190,-44 -146,-44 H146 Q190,-44 190,2" fill="none" stroke="#c98f2a" stroke-width="26"/><path d="M-280,40 H280 M-240,110 l30,20 l-12,26 M-90,150 q14,-18 28,0 t28,0 M90,100 l30,20 l-12,26 M200,170 q14,-18 28,0 t28,0" fill="none" stroke="#5a83c8" stroke-width="8" opacity=".5"/></g>`;
const sentado = (t, a) => VEU + `<g transform="translate(${a.x},${a.y}) scale(1.25) translate(${-a.x},${-a.y})">${seatBack(a.x, a.y, a.scale)}</g>` + drawChar({ legs: false, t, ...a }) + (a.depois || '') + frente(a.x + (a.fx || 0), a.y + 95);
const dedos = (x, y, sd, pele, cor) => `<g transform="translate(${x},${y})">${[0, 1, 2, 3].map(i => part(rect(sd > 0 ? -8 : -40, -44 + i * 23, 48, 23, 11), pele, LFLUO, 0, 5)).join('')}</g>`;   // dedos por cima do objeto
const segura = (h, o) => ({ torso: 0, thL: 3, shL: 0, thR: -3, shR: 0, ...window.RIG.arm('L', -h[0], h[1]), ...window.RIG.arm('R', h[0], h[1]), front: 1, ...o });

function buildShots() {
  const c0 = A.celular - 0.12, k0 = Math.min(A.mensagem + 0.45, A.mae - 0.1), r0 = A.rede - 0.25, b0 = A.bento - 0.2, f0 = A.unico - 0.1, m0 = A.ouro - 0.3, q0 = A.onde - 0.25, n0 = A.nina - 0.25, p0 = A.podia - 0.15, g0 = A.grupo - 0.4, d0 = A.foi - 0.25, e0 = A.pergunta - 0.3;
  const respira = (t, v = 1.6) => Math.sin(t * v);
  SHOTS = [
    // 1. continua o fim do ep. 03: o Osvaldo e a lanterna diminuem no espelho, o ônibus já anda
    { id: 'retro', t0: 0, set: 'retro', dis: 0, cam: t => camKeys([[0, 520, 860, 1.06], [A.osvaldo, 470, 800, 1.42], [c0 + 0.6, 415, 750, 2.25]], t),
      o: t => ({ k: t < A.sumindo ? lerp(0.05, 0.42, t / A.sumindo) : lerp(0.42, 1, clamp((t - A.sumindo) / (A.retrovisor + 0.25 - A.sumindo))), moving: true, lights: 0.8 }), labels: [[0.35, '03:20']] },
    // 2. o celular vibra: 3% → a última mensagem da mãe
    { id: 'celular', t0: c0, set: 'celular', dis: 0.45, cam: t => camKeys([[c0, 560, 1000, 1.02], [A.vibrou + 0.1, 560, 930, 1.12], [A.cento, 640, 500, 2.2], [A.cento + 0.35, 640, 495, 2.24], [A.mensagem, 545, 925, 1.55], [k0 + 0.6, 540, 955, 1.68]], t),
      o: t => ({ bat: 3, hora: '03:22', msg: sstep(A.ultima - 0.55, A.ultima - 0.05, t) }),
      over: (t, c) => c.r !== -3.01 ? '' : `<linearGradient id="gCapa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#081022" stop-opacity="0"/><stop offset=".2" stop-color="#081022" stop-opacity=".94"/><stop offset=".85" stop-color="#081022" stop-opacity=".94"/><stop offset="1" stop-color="#081022" stop-opacity="0"/></linearGradient><g transform="rotate(3.01 545 850)"><rect x="-200" y="430" width="1500" height="270" fill="url(#gCapa)"/></g>` + brilho(560, 930, 420, '#bfe0ff', 0.1) },
    // 3. o rosto dele, aceso só pela tela; quando a rede cai, a tela apaga
    { id: 'kaua', t0: k0, set: 'onibus', dis: 0.5, cam: t => camKeys([[k0, 850, 870, 1.7], [r0 + 0.6, 838, 838, 2.1]], t),
      o: t => ({ noPoles: true, lights: 0.45, espelho: false, pax: { kaua: { hide: true }, nina: { hide: true } } }),
      over: t => { const le = Math.sin((t - k0) * 5), q = sstep(A.mae - 0.1, A.mae + 0.7, t), ap = 1 - 0.75 * sstep(A.rede - 0.2, A.rede + 0.2, t);
        return sentado(t, { who: 'kaua', x: 840, y: 1190, scale: 1, light: LTELA,
          pose: { ...segura([34, -146], { head: lerp(4, 9, q), headY: lerp(4, 14, q) }), torso: respira(t, 2.6) * 0.8 },
          face: { look: [0.25 + (q < 0.5 ? le * 0.35 : 0), 0.85], turn: 0.12, brow: q > 0.3 ? 'sad' : 'worry', tear: sstep(A.mae, A.mae + 0.9, t), smile: 0.25 * q * (1 - sstep(A.tresemeia, A.tresemeia + 0.5, t)) - 0.35 * sstep(A.tresemeia, A.rede, t), mouth: 0.1 * q, blink: Math.max(blinkAt(t, 0.4), 0.85 * Math.sin(Math.PI * clamp((t - A.mae - 0.25) / 0.5))), breath: 0.8 },
          prop: propFone(t, { back: 1 }), propS: 1.25, depois: brilho(850, 880, 400, '#8fd0ff', 0.5 * ap * (0.95 + 0.05 * Math.sin(t * 17))) }); },
      labels: [[A.tresemeia, '03:30']] },
    // 4. a cidade inteira apaga em ondas
    { id: 'apagao', t0: r0, set: 'apagao', dis: 0.5, cam: t => camKeys([[r0, 540, 930, 1.32], [b0 + 0.6, 540, 980, 1.04]], t),
      o: t => ({ k: clamp((t - A.rede + 0.1) / Math.max(1.2, A.inteira - A.rede)) }), labels: [[A.caiu, 'SEM REDE']] },
    // 5. ônibus encostado (pisca-alerta): o Bento abre o mapa de papel
    { id: 'bento', t0: b0, set: 'onibus', dis: 0.6, still: true, cam: t => camKeys([[b0, 840, 870, 1.4], [A.mapa, 810, 880, 1.65], [f0 + 0.6, 800, 885, 1.82]], t),
      o: t => ({ moving: false, noPoles: true, lights: 0.85, espelho: false, pax: { zelia: { hide: true }, kaua: { hide: true } } }),
      over: t => { const ab = sstep(A.abriu - 0.35, A.mapa + 0.1, t), m = sstep(A.mostrou - 0.2, A.mostrou + 0.3, t), pk = pisca(t);
        return brilho(1130, 760, 560, '#ffa030', 0.4 * pk) + sentado(t, { who: 'bento', x: 800, y: 1200, scale: 1, light: LPISCA(pk),
          pose: { ...mix({ ...POSES.idle, uaL: 20, faL: -50, uaR: -20, faR: 50 }, segura([128, -190], { head: 3, headY: 4 }), ab), head: lerp(4, -3, m) + respira(t, 0.9) * 1.2, torso: respira(t) * 0.6 },
          face: { look: m > 0.5 ? [0, 0] : [0.1 + 0.35 * Math.sin(t * 2.3), 0.8], brow: 'worry', turn: 0.08 * Math.sin(t), blink: blinkAt(t, 0.2), breath: 0.7 },
          ...(ab > 0.25 ? { prop: propMapa(t, { route: 0 }), propS: lerp(0.55, 1.2, sstep(0.25, 1, ab)) } : {}) }); },
      labels: [[A.abriu - 0.1, 'ENCOSTADO']] },
    // 6. o único lugar que importava: a foto da Júlia no painel
    { id: 'foto', t0: f0, set: 'painel', dis: 0.5, still: true, cam: t => camKeys([[f0, 330, 900, 1.6], [m0 + 0.5, 225, 830, 2.35, -2]], t),
      o: t => ({ moving: false, clock: '03:33', speed: 0, fuel: 0 }), over: t => brilho(190, 800, 300, '#ffd9a0', 0.32 + 0.05 * Math.sin(t * 2)) },
    // 7. o traço no mapa, de BH a Ouro Preto
    { id: 'mapa', t0: m0, set: 'mapa', dis: 0.5, still: true, cam: t => camKeys([[m0, 500, 850, 1.3], [A.noventa, 580, 880, 1.45], [A.km, 730, 1050, 1.95], [q0 + 0.7, 740, 1055, 2.05]], t),
      o: t => ({ k: clamp(0.08 + 0.78 * sstep(A.ouro - 0.2, A.noventa + 0.5, t) + 0.14 * sstep(A.noventa + 0.6, A.km, t)), moving: false }), labels: [[A.noventa, '98 KM']] },
    // 8. Ouro Preto: a Júlia dormindo na casa da avó
    { id: 'quarto', t0: q0, set: 'quarto', dis: 0.75, cam: t => camKeys([[q0, 590, 900, 1.1], [A.julia - 0.2, 480, 960, 1.35], [A.dormia + 0.9, 370, 1060, 2.05], [n0 + 0.7, 365, 1065, 2.15]], t),
      o: () => ({ lamp: 1 }) },
    // 9. a Nina com a caixa de som no colo
    { id: 'nina', t0: n0, set: 'onibus', dis: 0.6, still: true, cam: t => camKeys([[n0, 850, 820, 1.4], [A.caixa, 830, 890, 1.65], [A.seis, 830, 935, 1.8], [p0 + 0.6, 835, 880, 1.66]], t),
      o: t => ({ moving: false, noPoles: true, espelho: false, pax: { nina: { hide: true }, kaua: { hide: true }, zelia: { hide: true } } }),
      over: t => { const id = sstep(A.lembrou - 0.3, A.lembrou + 0.25, t), on = sstep(A.seis - 0.3, A.seis + 0.2, t);
        return sentado(t, { who: 'nina', x: 830, y: 1200, scale: 1, light: LFLUO,
          pose: { ...segura([112, -150], {}), head: 4 - 8 * id + Math.sin(t * Math.PI * 2) * 2.2 * on, headY: 8 - 8 * id, torso: Math.sin(t * Math.PI) * 1.1 },
          face: { look: t < A.lembrou ? [0.2, 0.8] : t < A.caixa ? [0.6, -0.5] : t < A.seis ? [0, 0.85] : [0, 0], brow: id > 0.5 ? 'neutral' : 'worry', wide: 0.45 * Math.sin(Math.PI * clamp((t - A.lembrou + 0.1) / 0.7)), smile: 0.95 * sstep(A.caixa, A.seis + 0.3, t), blink: blinkAt(t, 0.9), breath: 0.5 },
          depois: `<g transform="translate(830,1056) scale(1.12)">${propCaixaSom(t, { on, batt: 0.95 })}</g>` + dedos(706, 1056, -1, CAST.nina.skin) + dedos(954, 1056, 1, CAST.nina.skin) }); },
      labels: [[A.seis, '6 H DE BATERIA']] },
    // 10. o plano, em giz
    { id: 'plano', t0: p0, set: 'plano', dis: 0.5, cam: t => camKeys([[p0, 440, 800, 1.35], [A.coisas, 540, 930, 1.12], [g0 + 0.6, 550, 1010, 1.06]], t),
      o: t => ({ k: clamp(0.22 + 0.38 * sstep(p0, A.coisas + 0.2, t) + 0.4 * sstep(A.coisas, A.longe + 0.05, t)) }) },
    // 11. todos em volta do mapa: os primeiros sorrisos, um de cada vez
    { id: 'grupo', t0: g0, set: 'onibus', dis: 0.6, still: true, cam: t => camKeys([[g0, 400, 1240, 1.62], [A.primeira + 0.3, 590, 1240, 1.1], [d0 + 0.6, 597, 1215, 1.05]], t),
      o: t => { const s = (a, d) => sstep(a, a + d, t), nd = (a) => 6 * Math.sin(Math.PI * 2 * clamp((t - a) / 0.8)) * (t > a && t < a + 0.8 ? 1 : 0), cc = A.concordou;
        return { moving: false, bento: { face: { look: t < A.primeira ? [-0.1, 0.8] : t < cc + 0.3 ? [-0.8, -0.1] : [0.5, -0.2], turn: t < A.primeira ? 0 : -0.25, brow: 'neutral', smile: 0.9 * s(cc + 0.35, 0.5), blink: blinkAt(t) } },
          group: { smile: 0.5, pax: {
            zelia: { face: { look: t < cc ? [0.6, 0.6] : [0.8, -0.1], turn: 0.3, brow: 'neutral', smile: 0.8 * s(cc + 0.1, 0.5), blink: blinkAt(t, 0.7) }, pose: { ...POSES.idle, uaL: 14, faL: -66, uaR: -14, faR: 66, torso: 8, head: 4 + nd(cc) } },
            marta: { face: { look: t < A.primeira ? [0.4, 0.8] : [-0.6, 0.3], turn: t < A.primeira ? 0.25 : -0.2, brow: 'neutral', smile: 0.95 * s(A.primeira + 0.3, 0.5), blink: blinkAt(t, 1.1) } },
            kaua: { face: { look: t < cc ? [0.3, 0.8] : [0.8, 0], turn: 0.2, brow: t < A.primeira ? 'sad' : 'neutral', smile: 1 * s(A.primeira, 0.6), blink: blinkAt(t, 1.6) }, pose: { ...POSES.idle, torso: 7, head: 8 + nd(cc + 0.15), uaR: -40, faR: -6 } },
            nina: { face: { look: [-0.7, 0.5], turn: -0.3, brow: 'neutral', smile: 1 * s(A.grupo, 0.6), blink: blinkAt(t, 2.2) } } } } }; } },
    // 12. silêncio… e a luz da reserva
    { id: 'painel', t0: d0, set: 'painel', dis: 0.5, still: true, cam: t => camKeys([[d0, 520, 900, 1.12], [A.combustivel, 740, 860, 1.7], [A.acendeu + 0.15, 805, 850, 2.2], [e0 + 0.6, 810, 850, 2.35]], t),
      o: t => ({ moving: false, clock: '03:40', speed: 0, tank: 0.07, fuel: t >= A.acendeu - 0.03 ? 1 : 0 }) },
    // 13. a pergunta, olhando pra câmera
    { id: 'pergunta', t0: e0, set: 'onibus', dis: 0.45, still: true, cam: t => camKeys([[e0, 815, 1390, 1.75], [A.end + 1.2, 820, 1360, 2.02]], t),
      o: t => ({ moving: false, noPoles: true, espelho: false, bento: { light: { dir: [0.5, 0.9], rim: '#ffb347', rimW: 9 }, pose: { ...POSES.idle, uaL: 30, faL: -60, uaR: -30, faR: 60, head: 3 * sstep(A.pergunta, A.pergunta + 0.5, t) - 5 * sstep(A.end - 0.9, A.end - 0.3, t), torso: respira(t) * 0.5 },
          face: { look: t < A.pergunta - 0.1 ? [0.2, 0.8] : [0, 0], brow: 'worry', mouth: speaking(t), blink: blinkAt(t, 0.3) } },
        pax: { kaua: { face: { look: [0.2, 0], turn: 0.1, brow: 'worry', blink: blinkAt(t, 1.3) } }, nina: { face: { look: [0.4, 0.1], turn: 0.2, brow: 'worry', blink: blinkAt(t, 0.8) } } } }),
      over: t => brilho(820, 1700, 420, '#ff9a1f', 0.22 + 0.1 * Math.cos(t * 5)) },
  ];
}
