// set-patio.js — PÁTIO DA GARAGEM SÃO GABRIEL por dentro (eps. 10 a 12). Carregar DEPOIS de set-garagem.js (usa window.CID, window.GAR) e antes do cena.js.
// Mesmo t = mesmo quadro; sem filtro de blur. Chão dos ônibus em y≈1330.
//
// SETS.patio  o:
//   hora 'noite' (padrão) | 'manha'
//   vista 'fundo' (do portão olhando pro fundo: galpão à esquerda, lavador e muro atrás, fila de ônibus)
//         | 'portao' (de dentro olhando pro portão: guarita à ESQUERDA, porque visto de fora ela fica à direita)
//   fila true (ônibus parados no fundo) · galpao 0..1 luz de dentro (.7) · solda 0..1 faíscas de solda no galpão (0)
//   onibus false | {x,y,s, selado 0..1 (fita, corrente e placa nas duas portas), gente true (os passageiros nas janelas), grade false (grade do Tião, ep. 12), lit 0..1, balde (ep. 12)}
//   gente 0..23 sobreviventes em pé, virados pra frente (0) · portao 0..1 (só na vista 'portao')
//   Câmeras: aberto {540,960,1} · 1040 inteiro {540,1120,1.05} · porta da frente {915,1085,2.8} (com x=540,y=1330,s=1) · galpão {170,900,1.7}
// window.PATIO: lado(t,x,y,s,o) 1040 de lado (o mesmo de o.onibus; origem no chão, meio; 1040 de largura × 480) · porta(x,y,s) devolve o centro da porta da frente · cadeado(x,y,s) · gente(t,n)
// Elenco novo: sob1..sob6 (sobreviventes comuns, não repetidores).
(() => {
  const { P, R, S, G, T, Q, clip, DEFS, glow, cone, moon, fog, poca } = window.CID;
  const PELE = { clara: ['#f2c6a2', '#c29272'], media: ['#d09670', '#a06a4c'], oliva: ['#e2b98a', '#b0875c'], morena: ['#a56a48', '#774831'], escura: ['#70442e', '#4c2c1e'] };
  const gentec = o => ({ eye: '#1a0e08', shoe: ['#3a3430', '#1b1816'], zombie: false, ...o });
  CAST.sob1 = gentec({ skin: PELE.media, hairStyle: 'fedora', capColor: ['#6a7a4a', '#434f2c'], capUp: 6, hair: ['#8a847a', '#57524a'], mustache: true, gray: '#d8d4cc', top: ['#c9a05a', '#8c6c34'], topIn: '#5a3f22', pants: ['#4a4238', '#2e2922'], outfit: 'suspensorio', wrinkles: 2 });
  CAST.sob2 = gentec({ skin: PELE.clara, hairStyle: 'bob', hair: ['#a04a24', '#662c12'], hairHi: '#d07a44', top: ['#2f6f78', '#1d474e'], topIn: '#e8e4dc', pants: ['#4a4a55', '#2e2e37'], outfit: 'blazer', lashes: true, lip: '#a04c52', earring: '#e8c25a', build: .93 });
  CAST.sob3 = gentec({ skin: PELE.escura, hairStyle: 'chef', capColor: ['#f2f0ea', '#b5b2a8'], hair: ['#1a120e', '#0a0605'], top: ['#e8e6e0', '#aeaca2'], topIn: '#8a877e', pants: ['#55585f', '#34363c'], outfit: 'cozinha', stubble: true, build: 1.16 });
  CAST.sob4 = gentec({ skin: PELE.oliva, hairStyle: 'touca', capColor: ['#d8b23a', '#9a7a1c'], capUp: 8, hair: ['#2a1a16', '#140b09'], top: ['#3d4f8a', '#27335c'], topIn: '#d9c7a4', seam: '#7a8cc4', pants: ['#3a3040', '#241d29'], outfit: 'jaqueta', cuff: 'rib', freckles: true, glasses: true, build: .95 });
  CAST.sob5 = gentec({ skin: PELE.morena, hairStyle: 'crespo', hair: ['#211511', '#100a08'], hairHi: '#5a3a2e', band: '#3fc0c8', top: ['#b8433a', '#7c2a24'], topIn: '#5a1e1a', seam: '#e08a7a', pants: ['#b8433a', '#7c2a24'], outfit: 'macacao', lashes: true, lip: '#a04c44', earring: '#3fc0c8', build: .97 });
  CAST.sob6 = gentec({ skin: PELE.clara, hairStyle: 'messy', hair: ['#c8983e', '#8a6420'], hairHi: '#ecc878', top: ['#7a5aa8', '#503a74'], topIn: '#e6e8e4', pants: ['#2c4a6a', '#1a2e44'], shoe: ['#d8d4cc', '#97918a'], outfit: 'escola', sleeve: 'short', cuff: 'band', band: '#e8e4dc', freckles: true, build: .94 });

  const sinalLuz = (t, i) => 0.8 + 0.2 * Math.sin(t * 9 + i * 3) * Math.sin(t * 2.3 + i);
  const roda = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#17181e" stroke="${INK}" stroke-width="8"/><circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="#8a92a0" stroke="${INK}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="${r * 0.14}" fill="#2a2d36"/>` + [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${Q(x + Math.cos(i * 1.047) * r * 0.32)}" cy="${Q(y + Math.sin(i * 1.047) * r * 0.32)}" r="${r * 0.06}" fill="#2a2d36"/>`).join('');
  const cadeado = (x, y, s) => G(x, y, s, S('M-13,0 V-20 Q-13,-36 0,-36 Q13,-36 13,-20 V0', INK, 13) + S('M-13,0 V-20 Q-13,-36 0,-36 Q13,-36 13,-20 V0', '#c9ced6', 7) + obj('M-24,-4 H24 V34 Q0,42 -24,34 Z', '#e8b93a', '#a87a1c', 5) + `<circle cy="12" r="6" fill="${INK}"/>` + S('M0,14 V26', INK, 5));
  const corrente = (x0, y0, x1, y1, k) => { const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 17); let s = ''; for (let i = 0; i <= n * k; i++) { const u = i / n, x = lerp(x0, x1, u), y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * 16; s += `<ellipse cx="${Q(x)}" cy="${Q(y)}" rx="${i % 2 ? 6 : 13}" ry="${i % 2 ? 11 : 7}" fill="none" stroke="${INK}" stroke-width="7"/><ellipse cx="${Q(x)}" cy="${Q(y)}" rx="${i % 2 ? 6 : 13}" ry="${i % 2 ? 11 : 7}" fill="none" stroke="#b9c0cc" stroke-width="3"/>`; } return s; };
  function fita(x0, y0, x1, y1, k) { if (k <= 0) return ''; const x = lerp(x0, x1, clamp(k)), y = lerp(y0, y1, clamp(k)), d = `M${x0},${y0} L${Q(x)},${Q(y)}`;
    return S(d, INK, 24) + S(d, '#f2c230', 18) + S(d, '#17181e', 18, 'stroke-dasharray="14 18" style="stroke-linecap:butt"'); }

  // portas: [x0, x1] em coordenadas do ônibus
  const PF_ = [366, 494], PM = [-92, 56];
  function lado(t, x, y, s, o = {}) {
    const sel = o.selado || 0, lit = o.lit ?? 0.8;
    let b = `<ellipse cx="0" cy="4" rx="570" ry="30" fill="#000" opacity=".5"/>`;
    b += obj('M-520,-66 V-452 Q-518,-482 -484,-484 H462 Q506,-482 514,-440 L528,-250 V-66 Q524,-56 510,-56 H-508 Z', '#e9ecef', '#a3abb5', 18);
    b += R(-440, -510, 250, 30, '#c9ced6', 5, 8) + R(60, -510, 300, 30, '#c9ced6', 5, 8);
    // janelas com gente
    const jan = [[-500, -380, 'pastel'], [-364, -244, 'marta'], [-228, -108, 'zelia'], [72, 204, 'kaua'], [220, 350, 'nina']];
    const janela = (x0, x1, who, y0 = -424, h = 190) => { const d = rect(x0, y0, x1 - x0, h, 12), cx = (x0 + x1) / 2;
      let v = R(x0 - 4, y0 - 4, x1 - x0 + 8, h + 8, '#101c2c', 0) + R(x0, y0, x1 - x0, h, '#a8ece0', 0, 0, `opacity="${Q(lit * 80) / 100}"`);
      if (o.gente !== false && who) {
        if (who === 'pastel') v += window.PASTEL ? PASTEL.draw({ x: cx, y: y0 + h + 70, scale: 0.34, pose: 'sentado', t, lenco: true, rabo: 0.8 }) : '';
        else v += drawChar({ who, pose: { ...POSES.idle, head: Math.sin(t * 0.9 + x0) * 3 }, face: { brow: 'worry', look: [Math.sin(t * 0.6 + x0) * 0.5, 0.1], blink: blinkAt(t, x0 * 0.003) }, light: { dir: [0.2, -1], rim: '#dffff6', rimW: 7 }, x: cx, y: y0 + h + 110, scale: 0.4, legs: false, t });
      }
      return clip(d, v + P(`M${x0 + 8},${y0 + h} L${x0 + 56},${y0} h22 L${x0 + 30},${y0 + h} Z`, '#fff', 0, 'opacity=".12"')) + P(d, 'none', 8); };
    b += jan.map(([x0, x1, w]) => janela(x0, x1, w)).join('');
    // portas fechadas
    for (const [x0, x1] of [PM, PF_]) { const m = (x0 + x1) / 2; b += R(x0, -438, x1 - x0, 372, '#2a3446', 7, 8) + janela(x0 + 10, m - 4, x0 > 0 ? 'bento' : null, -424, 232) + janela(m + 4, x1 - 10, null, -424, 232) + R(x0 + 10, -180, x1 - x0 - 20, 100, '#c3cad4', 5, 6) + S(`M${m},-436 V-68`, INK, 8); }
    b += P('M-521,-216 H-92 V-150 H-521 Z M56,-216 H366 V-150 H56 Z M494,-216 H528 V-150 H494 Z', '#2f6fd0', 6) + S('M-519,-140 H-92 M56,-140 H366', '#f2b33a', 9);
    b += T(-240, -168, 'VIAÇÃO SERRA DO CURRAL', 25, '#fff') + T(214, -164, '1040', 52, '#fff', 'letter-spacing="4"') + R(512, -130, 24, 40, '#fff6d0', 4, 6) + R(-528, -200, 20, 70, '#ff4a34', 4, 5) + roda(-330, -62, 72) + roda(232, -62, 72);
    if (o.grade) { let d = ''; for (const [x0, x1] of jan) { for (let gx = x0 + 24; gx < x1; gx += 30) d += `M${gx},-430 V-228 `; d += `M${x0},-370 H${x1} M${x0},-300 H${x1} `; } b += S(d, INK, 11) + S(d, '#8a909c', 5); }
    // lacre por fora
    if (sel > 0) for (const [i, [x0, x1]] of [PF_, PM].entries()) { const k = clamp(sel * 1.6 - i * 0.5), m = (x0 + x1) / 2;
      b += fita(x0 - 14, -400, x1 + 14, -250, k * 1.6) + fita(x1 + 14, -392, x0 - 14, -244, k * 1.6 - 0.45);
      b += corrente(x0 - 8, -196, x1 + 8, -196, clamp(k * 1.4 - 0.2)) + (k > 0.8 ? cadeado(m, -182, 1) : '');
      if (k > 0.6) b += G(m, -122, 1, R(-72, -22, 144, 44, '#fff4dc', 5, 6) + T(0, 9, 'LACRADO', 27, '#c0303a'), -4); }
    if (o.balde) b += G(-470, 0, 0.8, obj('M-42,-70 L-32,0 H32 L42,-70 Z', '#c8322a', '#84201b', 8) + P('M-42,-70 Q-20,-100 0,-82 Q22,-104 42,-70 Z', '#eafaff', 5)) + S('M-440,-10 L-360,-300', '#d8a860', 14) + R(-390, -334, 70, 30, '#3f7fd0', 5, 8);
    return G(x, y, s, b);
  }
  const porta = (x, y, s) => ({ x: x + 430 * s, y: y - 250 * s });

  function gente(t, n) { // n sobreviventes em 3 fileiras, do fundo pra frente
    let s = ''; const filas = [[1290, 0.3, 9, 112], [1360, 0.34, 8, 128], [1450, 0.39, 6, 160]]; let i = 0;
    for (const [chao, sc, num, dx] of filas) for (let k = 0; k < num && i < n; k++, i++) { const r = rng(i * 97 + 11); r(); const x = 540 + (k - (num - 1) / 2) * dx + (r() - 0.5) * 34, w = Math.sin(t * (0.7 + r() * 0.6) + i), e = r();
      s += `<ellipse cx="${Q(x)}" cy="${chao}" rx="${Q(130 * sc)}" ry="${Q(24 * sc)}" fill="#000" opacity=".4"/>`;
      s += drawChar({ who: 'sob' + (i % 6 + 1), pose: { ...POSES.idle, torso: w * 1.2, head: w * 4, ...(e > 0.72 ? RIG.arm('L', 40, -190) : {}), ...(e > 0.6 ? RIG.arm('R', -40, -180) : {}), front: e > 0.6 ? 1 : 0 }, face: { brow: e > 0.5 ? 'worry' : 'neutral', look: [(540 - x) / 700, 0.1], blink: blinkAt(t, r() * 2) }, light: { dir: [x < 540 ? 0.7 : -0.7, -0.6], rim: '#ffe2b0', rimW: 8 }, x, y: chao - 432 * sc, scale: sc * (0.92 + r() * 0.14), flip: r() > 0.5, t }); }
    return s;
  }

  function galpao(t, o, dia) {
    const lz = o.galpao ?? 0.7; let s = obj('M-560,1190 V640 Q-190,470 300,640 V1190 Z', dia ? '#8d9ab8' : '#4c5880', dia ? '#66728f' : '#323c60', 18) + S('M-520,650 Q-190,506 262,650', dia ? '#b6c2dc' : '#7482ac', 8) + S([...Array(15)].map((_, i) => `M${-520 + i * 56},${Q(690 - Math.sin(i / 14 * Math.PI) * 90)} V${740}`).join(' '), dia ? '#6c7896' : '#39446a', 5);
    const d = 'M-300,780 H190 V1190 H-300 Z';
    let v = R(-310, 770, 520, 430, '#1b1c28', 0) + glow(-60, 850, 380, 'am', 0.75 * lz, 270) + S('M-260,900 H170 M-260,960 H170', '#4a4050', 8) + [-240, -170, -100, 30, 110].map((x, i) => S(`M${x},${900} v${40 + i * 8} m-10,0 h20`, '#9aa0ae', 7)).join('') + R(-230, 1070, 250, 24, '#6a5238', 5) + S('M-210,1094 V1180 M-4,1094 V1180', '#4a3828', 16) + R(60, 1080, 100, 100, '#8a2f28', 6, 8) + T(110, 1140, 'SOLDA', 24, '#fff');
    if (o.solda) { let f = ''; for (let i = 0; i < 26; i++) { const r = rng(i * 41 + 3); r(); const k = (t * (1.1 + r()) + r()) % 1, a = -Math.PI * r(); f += `M${Q(-90 + Math.cos(a) * k * 190)},${Q(1066 + Math.sin(a) * k * 150 + k * k * 210)} l${Q(Math.cos(a) * 12)},${Q(10 * k)} `; } v += S(f, '#ffe0a0', 5) + glow(-90, 1066, 210, 'wh', o.solda * sinalLuz(t * 4, 2)); }
    s += clip(d, v) + P(d, 'none', 9) + R(-312, 754, 514, 30, '#59627c', 6) + T(-55, 724, 'OFICINA', 52, dia ? '#1d2740' : '#dfe7f8', 'letter-spacing="10"');
    s += [0, 1, 2].map(i => `<ellipse cx="${250 + (i % 2) * 8}" cy="${1170 - i * 36}" rx="62" ry="24" fill="#1f222b" stroke="${INK}" stroke-width="6"/>`).join('');
    return s;
  }

  function patio(t, c, o = {}) {
    const dia = o.hora === 'manha'; let s = DEFS;
    s += dia ? `<linearGradient id="paSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f9fd8"/><stop offset=".55" stop-color="#bcd6ee"/><stop offset="1" stop-color="#ffd9a8"/></linearGradient>` + par(c, 0.2, R(-1800, -1100, 4800, 2600, 'url(#paSky)', 0) + glow(880, 420, 420, 'am', 0.8) + `<circle cx="880" cy="420" r="62" fill="#fff6d8"/>`)
      : par(c, 0.2, sky(-1800, -1100, 4800, 3200) + moon(880, 300, 48) + [[180, 380, 420], [860, 220, 320]].map(([x, y, w]) => `<ellipse cx="${x + t * 5}" cy="${y}" rx="${w}" ry="22" fill="#3a4680" opacity=".45"/>`).join(''));
    s += par(c, 0.45, G(-500, 900, 0.45, cityRow(t, 0, dia ? '#7d8fb0' : '#202a58')));
    if (o.vista === 'portao') {
      // muro, guarita à esquerda e portão no meio
      s += R(-1400, 780, 4000, 420, dia ? '#aab3cc' : '#6b7396', 7) + R(-1400, 1090, 4000, 100, '#2f5fb0', 5) + S('M-1400,1082 H2600', '#f2b33a', 10) + window.GAR.arame(-1400, 2600, 782);
      const k = o.portao || 0, PL = 300, PR = 900;
      s += clip(rect(PL, 800, PR - PL, 392), R(PL, 800, PR - PL, 392, dia ? '#c9d6ea' : '#141a30', 0) + G(-(PR - PL) * k, 0, 1, obj(rect(PL, 800, PR - PL, 388), '#7f8ca4', '#4d5872', 16) + S([...Array(19)].map((_, i) => `M${PL + 14 + i * 31},812 V1178`).join(' '), '#5a6680', 6) + S(`M${PL},930 H${PR} M${PL},1100 H${PR}`, '#66728c', 22)));
      s += obj(rect(PL - 40, 760, 44, 432), '#8a94b4', '#5c6688', 10) + obj(rect(PR - 4, 760, 44, 432), '#8a94b4', '#5c6688', 10);
      s += S('M-10,720 V1190 M230,720 V1190', INK, 30) + S('M-10,720 V1190 M230,720 V1190', '#7a6044', 20) + R(-40, 640, 300, 110, '#33436a', 7) + glow(110, 700, 200, 'am', 0.6, 90) + P('M-70,640 L110,560 L290,640 Z', '#5f6a86', 7) + R(-50, 750, 320, 30, '#4a5270', 6) + T(110, 706, 'GUARITA', 36, '#e6ebf6', 'letter-spacing="3"');
    } else {
      s += R(-1400, 800, 4000, 390, dia ? '#aab3cc' : '#6b7396', 7) + window.GAR.arame(-1400, 2600, 802);
      // lavador encostado no muro de trás
      s += S('M720,760 V1180 M1100,760 V1180', INK, 26) + S('M720,760 V1180 M1100,760 V1180', '#8a94ac', 15) + R(696, 726, 430, 60, '#2f5fb0', 6, 8) + T(911, 769, 'LAVADOR', 38, '#fff', 'letter-spacing="6"') + [780, 1040].map(x => obj([...Array(8)].map((_, i) => `M${x - 34},${860 + i * 40} h68 l8,18 l-8,18 h-68 l-8,-18 Z`).join(' '), '#3f7fd0', '#274f8c', 10)).join('');
      if (o.fila !== false) s += [[430, 'RECOLHE', '1988'], [640, 'GARAGEM', '2203'], [850, 'RESERVA', '2217'], [1060, 'RECOLHE', '2041'], [1270, 'GARAGEM', '2077']].map(([x, l, n], i) => window.GAR.frente(t, x, 1192 + (i % 2) * 8, 0.3, { led: l, id: n, placa: 'SCG ' + n, braco: false, aceso: i === 1 })).join('');
      s += galpao(t, o, dia);
    }
    // postes de holofote
    for (const [x, sd] of [[-60, 1], [1170, -1]].filter(([x]) => !(o.semPoste && x < 0))) { s += S(`M${x},300 V1200`, INK, 20) + S(`M${x},300 V1200`, '#39415c', 11) + R(x - 80, 250, 160, 66, '#1b1f2e', 6) + [0, 1, 2].map(i => R(x - 70 + i * 50, 262, 40, 42, dia ? '#7a8296' : '#f4fdff', 4, 6)).join('');
      if (!dia) s += cone(`M${x - 70},310 H${x + 70} L${x + sd * 620 + 240},1420 H${x + sd * 620 - 300} Z`, 'wh', 0.16) + glow(x, 284, 300, 'wh', 0.65, 220); }
    // chão do pátio
    s += P('M-1400,1180 H2600 V3200 H-1400 Z', dia ? '#8d91a4' : '#31374f', 7) + S([-1100, -700, -300, 100, 500, 900, 1300, 1700, 2100].map(x => `M${540 + (x - 540) * 0.35},1184 L${x},2200`).join(' '), dia ? '#777b8e' : '#242a40', 7) + S('M-1400,1500 H2600 M-1400,1900 H2600', dia ? '#777b8e' : '#242a40', 5);
    s += P('M-400,1384 H1480 L1520,1412 H-440 Z', '#f2c230', 4, 'opacity=".85"') + (o.texto === false ? '' : T(540, 1500, 'PÁTIO', 74, dia ? '#e8e4d0' : '#8a90ac', 'letter-spacing="26" opacity=".75"'));
    s += `<ellipse cx="90" cy="1640" rx="150" ry="26" fill="#141a2c" opacity=".5"/>` + poca(930, 1600, 170, 24, S('M900,1570 V1630', '#eafaff', 40, 'opacity=".35"'));
    const bo = o.onibus;
    if (bo) s += lado(t, bo.x ?? 540, bo.y ?? 1330, bo.s ?? 1, bo);
    if (o.gente) s += gente(t, o.gente);
    if (!dia) s += fog(t, 1240, 6, 17, 0.45, 2400, -650, 70);
    return s;
  }

  window.PATIO = { lado, porta, cadeado, gente };
  SETS.patio = { draw: (t, c, o) => patio(t, c, o), ref: { x: 540, y: 960 }, grade: '#16204a' };
})();
