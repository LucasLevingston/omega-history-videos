// ÚLTIMA LINHA — EP. 03 "A ronda". Só direção: âncoras, planos e o cenário da lembrança (SETS.shopping).
EP.n = '03'; EP.tag = 'EP. 03/45';
keywords(['parado', 'escuro', 'marta', 'marca', 'dentes', 'humanos', 'trancado', 'catraca', 'dez', 'minutos', 'tossir', 'levantou', 'lanterna', 'ida', 'volta', 'rondas', 'shopping', 'faca', 'ideia', 'porta', 'curva', 'sozinho', 'ronda', 'aberto']);

WORDS.forEach(w => { w[0] = w[0].replace(/:/g, ''); });   // a legenda comum não tira os dois-pontos

function anchors() {
  A.parado = Wt('parado'); A.marta = Wt('marta'); A.examinou = Wt('examinou'); A.nao = Wt('nao'); A.nada = WtEnd('nada'); A.marca = Wt('marca'); A.dentes = Wt('dentes'); A.humanos = WtEnd('humanos');
  A.pediu = Wt('pediu'); A.ele = Wt('ele'); A.trancado = Wt('trancado'); A.atras = Wt('atras'); A.catraca = Wt('catraca'); A.dez = Wt('dez'); A.falou = WtEnd('falou'); A.ate = Wt('ate'); A.parou = Wt('parou'); A.tossir = WtEnd('tossir');
  A.entao = Wt('entao'); A.levantou = Wt('levantou'); A.acendeu = Wt('acendeu'); A.lanterna = Wt('lanterna'); A.andar = Wt('andar'); A.ida = Wt('ida'); A.volta = Wt('volta'); A.ida2 = Wt('ida', 2); A.volta2 = Wt('volta', 2);
  A.exatamente = Wt('exatamente'); A.rondas = Wt('rondas'); A.shopping = Wt('shopping'); A.zelia = Wt('zelia'); A.apertou = Wt('apertou'); A.faca = Wt('faca');
  A.mas = Wt('mas'); A.ideia = Wt('ideia'); A.abriu = Wt('abriu'); A.porta = Wt('porta'); A.curva = Wt('curva'); A.desceu = Wt('desceu'); A.seguindo = Wt('seguindo'); A.semnem = Wt('sem'); A.tras = WtEnd('tras', 2);
  A.pergunta = Wt('voce'); A.outra = Wt('outra', 2); A.end = WORDS[WORDS.length - 1][2];
}

// ---------- mão do boneco (para prender a lanterna) ----------
const maoR = P => { const d = Math.PI / 180, r = (x, y, a) => [x * Math.cos(a * d) - y * Math.sin(a * d), x * Math.sin(a * d) + y * Math.cos(a * d)]; const e = r(0, 146, P.uaR), h = r(0, 150, P.uaR + P.faR), q = r(92 + e[0] + h[0], -270 + e[1] + h[1], P.torso || 0); return { x: q[0], y: q[1] }; };

// =====================================================================
// SETS.shopping — a lembrança: Osvaldo vivo na ronda do shopping fechado, luz quente. o: s (tamanho/proximidade 0.5..0.9), sweep -1..1
// =====================================================================
SETS.shopping = { ref: { x: 540, y: 960 }, grade: '#5a3a1c', draw(t, c, o) {
  const NO = `stroke="${INK}" stroke-linejoin="round"`, sX = (sd, u) => 540 + sd * (130 + 950 * u), yT = u => 650 - 1000 * u, yB = u => 890 + 1300 * u;
  const pt = (sd, u, v) => [sX(sd, u), lerp(yT(u), yB(u), v)], P = a => 'M' + a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L') + ' Z';
  const q = (sd, a, b, v0, v1) => P([pt(sd, a, v0), pt(sd, b, v0), pt(sd, b, v1), pt(sd, a, v1)]);
  let s = `<defs><radialGradient id="shG"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".85"/><stop offset=".5" stop-color="#ffc870" stop-opacity=".28"/><stop offset="1" stop-color="#ffc870" stop-opacity="0"/></radialGradient><linearGradient id="shP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a868"/><stop offset="1" stop-color="#6b4630"/></linearGradient></defs>`;
  const gl = (x, y, rx, ry, op) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#shG)" opacity="${op}" style="mix-blend-mode:screen"/>`;
  s += `<rect x="-900" y="-900" width="2900" height="3900" fill="#4a3226"/>`;
  // teto com claraboia
  s += `<path d="${P([[410, 650], [670, 650], [1620, -350], [-540, -350]])}" fill="#5c4030" ${NO} stroke-width="6"/><path d="${P([[490, 650], [590, 650], [860, -350], [220, -350]])}" fill="#1d2850" ${NO} stroke-width="6"/>`;
  for (const u of [0.04, 0.12, 0.26, 0.46, 0.75]) s += `<path d="M${540 - 50 - 270 * u},${yT(u)} H${540 + 50 + 270 * u}" stroke="#8a6a4a" stroke-width="${4 + 14 * u}"/>`;
  // fundo: vitrine grande com relógio
  s += `<rect x="410" y="650" width="260" height="240" fill="#7a5638" ${NO} stroke-width="6"/><rect x="440" y="730" width="200" height="160" fill="#ffdf9a" opacity=".8" ${NO} stroke-width="4"/><path d="M506,730 V890 M573,730 V890" stroke="${INK}" stroke-width="4"/><circle cx="540" cy="690" r="24" fill="#f6f1e4" ${NO} stroke-width="4"/><path d="M540,690 V674 M540,690 L550,696" stroke="${INK}" stroke-width="4"/>`;
  // piso encerado
  s += `<path d="${P([[410, 890], [670, 890], [1620, 2190], [-540, 2190]])}" fill="url(#shP)" ${NO} stroke-width="6"/>`;
  for (const u of [0.03, 0.08, 0.15, 0.25, 0.38, 0.55, 0.78]) s += `<path d="M${sX(-1, u)},${yB(u)} H${sX(1, u)}" stroke="#5a3a28" stroke-width="${2 + 7 * u}" opacity=".6"/>`;
  for (const k of [-0.66, -0.33, 0, 0.33, 0.66]) s += `<path d="M${540 + k * 130},890 L${540 + k * 1080},2190" stroke="#5a3a28" stroke-width="5" opacity=".5"/>`;
  // lojas fechadas, porta de enrolar
  const LOJ = [['ÓTICA LUZ', '#2f8f8a'], ['CASA ZIZI', '#b8485a'], ['TÊNIS & CIA', '#3f6fa8'], ['SORVETE', '#c9762e']], BR = [0.015, 0.09, 0.22, 0.45, 0.86];
  for (const sd of [-1, 1]) { s += `<path d="${q(sd, 0, 1, 0, 1)}" fill="#8a6446" ${NO} stroke-width="6"/>`;
    for (let i = 0; i < 4; i++) { const a = BR[i] + 0.008 + i * 0.006, b = BR[i + 1] - 0.008 - i * 0.006, [nome, cor] = LOJ[(i + (sd > 0 ? 2 : 0)) % 4];
      s += `<path d="${q(sd, a, b, 0.36, 0.97)}" fill="#a8a090" ${NO} stroke-width="5"/>`;
      let d = ''; for (let j = 1; j < 14; j++) { const v = 0.36 + 0.61 * j / 14, p = pt(sd, a, v), r = pt(sd, b, v); d += `M${p[0]},${p[1]} L${r[0]},${r[1]} `; } s += `<path d="${d}" stroke="#746c60" stroke-width="${2 + i * 2}"/>`;
      s += `<path d="${q(sd, a, b, 0.2, 0.34)}" fill="${cor}" ${NO} stroke-width="5"/>`;
      const l = sd < 0 ? b : a, r = sd < 0 ? a : b, A0 = pt(sd, l, 0.2), B0 = pt(sd, r, 0.2), C0 = pt(sd, l, 0.34);
      s += `<g transform="matrix(${(B0[0] - A0[0]) / 200},${(B0[1] - A0[1]) / 200},${(C0[0] - A0[0]) / 50},${(C0[1] - A0[1]) / 50},${A0[0]},${A0[1]})"><text x="100" y="35" text-anchor="middle" font-family="M9" font-size="27" fill="#fff4dc">${nome}</text></g>`; } }
  // banco e vasos
  for (const [x, y, k] of [[300, 1190, 0.5], [800, 1290, 0.62]]) s += `<g transform="translate(${x},${y}) scale(${k})"><ellipse cx="0" cy="4" rx="110" ry="18" fill="#000" opacity=".3"/>${obj('M-70,-110 H70 L54,0 H-54 Z', '#c9d0d4', '#8a9298', 10)}<path d="M0,-105 Q-20,-220 -110,-250 Q-70,-170 0,-105 Q-60,-260 -10,-340 Q30,-240 0,-105 Q40,-240 120,-260 Q80,-160 0,-105 Z" fill="#4a8a4a" ${NO} stroke-width="8"/></g>`;
  s += gl(540, 800, 520, 360, 0.5);
  // Osvaldo vivo, de uniforme, na mesma passada do corredor
  const sc = o.s, st = Math.sin(t * 5.2), chao = 560 + 1700 * sc * 0.8, y = chao - 440 * sc - Math.abs(st) * 7 * sc, sw = o.sweep;
  const Pz = { ...POSES.idle, uaR: -14, faR: 116, uaL: 8 + st * 7, faL: -8, thL: 3 + st * 4, shL: -Math.max(0, st) * 6, thR: -3 + st * 4, shR: Math.max(0, -st) * 6, torso: st * 1.6, head: sw * 5 };
  s += `<ellipse cx="542" cy="${chao}" rx="${130 * sc}" ry="${22 * sc}" fill="#2a1810" opacity=".5"/>`;
  s += drawChar({ who: 'osvaldo', pose: Pz, face: { look: [sw * 0.8, 0], turn: sw * 0.35, smile: 0.9, blink: blinkAt(t, 0.3) }, light: { dir: [0.4, -0.9], rim: '#ffdf9a', rimW: 9 }, x: 542, y, scale: sc, t });
  const m = maoR(Pz), lx = 542 + m.x * sc, ly = y + m.y * sc, ex = 540 + sw * 620, ey = 1180;
  s += `<path d="M${lx},${ly - 12} L${ex - 150},${ey - 170} L${ex + 150},${ey + 170} L${lx},${ly + 12} Z" fill="#fff0b8" opacity=".2" style="mix-blend-mode:screen"/>` + gl(ex, ey, 300, 340, 0.9);
  s += `<g transform="translate(${lx},${ly}) scale(${sc})"><circle r="38" fill="#3b3f47" ${NO} stroke-width="7"/><circle r="27" fill="#fffbe2" stroke="#1b1d22" stroke-width="5"/></g>` + gl(lx, ly, 170, 170, 0.9);
  s += dustQ(t, [[100, 200], [980, 200], [980, 1400], [100, 1400]], 34, 15, '#ffe6b0');
  // borda macia de lembrança
  return s + `<rect x="-900" y="-900" width="2900" height="3900" fill="#ffb860" opacity=".10"/>`;
} };

// ---------- atuação ----------
const seq = (t, ...k) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) v = lerp(v, k[i][1], sstep(k[i][0], k[i][0] + (k[i][2] || 0.4), t)); return v; };
const lin = (k, t) => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t < k[i][0]) return lerp(k[i - 1][1], k[i][1], (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); return k[k.length - 1][1]; };
const vivo = (t, ph) => Math.sin(t * 1.3 + ph) * 2;

function buildShots() {
  const T = { braco: A.marta - 0.75, marta: A.nao - 0.3, marca: A.marca - 0.35, catraca: A.ele - 0.2, fundo: A.atras - 0.15, tosse: A.ate - 0.15, ronda: A.levantou - 0.05, shop: A.exatamente - 0.2, bolsa: A.shopping + 0.45, bento: A.mas - 0.15, painel: A.abriu - 0.35, curva: A.curva - 0.1, perg: A.pergunta - 0.4 };
  // corredor: ida, volta, ida (vira nas palavras)
  const vira = A.volta - 0.1, vira2 = A.ida2 - 0.05;
  const uR = t => lin([[A.andar - 0.35, 0.07], [vira, 0.47], [vira2, 0.27], [T.shop + 0.6, 0.47]], t);
  SHOTS = [
    { id: 'ladeira', t0: 0, set: 'rua', dis: 0, cam: t => camKeys([[0, 580, 1330, 1.0], [T.braco + 0.6, 550, 1400, 1.22]], t), o: () => ({ lights: 0.12 }), labels: [[A.parado, '03:01']] },

    { id: 'braco', t0: T.braco, set: 'braco', dis: 0.6, cam: t => camKeys([[T.braco, 520, 800, 1.02], [T.marta + 0.6, 560, 850, 1.3]], t), o: t => ({ light: sstep(T.braco + 0.3, A.examinou - 0.2, t), mancha: 0.35 }) },

    { id: 'marta', t0: T.marta, set: 'onibus', dis: 0.5, still: true, cam: t => camKeys([[T.marta, 440, 1290, 2.0], [T.marca + 0.6, 425, 1275, 2.3]], t),
      o: t => ({ moving: false, lights: 0.5, flicker: false, group: { map: false, pax: { zelia: { hide: true }, kaua: { hide: true }, nina: { hide: true },
        marta: { pose: { ...POSES.idle, uaL: 12, faL: -70, uaR: -12, faR: 70, head: seq(t, [0, 9], [A.nao, -2, 0.6], [A.nada - 0.1, 7, 0.7]), torso: vivo(t, 0) * 0.4 },
          face: { look: [seq(t, [0, 0.5], [A.nao, 0.8], [A.nada - 0.1, 0.1]), seq(t, [0, 0.8], [A.nao, -0.1], [A.nada - 0.1, 0.8])], turn: seq(t, [0, 0.2], [A.nao, 0.35], [A.nada - 0.1, 0.05]), brow: t < A.nao ? 'neutral' : 'sad', smile: seq(t, [0, 0], [A.nao, -0.35]), mouth: 0.18 * Math.sin(clamp((t - A.nada + 0.1) / 0.8) * Math.PI), blink: Math.max(blinkAt(t, 0.2), 0.95 * Math.sin(clamp((t - A.nada + 0.25) / 0.6) * Math.PI)) } } } } }) },

    { id: 'marca', t0: T.marca, set: 'braco', dis: 0.45, cam: t => camKeys([[T.marca, 560, 830, 1.35], [A.dentes + 0.25, 582, 800, 2.1], [T.catraca + 0.6, 585, 798, 2.25]], t), o: () => ({ light: 1, mancha: 0.6 }), labels: [[A.dentes, 'DENTES HUMANOS\u00a0']] },

    { id: 'catraca', t0: T.catraca, set: 'onibus', dis: 0.55, still: true, cam: t => camKeys([[T.catraca, 510, 1130, 1.12], [T.fundo + 0.6, 520, 1105, 1.45]], t),
      o: t => ({ moving: false, lights: 0.75, flicker: false, espelho: false, osvaldo: { who: 'osvaldo', dir: -1, lanterna: false, u: lin([[T.catraca, 0.98], [A.trancado, 0.66], [T.fundo + 0.6, 0.2]], t), pose: { ...POSES.idle, uaL: 12, faL: -8, uaR: -16, faR: 92, head: 9 } },
        pax: { zelia: { prop: 'bolsa', face: { look: [0.9, 0], turn: 0.45, brow: 'sad', smile: -0.3, blink: blinkAt(t, 0.1) } } } }) },

    { id: 'fundo', t0: T.fundo, set: 'onibus', dis: 0.55, still: true, cam: t => camKeys([[T.fundo, 545, 1110, 1.62], [A.dez, 560, 1010, 2.0], [T.tosse + 0.6, 575, 960, 2.45]], t),
      o: t => { const co = clamp(Math.sin(t * 2.1) * 3 - 2); return { moving: false, lights: 0.72, osvaldo: { who: 'osvaldo', u: 0, pose: mix({ ...POSES.idle, uaR: -14, faR: 100, head: 6 }, POSES.coughA, co), face: { brow: 'worry', look: [0, 0.6], blink: Math.max(blinkAt(t), co * 0.9), sweat: 0.6, mouth: co * 0.4 } },
        pax: { marta: { pose: { ...POSES.idle, head: vivo(t, 1) - 6 }, face: { look: [0.9, -0.1], turn: 0.5, brow: 'sad', blink: blinkAt(t, 0.9) } },
          nina: { prop: 'caixa', propOn: 0, face: { look: [seq(t, [0, -0.9], [A.dez + 0.4, 0]), seq(t, [0, 0], [A.dez + 0.4, 0.8])], turn: seq(t, [0, -0.45], [A.dez + 0.4, 0]), brow: 'worry', blink: blinkAt(t, 0.45) } },
          kaua: { pose: { ...POSES.idle, uaL: 14, faL: -66, uaR: -14, faR: 66, head: seq(t, [0, 3], [A.dez + 0.8, -6]), torso: Math.sin(t * 9) * 0.8 }, face: { look: [seq(t, [0, 0.2], [A.dez + 0.8, -0.95]), seq(t, [0, 0.8], [A.dez + 0.8, -0.1])], turn: seq(t, [0, 0], [A.dez + 0.8, -0.5]), brow: 'fear', smile: -0.3, blink: blinkAt(t, 1.3) } } } }; }, labels: [[A.dez, '10 MINUTOS']] },

    { id: 'tosse', t0: T.tosse, set: 'onibus', dis: 0.5, still: true, quiet: true, cam: t => camKeys([[T.tosse, 540, 838, 5.4], [A.tossir, 546, 838, 6.3], [T.ronda, 540, 826, 6.9]], t),
      o: t => { const z = t > A.entao + 0.05, cair = sstep(A.parou + 0.05, A.tossir, t), erg = sstep(A.entao + 0.5, A.levantou - 0.15, t), tos = t < A.parou ? Math.abs(Math.sin((t - T.tosse) * 6.5)) : 0;
        const base = mix(POSES.coughA, POSES.coughB, tos), P = t < A.entao + 0.3 ? mix(base, POSES.slump, cair) : mix(POSES.slump, { ...POSES.idle, head: 0 }, erg);
        const luz = 0.66 - 0.56 * Math.sin(clamp((t - A.entao + 0.25) / 0.6) * Math.PI);
        return { moving: false, flicker: false, lights: luz, osvaldo: { who: z ? 'osvaldo_z' : 'osvaldo', u: 0, pose: P, face: z ? { look: [0, 0], blink: 1 - sstep(A.entao + 0.85, A.levantou - 0.15, t), brow: 'sad', smile: -0.2 } : { brow: cair > 0.5 ? 'sad' : 'worry', mouth: tos * 0.5 * (1 - cair), blink: Math.max(tos * 0.9, sstep(A.parou + 0.1, A.tossir - 0.1, t)), sweat: 0.8, look: [0, 0.6] } },
          pax: { marta: { hide: true }, nina: { hide: true } }, noPoles: true }; } },

    { id: 'ronda', t0: T.ronda, set: 'onibus', dis: 0, still: true, cam: t => camKeys([[T.ronda, 540, 930, 2.3], [A.lanterna + 0.3, 550, 945, 2.05], [A.ida, 590, 985, 1.8], [T.shop + 0.6, 585, 1000, 2.0]], t),
      o: t => { const ida = t < vira || t >= vira2, anda = t > A.andar - 0.35, on = t > A.lanterna - 0.05 ? (t < A.lanterna + 0.12 ? 0.5 : 1) : 0;
        return { moving: false, flicker: false, lights: lerp(0.66, 0.58, on), osvaldo: { who: 'osvaldo_z', u: uR(t), dir: ida ? 1 : -1, parado: !anda, flash: on, sweep: lin([[A.andar - 0.35, 0.04], [A.andar + 0.15, 0.9], [A.andar + 1.0, 0.9], [vira - 0.1, 0.3], [vira, -0.6], [vira2 - 0.01, -0.6], [vira2, 0.8], [vira2 + 0.5, 0.95], [T.shop + 0.5, 0.2]], t), face: { look: [0, 0], brow: 'sad', smile: -0.15, blink: 0 } },
          pax: { zelia: { prop: 'bolsa', pose: { ...POSES.idle, uaL: 14, faL: -66, uaR: -14, faR: 66, head: 4 + vivo(t, 2) }, face: { look: [0.95, -0.1], turn: 0.5, brow: 'angry', smile: -0.3, blink: blinkAt(t, 0.6) } } } }; } },

    { id: 'shopping', t0: T.shop, set: 'shopping', dis: 0.6, cam: t => camKeys([[T.shop, 540, 1070, 1.3], [T.bolsa + 0.6, 540, 1130, 1.2]], t), o: t => ({ s: lin([[T.shop, 0.68], [T.bolsa + 0.6, 0.92]], t), sweep: Math.sin((t - T.shop) * 2.1 + 0.5) }), labels: [[A.rondas, 'A RONDA DO SHOPPING\u00a0']] },

    { id: 'bolsa', t0: T.bolsa, set: 'bolsa', dis: 0.55, still: true, cam: t => camKeys([[T.bolsa, 520, 900, 1.08], [A.apertou, 540, 950, 1.3], [T.bento + 0.6, 575, 1010, 1.62]], t), o: t => ({ grip: sstep(A.zelia + 0.1, A.apertou + 0.35, t) }) },

    { id: 'bento', t0: T.bento, set: 'onibus', dis: 0.5, cam: t => camKeys([[T.bento, 600, 1245, 1.14], [T.painel + 0.6, 610, 1275, 1.22]], t),
      o: t => ({ moving: true, flicker: false, lights: 0.6, osvaldo: { who: 'osvaldo_z', u: lin([[T.bento, 0.4], [T.painel + 0.6, 0.14]], t), dir: -1, flash: 0.9, sweep: -0.4 },
        pax: { zelia: { prop: 'bolsa', pose: { ...POSES.idle, uaL: 14, faL: -66, uaR: -14, faR: 66, head: 3 }, face: { look: [0.95, -0.1], turn: 0.5, brow: 'angry', smile: -0.3, blink: blinkAt(t, 0.6) } } },
        bento: { face: { look: [seq(t, [0, -0.75], [A.ideia - 0.25, 0.6, 0.35]), seq(t, [0, -0.7], [A.ideia - 0.25, 0.75, 0.35])], turn: seq(t, [0, -0.25], [A.ideia - 0.25, 0.25, 0.35]), brow: t < A.ideia - 0.2 ? 'worry' : 'neutral', smile: -0.15, wide: 0.35 * Math.sin(clamp((t - A.ideia + 0.5) / 0.6) * Math.PI), blink: blinkAt(t, 0.35) } } }) },

    { id: 'painel', t0: T.painel, set: 'painel', dis: 0.45, cam: t => camKeys([[T.painel, 690, 1080, 1.2], [A.porta, 800, 1110, 1.6], [T.curva + 0.6, 810, 1105, 1.7]], t),
      o: t => ({ moving: true, clock: '03:19', temp: '14°C', speed: 18, hand: clamp((t - T.painel + 0.1) / (A.porta - T.painel - 0.1)), door: sstep(A.porta - 0.03, A.porta + 0.3, t), wheel: lerp(0, 38, sstep(A.porta + 0.3, A.curva + 0.6, t)) }) },

    { id: 'curva', t0: T.curva, set: 'curva', dis: 0.6, cam: t => camKeys([[T.curva, 470, 990, 1.0], [A.desceu + 0.3, 600, 1010, 1.25], [A.semnem, 660, 985, 1.75], [T.perg + 0.6, 760, 950, 2.6]], t),
      o: t => ({ k: lin([[A.desceu - 0.1, 0], [A.desceu + 0.55, 0.12], [T.perg + 0.6, 0.86]], t), door: 1, who: 'osvaldo_z' }) },

    { id: 'pergunta', t0: T.perg, set: 'onibus', dis: 0.45, cam: t => camKeys([[T.perg, 790, 1330, 1.7], [A.end + 1.4, 810, 1335, 2.0]], t),
      o: t => ({ moving: true, flicker: false, lights: 0.7, pax: { zelia: { prop: 'bolsa', face: { look: [0.6, 0.5], turn: 0.3, brow: 'sad', blink: blinkAt(t, 0.6) } }, kaua: { face: { look: [-0.8, -0.1], turn: -0.4, brow: 'worry', blink: blinkAt(t, 1.2) } } },
        bento: { face: { look: [0, seq(t, [0, 0.5], [A.pergunta - 0.25, 0, 0.25])], turn: 0, brow: t < A.outra ? 'worry' : 'sad', blink: blinkAt(t, 0.35), mouth: speaking(t) } } }) },
  ];
}
EP.thumb = { shot: 'ronda', t: 25.6, cam: { x: 542, y: 880, z: 2.5, r: -2 }, l1: 'ELE AINDA', l2: 'FAZ A RONDA',
  o: t => ({ moving: false, flicker: false, lights: 0.8, noPoles: true, osvaldo: { who: 'osvaldo_z', u: 0.4, dir: 1, flash: 1, sweep: 0.8, parado: true, face: { look: [0, 0], brow: 'sad', smile: -0.2 } } }) };
