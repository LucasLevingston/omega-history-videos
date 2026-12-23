// pastel.js — PASTEL, o vira-lata caramelo (ep. 07 em diante). Carregar depois de base.js. Tudo dentro de uma IIFE; só exporta window.PASTEL.
// PASTEL.draw({ x, y, scale, flip, pose, face, t, lenco, light, rabo, vel, sombra, riscos })
//   x,y = CHÃO embaixo do meio do corpo (não é o quadril, como no drawChar). scale = a MESMA do boneco vizinho (o cachorro bate no joelho/coxa).
//   olha para +x; flip:true olha para -x. pose: 'em pe' | 'sentado' | 'deitado' | 'correndo' | 'arranhando' (de pé nas patas de trás, raspando uma parede em +x)
//   face: { alerta 0..1 (orelhas em pé), look:[-1..1,-1..1], turn -1..1, inclina -1..1 (cabeça de lado), nod graus, ofega 0..1 (padrão .6; boca aberta e língua),
//           mouth 0..1 (latido), blink 0..1, closed, triste 0..1, sono 0..1 (deitado: cabeça nas patas), cheira 0..1 (focinho mexe) }
//   rabo = velocidade do abano (0 parado, 1 normal, 2 feliz demais); vel = ritmo do galope (1); lenco:true = lenço azul da Zélia (ep. 08+); riscos:false tira as faíscas do arranhão
// PASTEL.colo({ x, y, scale, flip, face, t, lenco, light, rabo }) cabeça, peito e patas da frente apoiadas numa borda; y = a borda (colo, banco, janela)
// PASTEL.rosto(pose, {x,y,scale,flip}) => [x,y] centro da cara, para câmera close (z ≈ 0.75/scale)
(function () {
  const { part, INK } = window.RIG;
  const K = .84, CAR = ['#d6924a', '#a1632b'], ESC = ['#b87434', '#824c1f'], CRE = ['#f6e2bd', '#cfae7f'], AZ = ['#3b7be0', '#234f9c'];
  const LPAD = { dir: [.2, -1], rim: '#ffe0a8', rimW: 6 };
  const ln = (d, c, w = 4, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const sh = (d, f, w = 5, x = '') => `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" ${x}/>`;
  const el = (cx, cy, rx, ry) => `M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy} Z`;
  const limb = (a, b, L) => `M${-a / 2},0 A${a / 2},${a / 2} 0 0 1 ${a / 2},0 L${b / 2},${L} A${b / 2},${b / 2} 0 0 1 ${-b / 2},${L} Z`;
  const PATA = 'M-19,-14 C-24,2 -24,20 -14,21 H26 C36,21 38,8 30,0 C22,-6 18,-8 17,-14 Z', PATA_F = 'M-18,-12 C-26,2 -28,21 -14,22 H14 C28,21 26,2 18,-12 Z';
  const pelos = (d, w = 3.5) => ln(d, ESC[1], w, 'opacity=".55"');
  const tr = (x, y, r, s) => `<g transform="translate(${x},${y}) rotate(${r})">${s}</g>`;

  // perna: ângulos absolutos (0 = para baixo, positivo = pé para trás)
  function perna(L, x, y, a1, l1, a2, l2, w, far, frente, solta) { // solta: ombro sem contorno (a perna nasce de dentro do corpo)
    const c = far ? ESC : CAR, m = frente ? PATA_F : PATA;
    return tr(x, y, a1, tr(0, l1, a2 - a1, part(limb(w * .78, w * .6, l2), c, L, a2, 8, `<path d="M-40,${l2 * .45} L-14,${l2 * .36} L6,${l2 * .5} L40,${l2 * .38} V${l2 + 40} H-40 Z" fill="${far ? CRE[1] : CRE[0]}"/>`)
      + tr(0, l2 + 2, -a2 * .8, part(m, far ? [CRE[1], '#a98a60'] : CRE, L, a2 * .2, 6, ln(frente ? 'M-6,8 V20 M6,8 V20' : 'M12,8 V20 M23,6 V19', '#7a5a38', 3.5)))) + part(limb(w, w * .78, l1), c, L, a1, solta ? 4 : 10, '', { joint: solta ? w : 0, line: solta ? `M${-w * .47},22 L${-w * .39},${l1} M${w * .39},${l1} L${w * .47},22` : `M${-w * .39},${l1} L${-w / 2},0 A${w / 2},${w / 2} 0 0 1 ${w / 2},0 L${w * .39},${l1}` }));
  }
  // rabo curvo em forma de foice, com a ponta clara
  function rabo(L, x, y, a0, curva, len, t, vel, amp = 1) {
    const n = 12, w = Math.sin(t * 13 * vel) * (vel ? 1 : 0), pts = []; let a = (a0 + w * 16 * amp) * Math.PI / 180, px = x, py = y;
    for (let i = 0; i <= n; i++) { pts.push([px, py, a, 19 * (1 - .45 * i / n) + 5 * Math.sin(i / n * Math.PI)]); a += (curva + w * 26 * amp * i / n) / n * Math.PI / 180; px += Math.sin(a) * len / n; py -= Math.cos(a) * len / n; }
    const f = (p, s, k = 1) => `${(p[0] + Math.cos(p[2]) * p[3] * s * k).toFixed(1)},${(p[1] + Math.sin(p[2]) * p[3] * s * k).toFixed(1)}`, e = pts[n];
    const d = 'M' + pts.map(p => f(p, -1)).join(' L') + ` Q${(e[0] + Math.sin(e[2]) * 26).toFixed(1)},${(e[1] - Math.cos(e[2]) * 26).toFixed(1)} ${f(e, 1)} L` + pts.slice(0, n).reverse().map(p => f(p, 1)).join(' L') + ' Z';
    const c = pts[n - 3]; return part(d, CAR, L, 0, 8, `<path d="M${f(c, -1.2)} L${f(pts[n - 4], 0)} L${f(c, 1.2)} L${f(e, 3)} L${(e[0] + Math.sin(e[2]) * 60).toFixed(1)},${(e[1] - Math.cos(e[2]) * 60).toFixed(1)} L${f(e, -3)} Z" fill="${CRE[0]}"/>` + pelos(`M${f(pts[3], .2)} L${f(pts[5], .5)} M${f(pts[5], -.4)} L${f(pts[7], -.2)}`));
  }
  function lencoSvg(L, x, y, r, s = 1) {
    let b = ''; for (let i = 0; i < 6; i++) for (let j = -4; j <= 4; j++) b += `M${j * 19 + (i % 2) * 9},${-8 + i * 16} h0 `; const tri = 'M-60,-10 Q0,20 60,-10 Q40,40 8,76 Q0,82 -8,76 Q-42,40 -60,-10 Z', faixa = 'M-66,-28 Q0,8 66,-28 Q72,-12 64,0 Q0,34 -64,0 Q-72,-12 -66,-28 Z';
    return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})">` + sh('M60,-20 L98,-34 L92,-4 Z M60,-14 L88,14 L64,24 Z', AZ[0], 5) + part(tri, AZ, L, r, 8, ln(b, '#f2f7ff', 7) + ln('M-46,8 Q-26,42 0,66 Q26,42 46,8', '#a8c8fa', 3, 'stroke-dasharray="7 6"')) + part(faixa, AZ, L, r, 7, ln('M-50,-10 h0 M-26,0 h0 M0,4 h0 M26,0 h0 M50,-10 h0', '#f2f7ff', 7)) + part(el(60, -14, 13, 14), AZ, L, r, 4) + '</g>';
  }

  // cabeça 3/4: origem na nuca/pescoço; a cara fica em volta de (0,-84)
  function cabeca(L, x, y, r, f, t) {
    const al = f.alerta || 0, tx = (f.turn == null ? .35 : f.turn) * 24, lk = f.look || [0, 0], of = f.ofega == null ? .6 : f.ofega, tri = f.triste || 0, bl = f.closed || f.sono > .5 ? 1 : f.blink || 0;
    const pant = Math.sin(t * 17), mo = Math.max(f.mouth || 0, of * (.62 + .16 * pant)), ang = r + (f.inclina || 0) * 20 + (f.nod || 0), ry = of * pant * 1.6;
    const sn = (f.cheira || 0) * Math.sin(t * 22) * 3, or = Math.sin(t * 2.3) * 2 + of * pant * 1.5;
    let s = `<g transform="translate(${x},${y}) rotate(${ang}) translate(0,${ry})">`;
    // orelha meio em pé (lado +x): base firme, ponta dobrada que sobe com o alerta
    s += tr(54, -142, 12 + tri * 34 - al * 8 - or, part('M-34,18 C-30,-26 -12,-66 16,-80 C40,-58 50,-14 36,26 Z', ESC, L, ang, 8, `<path d="M-14,18 C-12,-14 0,-42 15,-54 C28,-34 32,-6 24,22 Z" fill="#e2a08a"/>` + ln('M4,-30 L8,-6 M14,-34 L17,-10', '#b9705c', 3)) + tr(14, -72, al * -68, part('M-13,8 C-6,-20 34,-20 56,24 C58,36 50,42 42,36 C28,26 12,24 -2,22 C-12,20 -16,16 -13,8 Z', ESC, L, ang, 7)));
    s += part('M-86,-84 C-90,-140 -48,-170 2,-170 C52,-170 92,-140 88,-84 C86,-50 66,-28 46,-16 C24,-4 -22,-4 -44,-16 C-66,-28 -84,-50 -86,-84 Z', CAR, L, ang, 18,
      `<path d="M${tx - 9},-172 C${tx - 7},-136 ${tx - 9},-112 ${tx - 30},-88 C${tx - 72},-76 -92,-60 -100,-50 V10 H100 V-50 C92,-60 ${tx + 72},-76 ${tx + 30},-88 C${tx + 9},-112 ${tx + 7},-136 ${tx + 11},-172 Z" fill="${CRE[0]}"/>` + pelos(`M-74,-112 l8,10 M-78,-94 l10,8 M76,-112 l-8,10 M80,-94 l-10,8 M${tx - 40},-152 l5,10 M${tx + 42},-152 l-5,10`));
    // orelha caída (lado -x), por cima da cabeça
    s += tr(-52, -146, -al * 30 + tri * 10 + or * 1.5, part('M20,-16 C-8,-30 -48,-18 -58,22 C-66,58 -56,92 -42,94 C-26,92 -16,62 2,40 C14,26 26,10 20,-16 Z', ESC, L, ang, 9, pelos('M-34,10 C-44,34 -46,56 -42,74 M-18,8 C-28,26 -32,42 -32,56')) + (al < .9 ? '' : ''));
    // olhos
    for (const k of [-1, 1]) { const cx = tx + k * 39 * (1 - .1 * (k * tx > 0 ? 1 : 0)), cy = -106, by = -140 - al * 7 + tri * 2;
      s += `<ellipse cx="${cx}" cy="${by}" rx="11" ry="7" fill="${CRE[0]}" transform="rotate(${k * (tri * 28 + 8)} ${cx} ${by})"/>`;
      if (bl > .8) { s += ln(`M${cx - 17},${cy + 2} Q${cx},${cy + (of > .3 && !f.sono ? -10 : 14)} ${cx + 17},${cy + 2}`, INK, 6.5); continue; }
      const ix = lk[0] * 4, iy = lk[1] * 4, h = 20 * (1 - bl);
      s += `<ellipse cx="${cx}" cy="${cy}" rx="18.500" ry="${h}" fill="#fbf4e6" stroke="${INK}" stroke-width="5.500"/>`;
      if (h > 7) s += `<ellipse cx="${cx + ix}" cy="${cy + iy}" rx="14.500" ry="${Math.min(16, h - 2)}" fill="#3a1f10"/><path d="M${cx + ix - 11},${cy + iy + 3} A11,11 0 0 0 ${cx + ix + 11},${cy + iy + 3} Q${cx + ix},${cy + iy + 6} ${cx + ix - 11},${cy + iy + 3} Z" fill="#a5642e"/><circle cx="${cx + ix}" cy="${cy + iy}" r="6.500" fill="#0c0504"/><circle cx="${cx + ix - 5}" cy="${cy + iy - 6}" r="5.200" fill="#fff"/><circle cx="${cx + ix + 5}" cy="${cy + iy + 5}" r="2.400" fill="#fff" opacity=".9"/>`;
      s += ln(`M${cx - 19},${cy - h * .35 - k * tri * 7} Q${cx},${cy - h * 1.75 + tri * 6} ${cx + 19},${cy - h * .35 + k * tri * 7}`, INK, 7); }
    // boca + língua atrás do focinho
    const mx = tx * 1.35, my = -50 + sn * .4;
    if (mo > .06) { const o = mo * 40, lg = of * (30 + 7 * pant), wb = Math.sin(t * 8.5) * 4 * of;
      s += part(`M${mx - 32},${my + 12} C${mx - 32},${my + 26 + o} ${mx - 16},${my + 32 + o} ${mx},${my + 32 + o} C${mx + 16},${my + 32 + o} ${mx + 32},${my + 26 + o} ${mx + 32},${my + 12} Z`, CRE, L, ang, 6) + `<path d="M${mx - 25},${my + 14} C${mx - 25},${my + 18 + o} ${mx - 13},${my + 24 + o} ${mx},${my + 24 + o} C${mx + 13},${my + 24 + o} ${mx + 25},${my + 18 + o} ${mx + 25},${my + 14} Z" fill="#4a1420"/>`;
      const lx = mx + 5, ly = my + 26, L2 = o * .6 + lg; s += sh(`M${lx - 14},${ly} C${lx - 16},${ly + L2 * .6} ${lx - 17 + wb},${ly + L2} ${lx + wb},${ly + L2 + 5} C${lx + 17 + wb},${ly + L2} ${lx + 16},${ly + L2 * .6} ${lx + 14},${ly} Z`, '#f07f8e', 4.5) + ln(`M${lx},${ly + 6} Q${lx + wb * .3},${ly + L2 * .5} ${lx + wb * .8},${ly + L2 * .8}`, '#c04c62', 3.5) + ln(`M${lx - 7},${ly + L2 * .5} v${L2 * .2}`, '#ffc4cc', 3.5); }
    s += part(`M${mx - 46},${my - 2} C${mx - 46},${my - 30} ${mx - 26},${my - 42} ${mx},${my - 42} C${mx + 26},${my - 42} ${mx + 46},${my - 30} ${mx + 46},${my - 2} C${mx + 46},${my + 20} ${mx + 22},${my + 28} ${mx},${my + 18} C${mx - 22},${my + 28} ${mx - 46},${my + 20} ${mx - 46},${my - 2} Z`, ['#fff0d2', CRE[1]], L, ang, 9, ln(`M${mx - 28},${my + 2} h0 M${mx - 20},${my + 10} h0 M${mx - 34},${my + 10} h0 M${mx + 28},${my + 2} h0 M${mx + 20},${my + 10} h0 M${mx + 34},${my + 10} h0`, '#a98356', 4.5));
    s += ln(`M${mx},${my - 6} V${my + 14}`, INK, 5) + `<g transform="translate(${mx + tx * .15},${my - 24 + sn})">${sh('M-23,-8 Q0,-22 23,-8 Q22,10 6,17 Q0,20 -6,17 Q-22,10 -23,-8 Z', '#2a1a1c', 5)}${ln('M-11,-8 Q-3,-13 6,-11', '#fff', 5, 'opacity=".85"')}${ln('M-11,5 q4,3 7,0 M11,5 q-4,3 -7,0', '#000', 3.5)}</g>`;
    return s + '</g>';
  }

  const CORPO = 'M-150,-236 C-118,-262 -24,-246 34,-264 C82,-278 116,-240 112,-196 C108,-150 82,-120 44,-118 C-4,-114 -46,-146 -92,-138 C-140,-130 -172,-160 -170,-200 C-169,-216 -162,-228 -150,-236 Z';
  const corpoX = `<path d="M80,-300 C76,-220 74,-160 20,-134 C-50,-140 -100,-150 -130,-120 L60,-90 L140,-120 V-300 Z" fill="${CRE[0]}"/>` + `<path d="M-180,-250 C-120,-280 -20,-262 40,-280 C20,-232 -60,-226 -120,-216 Q-150,-212 -180,-190 Z" fill="${ESC[0]}" opacity=".55"/>` + pelos('M-60,-212 q12,10 24,8 M-20,-222 q12,10 24,6 M-100,-196 q10,10 20,8 M-46,-178 q10,8 20,6') + ln('M-24,-186 Q-14,-164 -20,-148 M-2,-190 Q10,-166 4,-146', ESC[1], 3.5, 'opacity=".4"');
  const PESC = 'M22,-222 C28,-276 50,-306 62,-330 L128,-322 C130,-282 124,-230 104,-190 Z', pescX = `<path d="M80,-340 C82,-290 80,-240 77,-186 H140 V-340 Z" fill="${CRE[0]}"/>`;
  const coxa = (L, x, y, r) => tr(x, y, r, part('M-46,-14 C-46,-48 -14,-62 12,-56 C44,-46 54,-6 38,34 C30,58 14,72 -2,72 C-28,64 -46,30 -46,-14 Z', CAR, L, r, 12, pelos('M-20,-20 q14,8 26,2 M-24,2 q12,8 22,4')));

  const POSE = {
    'em pe': (L, o, f, t, R) => { const b = Math.sin(t * (f.ofega === 0 ? 2.4 : 9)) * 1.6;
      return rabo(L, -150, -214, -52, 150, 150, t, R) + perna(L, -104, -168, 14, 74, -10, 74, 40, true) + perna(L, 92, -166, 3, 78, -2, 70, 38, true)
        + `<g transform="translate(0,${b})">` + part(CORPO, CAR, L, 0, 16, corpoX) + '</g>' + perna(L, -122, -150, -16, 62, 12, 74, 42) + coxa(L, -122, -178, 0) + perna(L, 48, -166, -4, 82, 2, 66, 42, false, false, true)
        + `<g transform="translate(0,${b})">` + part(PESC, CAR, { ...L, rimW: 0 }, 0, 0, pescX, { line: 'M28,-262 C40,-292 54,-312 62,-330 M128,-322 C130,-282 124,-240 112,-206' }) + (o.lenco ? lencoSvg(L, 88, -272, 4) : '') + '</g>' + cabeca(L, 96, -300 + b, 0, f, t); },
    sentado: (L, o, f, t, R) => { const b = Math.sin(t * (f.ofega === 0 ? 2.4 : 9)) * 1.5;
      return rabo(L, -78, -22, -84, 74, 150, t, R, .8) + part('M-74,-8 C-112,-70 -84,-180 -44,-246 C-24,-276 44,-276 60,-246 C92,-190 112,-74 78,-8 Z', CAR, L, 0, 18, `<path d="M-30,-280 C-44,-200 -36,-120 -14,-60 H50 C64,-120 62,-200 46,-280 Z" fill="${CRE[0]}"/>` + pelos('M-66,-130 q10,12 20,10 M-70,-96 q10,10 20,8 M72,-130 q-8,10 -16,8') + ln('M-4,-190 q8,10 18,0 M0,-158 q8,10 18,0 M-6,-126 q8,10 18,0', CRE[1], 4.5))
        + part('M-108,-10 C-122,-62 -92,-108 -56,-100 C-28,-90 -22,-44 -34,-6 Z', CAR, L, 0, 12, pelos('M-84,-70 q12,8 24,2')) + part('M110,-10 C124,-60 98,-104 64,-98 C36,-90 32,-44 44,-6 Z', CAR, L, 0, 12)
        + tr(-84, -20, 0, part('M-34,-8 C-40,10 -34,21 -20,21 H22 C36,20 34,0 20,-8 Z', CRE, L, 0, 6, ln('M-18,8 V20 M-4,8 V20', '#7a5a38', 3.5))) + tr(90, -20, 0, part('M-22,-8 C-34,0 -36,20 -22,21 H20 C34,21 40,10 34,-8 Z', CRE, L, 0, 6, ln('M6,8 V20 M20,8 V20', '#7a5a38', 3.5)))
        + perna(L, -18, -134, 2, 60, 0, 52, 42, false, true) + perna(L, 36, -134, -2, 60, 0, 52, 42, false, true) + (o.lenco ? lencoSvg(L, 8, -226 + b, 0, 1.02) : '') + cabeca(L, 8, -238 + b, 0, f, t); },
    deitado: (L, o, f, t, R) => { const b = Math.sin(t * (f.ofega ? 9 : 2.2)) * 1.6, z = f.sono || 0, hx = 96 + z * 56, hy = -142 + z * 100;
      return rabo(L, -178, -36, -96, 84, 140, t, R, .6) + tr(74, -36, -86, part(limb(40, 30, 104), ESC, L, -86, 8, `<path d="M-40,60 H40 V150 H-40 Z" fill="${CRE[1]}"/>`)) + tr(190, -30, 0, part(PATA, [CRE[1], '#a98a60'], L, 0, 6))
        + `<g transform="translate(0,${-b * .5})">` + part('M-194,-56 C-196,-118 -140,-146 -70,-134 C-16,-140 30,-190 84,-178 C126,-160 124,-50 96,-6 H-168 C-190,-12 -194,-34 -194,-56 Z', CAR, L, 0, 18, `<path d="M70,-200 C50,-130 30,-60 -60,-24 L-80,10 H140 V-200 Z" fill="${CRE[0]}"/><path d="M-200,-90 C-150,-160 -60,-150 30,-190 C0,-120 -100,-120 -160,-80 Z" fill="${ESC[0]}" opacity=".5"/>` + pelos('M-60,-100 q12,10 24,8 M-20,-104 q12,10 24,4 M-40,-74 q12,8 22,6')) + '</g>'
        + part('M-172,-10 C-186,-70 -140,-112 -92,-98 C-54,-84 -50,-36 -72,-6 Z', CAR, L, 0, 14, pelos('M-134,-66 q14,8 28,2 M-128,-44 q12,8 22,4')) + tr(-74, -20, 0, part('M-52,-12 C-58,8 -50,21 -34,21 H26 C40,20 40,4 28,-4 C10,-12 -20,-16 -52,-12 Z', CRE, L, 0, 6, ln('M12,8 V20 M24,6 V19', '#7a5a38', 3.5)))
        + tr(44, -34, -84, part(limb(46, 34, 108), CAR, L, -84, 9, `<path d="M-40,66 L-10,58 L10,70 L40,60 V160 H-40 Z" fill="${CRE[0]}"/>`)) + tr(160, -21, 0, part(PATA, CRE, L, 0, 6, ln('M12,8 V20 M23,6 V19', '#7a5a38', 3.5)))
        + (o.lenco ? lencoSvg(L, 78, -136 + z * 30, 6) : '') + cabeca(L, hx, hy + (z ? b : 0), z * 6, f, t); },
    correndo: (L, o, f, t, R) => { const c = t * 2.7 * (o.vel || 1) * Math.PI * 2, s1 = Math.sin(c), c1 = Math.cos(c), y = -10 - 20 * Math.max(0, c1), p = s1 * 6;
      const pr = (x, y0, fz, w, far, tras, solta) => { const a = -Math.sin(c + fz) * 48 + (tras ? 4 : -4), k = Math.max(0, Math.cos(c + fz)); return perna(L, x, y0, a, 74, a + (tras ? -14 + 58 * k : 10 + 64 * k), 70, w, far, false, solta); };
      return `<g transform="translate(0,${y}) rotate(${p} 0 -190)">` + rabo(L, -154, -214, -86 - s1 * 12, 74, 150, t, R * .8, .7) + pr(-104, -172, Math.PI * .86, 40, true, true) + pr(92, -172, .35, 38, true) + part(CORPO, CAR, L, p, 16, corpoX) + pr(-126, -164, Math.PI * 1.02, 42, false, true) + coxa(L, -124, -182, -s1 * -14) + pr(56, -170, 0, 42, false, false, true)
        + tr(80, -230, 16, tr(-80, 230, 0, part(PESC, CAR, { ...L, rimW: 0 }, 16, 0, pescX, { line: 'M34,-270 C44,-292 54,-312 62,-330 M128,-322 C130,-282 124,-244 114,-214' }))) + (o.lenco ? lencoSvg(L, 112, -262, 14 + s1 * 6) : '') + cabeca(L, 128, -286, 6 - p, { turn: .8, ofega: 1, ...f, alerta: f.alerta || 0, triste: f.triste || .35 + .3 * c1 }, t) + '</g>'; },
    arranhando: (L, o, f, t, R) => { const q = t * 5.2, r = k => { const x = (q + k * .5) % 1; return x < .62 ? x / .62 : 1 - (x - .62) / .38; }, a = r(0), b = r(1), lx = 28, ly = -352, w = 128;
      const br = (k, far) => { const x0 = lx + (far ? 16 : -10), y0 = ly + (far ? 0 : 14), tx = w - 10, ty = -470 + k * 92 + (far ? -6 : 10), dx = tx - x0, dy = ty - y0, D = Math.min(144, Math.hypot(dx, dy)), base = Math.atan2(-dx, dy) * 180 / Math.PI, h = Math.acos(D / 2 / 73) * 180 / Math.PI || 0; return perna(L, x0, y0, base + h, 73, base - h, 73, 40, far, true); };
      let m = ''; if (o.riscos !== false) for (const [k, y] of [[a, 10], [b, -6]]) if (k > .15 && k < .98) for (let i = 0; i < 3; i++) m += `M${w + 6 + i * 7},${-470 + y + k * 92 - 6 - i * 3} l${i * 2},${-26 - i * 4} `;
      return rabo(L, -92, -146, -100, 100, 140, t, R) + perna(L, -36, -140, -26, 64, 14, 74, 40, true) + br(b, true)
        + part('M-104,-150 C-112,-214 -62,-300 -28,-370 C-8,-400 64,-404 72,-360 C78,-300 40,-250 14,-190 C4,-150 -20,-116 -56,-112 C-86,-112 -102,-128 -104,-150 Z', CAR, L, 0, 16, `<path d="M40,-410 C40,-330 0,-240 -30,-110 H90 V-410 Z" fill="${CRE[0]}"/>` + pelos('M-62,-236 q12,10 22,4 M-46,-270 q12,10 22,4 M-72,-196 q12,10 22,4'))
        + perna(L, -70, -136, -22, 62, 16, 76, 42) + coxa(L, -66, -160, -14) + part('M-24,-352 C-18,-390 -6,-410 0,-424 L64,-420 C72,-392 70,-360 62,-338 Z', CAR, L, 0, 10, `<path d="M20,-430 V-330 H90 V-430 Z" fill="${CRE[0]}"/>`, { line: 'M-26,-354 C-18,-390 -6,-410 0,-424 M64,-420 C74,-392 72,-366 68,-346' }) + (o.lenco ? lencoSvg(L, 28, -372, 6) : '')
        + cabeca(L, 26, -400, -4 + (a - b) * 3, { turn: .7, look: [.6, -.2], ofega: .3, alerta: .6, ...f }, t) + br(a) + (m ? ln(m, '#fff2c8', 4, 'opacity=".85"') : ''); },
  };
  const ALIAS = { 'em pé': 'em pe', pe: 'em pe', 'em_pe': 'em pe', arranha: 'arranhando', corre: 'correndo' };
  const ROSTO = { 'em pe': [96, -388], sentado: [8, -326], deitado: [96, -230], correndo: [128, -384], arranhando: [26, -488], colo: [6, -150] };
  const luz = o => { const L = o.light || LPAD; return o.flip ? { ...L, dir: [-L.dir[0], L.dir[1]] } : L; };
  const vira = o => { const f = { ...(o.face || {}) }; if (o.flip && f.look) f.look = [-f.look[0], f.look[1]]; return f; }; // look em coordenadas de tela, como no resto da cena
  const abre = (o, k = 1) => `<g transform="translate(${o.x || 0},${o.y || 0}) scale(${(o.scale || 1) * K * (o.flip ? -1 : 1) * k},${(o.scale || 1) * K * k})">`;
  function draw(o = {}) {
    const p = POSE[o.pose] ? o.pose : ALIAS[o.pose] || 'em pe', t = o.t || 0, w = { 'em pe': [-16, 170], sentado: [0, 140], deitado: [0, 220], correndo: [0, 180], arranhando: [-40, 110] }[p];
    return abre(o) + (o.sombra === false ? '' : `<ellipse cx="${w[0]}" cy="2" rx="${w[1]}" ry="17" fill="#000" opacity=".35"/>`) + POSE[p](luz(o), o, vira(o), t, o.rabo == null ? 1 : o.rabo) + '</g>';
  }
  function colo(o = {}) {
    const t = o.t || 0, L = luz(o), f = vira(o), R = o.rabo == null ? 1 : o.rabo, b = Math.sin(t * 9) * 1.4;
    const pt = x => part(limb(40, 34, 34), CAR, L, 0, 6, `<path d="M-40,14 L-8,8 L10,18 L40,10 V70 H-40 Z" fill="${CRE[0]}"/>`).replace('<g>', `<g transform="translate(${x},-14)">`) + tr(x, 26, 0, part(PATA_F, CRE, L, 0, 6, ln('M-6,8 V20 M6,8 V20', '#7a5a38', 3.5)));
    return abre(o) + rabo(L, -84, -6, -40, 90, 110, t, R) + part('M-92,2 C-96,-50 -66,-90 -34,-108 H44 C74,-90 98,-50 94,2 Z', CAR, L, 0, 14, `<path d="M-34,-120 C-40,-70 -30,-20 -20,10 H50 C58,-20 58,-70 46,-120 Z" fill="${CRE[0]}"/>` + pelos('M-70,-40 q10,10 20,8 M74,-40 q-10,10 -20,8')) + (o.lenco ? lencoSvg(L, 6, -66 + b, 0, .96) : '') + cabeca(L, 6, -76 + b, 0, f, t) + pt(-50) + pt(58) + '</g>';
  }
  const rosto = (pose, o = {}) => { const r = ROSTO[ALIAS[pose] || pose] || ROSTO['em pe'], s = (o.scale || 1) * K; return [(o.x || 0) + r[0] * s * (o.flip ? -1 : 1), (o.y || 0) + r[1] * s]; };
  window.PASTEL = { draw, colo, rosto, POSES: Object.keys(POSE) };
})();
