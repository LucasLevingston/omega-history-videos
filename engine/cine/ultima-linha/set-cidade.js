// set-cidade.js — cenários de cidade da série ÚLTIMA LINHA (carregar depois de base.js e ANTES de set-posto.js, que usa window.CID).
// Todas as opções têm padrão. Câmeras {x,y,z}. Nenhum treme com o ônibus (shake), exceto `celular` e `mapa` (use still:true com o ônibus parado).
//
// SETS.rua      pé da ladeira, 1040 parado.   o.lights 0..1 (padrão 0 = apagado; 1 = salão aceso + farol)
//               aberto {540,1200,.8}  ônibus {560,1330,1.15}  ladeira/semáforos {600,900,1.9}  orelhão {1000,1500,1.6}
// SETS.apagao   BH do alto, Serra do Curral.  o.k 0..1 (ondas de apagão; 0 = tudo aceso, 1 = só luar e focos de fogo)
//               aberto {540,960,1}  aproximação {540,900,1.35}
// SETS.celular  mão do Kauã + celular.        o.bat (3) · o.hora ('03:22') · o.msg 0..1 (última mensagem entra e vibra) · o.dead 0..1 (0–.5 sem sinal, .5–1 a tela apaga)
//               aberto {540,960,1}  conversa {540,830,1.45}  bateria {680,420,2.6}
// SETS.mapa     mapa no volante.              o.k 0..1 (rota BH → Ouro Preto; depois de .86 a casinha é circulada) · o.hand (true)
//               aberto {540,960,1}  rota {560,800,1.4}  Ouro Preto {760,1010,2.1}
// SETS.quarto   Júlia dormindo.               o.lamp 0..1 (1 = abajur aceso)
//               aberto {540,960,1}  rosto {360,1080,2}  janela {730,620,1.9}  desenhos {250,600,2.2}
// SETS.plano    giz no quadro-negro.          o.k 0..1 (0–.3 caixa · .3–.6 bonequinhos · .6–1 ônibus e seta)
//               aberto {540,960,1}
(() => {
  let U = 0; const uid = () => 'cd' + (U++);
  const Q = n => Math.round(n * 10) / 10;
  const P = (d, fill, sw = 5, ex = '') => `<path d="${d}" fill="${fill}" ${sw ? `stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"` : ''} ${ex}/>`;
  const R = (x, y, w, h, fill, sw = 5, rx = 0, ex = '') => `<rect x="${Q(x)}" y="${Q(y)}" width="${Q(w)}" height="${Q(h)}" rx="${rx}" fill="${fill}" ${sw ? `stroke="${INK}" stroke-width="${sw}"` : ''} ${ex}/>`;
  const S = (d, col, sw = 5, ex = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const G = (x, y, s, inner, r = 0) => `<g transform="translate(${Q(x)},${Q(y)}) rotate(${r}) scale(${s})">${inner}</g>`;
  const T = (x, y, txt, size, fill, ex = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="M9" font-size="${size}" fill="${fill}" ${ex}>${txt}</text>`;
  const clip = (d, inner) => { const id = uid(); return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
  const GLOW = { am: '#ffc861', rd: '#ff4a3a', bl: '#9fc4ff', wh: '#eafaff', pk: '#ff4fa0', cy: '#4fe0ff', gr: '#7dffb0', fg: '#8d9cc4', fi: '#ff8a2a', bk: '#05060c' };
  const DEFS = `<defs>${Object.entries(GLOW).map(([k, c]) => `<radialGradient id="cg_${k}"><stop offset="0" stop-color="${c}"/><stop offset=".45" stop-color="${c}" stop-opacity=".38"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><linearGradient id="cv_${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`).join('')}</defs>`;
  const glow = (x, y, rx, k, op = 0.5, ry = rx) => `<ellipse cx="${Q(x)}" cy="${Q(y)}" rx="${Q(rx)}" ry="${Q(ry)}" fill="url(#cg_${k})" opacity="${Q(op * 100) / 100}"/>`;
  const cone = (d, k, op) => `<path d="${d}" fill="url(#cv_${k})" opacity="${Q(op * 100) / 100}"/>`;
  const moon = (x, y, r) => glow(x, y, r * 5, 'bl', 0.45) + `<circle cx="${x}" cy="${y}" r="${r}" fill="#eef3ff"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.2}" r="${r * 0.2}" fill="#c9d6f0"/><circle cx="${x + r * 0.35}" cy="${y + r * 0.3}" r="${r * 0.14}" fill="#c9d6f0"/>`;
  const who = (id, fb) => (CAST[id] ? id : fb);
  const fog = (t, y, n, seed, op, w = 2600, x0 = -700, ry = 90) => { const r = rng(seed); let s = ''; for (let i = 0; i < n; i++) { const x = x0 + ((r() * w + t * (14 + r() * 22)) % w), yy = y + (r() - 0.5) * 110; s += glow(x, yy, 380 + r() * 260, 'fg', op * (0.6 + r() * 0.4) * Math.sin(clamp((x - x0) / w) * Math.PI), ry * (0.7 + r() * 0.6)); } return s; };

  // ---------- 1040 parado (mesmo desenho de bus(), com detalhes): lit 0..1 salão, farol 0..1, roll = px rodados (gira as rodas) ----------
  function onibus(t, x, y, s, o = {}) {
    const lit = o.lit ?? 0, far = o.farol ?? lit, ang = (o.roll || 0) / s / 78 * 57.3;
    let b = `<ellipse cx="0" cy="262" rx="780" ry="30" fill="#000" opacity=".5"/>`;
    b += obj('M-420,-300 L-400,-336 H-120 L-100,-300 Z M180,-300 L196,-326 H330 L346,-300 Z', '#b9c0c8', '#7d858f', 8);
    b += obj('M-720,-260 Q-720,-300 -680,-300 H660 Q720,-300 730,-240 L760,120 Q764,200 700,200 H-700 Q-740,200 -740,160 Z', '#e9ecef', '#a9b0b8', 16);
    b += S('M-716,-240 H724', '#c4cad1', 5) + S('M-520,130 V196 M-60,130 V196 M250,130 V196 M-690,186 H690', '#9aa2ab', 4);
    b += P('M-738,40 H752 L758,110 H-738 Z', '#2f6fd0', 6) + S('M-734,122 H758', '#f2b33a', 10) + S('M-734,52 H750', '#6fa0ea', 5);
    for (let i = 0; i < 7; i++) { const wx = -640 + i * 175; if (i === 6) { /* última janela antes da porta */ }
      b += R(wx, -250, 150, 190, '#0e1c2b', 7, 10) + (lit ? R(wx, -250, 150, 190, '#bff6ea', 7, 10, `opacity="${lit}"`) : '');
      if ([1, 2, 4, 6].includes(i)) b += `<g fill="${lit > 0.5 ? '#24303f' : '#22364a'}"><circle cx="${wx + 75}" cy="-150" r="30"/><path d="M${wx + 32},-62 Q${wx + 75},-128 ${wx + 118},-62 Z"/></g>`;
      b += S(`M${wx + 6},-190 H${wx + 144}`, INK, 5) + P(`M${wx + 14},-70 L${wx + 74},-240 H${wx + 104} L${wx + 44},-70 Z`, '#cfe6ff', 0, `opacity="${0.16 - lit * 0.08}"`);
      b += `<path d="M${wx + 20},-60 v-26 M${wx + 58},-60 v-40 M${wx + 122},-60 v-30" stroke="#9fc4e6" stroke-width="3" opacity=".35"/>`; }
    // porta dianteira de duas folhas
    b += R(606, -254, 116, 440, '#1a2c3e', 7, 10) + (lit ? R(606, -254, 116, 440, '#9fe6da', 0, 10, `opacity="${lit * 0.55}"`) : '') + S('M664,-250 V184', INK, 7) + S('M650,-40 v70 M678,-40 v70', '#f2b33a', 7) + P('M616,-60 L650,-238 H656 V-60 Z', '#cfe6ff', 0, 'opacity=".14"');
    b += R(-700, -293, 420, 38, '#111', 4, 6) + T(-490, -264, 'ÚLTIMA LINHA', 28, lit > 0.3 ? '#ffb02e' : '#6b5326', 'letter-spacing="2"') + T(0, -266, '1040', 34, lit > 0.3 ? '#ffb02e' : '#4a5058');
    b += T(-610, 92, '1040', 40, '#fff') + T(330, 88, 'CENTRO · SAVASSI', 24, '#dbe8ff', 'letter-spacing="3"');
    // tampa do tanque
    b += R(-232, 44, 64, 60, o.tampa ? '#0c1420' : '#2a62b8', 5, 6) + (o.tampa ? P('M-232,44 L-282,54 V112 L-232,104 Z', '#2a62b8', 5) + `<circle cx="-200" cy="76" r="17" fill="#30343c" stroke="${INK}" stroke-width="5"/>` : `<circle cx="-178" cy="74" r="4" fill="${INK}"/>`);
    b += `<g fill="#ff7a2a" stroke="${INK}" stroke-width="3">${[-660, -340, 60, 400].map(q => `<rect x="${q}" y="146" width="30" height="14" rx="3"/>`).join('')}</g>` + S('M-600,170 q30,-26 60,0 M-360,176 q40,-30 90,-4 M330,176 q30,-24 64,0', '#8d8674', 6, 'opacity=".6"');
    for (const wx of [-470, 480]) { b += `<path d="M${wx - 104},200 A104,104 0 0 1 ${wx + 104},200 Z" fill="#14161c" stroke="${INK}" stroke-width="6"/><g transform="translate(${wx},190)"><circle r="78" fill="#1b1b1f" stroke="${INK}" stroke-width="8"/><circle r="60" fill="none" stroke="#33353c" stroke-width="5"/><g transform="rotate(${Q(ang)})"><circle r="36" fill="#9aa0a8" stroke="${INK}" stroke-width="6"/><circle r="12" fill="#5c626b"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${Q(24 * Math.cos(a / 57.3))}" cy="${Q(24 * Math.sin(a / 57.3))}" r="4" fill="${INK}"/>`).join('')}</g></g>`; }
    b += S('M724,-236 q58,-10 52,40', INK, 12) + R(762, -204, 28, 84, '#20242c', 5, 8);
    b += (far > 0.02 ? `<path d="M762,40 L1500,-80 L1500,260 Z" fill="url(#gHead)" opacity="${0.55 * far}"/>` + glow(752, 80, 130, 'am', far * 0.8) : '') + `<circle cx="750" cy="80" r="22" fill="${far > 0.3 ? '#fff6d0' : '#4a4a42'}" stroke="${INK}" stroke-width="5"/>` + R(-742, 60, 16, 60, far > 0.3 ? '#ff5a3a' : '#6e221a', 4, 4);
    return `<g transform="translate(${Q(x)},${Q(y)}) scale(${s})">${b}</g>`;
  }

  // ---------- boneco que vira: k = 0 de costas, 1 de frente; side = lado por onde o rosto aparece ----------
  const HEADP = 'M-94,-118 C-98,-192 -54,-240 2,-240 C60,-240 100,-194 96,-118 C94,-58 60,-4 2,-2 C-58,-4 -92,-56 -94,-118 Z';
  const BACKP = 'M-62,4 C-66,-90 -78,-200 -74,-262 C-60,-300 60,-300 74,-262 C78,-200 66,-90 62,4 C30,14 -30,14 -62,4 Z';
  function virar(o, k, side = 1) {
    const C = CAST[o.who], pz = o.pose; k = clamp(k);
    const sq = 1 - 0.55 * Math.sin(k * Math.PI), vira = g => k <= 0 || k >= 1 ? g : `<g transform="translate(${Q(o.x)},0) scale(${Q(sq * 1000) / 1000},1) translate(${Q(-o.x)},0)">${g}</g>`; // estreita no meio do giro, como papel virando
    let s = drawChar({ ...o, face: { ...(o.face || {}), turn: k < 0.5 ? 0 : (o.face && o.face.turn || 0) + side * (1 - k) * 2 } });
    if (k >= 0.5) return vira(s);
    const sc = o.scale || 1, dx = 0, bald = C.hairStyle === 'bald', cap = C.hairStyle === 'cap', long = C.hairStyle === 'long';
    const col = C.top, hy = cap ? -168 : -260;
    let hd = `<path d="${HEADP}" fill="${C.skin[1]}"/>`;
    hd += bald ? `<path d="M-110,-150 Q0,-120 110,-150 V-60 Q0,-20 -110,-60 Z" fill="${C.hair[0]}"/><path d="M-60,-215 Q0,-236 50,-215" stroke="${C.skin[0]}" stroke-width="10" fill="none"/>`
      : `<path d="M-120,${hy} H120 V${long ? 10 : -58} L70,${long ? 10 : -40} L40,${long ? 10 : -56} L6,${long ? 10 : -36} L-34,${long ? 10 : -56} L-70,${long ? 10 : -40} L-120,${long ? 10 : -60} Z" fill="${C.hair[0]}"/><path d="M-60,-190 q-10,70 -4,120 M-10,-200 q-4,70 0,130 M44,-196 q12,70 4,120" stroke="${C.hair[1]}" stroke-width="8" fill="none"/>`;
    const tor = `<path d="${BACKP}" fill="${col[1]}"/><path d="${BACKP}" fill="${col[0]}" transform="translate(-14,-10)"/><path d="M0,-280 V0 M-60,-232 Q0,-214 60,-232" stroke="${col[1]}" stroke-width="6" fill="none"/>`;
    s += `<g transform="translate(${o.x || 0},${o.y || 0}) scale(${sc * (o.flip ? -1 : 1)},${sc})"><g transform="rotate(${pz.torso || 0})">${clip(BACKP, `<g transform="translate(${dx},0)">${tor}</g>`)}<g transform="translate(0,-296) rotate(${pz.head || 0}) translate(0,-14)">${clip(cap ? 'M-110,-158 Q0,-172 110,-158 V10 H-110 Z' : 'M-140,-260 H140 V20 H-140 Z', clip(HEADP, `<g transform="translate(${dx},0)">${hd}</g>`))}<path d="${cap ? 'M-93,-140 C-90,-50 -56,-6 2,-4 C58,-6 92,-60 95,-140' : HEADP}" fill="none" stroke="${INK}" stroke-width="7"/></g></g></g>`;
    return vira(s);
  }

  // ---------- prédio de fachada: sacadas, janelas, cornija, porta de aço ----------
  function predio(x, base, w, fl, fh, cols, seed, o = {}) {
    const r = rng(seed); r(); const gh = o.gh || 200, h = gh + fl * fh, top = base - h, n = o.n || 3, cw = (w - 40) / n; let s = obj(rect(x, top, w, h), cols[0], cols[1], 14);
    s += P(`M${x - 14},${top} H${x + w + 14} V${top + 22} H${x - 14} Z`, cols[2] || cols[1], 5) + R(x + w * 0.2, top - 46, w * 0.18, 46, cols[1], 5) + S(`M${x + w * 0.7},${top} v-90 M${x + w * 0.7 - 30},${top - 70} h60 M${x + w * 0.7 - 20},${top - 50} h40`, INK, 5);
    for (let f = 0; f < fl; f++) { const y = top + 44 + f * fh;
      s += S(`M${x},${y + fh - 26} H${x + w}`, cols[1], 6);
      for (let i = 0; i < n; i++) { const wx = x + 20 + i * cw + cw * 0.16, ww = cw * 0.68, wh = fh * 0.62, l = r(), lit = l > 0.93;
        s += R(wx, y, ww, wh, lit ? '#ffd36b' : l > 0.5 ? '#111a34' : '#17223f', 5) + S(`M${wx + ww / 2},${y} v${wh} M${wx},${y + wh * 0.34} h${ww}`, cols[1], 4);
        if (l > 0.3 && l < 0.45) s += P(`M${wx},${y} h${ww * 0.42} v${wh} h${-ww * 0.42} Z`, '#5b6488', 3); // cortina
        if (o.sac && (i + f) % o.sac !== 1) { const by = y + wh - 6; s += P(`M${wx - 14},${by + 36} h${ww + 28} v12 h${-ww - 28} Z`, cols[2] || cols[1], 4) + S(`M${wx - 12},${by} h${ww + 24} ${[...Array(6)].map((_, q) => `M${Q(wx - 8 + q * (ww + 16) / 5)},${by} v36`).join(' ')}`, '#0c0f1c', 5); if (l > 0.72) s += `<ellipse cx="${wx + ww * 0.3}" cy="${by - 6}" rx="20" ry="16" fill="#25503c" stroke="${INK}" stroke-width="4"/>`; }
        else if (l > 0.6 && l < 0.8) s += R(wx + 6, y + wh + 2, ww * 0.55, 24, '#8a92a6', 4, 3); } }
    // térreo: portas de aço
    const gy = base - gh + 26, m = o.doors || 2, dw = (w - 30) / m;
    s += P(`M${x - 6},${gy - 8} H${x + w + 6} V${gy + 34} H${x - 6} Z`, o.sign || '#5a2f3c', 5) + (o.txt ? T(x + w / 2, gy + 25, o.txt, 28, '#e8dcc0', 'letter-spacing="3" opacity=".8"') : '');
    for (let i = 0; i < m; i++) { const dx = x + 18 + i * dw; s += R(dx, gy + 42, dw - 12, gh - 70, '#4b5368', 5) + S([...Array(6)].map((_, q) => `M${dx + 4},${gy + 60 + q * (gh - 80) / 6} h${dw - 20}`).join(' '), '#343b4e', 4);
      if (r() > 0.35) s += S(`M${dx + 14},${gy + 110} q14,-44 30,0 t30,0 q10,-30 24,-6 t22,-2`, ['#c94f7a', '#4fa0c9', '#c9a94f'][Math.floor(r() * 3)], 7, 'opacity=".75"'); }
    return s;
  }
  // semáforo que pisca amarelo
  const semaforo = (t, x, y, s, ph = 0) => { const on = Math.sin(t * Math.PI * 1.6 + ph) > 0 ? 1 : 0.1; return G(x, y, s, R(-8, 0, 16, 420, '#1a1d26', 5) + obj('M-44,-150 H44 V40 H-44 Z', '#22252e', '#121419', 6) + `<circle cy="-112" r="24" fill="#3a1414"/><circle cy="-52" r="24" fill="#ffc21a" opacity="${on}"/><circle cy="8" r="24" fill="#123a1c"/>` + glow(0, -52, 210, 'am', on * 0.75)); };
  const vulto = (t, x, y, s, i, col = '#0b0e1c') => { const a = Math.sin(t * 2.2 + i * 1.9) * 12; return G(x, y, s, `<g fill="${col}" stroke="${col}" stroke-linecap="round" stroke-width="26"><circle cx="${a * 0.4}" cy="-300" r="34" stroke="none"/><path d="M-34,-250 H34 L26,-120 H-26 Z" stroke-width="10"/><path d="M-14,-120 L${-16 - a},0 M14,-120 L${16 + a},0 M-34,-240 L${-52 + a},-130 M34,-240 L${50 + a},-128" fill="none"/></g>`, Math.sin(t * 1.1 + i) * 4); };
  const poca = (x, y, rx, ry, refl) => `<ellipse cx="${x}" cy="${y}" rx="${rx + 8}" ry="${ry + 5}" fill="#141827"/>` + clip(`M${x - rx},${y} A${rx},${ry} 0 1 0 ${x + rx},${y} A${rx},${ry} 0 1 0 ${x - rx},${y} Z`, R(x - rx, y - ry, rx * 2, ry * 2, '#2b3866', 0) + refl) + S(`M${x - rx * 0.7},${y - ry * 0.72} Q${x},${y - ry * 1.05} ${x + rx * 0.6},${y - ry * 0.8}`, '#8fa6dd', 4, 'opacity=".6"');
  const papel = (t, seed, x0, y0, w) => { const r = rng(seed); r(); const sp = 90 + r() * 80, x = x0 + ((r() * w + t * sp) % w), y = y0 + Math.sin(t * 1.3 + seed) * 70 - 60 * Math.abs(Math.sin(t * 0.8 + seed)), a = t * 80 + seed * 40, q = 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + seed)); return `<g transform="translate(${Q(x)},${Q(y)}) rotate(${Q(a % 360)}) scale(1,${Q(q * 100) / 100})">${P('M-24,-32 L24,-30 L22,32 L-22,30 Z', '#d9d6c8', 4)}${S('M-14,-16 h28 M-14,-4 h26 M-14,8 h20', '#8a887c', 3)}</g>`; };

  // =====================================================================
  function rua(t, c, o = {}) {
    const li = o.lights ?? 0; let s = DEFS + par(c, 0.2, sky(-1600, -900, 4400, 3000) + moon(640, 250, 52));
    s += par(c, 0.32, G(-260, 700, 0.55, cityRow(t, 0, '#1a2448')));
    // ---- ladeira em perspectiva
    const pf = u => 1 - 1 / (1 + u * 1.3), pm = pf(4), pp = u => pf(u) / pm;
    const X = (sd, p) => sd < 0 ? lerp(230, 560, p) : lerp(960, 640, p), Y = p => lerp(1230, 640, p), K = p => lerp(1, 0.17, p);
    let lad = P('M560,640 H640 L960,1230 H230 Z', '#2b3148', 5);
    for (let i = 0; i < 16; i++) { const p = pp(i / 4); lad += S(`M${Q(X(-1, p) + 40 * K(p))},${Q(Y(p))} H${Q(X(1, p) - 40 * K(p))}`, '#3b4363', 3 * K(p) + 1); }
    const LC = ['#34406a', '#4a3f63', '#2f4a62', '#44496e', '#3a3560', '#33506a', '#4c4568', '#2f3d66'];
    for (const sd of [-1, 1]) for (let i = 5; i >= 0; i--) { const a = pp(i * 0.68), b = pp((i + 1) * 0.68), hh = 560 + ((i * 97 + (sd > 0 ? 160 : 0)) % 260), xa = X(sd, a), xb = X(sd, b), ya = Y(a), yb = Y(b), ta = ya - hh * K(a), tb = yb - hh * K(b);
      lad += P(`M${Q(xa)},${Q(ya)} L${Q(xb)},${Q(yb)} L${Q(xb)},${Q(tb)} L${Q(xa)},${Q(ta)} Z`, LC[(i + (sd > 0 ? 3 : 0)) % 8], 5);
      for (let f = 0; f < 5; f++) for (let q = 0; q < 2; q++) { const u0 = 0.15 + q * 0.42, u1 = u0 + 0.26, v0 = 0.08 + f * 0.17, v1 = v0 + 0.1, pt = (u, v) => `${Q(lerp(xa, xb, u))},${Q(lerp(lerp(ta, tb, u), lerp(ya, yb, u), v))}`; const lit = (i * 7 + f * 5 + q * 3 + (sd > 0 ? 2 : 0)) % 17 === 0; lad += P(`M${pt(u0, v0)} L${pt(u1, v0)} L${pt(u1, v1)} L${pt(u0, v1)} Z`, lit ? '#ffd36b' : '#121a36', 3 * K(a)); } }
    lad += glow(600, 640, 260, 'fg', 0.7, 130);
    for (let i = 0; i < 6; i++) { const p = pp(3.4 - i * 0.42 + 0.12 * Math.sin(t * 0.2 + i)); lad += vulto(t, 600 + Math.sin(i * 2.4) * 190 * K(p), Y(p), K(p) * 0.5, i, '#10142a'); }
    lad += glow(600, 800, 300, 'fg', 0.4, 110);
    [[2.6, -1], [1.35, 1], [0.6, -1]].forEach(([u, sd], i) => { const p = pp(u); lad += semaforo(t, X(sd, p) - sd * 44 * K(p), Y(p) - 420 * K(p) * 0.86, K(p) * 0.86, i * 0.5); });
    s += lad;
    // ---- quarteirões da esquina
    s += predio(-520, 1232, 330, 6, 150, ['#4a4470', '#322d50', '#6a6292'], 5, { sac: 3, n: 3, txt: 'ARMARINHO', sign: '#3a5a52' });
    s += predio(-190, 1236, 430, 7, 158, ['#5a5478', '#3a3654', '#857da6'], 21, { sac: 2, n: 3, txt: 'CASA MINEIRA', sign: '#6a2f3c' });
    s += predio(950, 1236, 400, 8, 150, ['#3f5478', '#293a56', '#6a82a8'], 33, { sac: 3, n: 3, txt: 'PADARIA', sign: '#2f5a68' });
    s += predio(1350, 1232, 360, 6, 156, ['#5a4a62', '#3a3044', '#86708e'], 48, { sac: 2, n: 3, txt: 'RELOJOARIA', sign: '#5a4a24' });
    // toldo rasgado e letreiro vertical
    s += P('M960,1068 L1160,1068 L1190,1124 L1160,1112 L1130,1128 L1096,1112 L1060,1130 L1020,1112 L930,1126 Z', '#8a3040', 5) + S('M1000,1070 l-18,48 M1050,1070 l-8,48 M1100,1070 l4,46 M1140,1070 l20,46', '#c9b8a8', 8);
    s += obj(rect(196, 470, 62, 330, 8), '#7a2436', '#4a1522', 6) + 'HOTEL'.split('').map((l, i) => T(227, 528 + i * 60, l, 46, i === 3 ? '#5a3a34' : '#ffcf9a', i === 1 && Math.sin(t * 23) > 0.4 ? 'opacity=".25"' : '')).join('') + glow(227, 630, 190, 'rd', 0.22);
    // ---- fios e postes
    s += R(300, 430, 20, 830, '#1a1d28', 5) + P('M250,470 H380 V486 H250 Z', '#2a2530', 4) + R(330, 500, 44, 66, '#4a5268', 5, 6) + S('M310,560 q60,-30 116,-14', '#1a1d28', 10) + P('M410,536 h54 l-8,20 h-40 Z', '#2a2d38', 4) + glow(436, 560, 90, 'am', 0.8) + cone('M418,558 H456 L560,1250 H270 Z', 'am', 0.17) + glow(420, 1190, 260, 'am', 0.22, 50);
    s += S('M-700,420 Q-180,560 310,476 Q700,590 1400,400 M-700,450 Q-180,600 310,482 Q720,640 1500,470 M310,478 Q520,600 660,560 M-700,400 Q-160,520 270,474', '#090b14', 5) ;
    // ---- calçada, rua
    s += P('M-1600,1232 H2800 V1262 H-1600 Z', '#59607a', 5) + P('M-1600,1262 H2800 V3000 H-1600 Z', '#262b3e', 5) + S('M-900,1246 h200 M-500,1248 h140 M40,1247 h160 M700,1246 h120 M1200,1248 h180', '#7d86a4', 4);
    s += fog(t, 1235, 9, 9, 0.9, 2600, -700, 110);
    s += R(-1600, 1590, 4400, 12, '#d8c98a', 0, 0, 'opacity=".35"') + [...Array(8)].map((_, i) => P(`M${-420 + i * 260},1640 h130 l-24,70 h-140 Z`, '#d8d8d0', 0, 'opacity=".22"')).join('');
    s += onibus(t, 530, 1330, 0.74, { lit: li, farol: li });
    s += glow(436, 1540, 420, 'am', 0.18, 60);
    s += poca(700, 1640, 230, 34, S('M640,1610 V1680', '#ffcf7a', 26, 'opacity=".5"') + S('M760,1610 V1680', '#dfe7f2', 60, 'opacity=".25"')) + poca(120, 1800, 190, 32, S(`M150,1760 V1840`, '#ffc21a', 30, `opacity="${Math.sin(t * Math.PI * 1.6) > 0 ? 0.6 : 0.1}"`)) + poca(820, 1960, 260, 40, S('M860,1910 V2010', '#eef3ff', 40, 'opacity=".5"'));
    s += `<ellipse cx="430" cy="1880" rx="74" ry="22" fill="#171b29" stroke="#3a4158" stroke-width="6"/>` + S('M390,1876 h80 M400,1888 h60', '#3a4158', 5) + S('M200,2100 q160,-40 260,10 t300,-10', '#1c2030', 8) + P('M330,1730 l60,-10 l10,26 l-54,8 Z M960,1810 l50,12 l-14,24 l-44,-10 Z', '#8a8c94', 4);
    s += P('M-1600,2130 H2800 V3000 H-1600 Z', '#4a5068', 6) + S([...Array(12)].map((_, i) => `M${-500 + i * 190},2136 l-70,400`).join(' ') + ' M-1600,2260 H2800', '#3a4056', 5);
    // ---- primeiro plano: árvore + banca à esquerda, orelhão à direita
    s += par(c, 1.12, G(50, 2010, 1, `<ellipse cx="20" cy="4" rx="260" ry="26" fill="#000" opacity=".4"/>` + obj('M-190,-400 H210 V0 H-190 Z', '#2f6a5a', '#1c4438', 14) + P('M-226,-440 H246 L226,-392 H-206 Z', '#244f44', 6) + T(10, -404, 'BANCA', 34, '#ffe6b0', 'letter-spacing="6"') + R(-168, -372, 356, 190, '#1a2a2c', 5) + [0, 1, 2, 3, 4].map(i => R(-156 + i * 69, -360, 58, 78, ['#c94f4f', '#d9c26a', '#5a8ac0', '#c9c9c0', '#7a5a9a'][i], 4) + R(-150 + i * 69, -270, 50, 74, ['#8aa07a', '#c98a5a', '#a04f7a', '#5a7aa0', '#d0c8b0'][i], 4)).join('') + S('M-168,-160 H188 M-168,-120 H188 M-168,-80 H188 M-168,-40 H188', '#1c4438', 5) + P('M-120,-150 h70 v84 h-70 Z', '#e4ddc6', 4) + T(-85, -118, 'FIQUE', 18, '#7a1a1a') + T(-85, -94, 'EM CASA', 15, '#7a1a1a')));
    s += par(c, 1.2, G(-150, 2060, 1.05, P('M-30,0 Q-10,-380 -40,-700 Q-50,-860 -140,-960 L-110,-980 Q-20,-900 -4,-800 Q40,-900 130,-960 L150,-930 Q50,-850 34,-680 Q24,-380 60,0 Z', '#2a2230', 7) + S('M0,-120 q10,-160 -6,-340 M20,-260 q6,-160 -6,-280', '#4a3c4a', 6) + [[-130, -1040, 170], [60, -1090, 190], [170, -980, 140], [-20, -1200, 170]].map(([x, y, r], i) => { const w = Math.sin(t * 0.9 + i) * 8; return `<g transform="translate(${x + w},${y})">` + P(`M${-r},0 Q${-r},${-r * 0.7} ${-r * 0.4},${-r * 0.7} Q0,${-r * 1.1} ${r * 0.4},${-r * 0.7} Q${r * 1.05},${-r * 0.6} ${r},0 Q${r * 0.9},${r * 0.6} ${r * 0.3},${r * 0.55} Q${-r * 0.1},${r * 0.9} ${-r * 0.5},${r * 0.5} Q${-r},${r * 0.5} ${-r},0 Z`, '#1c3a3a', 7) + S(`M${-r * 0.6},${-r * 0.2} q20,-30 46,-10 M${r * 0.1},${-r * 0.5} q26,-20 50,4 M${-r * 0.1},${r * 0.2} q24,-26 50,-4`, '#35625a', 7) + '</g>'; }).join('')));
    s += par(c, 1.12, G(1100, 2140, 1.05, `<ellipse cx="0" cy="4" rx="110" ry="18" fill="#000" opacity=".45"/>` + R(-14, -560, 28, 560, '#3a4056', 6) + part('M-130,-480 C-150,-660 -80,-740 0,-740 C80,-740 150,-660 130,-480 C100,-440 -100,-440 -130,-480 Z', ['#e8842e', '#a8541a'], { dir: [-0.6, -0.8], rim: '#ffd9a0', rimW: 9 }, 0, 18) + P('M-96,-490 C-110,-630 -60,-690 0,-690 C60,-690 110,-630 96,-490 C70,-464 -70,-464 -96,-490 Z', '#3a2016', 6) + R(-46, -640, 92, 130, '#4a6a9a', 6, 8) + R(-32, -626, 64, 28, '#a8c8b0', 3) + `<g fill="#dfe4ea">${[...Array(12)].map((_, i) => `<rect x="${-28 + (i % 3) * 21}" y="${-590 + Math.floor(i / 3) * 17}" width="14" height="11"/>`).join('')}</g>` + S(`M-50,-530 q${-20 + Math.sin(t * 1.4) * 10},110 ${-10 + Math.sin(t * 1.4) * 26},190`, '#14161c', 8) + G(-60 + Math.sin(t * 1.4) * 26, -330, 1, R(-14, -4, 28, 84, '#1a1c24', 5, 12), Math.sin(t * 1.4) * 14)));
    s += [3, 8, 14].map(q => papel(t, q, -500, 1560 + q * 22, 2200)).join('');
    s += fog(t * 1.3, 1560, 7, 52, 0.5, 2600, -700, 70) + par(c, 1.25, fog(t * 1.6, 2040, 6, 31, 0.55, 2800, -800, 150));
    return s;
  }

  // =====================================================================
  const AP = (() => { const r = rng(77); r(); const b = []; // prédios por fileira (fundo → frente)
    for (let f = 0; f < 9; f++) { const d = f / 8, sc = lerp(0.16, 1, d * d), y = 905 + Math.pow(d, 1.7) * 830; let x = -260 + r() * 60; const u = clamp((y - 880) / 1000), AV = [[540, 26 + 190 * u], [lerp(500, -520, Math.pow(u, 0.8)), 8 + 60 * u], [lerp(580, 1640, Math.pow(u, 0.8)), 8 + 60 * u]];
      while (x < 1340) { const w = (70 + r() * 90) * sc + 14, h = (150 + r() * r() * 460) * sc + 12, gap = (r() < 0.22 ? 90 : 16) * sc + 3; let win = ''; const nx = Math.max(2, Math.floor(w / (24 * sc + 5))), ny = Math.max(2, Math.floor(h / (34 * sc + 7))), cw = w / nx, ch = h / ny;
        for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) if (r() > 0.42) win += `M${Q(x + i * cw + cw * 0.25)},${Q(y - h + j * ch + ch * 0.25)}h${Q(cw * 0.5)}v${Q(ch * 0.45)}h${Q(-cw * 0.5)}z`;
        if (AV.some(([a, q]) => x < a + q && x + w > a - q)) { x += Math.min(w, 24 * sc + 6); continue; }
        const px = x + w / 2, th = clamp(0.06 + 0.82 * (0.5 * Math.hypot((px - 860) / 1150, (1 - d) * 0.0) + 0.55 * d) + (Math.floor(px / 210) % 3 - 1) * 0.035, 0.04, 0.94);
        b.push({ x, y, w, h, win, f, d, sc, th, hue: r(), red: h > 330 * sc && r() > 0.45, ph: r() * 6 }); x += w + gap; } }
    return b; })();
  function apagao(t, c, o = {}) {
    const k = o.k ?? 0, dark = sstep(0.1, 0.95, k); let s = DEFS;
    s += par(c, 0.25, sky(-1200, -700, 3500, 2200) + moon(250, 330, 58) + `<g opacity="${0.35 + 0.65 * dark}">` + [...Array(70)].map((_, i) => { const r = rng(i * 31 + 5); r(); return `<circle cx="${Q(-300 + r() * 1700)}" cy="${Q(-100 + r() * 800)}" r="${Q(1.2 + r() * 2.2)}" fill="#f0f5ff" opacity="${Q((0.4 + 0.6 * Math.abs(Math.sin(t * 1.4 + i))) * 10) / 10}"/>`; }).join('') + '</g>');
    s += par(c, 0.3, [[620, 250, 300], [120, 520, 260], [980, 470, 340]].map(([x, y, w], i) => `<ellipse cx="${x + t * 6}" cy="${y}" rx="${w}" ry="22" fill="#3a4680" opacity=".45"/><ellipse cx="${x + 90 + t * 6}" cy="${y + 20}" rx="${w * 0.6}" ry="16" fill="#4a5590" opacity=".4"/>`).join(''));
    // clarão da cidade
    s += `<g opacity="${1 - dark}">${glow(540, 900, 1000, 'am', 0.55, 330)}</g>`;
    // Serra do Curral: paredão comprido com recortes, antenas e mineração
    s += par(c, 0.4, P('M-700,960 V690 L-520,640 L-380,668 L-240,600 L-120,622 L-30,560 L60,588 L150,520 L236,556 L300,530 L372,470 L430,486 L470,452 L540,498 L610,476 L700,540 L770,520 L860,590 L950,560 L1060,628 L1180,600 L1320,668 L1500,640 L1700,700 V960 Z', '#161d3e', 6)
      + S('M-30,560 L60,588 L150,520 L236,556 L300,530 L372,470 L430,486 L470,452 L540,498 L610,476 L700,540 L770,520 L860,590 L950,560 L1060,628', '#8fa6e0', 6, `opacity="${0.35 + 0.5 * dark}"`)
      + S('M150,530 l-30,90 l20,70 M372,482 l-26,80 l24,60 l-20,70 M470,466 l30,90 l-16,80 M610,490 l24,70 l-14,90 M770,534 l-20,70 M950,574 l24,80 M236,566 l10,70', '#27315c', 9)
      + P('M690,560 L760,545 L820,600 L800,650 L720,640 Z', '#2a3058', 0) + S('M705,590 h96 M715,616 h88', '#1b2246', 5)
      + S('M430,486 v-120 M412,400 h36 M416,430 h28 M470,452 v-90 M456,390 h28 M330,500 v-70', '#0c1126', 6) + [[430, 362, 0], [470, 358, 1.4], [330, 426, 2.6]].map(([x, y, ph]) => { const on = Math.sin(t * 2.4 + ph) > 0 ? 1 : 0.15; return `<circle cx="${x}" cy="${y}" r="6" fill="#ff5a4a" opacity="${on}"/>` + glow(x, y, 46, 'rd', on * 0.8); }).join(''));
    s += P('M-900,890 Q540,850 2000,890 V3200 H-900 Z', '#131a36', 0);
    // avenidas: linhas de luz (Afonso Pena ao centro apontando para a serra) que apagam por trechos
    let av = P('M516,890 H564 L770,1980 H310 Z', '#1c2342', 3) + S('M540,890 V1980', '#2c3560', 6);
    for (const sd of [-1, 1]) av += S([...Array(9)].map((_, q) => { const u = Math.pow(q / 8, 1.25); return `${q ? 'L' : 'M'}${Q(sd < 0 ? lerp(500, -520, Math.pow(u, 0.8)) : lerp(580, 1640, Math.pow(u, 0.8)))},${Q(880 + u * 1000)}`; }).join(' '), '#1c2342', 34);
    const luz = (x, y, u, th) => { const on = clamp((th - k) / 0.02); if (on <= 0) return ''; const z = 1.5 + 11 * u; return `<circle cx="${Q(x)}" cy="${Q(y)}" r="${Q(z)}" fill="#ffe6a0" opacity="${on}"/>` + glow(x, y, z * 5, 'am', 0.75 * on, z * 3.4); };
    for (let q = 0; q < 15; q++) { const u = Math.pow((q + 0.5) / 15, 1.9), y = 890 + u * 1000, th = 0.14 + 0.72 * u; if (th > k) av += glow(540, y, 40 + 190 * u, 'am', 0.4, 14 + 90 * u); for (const sd of [-1, 1]) av += luz(540 + sd * (22 + 190 * u), y, u, th) + (q % 2 ? luz(sd < 0 ? lerp(500, -520, Math.pow(u, 0.8)) : lerp(580, 1640, Math.pow(u, 0.8)), y, u * 0.8, th + sd * 0.05) : ''); }
    // carros largados na avenida (faróis esquecidos) e um pisca-alerta
    [[0.1, -0.4], [0.16, 0.3], [0.27, -0.2], [0.36, 0.45], [0.52, -0.35], [0.7, 0.2]].forEach(([u, q], i) => { const x = 540 + q * (22 + 190 * u), y = 890 + u * 1000, z = 0.1 + u * 0.75; av += G(x, y, z, P('M-60,0 V-34 L-40,-40 L-26,-72 H26 L40,-40 L60,-34 V0 Z', ['#5a6488', '#7a3a44', '#8a8c98'][i % 3], 7) + P('M-24,-66 H24 L34,-42 H-34 Z', '#141a30', 0) + (i % 3 === 1 ? `<circle cx="-46" cy="-18" r="10" fill="#ffae3a" opacity="${Math.sin(t * 9) > 0 ? 1 : 0.1}"/><circle cx="46" cy="-18" r="10" fill="#ffae3a" opacity="${Math.sin(t * 9) > 0 ? 1 : 0.1}"/>` : S('M-46,-18 h1 M46,-18 h1', '#ff6a4a', 14))); });
    s += av;
    // focos de incêndio + fumaça
    const fogo = (x, y, q, i) => { let m = ''; for (let j = 0; j < 9; j++) { const ph = (t * 0.07 + j / 9 + i * 0.3) % 1; m += `<circle cx="${Q(x + ph * 150 * q + Math.sin(ph * 7 + i) * 14)}" cy="${Q(y - ph * 420 * q)}" r="${Q((14 + ph * 74) * q)}" fill="${ph < 0.18 ? '#7a4438' : '#39406a'}" opacity="${Q((1 - ph) * 50) / 100}"/>`; }
      const fl = 0.75 + 0.25 * Math.sin(t * 11 + i * 2) * Math.sin(t * 7.3); s += m + glow(x, y, 150 * q, 'fi', 0.9 * fl, 90 * q) + G(x, y + 10 * q, q, P(`M-30,0 Q-36,-34 -14,-${Q(50 + 14 * fl)} Q-10,-30 0,-${Q(74 + 18 * fl)} Q12,-34 20,-${Q(46 + 10 * fl)} Q38,-26 28,0 Z`, '#ff7a22', 3) + P(`M-14,0 Q-14,-22 0,-${Q(38 + 14 * fl)} Q16,-20 12,0 Z`, '#ffe08a', 0)); };
    const FG = { 3: [230, 948, 0.6, 0], 5: [800, 1075, 0.9, 1], 8: [975, 1330, 1.5, 2] };
    let f0 = -1;
    for (const b of AP) { if (b.f !== f0) { f0 = b.f; if (FG[f0]) fogo(...FG[f0]); s += glow(540, b.y - 40 * b.sc, 1100, 'fg', 0.2 + 0.1 * dark, 60 + 60 * b.sc); }
      const dt = b.th - k, on = dt > 0.025 ? 1 : dt < -0.012 ? 0 : (Math.sin(k * 900 + b.ph * 9) > 0 ? 0.9 : 0.15), sw = Q(1.5 + 3.5 * b.sc);
      const col = b.hue > 0.66 ? '#26315e' : b.hue > 0.33 ? '#202a54' : '#2c2f5c';
      s += `<path d="M${Q(b.x)},${Q(b.y + 420 * b.sc)} V${Q(b.y - b.h)} h${Q(b.w)} V${Q(b.y + 420 * b.sc)} Z" fill="${col}" stroke="${INK}" stroke-width="${sw}"/><path d="M${Q(b.x + b.w * 0.74)},${Q(b.y - b.h)} H${Q(b.x + b.w)} V${Q(b.y + 420 * b.sc)} H${Q(b.x + b.w * 0.74)} Z" fill="#0f1530" opacity=".55"/>`;
      s += `<path d="${b.win}" fill="#0d1430"/>`; if (on) s += `<path d="${b.win}" fill="${b.hue > 0.8 ? '#cfeaff' : b.hue > 0.5 ? '#ffe2a0' : '#ffc65e'}" opacity="${on}"/>`;
      if (dark > 0) s += `<path d="M${Q(b.x)},${Q(b.y - b.h + b.h * 0.6)} V${Q(b.y - b.h)} h${Q(b.w)}" fill="none" stroke="#9fb8f0" stroke-width="${Q(1.5 + 3 * b.sc)}" opacity="${Q((1 - on) * dark * 60) / 100}"/>`;
      if (b.red) { const r = on ? (Math.sin(t * 2.6 + b.ph) > 0 ? 1 : 0.1) : 0; s += S(`M${Q(b.x + b.w / 2)},${Q(b.y - b.h)} v${Q(-60 * b.sc)}`, INK, sw) + `<circle cx="${Q(b.x + b.w / 2)}" cy="${Q(b.y - b.h - 62 * b.sc)}" r="${Q(2 + 6 * b.sc)}" fill="#ff4a3a" opacity="${r}"/>` + (r > 0.5 ? glow(b.x + b.w / 2, b.y - b.h - 62 * b.sc, 10 + 44 * b.sc, 'rd', 0.8) : ''); } }
    // mirante em primeiro plano: capim e guarda-corpo
    s += par(c, 1.35, P('M-500,1790 Q200,1730 560,1770 T1600,1740 V2700 H-500 Z', '#0a0d1c', 0) + S([...Array(34)].map((_, i) => { const x = -120 + i * 40, h = 50 + (i * 37) % 70; return `M${x},1790 q${Q(6 + Math.sin(t * 1.2 + i) * 8)},${-h / 2} ${Q(14 + Math.sin(t * 1.2 + i) * 16)},${-h}`; }).join(' '), '#0a0d1c', 7) + S('M-500,1640 H1600 M-500,1700 H1600 M60,1610 V1840 M480,1610 V1840 M900,1610 V1840', '#0d1122', 16) + S('M-500,1633 H1600', '#5a6ea8', 4, 'opacity=".6"'));
    return s;
  }

  // =====================================================================
  const dedo = (x, y, r, w, L, cols, unha) => G(x, y, 1, part(`M${-w / 2},0 A${w / 2},${w / 2} 0 0 1 ${w / 2},0 V${L} H${-w / 2} Z`, cols, { dir: [-0.5, -0.9], rim: '#cfe4ff', rimW: 5 }, r, 10, unha ? `<ellipse cx="0" cy="${-w * 0.12}" rx="${w * 0.26}" ry="${w * 0.3}" fill="#e2b89c" stroke="${cols[1]}" stroke-width="3"/>` : `<path d="M${-w * 0.3},${L * 0.42} q${w * 0.3},10 ${w * 0.6},0" stroke="${cols[1]}" stroke-width="5" fill="none"/>`), r);
  function celular(t, c, o = {}) {
    const bat = o.bat ?? 3, hora = o.hora ?? '03:22', msg = o.msg ?? 1, dead = o.dead ?? 0, off = sstep(0.55, 0.72, dead), semSinal = dead > 0.04;
    const K = CAST.kaua, vib = msg > 0 && msg < 0.75 ? Math.sin(t * 95) * 5 * Math.sin(clamp(msg / 0.75) * Math.PI) : 0, br = Math.sin(t * 1.5) * 5;
    let s = DEFS + R(-900, -900, 2900, 3800, '#0a1322', 0);
    // fundo: joelhos, encosto e mochila na penumbra
    s += par(c, 0.6, P('M-500,-300 H520 V1100 Q520,1180 440,1180 H-500 Z', '#14284a', 7) + S('M-500,-120 H430 Q470,-120 470,-80 V1100', '#24467e', 8) + P('M640,-400 H1700 V1500 H640 Z', '#101a2c', 7) + S('M700,-400 V1500', '#f2b33a', 26, 'opacity=".45"') + P('M760,60 H1120 V640 H760 Z', '#0b1428', 7) + `<circle cx="${880 + ((t * 60) % 300)}" cy="260" r="34" fill="#ffcf7a" opacity=".25"/>`);
    s += par(c, 0.8, P('M-300,1640 Q-120,1220 260,1330 Q470,1400 500,1760 V2800 H-300 Z', '#1c2438', 8) + P('M1420,1640 Q1220,1200 850,1330 Q620,1410 600,1760 V2800 H1420 Z', '#1a2134', 8) + S('M30,1420 q90,60 120,220 M1010,1430 q-80,60 -110,200', '#2b3550', 9));
    s += glow(540, 800, 900, 'bl', 0.32 * (1 - off));
    s += `<g transform="translate(${Q(vib)},${Q(br)}) rotate(${Q(-3 + vib * 0.12)} 540 1100)">`;
    // antebraço, manga e palma atrás do aparelho
    const manga = part('M470,1590 Q700,1510 960,1560 Q1040,1760 1140,2100 V2700 H470 Q520,1900 470,1590 Z', K.top, { dir: [-0.5, -0.9], rim: '#9fd8ff', rimW: 8 }, 0, 26) + S('M500,1640 Q760,1540 986,1600 M508,1690 Q770,1590 1004,1652', K.topIn, 12) + S('M640,1760 q30,120 20,260 M860,1720 q50,110 80,280', K.top[1], 10);
    s += part('M400,1120 Q360,1420 520,1580 Q760,1660 900,1560 Q960,1380 860,1130 Z', K.skin, { dir: [-0.5, -0.9], rim: '#cfe4ff', rimW: 7 }, 0, 24);
    // aparelho
    const x = 268, y = 300, w = 544, h = 960;
    s += part(rect(x - 20, y - 22, w + 40, h + 44, 62), ['#2a2e3a', '#14161e'], { dir: [-0.6, -0.8], rim: '#7f8cb0', rimW: 6 }, 0, 8) + R(x + w + 16, y + 190, 10, 110, '#3a3f4e', 4, 4);
    const Bub = (yy, me, lines, hr, op = 1, sc = 1) => { const bw = Math.max(...lines.map(l => l.length)) * 19.5 + 60, bh = lines.length * 46 + 46, bx = me ? x + w - 26 - bw : x + 26; return `<g opacity="${op}" transform="translate(${bx + (me ? bw : 0)},${yy}) scale(${sc}) translate(${-(me ? bw : 0)},0)">` + `<path d="${rect(0, 0, bw, bh, 26)}" fill="${me ? '#1f5f8a' : '#e9edf4'}"/>` + (me ? `<path d="M${bw - 30},${bh - 4} L${bw + 14},${bh + 14} L${bw - 4},${bh - 40} Z" fill="#1f5f8a"/>` : `<path d="M30,${bh - 4} L-14,${bh + 14} L4,${bh - 40} Z" fill="#e9edf4"/>`) + lines.map((l, i) => `<text x="26" y="${48 + i * 46}" font-family="M9" font-size="34" fill="${me ? '#f4fbff' : '#141a28'}">${l}</text>`).join('') + `<text x="${bw - 20}" y="${bh - 12}" text-anchor="end" font-family="M9" font-size="19" fill="${me ? '#a9d2ee' : '#7a8498'}">${hr}</text></g>`; };
    let tela = R(x, y, w, h, '#0f1a30', 0) + S([...Array(9)].map((_, i) => `M${x + 20 + (i % 3) * 190},${y + 260 + Math.floor(i / 3) * 230} q30,-40 60,0 t60,0`).join(' '), '#182747', 6);
    // conversa
    const up = sstep(0, 0.35, msg) * 236;
    tela += clip(`M${x},${y + 178} H${x + w} V${y + h - 104} H${x} Z`, `<g transform="translate(0,${Q(-up)})">` + `<g transform="translate(${x + w / 2},${y + 214})"><rect x="-74" y="-24" width="148" height="38" rx="19" fill="#22365e"/>${T(0, 4, 'HOJE', 22, '#a9bfe6', 'letter-spacing="3"')}</g>` + Bub(y + 250, false, ['chegou do serviço?'], '00:41') + Bub(y + 362, true, ['no último ônibus, mãe', 'tô bem. e a senhora?'], '01:58') + Bub(y + 524, false, ['tem gente parada', 'aqui na rua'], '02:36') + Bub(y + 686, true, ['mãe???'], '02:37')
      + (msg > 0.12 ? Bub(y + 800, false, ['filho, tranca a porta.', 'te amo'], '02:51', clamp((msg - 0.12) / 0.12), 0.7 + 0.3 * Math.min(1.06, easeOut((msg - 0.12) / 0.3) * 1.06)) : '') + '</g>');
    // cabeçalho
    tela += R(x, y, w, 178, '#1a2c50', 0) + S(`M${x},${y + 178} H${x + w}`, '#0b1426', 4) + `<circle cx="${x + 104}" cy="${y + 118}" r="42" fill="#d98a6a"/>` + clip(`M${x + 62},${y + 118} a42,42 0 1 0 84,0 a42,42 0 1 0 -84,0 Z`, `<path d="M${x + 60},${y + 170} q44,-50 88,0 Z" fill="#8a3a5a"/><circle cx="${x + 104}" cy="${y + 112}" r="19" fill="${K.skin[0]}"/><path d="M${x + 82},${y + 116} q-4,-34 22,-34 q26,0 22,34 q-8,-18 -22,-18 q-14,0 -22,18 Z" fill="#2a1a16"/>`) + S(`M${x + 44},${y + 104} l-14,14 l14,14`, '#dfe8ff', 6) + `<text x="${x + 164}" y="${y + 114}" font-family="M9" font-size="42" fill="#fff">Mãe</text><text x="${x + 164}" y="${y + 150}" font-family="M9" font-size="22" fill="#9fb4dc">${semSinal ? 'aguardando rede…' : 'visto por último 02:51'}</text>`;
    // barra de status
    tela += `<text x="${x + 34}" y="${y + 50}" font-family="M9" font-size="32" fill="#fff">${hora}</text>`;
    const bx = x + w - 92, pisca = Math.sin(t * 6) > -0.2 ? 1 : 0.35;
    tela += `<text x="${bx - 14}" y="${y + 50}" text-anchor="end" font-family="M9" font-size="32" fill="#ff5a4a" opacity="${pisca}">${bat}%</text>` + `<rect x="${bx}" y="${y + 24}" width="54" height="30" rx="7" fill="none" stroke="#ff5a4a" stroke-width="4"/><rect x="${bx + 56}" y="${y + 32}" width="6" height="14" rx="2" fill="#ff5a4a"/><rect x="${bx + 6}" y="${y + 30}" width="${Q(Math.max(4, 42 * bat / 100))}" height="18" rx="2" fill="#ff5a4a" opacity="${pisca}"/>`;
    tela += [0, 1, 2, 3].map(i => `<rect x="${x + 304 + i * 13}" y="${y + 46 - i * 8}" width="9" height="${8 + i * 8}" rx="2" fill="${!semSinal && i < 1 ? '#fff' : '#48608e'}"/>`).join('') + (semSinal ? S(`M${x + 300},${y + 20} L${x + 356},${y + 56}`, '#ff5a4a', 6) : '');
    // campo de texto
    tela += R(x, y + h - 104, w, 104, '#1a2c50', 0) + `<rect x="${x + 24}" y="${y + h - 84}" width="${w - 128}" height="60" rx="30" fill="#0f1a30"/><text x="${x + 54}" y="${y + h - 44}" font-family="M9" font-size="26" fill="#6f86b4">mensagem${Math.sin(t * 6) > 0 ? '|' : ''}</text><circle cx="${x + w - 56}" cy="${y + h - 54}" r="30" fill="#3a8ac0"/><path d="M${x + w - 68},${y + h - 70} l28,16 l-28,16 l6,-16 Z" fill="#fff"/>`;
    if (semSinal && off < 1) { const a = easeOut((dead - 0.04) / 0.12); tela += `<g transform="translate(${x + w / 2},${Q(y + 236 - (1 - a) * 60)})" opacity="${a}"><rect x="-216" y="-44" width="432" height="86" rx="20" fill="#b3261e"/>${T(0, 12, 'SEM REDE', 44, '#fff', 'letter-spacing="4"')}</g>`; }
    if (off > 0) { tela += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#04060b" opacity="${off}"/>`;
      // reflexo do Kauã no vidro preto
      if (off > 0.4) tela += `<g opacity="${(off - 0.4) * 0.42}">${drawChar({ who: 'kaua', pose: { ...POSES.idle, head: 5 }, face: { brow: 'worry', look: [0, 0.6], blink: blinkAt(t) }, light: { dir: [-0.6, -0.8], rim: '#6f8ac0', rimW: 6 }, x: 540, y: 1300, scale: 1.25, legs: false, t })}</g>`; }
    s += clip(rect(x, y, w, h, 44), tela + P(`M${x},${y} H${x + 300} L${x + 40},${y + 620} H${x} Z`, '#fff', 0, 'opacity=".05"')) + S(`M${x + w - 130},${y + 2} l-26,64 l34,40 l-30,60 M${x + w - 122},${y + 106} l70,28`, '#c9d6f0', 2.5, 'opacity=".45"');
    s += `<path d="${rect(x, y, w, h, 44)}" fill="none" stroke="${INK}" stroke-width="6"/>`;
    // dedos por cima da borda + polegar
    s += [[212, 1000], [206, 1082], [212, 1164], [226, 1244]].map(([dx, dy], i) => G(dx, dy, 1, part('M36,-38 H76 Q112,-36 112,0 Q112,36 76,38 H36 Q-8,36 -8,0 Q-8,-36 36,-38 Z', K.skin, { dir: [0.6, -0.8], rim: '#cfe4ff', rimW: 6 }, 0, 12, `<path d="M84,-20 Q104,-18 104,0 Q104,18 84,20 Q72,0 84,-20 Z" fill="#d9a88c" stroke="${K.skin[1]}" stroke-width="3"/><path d="M26,-18 q-8,16 0,34 M40,-20 q-6,18 0,38" stroke="${K.skin[1]}" stroke-width="4" fill="none"/>`), 7 - i * 4)).join('');
    s += part('M640,1640 Q720,1500 760,1400 Q800,1320 790,1240 Q776,1180 772,1130 Q770,1078 806,1066 Q846,1058 866,1110 Q920,1210 940,1330 Q950,1480 900,1640 Z', K.skin, { dir: [-0.8, -0.6], rim: '#cfe4ff', rimW: 8 }, 0, 20, `<path d="M786,1100 Q802,1070 832,1084 Q850,1112 846,1134 Q818,1152 794,1136 Z" fill="#d9a88c" stroke="${K.skin[1]}" stroke-width="4"/><path d="M826,1236 q28,-10 48,0 M834,1256 q24,-8 44,2" stroke="${K.skin[1]}" stroke-width="5" fill="none"/>`);
    s += manga;
    s += `</g>` + dustQ(t, [[0, 200], [1080, 200], [1080, 1500], [0, 1500]], 22, 6, '#cfe0ff');
    return s;
  }

  // =====================================================================
  const RT = (() => { const p = [[268, 452], [300, 540], [296, 612], [340, 684], [410, 716], [452, 782], [522, 806], [572, 872], [640, 896], [690, 956], [748, 984], [790, 1046]], out = [];
    for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let q = 0; q < 8; q++) { const u = q / 8, f = j => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u); out.push([f(0), f(1)]); } } out.push(p[p.length - 1]); return out; })();
  const rotaEm = k => { const f = clamp(k) * (RT.length - 1), i = Math.min(RT.length - 2, Math.floor(f)); return [lerp(RT[i][0], RT[i + 1][0], f - i), lerp(RT[i][1], RT[i + 1][1], f - i)]; };
  function mapa(t, c, o = {}) {
    const k = o.k ?? 1, kr = clamp(k / 0.86), kc = clamp((k - 0.88) / 0.1), B = CAST.bento; let s = DEFS;
    s += R(-900, -900, 2900, 3800, '#0b0f18', 0);
    s += par(c, 0.5, P('M-400,-500 H1500 V300 Q540,190 -400,300 Z', '#131c3c', 6) + glow(200, 120, 160, 'am', 0.35) + glow(880, 60, 120, 'am', 0.25));
    s += par(c, 0.85, P('M-500,290 Q540,170 1600,290 V1500 H-500 Z', '#1d222e', 8) + S('M-500,310 Q540,192 1600,310', '#4a5670', 7) + [[180, 320], [900, 320]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="92" fill="#0c0f16" stroke="${INK}" stroke-width="9"/><circle cx="${x}" cy="${y}" r="78" fill="none" stroke="#3a7f74" stroke-width="5" stroke-dasharray="5 14"/>` + S(`M${x},${y} l${x < 500 ? -44 : 30},${x < 500 ? 30 : -46}`, '#ff8a3a', 7)).join('') + glow(180, 320, 160, 'gr', 0.22) + glow(900, 320, 160, 'gr', 0.22));
    // volante
    s += `<g transform="translate(540,1010)"><circle r="590" fill="none" stroke="${INK}" stroke-width="92"/><circle r="590" fill="none" stroke="#23262f" stroke-width="76"/><path d="M-560,-180 A588,588 0 0 1 560,-180" fill="none" stroke="#4c5468" stroke-width="10"/><path d="M-430,406 A590,590 0 0 0 430,406" fill="none" stroke="#3b4152" stroke-width="10"/>${P('M-90,120 L-70,560 H70 L90,120 Z', '#23262f', 8)}${obj('M-190,150 Q0,60 190,150 L150,420 Q0,480 -150,420 Z', '#2c303b', '#191b22', 10)}<circle cy="330" r="52" fill="#3a4050" stroke="${INK}" stroke-width="7"/>${T(0, 344, '1040', 34, '#8fa0c0')}</g>`;
    s += R(-900, 1660, 2900, 1200, '#0e1119', 0, 0, 'opacity=".55"');
    // ---- papel
    const br = Math.sin(t * 1.3) * 3; s += `<g transform="translate(0,${Q(br)}) rotate(-3 540 760)">`;
    const PP = 'M46,336 L300,322 L540,338 L784,322 L1034,336 L1026,560 L1038,786 L1028,1010 L1036,1226 L786,1214 L540,1230 L296,1214 L44,1228 L54,1008 L42,784 L56,560 Z';
    s += `<path d="${PP}" fill="#000" opacity=".45" transform="translate(16,26)"/>`;
    let m = R(20, 300, 1040, 960, '#ead9b0', 0);
    // relevo: manchas e hachuras das serras
    m += P('M40,820 Q180,700 330,760 Q420,860 360,980 Q240,1100 40,1040 Z M560,330 Q760,420 900,360 L1040,420 V700 Q900,640 800,700 Q640,640 600,520 Z', '#cfc890', 0) + P('M470,900 Q560,1000 700,1090 Q860,1180 1040,1120 V1240 H420 Q400,1040 470,900 Z', '#c0c48c', 0) + P('M330,560 Q420,520 520,600 Q600,700 560,760 Q460,740 400,680 Z', '#d6bf88', 0);
    const serra = (x, y, n, dx, dy) => [...Array(n)].map((_, i) => `M${x + i * dx},${y + i * dy} l16,-28 l18,28 M${x + i * dx + 16},${y + i * dy - 28} l4,22`).join(' ');
    m += S(serra(120, 640, 5, 42, 18) + serra(180, 860, 6, 40, 26) + serra(880, 480, 4, 38, 30) + serra(560, 1090, 6, 46, 14) + serra(840, 880, 4, 44, -8), '#8a7448', 4);
    m += S('M40,480 q90,-30 160,20 M60,520 q90,-30 150,26 M600,380 q120,60 240,10 M640,420 q110,50 210,20 M470,960 q70,90 190,140', '#b9a670', 3);
    // rios
    m += S('M520,320 Q500,420 540,500 Q600,600 560,700 Q540,780 600,840 Q600,960 520,1040 Q470,1120 500,1240', '#5f9ab8', 11) + S('M1040,760 Q900,760 860,820 Q800,860 740,850 Q660,820 600,840 M560,700 Q440,690 380,620', '#5f9ab8', 7) + `<text font-family="M9" font-size="21" fill="#3f7a98" letter-spacing="3" transform="translate(576,560) rotate(74)">RIO DAS VELHAS</text>`;
    // estradas
    const road = (d, w = 12) => S(d, '#7a4a34', w + 5) + S(d, '#f0b45a', w);
    m += road('M268,452 Q180,540 150,700 Q120,900 170,1240') + road('M268,452 Q240,380 250,300') + road('M268,452 Q440,400 640,440 Q860,480 1060,430') + road('M790,1046 Q900,1060 960,980 Q1000,920 1060,900', 8) + S('M410,716 Q300,800 220,900 M640,896 Q700,800 820,760 Q900,740 960,640 M522,806 Q430,900 400,1010 Q380,1120 420,1240', '#a8744a', 5);
    m += road('M' + RT.map(p => p.map(Q).join(',')).join(' L'));
    const br_ = (x, y, a, b) => G(x, y, 1, P('M-40,-32 H40 V6 Q38,28 0,40 Q-38,28 -40,6 Z', '#fff', 4) + R(-40, -32, 80, 22, '#2a4a7a', 3) + T(0, -14, a, 18, '#fff') + T(0, 20, b, 28, '#1a1a1a'));
    m += br_(136, 700, 'BR', '040') + br_(850, 396, 'BR', '381') + br_(470, 668, 'BR', '356');
    const cid = (x, y, n, sz, dx, dy, an = 'start') => `<circle cx="${x}" cy="${y}" r="${sz * 0.3}" fill="#fff" stroke="#2a1a14" stroke-width="5"/><text x="${x + dx}" y="${y + dy}" text-anchor="${an}" font-family="M9" font-size="${sz}" fill="#2a1a14" stroke="#ead9b0" stroke-width="7" paint-order="stroke">${n}</text>`;
    m += P('M206,430 L250,396 L316,404 L338,452 L306,500 L244,506 L210,478 Z', '#d08a6a', 4) + S('M220,440 L326,470 M244,410 L280,500 M300,404 L268,502 M212,474 L330,440', '#8a4a34', 3);
    m += cid(268, 452, 'BELO HORIZONTE', 42, 60, -34) + cid(340, 684, 'Nova Lima', 26, -22, 6, 'end') + cid(572, 872, 'Itabirito', 28, 26, -14) + cid(690, 956, 'Cachoeira do Campo', 24, -18, 40, 'end') + cid(790, 1046, 'OURO PRETO', 42, -330, 66, 'start') + cid(930, 1010, 'Mariana', 24, -10, -20, 'middle') + cid(700, 454, 'Sabará', 24, 0, 40, 'middle');
    // casinha
    m += G(836, 1002, 1, P('M-26,0 V-26 L0,-50 L26,-26 V0 Z', '#fff4dc', 4) + P('M-32,-24 L0,-54 L32,-24 Z', '#b3442e', 4) + R(-8, -20, 16, 20, '#3a6aa0', 3)) ;
    // rosa dos ventos, escala, título
    m += G(930, 610, 1, `<circle r="52" fill="none" stroke="#8a6a3a" stroke-width="4"/>` + P('M0,-66 L12,0 L0,66 L-12,0 Z', '#b3442e', 3) + P('M-66,0 L0,-12 L66,0 L0,12 Z', '#ead9b0', 3) + T(0, -74, 'N', 28, '#5a3a24')) + G(90, 1160, 1, S('M0,0 H170 M0,-10 V10 M85,-10 V10 M170,-10 V10', '#5a3a24', 5) + T(85, -20, '20 KM', 22, '#5a3a24')) + `<text x="90" y="380" font-family="M9" font-size="24" fill="#8a5a3a" letter-spacing="4">MAPA RODOVIÁRIO</text>`;
    // mancha de café, desgaste
    m += `<g fill="none" stroke="#8a5a2a"><circle cx="170" cy="1010" r="88" stroke-width="13" opacity=".34"/><circle cx="174" cy="1014" r="80" stroke-width="4" opacity=".4"/></g><ellipse cx="170" cy="1010" rx="84" ry="84" fill="#8a5a2a" opacity=".1"/><circle cx="286" cy="1104" r="10" fill="#8a5a2a" opacity=".35"/><circle cx="312" cy="1080" r="5" fill="#8a5a2a" opacity=".35"/>`;
    // vincos com luz e sombra
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) m += R(46 + i * 246, 330 + j * 225, 246, 225, '#5a4a2a', 0, 0, 'opacity=".11"');
    m += S('M300,322 V1216 M540,338 V1230 M784,322 V1214 M46,560 H1030 M44,786 H1038 M46,1010 H1034', '#8a7650', 4, 'opacity=".75"') + S('M305,322 V1216 M545,338 V1230 M789,322 V1214 M46,565 H1030 M44,791 H1038 M46,1015 H1034', '#fff6da', 4, 'opacity=".7"') + [[300, 560], [540, 786], [784, 1010]].map(([x, y]) => P(`M${x - 8},${y} l8,-9 l9,9 l-9,8 Z`, '#4a3a24', 0)).join('');
    m += S('M900,770 l40,-20 l20,18 M420,1130 l30,20 l-8,30', '#b39c68', 4);
    // rota à caneta
    if (kr > 0) { const n = Math.ceil(kr * (RT.length - 1)), pts = RT.slice(0, n).concat([rotaEm(kr)]); const d = 'M' + pts.map(p => p.map(Q).join(',')).join(' L'); m += S(d, '#7a0f16', 15) + S(d, '#e0242e', 10); }
    m += `<circle cx="268" cy="452" r="22" fill="none" stroke="#e0242e" stroke-width="8"/>`;
    if (kc > 0) m += `<ellipse cx="822" cy="1008" rx="88" ry="76" fill="none" stroke="#e0242e" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="${Q(kc * 104)} 300" transform="rotate(-100 822 1008)"/>`;
    s += clip(PP, m + glow(540, 760, 700, 'am', 0.12) + `<path d="${PP}" fill="none" stroke="#b39c68" stroke-width="16" opacity=".6"/>`) + `<path d="${PP}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
    // ---- mão do Bento com a caneta
    if (o.hand !== false) { let [hx, hy] = rotaEm(kr); if (kc > 0) { const a = -100 / 57.3 + kc * 6.5; const ex = Math.cos(a - (-100 / 57.3)) * 88, ey = Math.sin(a - (-100 / 57.3)) * 76, c0 = Math.cos(-100 / 57.3), s0 = Math.sin(-100 / 57.3); const mk = sstep(0, 0.12, kc); hx = lerp(hx, 822 + ex * c0 - ey * s0, mk); hy = lerp(hy, 1008 + ex * s0 + ey * c0, mk); }
      { const sai = sstep(0.975, 1, k); hx += sai * 110; hy += sai * 130; }
      const L = { dir: [-0.5, -0.9], rim: '#ffe0a8', rimW: 6 }, wob = Math.sin(t * 9) * (k > 0 && k < 1 ? 1.5 : 0.4);
      const F = (d, sh = 10, ex = '') => part(d, B.skin, L, 0, sh, ex);
      s += `<g transform="translate(${Q(hx)},${Q(hy)}) rotate(${Q(wob + 6)}) scale(.86)">` + `<path d="M30,60 Q160,40 330,190 L700,560 L560,760 L120,240 Z" fill="#000" opacity=".28"/>`
        + part('M250,150 Q330,90 400,150 L1400,1160 L1100,1390 L210,330 Q190,220 250,150 Z', B.jacket, L, 0, 22, `<path d="M236,300 L400,140 M262,336 L432,170" stroke="${B.jacket[1]}" stroke-width="12"/><circle cx="300" cy="300" r="13" fill="#d9c27a" stroke="${INK}" stroke-width="5"/>`)
        + F('M96,20 Q180,-30 270,60 Q360,150 330,230 Q290,310 220,300 Q130,270 90,190 Q60,90 96,20 Z', 18, `<path d="M250,110 q40,40 40,90" stroke="${B.skin[1]}" stroke-width="6" fill="none"/>`)
        + F('M60,170 Q50,140 84,128 Q140,120 190,170 Q210,210 176,226 Q110,232 60,170 Z') + F('M44,126 Q36,92 74,84 Q140,80 188,130 Q206,168 170,180 Q96,184 44,126 Z')
        + part('M0,0 L14,-34 L196,-250 Q216,-262 230,-244 Q240,-230 228,-214 L36,-14 Z', ['#2a4a9a', '#182c60'], L, 0, 6) + P('M0,0 L14,-34 L36,-14 Z', '#d8c8a0', 5) + P('M0,0 l6,-14 l10,8 Z', '#e0242e', 0)
        + F('M34,72 Q20,44 48,30 Q84,16 120,20 Q180,30 196,80 Q190,120 150,122 Q90,120 34,72 Z') + F('M28,-20 Q24,-52 56,-58 Q90,-58 140,-18 Q190,20 190,62 Q170,92 130,66 Q70,26 28,-20 Z', 10, `<path d="M32,-28 Q36,-50 58,-48 Q66,-36 56,-22 Q42,-14 32,-28 Z" fill="#e8b896" stroke="${B.skin[1]}" stroke-width="3"/><path d="M108,-24 q-14,12 -14,26 M122,-12 q-14,12 -14,26" stroke="${B.skin[1]}" stroke-width="4" fill="none"/>`) + `</g>`; }
    s += `</g>` + glow(560, 560, 760, 'am', 0.1) + dustQ(t, [[100, 200], [980, 200], [980, 1200], [100, 1200]], 18, 12, '#ffeccb');
    return s;
  }

  // =====================================================================
  function quarto(t, c, o = {}) {
    const lamp = o.lamp ?? 1, fl = lamp * (0.94 + 0.06 * Math.sin(t * 3.1) * Math.sin(t * 1.7)), resp = Math.sin(t * 1.5), J = who('julia', 'nina'), J2 = CAST.julia ? null : { hair: ['#3b2418', '#1e110a'] };
    let s = DEFS + R(-900, -900, 2900, 2400, '#c98a5a', 0) + R(-900, -900, 2900, 1100, '#8a5636', 0, 0, 'opacity=".35"');
    // forro de madeira e viga
    s += P('M-900,-900 H2000 V190 H-900 Z', '#5a3626', 6) + S([...Array(18)].map((_, i) => `M${-800 + i * 160},-900 L${-300 + i * 100},190`).join(' '), '#3f2418', 6) + P('M-900,180 H2000 V236 H-900 Z', '#6e4430', 6) + S('M-900,196 H2000', '#9a6844', 5);
    // parede caiada: manchas, barrado azul
    s += S('M60,300 q40,-14 80,4 M430,268 q30,14 70,0 M980,900 q30,-16 60,0 M20,850 q30,14 60,2', '#dba878', 6) + P('M940,250 l40,26 l-14,40 l-50,-10 Z', '#b8764a', 0);
    s += P('M-900,1130 H2000 V1330 H-900 Z', '#3f6a8a', 6) + S('M-900,1146 H2000', '#7aa6c0', 6) + P('M-900,1330 H2000 V1366 H-900 Z', '#5a3626', 5);
    // ---- janela colonial aberta: casario, ladeira, igreja, lua
    const jx = 520, jy = 320, jw = 420, jh = 560;
    let v = R(jx, jy, jw, jh, 'url(#gSky)', 0) + [...Array(18)].map((_, i) => { const r = rng(i * 7 + 90); r(); return `<circle cx="${Q(jx + r() * jw)}" cy="${Q(jy + r() * 260)}" r="${Q(1.5 + r() * 2)}" fill="#fff" opacity="${Q((0.5 + 0.5 * Math.sin(t * 1.5 + i)) * 10) / 10}"/>`; }).join('') + moon(620, 410, 34);
    v += P('M500,690 Q560,600 640,630 Q720,560 800,610 Q880,580 960,640 V900 H500 Z', '#1e2a58', 4) + P('M890,600 l10,-34 l24,-8 l8,42 Z', '#1e2a58', 4); // Itacolomi
    // igreja barroca com duas torres
    v += G(792, 690, 1, glow(0, -60, 200, 'am', 0.4) + obj('M-62,0 V-104 H62 V0 Z', '#f0e4cc', '#b8a68e', 8) + P('M-66,-104 Q-40,-108 -34,-134 Q0,-172 34,-134 Q40,-108 66,-104 Z', '#f0e4cc', 5) + S('M0,-160 V-196 M-10,-184 H10', INK, 5) + [-1, 1].map(q => obj(rect(q * 82 - 22, -168, 44, 168), '#f4ead4', '#b8a68e', 6) + P(`M${q * 82 - 28},-168 Q${q * 82 - 24},-200 ${q * 82},-218 Q${q * 82 + 24},-200 ${q * 82 + 28},-168 Z`, '#8a4a34', 5) + S(`M${q * 82},-218 v-22 M${q * 82 - 7},-232 h14`, INK, 4) + P(`M${q * 82 - 9},-116 v-20 q9,-14 18,0 v20 Z`, '#3a2a3a', 3)).join('') + P('M-18,0 V-44 Q0,-64 18,-44 V0 Z', '#3a6a8a', 5) + `<circle cy="-92" r="13" fill="#ffd36b" stroke="${INK}" stroke-width="4"/>` + S('M-62,-70 H62 M-40,0 V-100 M40,0 V-100', '#c98a4a', 4));
    // casario descendo a ladeira
    v += P('M700,900 Q690,800 760,700 L820,700 Q800,800 900,900 Z', '#5a5470', 5) + S('M712,860 h150 M716,820 h100 M730,780 h72 M744,745 h58', '#7a7490', 4);
    const casa = (x, y, w, h, col, por, lit) => obj(rect(x, y - h, w, h), col[0], col[1], 6) + P(`M${x - 10},${y - h} L${x + 8},${y - h - 32} H${x + w - 8} L${x + w + 10},${y - h} Z`, '#a04f34', 5) + S(`M${x + 14},${y - h - 26} l-10,22 M${x + w * 0.36},${y - h - 28} l-4,24 M${x + w * 0.64},${y - h - 28} l4,24`, '#6e3222', 4) + [0.12, 0.42, 0.72].map((u, i) => P(`M${x + w * u},${y - h * 0.4} v${-h * 0.26} q${w * 0.09},${-h * 0.12} ${w * 0.18},0 v${h * 0.26} Z`, i === lit ? '#ffd36b' : '#26203a', 4) + S(`M${x + w * u - 3},${y - h * 0.4} h${w * 0.18 + 6}`, por, 6)).join('');
    v += casa(520, 760, 120, 92, ['#e8dcc4', '#a89a86'], '#3a6a9a', 1) + casa(860, 770, 120, 96, ['#e4c890', '#a88a5a'], '#2f7a5a', -1) + casa(610, 832, 116, 100, ['#dce4e4', '#98a2ac'], '#a03a3a', 2) + casa(500, 900, 150, 110, ['#e4b48a', '#a87a58'], '#3a6a9a', 0) + casa(850, 900, 130, 116, ['#e8dcc4', '#a89a86'], '#c98a2a', 1);
    v += R(jx, jy, jw, jh, '#1a2a66', 0, 0, 'opacity=".26"') + glow(700 + Math.sin(t * 0.3) * 30, 770, 260, 'fg', 0.35, 46);
    s += clip(rect(jx, jy, jw, jh), v);
    // esquadria, caixilho levantado, folhas de madeira
    s += `<path d="M${jx - 34},${jy - 34} H${jx + jw + 34} V${jy + jh + 20} H${jx - 34} Z M${jx},${jy} V${jy + jh} H${jx + jw} V${jy} Z" fill-rule="evenodd" fill="#2f6a92" stroke="${INK}" stroke-width="7"/>` + S(`M${jx - 24},${jy - 24} H${jx + jw + 24}`, '#6fa8c8', 6) + S(`M${jx + jw / 2},${jy} V${jy + 220} M${jx},${jy + 110} H${jx + jw} M${jx + jw * 0.25},${jy} V${jy + 220} M${jx + jw * 0.75},${jy} V${jy + 220}`, '#e8dcc4', 9) + S(`M${jx},${jy + 222} H${jx + jw}`, INK, 20) + S(`M${jx},${jy + 222} H${jx + jw}`, '#e8dcc4', 12) + P(`M${jx - 50},${jy + jh + 14} H${jx + jw + 50} V${jy + jh + 46} H${jx - 50} Z`, '#6e4430', 6);
    for (const [q, x0] of [[-1, jx - 34], [1, jx + jw + 34]]) s += P(`M${x0},${jy - 30} L${x0 + q * 92},${jy - 60} V${jy + jh + 44} L${x0},${jy + jh + 16} Z`, '#2a5f86', 7) + S(`M${x0 + q * 18},${jy + 10} L${x0 + q * 74},${jy - 8} V${jy + 240} L${x0 + q * 18},${jy + 240} Z M${x0 + q * 18},${jy + 290} L${x0 + q * 74},${jy + 292} V${jy + jh + 14} L${x0 + q * 18},${jy + jh - 8} Z`, '#1a4262', 6);
    // vaso no parapeito, cortininha
    s += G(890, 880, 1, P('M-30,-50 H30 L22,0 H-22 Z', '#b3522e', 5) + S('M-6,-52 q-20,-34 -34,-40 M0,-52 q0,-44 6,-60 M6,-52 q16,-30 34,-34', '#2f6a4a', 7) + `<circle cx="-40" cy="-94" r="11" fill="#e04a5a" stroke="${INK}" stroke-width="3"/><circle cx="6" cy="-114" r="12" fill="#e04a5a" stroke="${INK}" stroke-width="3"/><circle cx="40" cy="-88" r="10" fill="#f08a9a" stroke="${INK}" stroke-width="3"/>`);
    const cw = Math.sin(t * 0.9) * 10; s += S('M470,282 H990', '#c9a24a', 9) + P(`M476,286 H606 Q${590 + cw},460 ${520 + cw},600 Q${500 + cw},720 ${486 + cw * 1.5},760 L472,740 Z`, '#f4e6c8', 6, 'opacity=".95"') + S(`M510,290 Q${520 + cw},460 ${492 + cw},640 M556,290 Q${552 + cw},440 ${512 + cw},590`, '#cbb48c', 5) + P(`M984,286 H862 Q${884 + cw},450 ${944 + cw},580 Q${962 + cw},700 ${974 + cw},750 L990,740 Z`, '#f4e6c8', 6, 'opacity=".95"') + S(`M950,290 Q${940 + cw},440 ${966 + cw},620`, '#cbb48c', 5);
    // ---- desenhos na parede
    const folha = (x, y, r, w, h, inner) => G(x, y, 1, `<path d="M${-w / 2 + 6},${-h / 2 + 8} h${w} v${h} h${-w} Z" fill="#000" opacity=".2"/>` + R(-w / 2, -h / 2, w, h, '#fbf4e2', 5) + inner + `<rect x="-24" y="${-h / 2 - 12}" width="48" height="22" fill="#f0d878" opacity=".85" transform="rotate(-4)"/>`, r);
    s += folha(262, 560, -4, 330, 240, S('M-150,84 H150', '#5a5a5a', 7) + S('M-128,-20 Q-130,-34 -116,-34 H72 Q88,-34 90,-18 L96,52 H-128 Z', '#2f6fd0', 9) + S('M-120,20 H90 M-120,28 H92', '#f2b33a', 6) + S('M-108,-18 h34 v26 h-34 Z M-60,-18 h34 v26 h-34 Z M-12,-18 h34 v26 h-34 Z M44,-18 h36 v62 h-36 Z', '#3a3a5a', 6) + `<circle cx="-84" cy="60" r="18" fill="none" stroke="#2a2a2a" stroke-width="8"/><circle cx="46" cy="60" r="18" fill="none" stroke="#2a2a2a" stroke-width="8"/>` + `<text x="-40" y="50" font-family="M9" font-size="24" fill="#c0303a">1040</text>` + S('M122,14 v38 M122,24 l-16,12 M122,24 l14,12 M122,52 l-10,28 M122,52 l10,28', '#c0303a', 6) + `<circle cx="122" cy="0" r="13" fill="#f0b48c" stroke="#2a1d17" stroke-width="5"/>` + S('M110,-8 q12,-14 24,0', '#2a4a7a', 7) + `<circle cx="-120" cy="-78" r="20" fill="#ffc83a"/>` + S('M-120,-108 v-6 M-92,-78 h8 M-100,-98 l6,-6', '#ffc83a', 6) + `<text x="26" y="-66" text-anchor="middle" font-family="M9" font-size="34" fill="#c0303a" transform="rotate(-3)">PAPAI</text>`);
    s += folha(110, 806, 5, 170, 200, S('M-50,60 V0 L0,-42 L50,0 V60 Z M-12,60 V24 H14 V60', '#a03a3a', 7) + S('M-70,64 H70', '#3a8a4a', 9) + `<circle cx="44" cy="-62" r="15" fill="#e8e0b0" stroke="#8a8a5a" stroke-width="4"/>` + S('M-60,-60 q14,-14 26,0 q14,-14 26,0', '#4a8ac0', 6)) + folha(346, 806, -6, 190, 190, S('M-50,70 v-44 M-50,30 l-18,16 M-50,30 l18,14 M44,70 v-30 M44,46 l-14,-8 M44,46 l14,12 M-34,44 L30,40', '#3a3a5a', 6) + `<circle cx="-50" cy="8" r="18" fill="#f0b48c" stroke="#2a1d17" stroke-width="5"/><circle cx="44" cy="22" r="15" fill="#f0b48c" stroke="#2a1d17" stroke-width="5"/>` + P('M0,-20 C-30,-52 -52,-10 0,16 C52,-10 30,-52 0,-20 Z', '#e04a5a', 0, 'transform="translate(0,-34) scale(.8)"'));
    s += glow(960, 1010, 700, 'am', 0.6 * fl);
    // ---- chão
    s += P('M-900,1366 H2000 V3000 H-900 Z', '#7a4a30', 0) + S([...Array(16)].map((_, i) => `M${540 + (i - 7.5) * 120},1366 L${540 + (i - 7.5) * 330},3000`).join(' '), '#54301e', 6) + S('M300,1440 h90 M760,1500 h140 M-20,1700 h180 M600,1840 h160', '#54301e', 5);
    s += `<ellipse cx="560" cy="1700" rx="470" ry="120" fill="#a03a3a" stroke="${INK}" stroke-width="7"/><ellipse cx="560" cy="1700" rx="380" ry="92" fill="#e0b060" stroke="#7a2a2a" stroke-width="6"/><ellipse cx="560" cy="1700" rx="270" ry="62" fill="#3f6a8a" stroke="#7a2a2a" stroke-width="6"/><ellipse cx="560" cy="1700" rx="140" ry="32" fill="#e8dcc4" stroke="#7a2a2a" stroke-width="5"/>`;
    // luar da janela no chão / na cama
    s += `<path d="M520,560 L940,560 L640,1500 L60,1500 Z" fill="url(#cv_bl)" opacity=".2"/>`;
    // ---- cama: cabeceira torneada, colchão, travesseiro, Júlia, colcha
    s += `<ellipse cx="430" cy="1560" rx="520" ry="30" fill="#000" opacity=".35"/>`;
    s += obj('M-20,840 Q60,770 140,840 V1540 H-20 Z', '#8a5230', '#59301c', 14) + obj('M-46,800 Q-46,770 -16,770 Q12,770 12,800 L4,1560 H-38 Z M116,800 Q116,770 146,770 Q174,770 174,800 L166,1560 H124 Z', '#9a6038', '#64381f', 8) + `<circle cx="-17" cy="752" r="26" fill="#a86a40" stroke="${INK}" stroke-width="6"/><circle cx="145" cy="752" r="26" fill="#a86a40" stroke="${INK}" stroke-width="6"/>` + S('M30,870 q34,-40 68,0 M30,920 h68', '#59301c', 7);
    // terço na cabeceira
    const tw = Math.sin(t * 0.8) * 3; s += `<g transform="rotate(${Q(tw)} 146 790)"><path d="M146,786 Q196,860 164,930 Q150,950 136,930 Q104,860 146,786" fill="none" stroke="#f0e8d8" stroke-width="8" stroke-dasharray="1 13" stroke-linecap="round"/><path d="M150,944 V990 M136,960 H164" stroke="#d9b24a" stroke-width="7" stroke-linecap="round"/></g>`;
    s += obj('M120,1130 H860 V1250 H120 Z', '#f4ecdc', '#c4b49a', 10) + obj('M130,1240 H870 V1400 H130 Z', '#8a5230', '#59301c', 12);
    s += part('M172,1128 Q150,1040 212,1010 Q330,974 452,1010 Q500,1050 474,1136 Q320,1156 172,1128 Z', ['#fbf6ea', '#d4c6ae'], { dir: [0.6, -0.8], rim: '#fff', rimW: 7 }, 0, 14) + S('M196,1040 q20,26 12,50 M450,1040 q-16,20 -10,46', '#c4b49a', 6);
    // Júlia: boneco deitado, coberto até o peito
    if (J2) { CAST.cd_julia = CAST.cd_julia || { ...CAST.nina, skin: ['#c98d66', '#9a6247'], hair: J2.hair, top: ['#f0c04a', '#b88424'], topIn: '#8a5e14', headphones: false, badge: false }; }
    s += `<g transform="translate(520,${Q(1090 - resp * 1.5)}) rotate(${Q(-80 + resp * 0.4)})">${drawChar({ who: J2 ? 'cd_julia' : J, pose: { ...POSES.idle, uaL: 10, faL: -20, uaR: -14, faR: 40, head: 10 }, face: { blink: 1, smile: 0.7, brow: 'neutral' }, light: { dir: [0.8, 0.5], rim: '#ffd89a', rimW: 8 }, x: 0, y: 0, scale: 0.68, legs: false, t })}</g>`;
    // colcha de retalhos
    const qh = 8 * resp, QD = `M410,1090 Q450,${Q(1010 - qh)} 560,${Q(1000 - qh)} Q700,${Q(1014 - qh * 0.7)} 800,1040 Q880,1050 900,1090 L912,1400 Q880,1424 842,1402 Q800,1428 752,1404 Q700,1430 650,1406 Q596,1430 548,1406 Q490,1428 440,1404 Q400,1420 372,1396 Q352,1240 400,1066 Z`;
    const cc = ['#c0503a', '#e0b050', '#3f7a8a', '#f0e0c0', '#7a4a7a', '#5a8a5a', '#d98a6a', '#2f5a8a']; let q = R(340, 960, 600, 480, '#c0503a', 0);
    for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { const x = 352 + i * 74 + (j < 1 ? 10 : 0), y = 972 + j * 76 + Math.sin(i * 0.9) * 8 - (j < 2 ? qh * 0.6 : 0), cl = cc[(i * 3 + j * 5) % 8], e = (i * 5 + j * 3) % 4; q += `<rect x="${Q(x)}" y="${Q(y)}" width="74" height="76" fill="${cl}" stroke="#3a1f1a" stroke-width="3"/>` + (e === 0 ? `<g fill="#fff" opacity=".55"><circle cx="${Q(x + 20)}" cy="${Q(y + 22)}" r="6"/><circle cx="${Q(x + 52)}" cy="${Q(y + 30)}" r="6"/><circle cx="${Q(x + 32)}" cy="${Q(y + 54)}" r="6"/></g>` : e === 1 ? S(`M${Q(x + 8)},${Q(y + 24)} h58 M${Q(x + 8)},${Q(y + 50)} h58`, '#fff', 5, 'opacity=".4"') : ''); }
    q += `<path d="M340,1180 Q640,1130 940,1190 V1440 H340 Z" fill="#2a1020" opacity=".26"/>` + S(`M560,${Q(1010 - qh)} Q530,1130 560,1400 M720,${Q(1024 - qh)} Q750,1160 730,1400`, '#2a1020', 10, 'opacity=".25"');
    s += clip(QD, q) + `<path d="${QD}" fill="none" stroke="${INK}" stroke-width="8"/>` + part(`M392,1130 Q420,${Q(1040 - qh)} 500,${Q(994 - qh)} Q530,${Q(984 - qh)} 566,${Q(990 - qh)} L580,${Q(1034 - qh)} Q500,${Q(1050 - qh)} 462,1140 Q440,1240 436,1330 L372,1330 Q372,1220 392,1130 Z`, ['#fbf6ea', '#d4c6ae'], { dir: [0.6, -0.8], rim: '#fff', rimW: 5 }, 0, 8);
    s += obj('M880,1010 Q930,960 980,1010 V1540 H880 Z', '#8a5230', '#59301c', 12) + `<circle cx="930" cy="972" r="24" fill="#a86a40" stroke="${INK}" stroke-width="6"/>`;
    // ---- criado-mudo em primeiro plano: rádio antigo, abajur, giz
    s += `<ellipse cx="930" cy="1600" rx="190" ry="20" fill="#000" opacity=".35"/><g transform="translate(-72,180)">`;
    s += obj('M860,1130 H1130 V1420 H860 Z', '#7a4a30', '#4e2c1c', 12) + P('M846,1112 H1144 V1138 H846 Z', '#94603c', 6) + R(884, 1170, 220, 92, '#6a3e28', 5) + `<circle cx="994" cy="1216" r="11" fill="#d9b24a" stroke="${INK}" stroke-width="4"/>` + R(884, 1284, 220, 92, '#6a3e28', 5) + `<circle cx="994" cy="1330" r="11" fill="#d9b24a" stroke="${INK}" stroke-width="4"/>`;
    s += G(1052, 1112, 1, P('M-8,0 V-90 H8 V0 Z', '#d9b24a', 5) + P('M-44,0 q44,-26 88,0 Z', '#b88a34', 5) + P('M-46,-170 H46 L78,-80 H-78 Z', lamp > 0.3 ? '#ffe2a0' : '#b89a6a', 6) + S('M-22,-168 L-38,-84 M22,-168 L38,-84', '#e8a84a', 5)) + glow(1052, 990, 260, 'am', 0.8 * fl);
    s += G(930, 1112, 1, obj('M-72,0 V-96 Q-72,-128 -40,-128 H40 Q72,-128 72,-96 V0 Z', '#8a4a2a', '#5a2c18', 8) + P('M-54,-14 V-60 H10 V-14 Z', '#d9c08a', 4) + S('M-46,-24 h48 M-46,-36 h48 M-46,-48 h48', '#8a6a3a', 4) + P('M-54,-72 H54 V-104 Q54,-110 44,-110 H-44 Q-54,-110 -54,-104 Z', '#ffe9a8', 4) + S('M-44,-90 h88 M-30,-98 v8 M-10,-98 v8 M10,-98 v8 M30,-98 v8', '#6a4a2a', 3) + S(`M${-6 + Math.sin(t * 0.4) * 4},-106 v30`, '#c0303a', 4) + `<circle cx="34" cy="-36" r="16" fill="#e8dcc4" stroke="${INK}" stroke-width="4"/>` + S('M50,-126 L96,-210', '#9aa0a8', 5));
    s += `<g transform="translate(880,1108)">${[['#f4f4f0', -8], ['#f2a0b8', 6], ['#9ad0e8', -2]].map(([q, r], i) => `<rect x="${-6 + i * 4}" y="${-8 - i * 9}" width="46" height="11" rx="5" fill="${q}" stroke="${INK}" stroke-width="3" transform="rotate(${r})"/>`).join('')}</g>`;
    s += '</g>';
    // mochila amarela, chinelos, lousa com giz
    s += G(640, 1640, 1, `<ellipse cx="0" cy="4" rx="140" ry="18" fill="#000" opacity=".35"/>` + S('M-70,-190 Q-150,-150 -130,-30', '#a8741a', 16) + part('M-104,0 Q-120,-130 -84,-200 Q0,-250 84,-200 Q120,-130 104,0 Q0,16 -104,0 Z', ['#f7c52e', '#c08a14'], { dir: [0.6, -0.8], rim: '#fff0b0', rimW: 7 }, 0, 18) + S('M-30,-222 q30,-40 60,0', '#a8741a', 12) + P('M-74,-16 Q-80,-90 -60,-104 H60 Q80,-90 74,-16 Q0,-4 -74,-16 Z', '#ffd75a', 6) + S('M-58,-84 H58', '#8a5a10', 6) + S('M-82,-150 Q0,-172 82,-150', '#8a5a10', 6) + `<circle cx="34" cy="-54" r="20" fill="#e04a5a" stroke="${INK}" stroke-width="4"/>` + S('M26,-58 v4 M42,-58 v4 M26,-46 q8,8 16,0', '#fff', 4) + S('M60,-84 q10,20 2,40', '#4a90d0', 6));
    s += G(270, 1690, 1, P('M-120,-90 L110,-110 L130,40 L-104,62 Z', '#2f4a42', 9) + S('M-120,-90 L110,-110 L130,40 L-104,62 Z', '#a86a40', 10) + S('M-60,10 V-24 L-34,-46 L-8,-24 V8 Z M30,-10 q16,-30 32,-2 M46,-24 v36 M46,-6 l-16,12 M46,-6 l16,10', '#f0f0e8', 5) + `<circle cx="46" cy="-38" r="11" fill="none" stroke="#f0f0e8" stroke-width="5"/>` + R(140, 40, 44, 12, '#f4f4f0', 3, 5) + R(60, 80, 40, 12, '#f2a0b8', 3, 5));
    s += glow(960, 1000, 1100, 'am', 0.22 * fl) + `<rect x="-900" y="-900" width="2900" height="3900" fill="#1a1030" opacity="${0.28 * (1 - lamp)}"/>`;
    s += dustQ(t, [[560, 560], [920, 560], [700, 1300], [200, 1300]], 24, 8, '#fff0cc');
    return s;
  }

  // =====================================================================
  // traço de giz que se desenha: k 0..1
  const giz = (d, k, col = '#f2f2ea', w = 9) => { k = clamp(k); if (k <= 0) return ''; const da = `pathLength="100" stroke-dasharray="${Q(k * 100)} 200"`; return S(d, col, w, da + ' opacity=".9"') + S(d, col, w * 0.45, `${da} transform="translate(${w * 0.5},${-w * 0.4})" opacity=".45"`) + (k >= 1 ? S(d, '#1d3630', w * 0.35, `stroke-dasharray="2 23 6 11 1 37 4 19 2 47" opacity=".55"`) : ''); };
  const quad = (x, y, w, h) => `M${x},${y} L${x + w},${y - 4} L${x + w + 3},${y + h} L${x - 3},${y + h + 3} Z`;
  const circ = (x, y, r) => `M${x + r},${y} A${r},${r} 0 1 1 ${x + r - 2},${y - 6}`;
  function plano(t, c, o = {}) {
    const k = o.k ?? 1, e = (a, b) => clamp((k - a) / (b - a)); let s = DEFS;
    s += R(-900, -900, 2900, 3900, '#5a3a26', 0) + S('M-900,140 H2000 M-900,1500 H2000', '#3a2416', 8);
    s += R(-60, 190, 1200, 1250, '#7a4e30', 9, 10) + R(-20, 232, 1120, 1166, '#1f3a33', 8);
    s += clip('M-20,232 H1100 V1398 H-20 Z', `<g opacity=".5"><ellipse cx="300" cy="420" rx="420" ry="90" fill="#2c4f45" transform="rotate(-14 300 420)"/><ellipse cx="760" cy="980" rx="460" ry="110" fill="#2a4a41" transform="rotate(-10 760 980)"/><ellipse cx="240" cy="1240" rx="340" ry="70" fill="#2c4f45"/></g>` + S('M60,300 q200,-40 380,10 M600,1120 q200,-60 420,-20 M80,1180 q120,-30 260,0', '#35594f', 16, 'opacity=".6"'));
    const Y = '#ffd75a', B = '#8fd0ff', Rr = '#ff9a9a';
    // rua: duas esquinas e quarteirão
    s += giz('M60,860 H1030', e(0, 0.08), '#9ab8ac', 6);
    // 1) caixa de som
    const pul = k > 0.18 ? Math.abs(Math.sin(t * 7)) : 0;
    s += giz(quad(110, 520, 170, 250), e(0.06, 0.14), Y, 10) + giz(circ(195, 690, 52), e(0.12, 0.17), Y, 9) + giz(circ(195, 690, 18 + pul * 7), e(0.14, 0.18), Y, 8) + giz(circ(195, 580, 28), e(0.15, 0.19), Y, 8) + giz('M150,520 Q195,470 240,518', e(0.16, 0.2), Y, 9);
    [0, 1, 2].forEach(i => { const f = k > 0.24 ? 0.55 + 0.45 * Math.sin(t * 7 - i * 1.1) : 1, r = 60 + i * 44; s += `<g opacity="${Q(f * 100) / 100}">${giz(`M${300 + i * 34},${640 - r * 0.8} Q${340 + i * 44},640 ${300 + i * 34},${640 + r * 0.8}`, e(0.18 + i * 0.03, 0.24 + i * 0.03), Y, 9)}</g>`; });
    s += giz('M100,440 v-60 q22,-12 44,-14 v58 M100,440 a13,10 0 1 1 -2,-4 M144,424 a13,10 0 1 1 -2,-4', e(0.22, 0.28), Y, 8) + giz('M262,440 v-54 q18,14 26,30 M262,440 a13,10 0 1 1 -2,-4', e(0.24, 0.3), Y, 8);
    // 2) bonequinhos indo para a caixa (andam para a esquerda depois de desenhados)
    const an = sstep(0.55, 1, k); for (let i = 0; i < 8; i++) { const a = e(0.3 + i * 0.03, 0.4 + i * 0.03); if (a <= 0) continue; const x = 520 + (i % 4) * 135 + (i > 3 ? 56 : 0) - an * (70 + i * 9), y = (i > 3 ? 830 : 660), w = Math.sin(t * 6 + i) * 11, sc = i > 3 ? 1 : 0.86;
      s += G(x, y + Math.abs(w) * 0.25, sc, giz(circ(0, -128, 20), a * 2, '#f2f2ea', 8) + giz('M0,-106 Q4,-70 6,-44', a * 2 - 0.4, '#f2f2ea', 8) + giz('M2,-92 L-44,-88 M2,-86 L-40,-70', a * 2 - 0.7, '#f2f2ea', 7) + giz(`M6,-44 L${Q(-10 + w)},0 M6,-44 L${Q(22 - w)},0`, a * 2 - 0.9, '#f2f2ea', 8) + (a > 0.9 ? S('M-11,-133 l7,7 m0,-7 l-7,7 M5,-133 l7,7 m0,-7 l-7,7', '#f2f2ea', 3) : '')); }
    s += giz('M900,500 Q700,420 440,520 M476,476 L436,522 L496,536', e(0.52, 0.6), Rr, 10);
    // 3) ônibus saindo pelo outro lado
    const go = sstep(0.84, 1, k) * 70, bx = 300 + go, by = 960, j = go > 0 && k < 1 ? Math.sin(t * 20) * 2 : 0;
    s += `<g transform="translate(${Q(bx)},${Q(by + j)})">` + giz('M0,20 Q0,0 20,0 H330 Q352,2 356,24 L368,150 H0 Z', e(0.6, 0.7), B, 11) + giz('M20,24 h52 v50 h-52 Z M88,24 h52 v50 h-52 Z M156,24 h52 v50 h-52 Z M224,24 h52 v50 h-52 Z M296,24 h42 v110 h-42 Z', e(0.66, 0.76), B, 7) + giz('M4,96 H284', e(0.72, 0.77), Y, 8) + giz(circ(80, 156, 28), e(0.74, 0.79), B, 10) + giz(circ(280, 156, 28), e(0.76, 0.81), B, 10) + (k > 0.79 ? `<text x="140" y="140" text-anchor="middle" font-family="M9" font-size="38" fill="#f2f2ea" opacity="${e(0.79, 0.83)}">1040</text>` : '') + '</g>';
    s += giz(`M${Q(710 + go)},1050 Q840,1040 900,960 Q940,900 1010,890 M962,868 L1016,888 L980,934`, e(0.8, 0.94), '#8fffb0', 13);
    s += [0, 1, 2].map(i => giz(`M${Q(bx - 40 - i * 6)},${990 + i * 46} h${-70 + i * 14}`, e(0.86 + i * 0.03, 0.92 + i * 0.03), '#c9dcd4', 7)).join('');
    s += giz('M60,1150 H1030', e(0.62, 0.72), '#9ab8ac', 6);
    // pó de giz, canaleta, apagador
    s += dustQ(t, [[60, 300], [1020, 300], [1020, 1380], [60, 1380]], 18, 21, '#f2f2ea');
    s += obj('M-80,1430 H1160 V1486 H-80 Z', '#8a5a38', '#553420', 10) + G(240, 1428, 1, obj('M-90,-50 H90 V0 H-90 Z', '#4a5a7a', '#2c3850', 6) + P('M-90,-14 H90 V4 H-90 Z', '#cfc8b8', 4), -2) + R(520, 1412, 90, 18, '#f4f4f0', 4, 8) + R(640, 1412, 60, 18, Y, 4, 8) + R(730, 1412, 74, 18, B, 4, 8);
    return s;
  }

  SETS.rua = { draw: rua, ref: { x: 540, y: 1200 }, grade: '#14204a' };
  SETS.apagao = { draw: apagao, ref: { x: 540, y: 960 }, grade: '#101a44' };
  SETS.celular = { draw: celular, ref: { x: 540, y: 960 }, grade: '#14304a', shake: true };
  SETS.mapa = { draw: mapa, ref: { x: 540, y: 960 }, grade: '#3a2a1a', shake: true };
  SETS.quarto = { draw: quarto, ref: { x: 540, y: 960 }, grade: '#ffb060' };
  SETS.plano = { draw: plano, ref: { x: 540, y: 960 }, grade: '#24403a' };
  window.CID = { P, R, S, G, T, Q, clip, uid, DEFS, glow, cone, moon, who, fog, onibus, virar, poca, papel, vulto, dedo };
})();
