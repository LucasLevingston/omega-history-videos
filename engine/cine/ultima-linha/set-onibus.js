// set-onibus.js — cenários do ônibus 1040 (ÚLTIMA LINHA). Depois de personagem.js e base.js. Só gradientes, sem blur (menos SETS.braco: 1 fBlur).
//
// SETS.onibus — interior, do para-brisa pro fundo. o:
//   lights 0..1 (1) · flicker:false tira a falha da luz · moving (true; parado: use também still:true no plano) · noPoles · catraca:false · espelho:false · cold:false (sem vapor)
//   door 0..1 porta da frente · rearDoor 0..1 porta de trás · stop:true botões acesos · led 'TEXTO' do letreiro · paxBrow
//   pax {zelia|kaua|nina|marta: {pose, face, light, hide, prop, propOn, semBafo}}; prop = 'celular'|'bolsa'|'caixa'|'maleta', svg ou t=>svg (quadril = 0,0)
//   bento {pose, face, light, semMaos} ao volante, em primeiro plano ({} = padrão)
//   osvaldo {who:'osvaldo'|'osvaldo_z', u:0..1, dir:1 vindo (de frente) | -1 indo pro fundo (de costas), flash 0..1, sweep -1..1 (lado do facho: -1 = Zélia/Marta, 1 = Kauã/Nina; padrão varre sozinho),
//            pose, face, light, parado, hide, lanterna:false, watch}. u=0 sentado no fundo; 0..0,06 levantando; 0,7 passa a catraca (gira sozinha; o.giro força); 1 perto da câmera.
//            Quem recebe o facho se encolhe e fecha os olhos sozinho (a não ser que pax[id].pose/face venha de fora).
//   group true | {smile, map:false, pax:{id:{pose, face, hide, prop}}} todos em pé em volta do mapa no volante (os lugares ficam vazios)
//   ROSTOS (x,y): zelia 250,1178 · kaua 745,1026 · nina 680,934 · marta 445,878 · osvaldo sentado 540,802 · bento 820,1300. Em código: ONIBUS.rosto(id, u, grupo).
//   Câmeras: aberto {540,1000,1.05}; com Bento {540,1230,1.1}; corredor {540,1000,1.5}; grupo {600,1230,1.15}; close = rosto com y+50 e z: zelia 2.3, kaua 3, nina 3.4, marta 3.8, osvaldo no fundo {540,830,3}, bento 1.9.
// SETS.painel — o: fuel 0..1 (luz da reserva) · blink:false · tank 0..1 (ponteiro, 0,07) · door 0..1 · which 'tras'|'diant' · hand 0..1 (entra e aperta a partir de 0,75) · clock · temp · speed · radio 0..1 · moving · wheel (graus)
//   Câmeras: aberto {540,960,1}; combustível {810,850,2.2}; botão {800,1130,1.8}; foto {190,830,2.3}; terço {400,330,1.8}.
// SETS.braco — o: light 0..1 · mancha 0..1 (tom esverdeado) · tremor. Câmeras: aberto {540,860,1}; marca {575,810,2}.
// SETS.bolsa — o: grip 0..1 · phone 0..1. Câmeras: aberto {540,960,1.1}; cabo {560,980,1.6}; celular {690,860,2}.
// SETS.curva — o: k 0..1 (0 no degrau, 0,12 no chão, 1 sumindo na neblina) · door 0..1 · lights · who · lanterna:false · moving. Câmeras: aberto {470,980,1}; Osvaldo {640,1000,1.4}.
// SETS.retro — o: k 0..1 (distância) · frente:true (de frente) · who · lights · moving. Câmeras: aberto {540,880,1}; espelho {470,800,1.4}; fim {430,740,2.2}.
(() => {
const NO = 'fill="none"', SCR = 'style="mix-blend-mode:screen"', FT = 'font-family="M9"';
const D2R = Math.PI / 180, f1 = n => Math.round(n * 10) / 10;
let GID = 0;
const pl = (a, close = true) => 'M' + a.map(p => f1(p[0]) + ',' + f1(p[1])).join(' L') + (close ? ' Z' : '');
const line = (d, col, w, ex = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
const fill = (d, col, ex = '') => `<path d="${d}" fill="${col}" ${ex}/>`;
const ink = (d, col, w = 5, ex = '') => `<path d="${d}" fill="${col}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" ${ex}/>`;
const txt = (x, y, s, size, col, ex = '') => `<text x="${x}" y="${y}" text-anchor="middle" ${FT} font-size="${size}" fill="${col}" ${ex}>${s}</text>`;
const dot = (x, y, r) => `M${f1(x - r)},${f1(y)} a${f1(r)},${f1(r)} 0 1 0 ${f1(2 * r)},0 a${f1(r)},${f1(r)} 0 1 0 ${f1(-2 * r)},0 Z`;
// halo suave (gradiente, sem filtro)
function halo(x, y, rx, col, op, ry = rx) { if (op <= 0.005) return ''; const id = 'onH' + (GID++);
  return `<radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity="${f1(op * 100) / 100}"/><stop offset=".45" stop-color="${col}" stop-opacity="${(op * 0.38).toFixed(3)}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="url(#${id})" ${SCR}/>`; }
function gradL(x1, y1, x2, y2, stops) { const id = 'onL' + (GID++);
  return [id, `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}">${stops.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}" stop-opacity="${s[2] ?? 1}"/>`).join('')}</linearGradient>`]; }
// feixe de L até a mancha de luz (cx,cy,rx,ry)
function feixe(L, e, op, col = '#fff3c4') { if (op <= 0.01) return ''; const [id, g] = gradL(L.x, L.y, e.x, e.y, [[0, col, 0.62 * op], [0.6, col, 0.26 * op], [1, col, 0.02 * op]]);
  const a = Math.atan2(e.y - L.y, e.x - L.x), nx = -Math.sin(a), ny = Math.cos(a), w = Math.hypot(nx * e.rx, ny * e.ry);
  return g + `<path d="${pl([[L.x + nx * 7, L.y + ny * 7], [e.x + nx * w, e.y + ny * w], [e.x - nx * w, e.y - ny * w], [L.x - nx * 7, L.y - ny * 7]])}" fill="url(#${id})" ${SCR}/>` + halo(e.x, e.y, e.rx * 1.25, col, 0.75 * op, e.ry * 1.25); }
// gotas de orvalho dentro de um quadrilátero fn(u,v)->[x,y]
function orvalho(fn, n, seed, t, r0 = 2, op = 0.5, run = 2) { const r = rng(seed); let d = '', w = '';
  for (let i = 0; i < n; i++) { const p = fn(r(), 0.1 + r() * 0.88); d += dot(p[0], p[1], r0 * (0.4 + r() * 1.1)); }
  for (let i = 0; i < run; i++) { const u = r(), v0 = r() * 0.5, sp = 0.012 + r() * 0.02, k = (t * sp + r()) % 1, a = fn(u, v0), b = fn(u + 0.01, v0 + k * (0.95 - v0)); w += `M${f1(a[0])},${f1(a[1])} L${f1(b[0])},${f1(b[1])} `; d += dot(b[0], b[1], r0 * 1.5); }
  return fill(d, '#cfeaf6', `opacity="${op}"`) + line(w, '#cfeaf6', r0 * 0.9, `opacity="${op * 0.5}"`); }
// vapor da respiração
const bafo = (t, x, y, s, ph) => { const k = (t * 0.32 + ph) % 1; if (k > 0.55) return ''; const q = k / 0.55; return `<g opacity="${(0.2 * Math.sin(q * Math.PI)).toFixed(2)}" fill="#e6f4ff"><circle cx="${f1(x + 26 * s * q)}" cy="${f1(y - 30 * s * q)}" r="${f1((14 + 30 * q) * s)}"/><circle cx="${f1(x + (30 + 40 * q) * s)}" cy="${f1(y - (6 + 44 * q) * s)}" r="${f1((9 + 22 * q) * s)}"/></g>`; };
// mapeia uma caixa w×h para um quadrilátero (canto sup. esq., sup. dir., inf. esq.)
const onQuad = (tl, tr, bl, w, h, inner) => `<g transform="matrix(${[(tr[0] - tl[0]) / w, (tr[1] - tl[1]) / w, (bl[0] - tl[0]) / h, (bl[1] - tl[1]) / h].map(n => n.toFixed(4)).join(',')},${f1(tl[0])},${f1(tl[1])})">${inner}</g>`;
// cinemática: ponto da mão do boneco em coordenadas locais
function mao(P, side) { const sx = side === 'L' ? -1 : 1, rot = (x, y, a) => [x * Math.cos(a * D2R) - y * Math.sin(a * D2R), x * Math.sin(a * D2R) + y * Math.cos(a * D2R)];
  const e = rot(0, 146, P['ua' + side]), h = rot(0, 150, P['ua' + side] + P['fa' + side]); const q = rot(sx * 92 + e[0] + h[0], -270 + e[1] + h[1], P.torso || 0); return { x: q[0], y: q[1] }; }

// ---------- elenco auxiliar ----------
function quem(id) {
  if (id === 'osvaldo_z' && !CAST.osvaldo_z) { CAST.oni_osv_z = CAST.oni_osv_z || { ...CAST.osvaldo, skin: ['#9fb08c', '#6c7d5e'], zombie: true, eye: '#ffffff' }; return 'oni_osv_z'; }
  return CAST[id] ? id : 'osvaldo';
}
const HEADP = 'M-92,-118 C-96,-190 -52,-236 2,-236 C58,-236 98,-192 94,-118 C92,-60 58,-6 2,-4 C-56,-6 -90,-58 -92,-118 Z';
// Osvaldo (ou qualquer careca) de costas: mesmo boneco, com nuca, faixa de cabelo e SEGURANÇA nas costas
function costas(who, a) {
  const id = quem(who), C = CAST[id], ck = 'oni_costas_' + id;
  if (C.outfit) return drawChar({ ...a, who: id, back: true, face: {} }); // personagem.js novo já sabe desenhar de costas
  if (!CAST[ck]) CAST[ck] = { skin: C.skin, hair: C.hair, top: C.top, topIn: C.top[0], pants: C.pants, shoe: C.shoe, eye: C.skin[0], hairStyle: 'bald', zombie: false };
  const P = a.pose, T = P.torso, Hh = T + P.head;
  return drawChar({ ...a, who: ck, face: { blink: 1 } }) + `<g transform="translate(${a.x},${a.y}) scale(${a.scale})"><g transform="rotate(${T})">
<path d="M-62,-262 Q0,-246 62,-262" fill="none" stroke="${C.topIn}" stroke-width="6"/><rect x="-74" y="-222" width="148" height="40" rx="5" fill="#e9e4dc" stroke="${INK}" stroke-width="4"/>${txt(0, -194, 'SEGURANÇA', 19, '#1a1a20')}<path d="M-66,-24 H66" stroke="#0a0a0c" stroke-width="16"/><rect x="34" y="-34" width="26" height="34" rx="4" fill="#23252c" stroke="${INK}" stroke-width="4"/>
<g transform="translate(0,-296) rotate(${P.head}) translate(0,-14)">${part(HEADP, C.skin, a.light, Hh, 26, `<path d="M-100,-128 C-86,-104 -60,-92 0,-90 C60,-92 86,-104 100,-128 L100,-60 C60,-30 -60,-30 -100,-60 Z" fill="${C.hair[0]}" opacity=".88"/><path d="M-50,-34 Q0,-22 50,-34" fill="none" stroke="${C.skin[1]}" stroke-width="6"/><path d="M-40,-206 Q-10,-222 24,-214" fill="none" stroke="#fff" stroke-width="9" opacity=".25" stroke-linecap="round"/>`)}</g></g></g>`;
}
// lanterna de mão vista de frente (lente) ou de lado
const lente = (x, y, s, on) => `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><circle r="38" fill="#3b3f47" stroke="${INK}" stroke-width="7"/><circle r="27" fill="${on > 0.05 ? '#fffbe2' : '#8a93a0'}" stroke="#1b1d22" stroke-width="5"/>${on > 0.05 ? '' : '<path d="M-14,-10 L6,-18" stroke="#fff" stroke-width="5" opacity=".6"/>'}</g>`;

// =====================================================================
// SETS.onibus — geometria: s = escala do boneco naquela profundidade (0,24 fundo · 0,6 1ª fileira · 0,85 perto da câmera)
// =====================================================================
const chao = s => 555 + 1708 * s;                    // y do piso
const uDe = s => (s / 0.24 - 1) / 7.14;              // posição na parede (0 = fundo)
const tetoY = s => 640 - 1040 * uDe(s);
const quadrilEmPe = s => chao(s) - 440 * s;
const wall = (side, u, f) => { const x = side < 0 ? 400 - 1000 * u : 680 + 1000 * u; // f: 0 teto · 1 topo da janela · 2 base da janela · 3 piso
  const ys = [640 - 1040 * u, 700 - 460 * u, 800 + 600 * u, 880 + 1620 * u], i = Math.min(2, Math.floor(f)); return [x, lerp(ys[i], ys[i + 1], f - i)]; };
const wq = (side, u0, u1, a, b) => pl([wall(side, u0, a), wall(side, u1, a), wall(side, u1, b), wall(side, u0, b)]);
// cartaz na parede: texto sempre legível (esquerda→direita na tela)
const naParede = (side, u0, u1, a, b, w, h, inner) => { const l = side < 0 ? u1 : u0, r = side < 0 ? u0 : u1; return onQuad(wall(side, l, a), wall(side, r, a), wall(side, l, b), w, h, inner); };
const PIL = [0, 0.023, 0.054, 0.101, 0.178, 0.327, 0.735, 1.1];

const LUGAR = { zelia: [250, 1430, 0.6], kaua: [745, 1215, 0.45], nina: [680, 1085, 0.36], marta: [445, 1000, 0.29] };
const osvS = u => lerp(0.262, 0.85, Math.pow(clamp(u), 1.25));
// ponto do rosto (olhos/nariz) para enquadrar close: ONIBUS.rosto('kaua') · rosto('osvaldo', u) · rosto('bento') · rosto('nina', null, true) = no grupo
const EMPE = { marta: [420, 0.78, 0], kaua: [600, 0.7, 0], zelia: [205, 0.84, 60], nina: [985, 0.74, 10] };
function rosto(id, u, grupo) {
  if (id === 'bento') return { x: 820, y: 1300 };
  if (id === 'osvaldo') { if (!u) return { x: 540, y: 802 }; const s = osvS(u); return { x: 542, y: f1(quadrilEmPe(s) - 420 * s) }; }
  if (grupo) { const [x, s, dy] = EMPE[id]; return { x, y: f1(quadrilEmPe(s) + dy - 420 * s) }; }
  const [x, y, s] = LUGAR[id]; return { x, y: f1(y - 420 * s) };
}
window.ONIBUS = { rosto, LUGAR };

const POSE_COLO = { ...POSES.idle, uaL: 14, faL: -66, uaR: -14, faR: 66 };
const POSE_LANT = { ...POSES.idle, uaR: -14, faR: 116, uaL: 8, faL: -8 };
const POSE_COSTAS = { ...POSES.idle, uaL: 14, faL: -112, uaR: -8, faR: 8 };

// ---------- peças ----------
const ESTAMPA = (() => { const r = rng(91); let a = '', b = '', c = ''; for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { const x = -118 + j * 58 + (i % 2) * 26, y = -404 + i * 46, k = r(); if (x > 132) continue;
  if (k < 0.4) a += `M${x},${y} l16,10 l-6,14 `; else if (k < 0.7) b += `M${x},${y} q8,-10 16,0 t16,0 `; else c += `M${x},${y} h12 v12 h-12 Z `; } return [a, b, c]; })();
function encosto(x, y, s, i) { // encosto com estampa, alça, costura e desgaste (varia por i)
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  g += obj('M-150,-430 Q-150,-470 -110,-470 H110 Q150,-470 150,-430 V0 H-150 Z', '#2e5aa0', '#1d3c70', 14);
  g += line(ESTAMPA[0], '#6f9be0', 6, 'opacity=".55"') + line(ESTAMPA[1], '#f2b33a', 5, 'opacity=".5"') + fill(ESTAMPA[2], '#19325f', 'opacity=".7"');
  g += line('M-132,-330 V-20 M132,-330 V-20', '#16305c', 5, 'stroke-dasharray="12 10"') + line('M-120,-436 H120', '#8fb4ee', 7, 'opacity=".6"');
  g += ink('M-104,-470 Q-104,-506 -70,-506 H70 Q104,-506 104,-470 H80 Q80,-484 66,-484 H-66 Q-80,-484 -80,-470 Z', '#f2b33a', 6);
  if (i % 4 === 1) g += ink('M40,-250 L84,-300 L72,-246 L104,-226 L62,-214 L46,-176 L38,-222 Z', '#d9c58e', 5) + line('M56,-262 l14,10 M60,-228 l20,2', '#a08a55', 4); // rasgo com espuma
  if (i % 4 === 2) g += `<g transform="rotate(-14 -40 -240)">${ink('M-110,-262 H10 V-226 H-110 Z', '#9aa0a8', 4)}${line('M-90,-262 V-226 M-60,-262 V-226 M-20,-262 V-226', '#7b818a', 3)}</g>`; // fita adesiva
  if (i % 4 === 3) g += `<text x="-96" y="-250" ${FT} font-size="46" fill="#e9e4dc" opacity=".6" transform="rotate(-9 -96 -250)">J+L</text>` + line('M-96,-222 q60,-22 120,-24', '#e9e4dc', 6, 'opacity=".5"');
  if (i % 4 === 0) g += line('M-96,-180 l26,-44 l22,44 l20,-44 l18,40 M20,-196 q30,-40 50,-4 q-10,40 -44,26', '#11131a', 9, 'opacity=".55"');
  return g + '</g>'; }
function assento(x, y, s, i, legs = true) {
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  if (legs) g += ink('M-128,130 h26 v124 h-26 Z M102,130 h26 v124 h-26 Z', '#5a6270', 5) + ink('M-146,246 h62 v14 h-62 Z M84,246 h62 v14 h-62 Z', '#3a404c', 4);
  g += obj('M-170,-40 H170 V140 H-170 Z', '#2a5394', '#1a3666', 10) + line('M-170,-34 H170', '#7ea6e8', 6, 'opacity=".7"') + line('M-160,100 H160', '#142a50', 5, 'stroke-dasharray="12 10"');
  g += line('M-120,10 l16,10 l-6,14 M-40,40 q8,-10 16,0 t16,0 M60,4 l16,10 l-6,14 M110,54 q8,-10 16,0 t16,0', '#6f9be0', 6, 'opacity=".5"');
  if (i % 3 === 0) g += ink('M-60,80 q26,-12 50,0 q-22,14 -50,0 Z', '#b7a7c8', 4); // chiclete velho
  return g + '</g>'; }
function pernas(who, x, y, s, L) { const C = CAST[who]; let g = `<g transform="translate(${x},${y}) scale(${s})">`; const cap = (cx, y0, w, h) => `M${cx - w / 2},${y0} Q${cx - w / 2},${y0 - 34} ${cx},${y0 - 34} Q${cx + w / 2},${y0 - 34} ${cx + w / 2},${y0} L${cx + w * 0.4},${y0 + h} H${cx - w * 0.4} Z`;
  for (const k of [-1, 1]) g += part(cap(k * 54, 20, 70, 196), C.pants, L, 0, 12) + part(`M${k * 58 - 36},246 Q${k * 58 - 36},206 ${k * 58},206 Q${k * 58 + 36},206 ${k * 58 + 36},246 Q${k * 58},262 ${k * 58 - 36},246 Z`, C.shoe, L, 0, 8);
  if (who === 'zelia') g += part('M-108,-40 H108 L122,150 Q0,176 -122,150 Z', ['#5a4668', '#3b2d46'], L, 0, 12, '<path d="M-60,-30 L-70,150 M0,-30 V160 M60,-30 L70,150" stroke="#3b2d46" stroke-width="5" fill="none"/><path d="M-116,130 Q0,156 116,130" stroke="#c0a0d0" stroke-width="5" fill="none" stroke-dasharray="4 12"/>');
  return g + '</g>'; }
// objetos no colo/na mão (coordenadas locais do boneco, quadril = 0,0)
const PROP = {
  celular: (t, L) => `<g transform="translate(0,-84) rotate(-6)">${part('M-34,-54 Q-34,-62 -26,-62 H26 Q34,-62 34,-54 V54 Q34,62 26,62 H-26 Q-34,62 -34,54 Z', ['#30343d', '#1a1d23'], L, 0, 6, '<circle cx="-16" cy="-42" r="8" fill="#0b0c10"/><circle cx="6" cy="-42" r="6" fill="#0b0c10"/><path d="M-20,10 l14,-12 l12,14 l14,-10" stroke="#e04a2a" stroke-width="5" fill="none"/>')}</g>`,
  bolsa: (t, L) => `<g transform="translate(0,-40)">${part('M-104,-60 Q0,-84 104,-60 L124,64 Q0,92 -124,64 Z', ['#8a5a34', '#5c3a20'], L, 0, 12, '<path d="M-110,0 Q0,24 114,0" stroke="#5c3a20" stroke-width="6" fill="none"/><path d="M-70,30 l16,-16 l16,16 l-16,16 Z M-10,38 l16,-16 l16,16 l-16,16 Z M50,30 l16,-16 l16,16 l-16,16 Z" fill="#c0303a" stroke="#3c2412" stroke-width="4"/>')}<path d="M-60,-66 C-60,-130 60,-130 60,-66" fill="none" stroke="${INK}" stroke-width="20"/><path d="M-60,-66 C-60,-130 60,-130 60,-66" fill="none" stroke="#6e4526" stroke-width="10"/><rect x="-16" y="-80" width="32" height="22" rx="5" fill="#d8b04a" stroke="${INK}" stroke-width="5"/></g>`,
  caixa: (t, L, on = 0) => { const b = 1 + 0.06 * on * Math.abs(Math.sin(t * 12)); return `<g transform="translate(0,-52)">${part('M-118,-62 Q-118,-86 -94,-86 H94 Q118,-86 118,-62 V52 Q118,76 94,76 H-94 Q-118,76 -118,52 Z', ['#2d2a3a', '#17151f'], L, 0, 10)}<g stroke="${INK}" stroke-width="6"><circle cx="-56" cy="0" r="46" fill="#14121d"/><circle cx="56" cy="0" r="46" fill="#14121d"/></g><g transform="translate(-56,0) scale(${b})"><circle r="26" fill="#39ff9c" opacity="${0.35 + 0.5 * on}"/><circle r="12" fill="#e9e4dc"/></g><g transform="translate(56,0) scale(${b})"><circle r="26" fill="#d94fa0" opacity="${0.45 + 0.5 * on}"/><circle r="12" fill="#e9e4dc"/></g><path d="M-60,-86 C-60,-122 60,-122 60,-86" fill="none" stroke="${INK}" stroke-width="16"/><rect x="-26" y="54" width="52" height="12" rx="4" fill="#5dff9a"/></g>`; },
  maleta: (t, L) => `<g transform="translate(0,-34)">${part('M-96,-56 H96 Q108,-56 108,-44 V56 Q108,68 96,68 H-96 Q-108,68 -108,56 V-44 Q-108,-56 -96,-56 Z', ['#e9ecef', '#b0b8c0'], L, 0, 10)}<path d="M-12,-34 H12 V-10 H36 V14 H12 V38 H-12 V14 H-36 V-10 H-12 Z" fill="#c0303a" stroke="${INK}" stroke-width="4"/><path d="M-34,-56 V-80 H34 V-56" fill="none" stroke="${INK}" stroke-width="10"/></g>`,
};
const MAOS_COLO = (who, P, L) => ['L', 'R'].map(k => { const m = mao(P, k); return part(dot(m.x, m.y, 27), CAST[who].skin, L, 0, 8, `<path d="M${m.x - 10},${m.y + 6} v16 M${m.x + 2},${m.y + 8} v16" stroke="${CAST[who].skin[1]}" stroke-width="4"/>`); }).join('');
const barra = (x, s, btn, o) => { const w = 13 * s + 4, y0 = tetoY(s) + 6, y1 = chao(s); let g = `<rect x="${f1(x - w / 2)}" y="${f1(y0)}" width="${f1(w)}" height="${f1(y1 - y0)}" fill="#f2b33a" stroke="${INK}" stroke-width="3"/><path d="M${f1(x - w * 0.2)},${f1(y0 + 6)} V${f1(y1 - 6)}" stroke="#ffe09a" stroke-width="${f1(w * 0.18)}"/>` + ink(`M${f1(x - w * 1.3)},${f1(y1 - 4)} h${f1(w * 2.6)} v8 h${f1(-w * 2.6)} Z`, '#8a6a20', 3);
  if (btn) { const y = chao(s) - 800 * s; g += `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">${ink('M-26,-44 H26 V44 H-26 Z', '#e9c04a', 7)}<circle r="17" fill="#e0302a" stroke="${INK}" stroke-width="6"/><circle cx="-5" cy="-6" r="5" fill="#ffb0a0"/><rect x="-18" y="24" width="36" height="9" fill="#5a3a10"/></g>`; }
  return g; };
// alças penduradas no corrimão do teto
function alcas(t, sAt, side, mov) { const x = side < 0 ? 540 - 250 * sAt : 540 + 250 * sAt, y = tetoY(sAt) + 95 * sAt, a = Math.sin(t * 2.3 + sAt * 9 + side) * (mov ? 9 : 1.6) + Math.sin(t * 5.1 + sAt * 20) * (mov ? 3 : 0.4);
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${sAt}) rotate(${f1(a)})"><path d="M-9,0 L-7,130 H7 L9,0 Z" fill="#30343f" stroke="${INK}" stroke-width="6"/><path d="M-46,218 L0,130 L46,218 Q48,236 30,236 H-30 Q-48,236 -46,218 Z M-22,210 H22 L0,166 Z" fill-rule="evenodd" fill="#e8e2d2" stroke="${INK}" stroke-width="6"/><rect x="-14" y="-14" width="28" height="26" rx="6" fill="#f2b33a" stroke="${INK}" stroke-width="5"/></g>`; }
const CORR = (side) => { const p = s => [f1(540 + side * 250 * s), f1(tetoY(s) + 90 * s)]; const a = p(0.25), b = p(0.95); return `<path d="M${a} L${b[0] + 6},${b[1]} L${b[0] - 10},${b[1] + 14} Z" fill="#f2b33a" stroke="${INK}" stroke-width="3"/>`; };

// cartazes inventados (caixa 200×130)
const CARTAZ = {
  vagas: `${ink(rect(0, 0, 200, 130), '#f4ead0', 5)}<rect x="0" y="0" width="200" height="40" fill="#c0303a"/>${txt(100, 31, 'VAGAS', 32, '#fff')}${txt(100, 70, 'AUX. DE PADARIA', 19, '#2a1d17')}${txt(100, 94, 'PADARIA DO LIO', 17, '#2a1d17')}${txt(100, 118, 'TURNO DA NOITE', 16, '#c0303a')}`,
  vacina: `${ink(rect(0, 0, 200, 130), '#d6f0e4', 5)}<circle cx="42" cy="66" r="32" fill="#2f8f5a"/><path d="M42,46 V86 M22,66 H62" stroke="#fff" stroke-width="13"/>${txt(134, 50, 'VACINE-SE', 22, '#14503a')}${txt(134, 78, 'POSTO DO', 18, '#14503a')}${txt(134, 100, 'SEU BAIRRO', 18, '#14503a')}`,
  lugar: `${ink(rect(0, 0, 200, 130), '#f2b33a', 5)}${txt(100, 40, 'CEDA', 36, '#1a1a20')}${txt(100, 74, 'O LUGAR', 32, '#1a1a20')}<g fill="#1a1a20"><circle cx="40" cy="92" r="7"/><path d="M32,102 h16 l4,24 h-22 Z"/><circle cx="82" cy="92" r="7"/><path d="M74,102 h14 q12,10 2,24 h-16 Z"/><circle cx="124" cy="92" r="7"/><path d="M116,102 h16 v24 h-16 Z M132,104 l12,20"/><circle cx="164" cy="92" r="7"/><path d="M156,102 h12 v12 h14 v12 h-26 Z"/></g>`,
  curso: `${ink(rect(0, 0, 200, 130), '#cfd8ff', 5)}${txt(100, 38, 'VIOLÃO', 34, '#30307a')}${txt(100, 68, 'AULAS NO BAIRRO', 19, '#30307a')}<path d="M10,88 H190" stroke="#30307a" stroke-width="4"/><path d="M34,92 v34 M62,92 v34 M90,92 v34 M118,92 v26 M146,92 v34 M174,92 v34" stroke="#30307a" stroke-width="3"/>`,
  sumiu: `${ink(rect(0, 0, 200, 130), '#ffffff', 5)}${txt(100, 32, 'PROCURA-SE', 26, '#c0303a')}<path d="M70,60 l8,-16 l12,10 h20 l12,-10 l8,16 v24 q-30,24 -60,0 Z" fill="#7a5a3a" stroke="${INK}" stroke-width="4"/><circle cx="88" cy="70" r="4"/><circle cx="112" cy="70" r="4"/>${txt(100, 120, 'GATO PINGADO', 18, '#1a1a20')}`,
};
const SAIDA = `${ink(rect(0, 0, 200, 60), '#d8262a', 5)}${txt(100, 26, 'SAÍDA DE', 22, '#fff')}${txt(100, 50, 'EMERGÊNCIA', 24, '#fff')}`;

const PISO = (() => { let a = '', b = ''; for (let i = 0; i < 26; i++) { const s = 0.25 * Math.pow(1.052, i), y = chao(s) - 40 * s; if (y > 2500) break; const k = (y - 880) / 1620, x0 = lerp(384, 92, k), x1 = lerp(696, 988, k), n = 7; for (let j = 0; j < n; j++) { const x = lerp(x0, x1, (j + 0.5 + (i % 2) * 0.3) / n), L = 24 * s; (i + j) % 2 ? a += `M${f1(x - L)},${f1(y - L * 0.25)} L${f1(x + L)},${f1(y + L * 0.25)} ` : b += `M${f1(x - L)},${f1(y + L * 0.25)} L${f1(x + L)},${f1(y - L * 0.25)} `; } } return [a, b]; })();

function catraca(t, passo) { // pedestal + braços + grade, entre a 1ª e a 2ª fileira
  const s = 0.52, y = chao(s); let g = `<g transform="translate(432,${f1(y)}) scale(${s})">`;
  g += part('M-52,0 V-440 Q-52,-470 -22,-470 H22 Q52,-470 52,-440 V0 Z', ['#aab4be', '#6f7a86'], LFLUO, 0, 12, '<path d="M-34,-60 H34 M-34,-40 H34" stroke="#59636e" stroke-width="7"/>');
  g += `<rect x="-38" y="-450" width="76" height="52" rx="8" fill="#10161e" stroke="${INK}" stroke-width="5"/>${txt(0, -414, 'PASSE', 23, '#5dff9a')}<circle cx="0" cy="-366" r="22" fill="#2f6fd0" stroke="${INK}" stroke-width="5"/><path d="M-9,-366 a9,9 0 0 1 18,0 M-14,-368 a15,15 0 0 1 28,0" stroke="#fff" stroke-width="4" fill="none"/><rect x="-30" y="-230" width="60" height="40" rx="5" fill="#f2b33a" stroke="${INK}" stroke-width="4"/>${txt(0, -202, '1040', 22, '#1a1a20')}`;
  const hub = [58, -330]; const br = [0, 120, 240].map(k => { const a = (k + passo * 120) * D2R; return [Math.cos(a) * 205, Math.sin(a) * 66 + Math.max(0, -Math.cos(a)) * 40 + 10, Math.sin(a)]; }).sort((p, q) => p[2] - q[2]);
  for (const b of br) g += line(`M${hub} l${f1(b[0])},${f1(b[1])}`, INK, 34) + line(`M${hub} l${f1(b[0])},${f1(b[1])}`, '#c4cdd6', 22) + line(`M${hub[0]},${hub[1] - 5} l${f1(b[0])},${f1(b[1])}`, '#f2f8fc', 5);
  g += `<circle cx="${hub[0]}" cy="${hub[1]}" r="32" fill="#7d8894" stroke="${INK}" stroke-width="7"/><circle cx="${hub[0]}" cy="${hub[1]}" r="12" fill="#3a424c"/>`;
  // gradil do lado direito
  g += line('M318,0 V-420 M318,-400 H500 M318,-210 H500 M500,0 V-420', INK, 30) + line('M318,0 V-420 M318,-400 H500 M318,-210 H500 M500,0 V-420', '#f2b33a', 19);
  return g + '</g>'; }
function cobrador() { // posto vazio do cobrador, à esquerda da catraca
  const s = 0.52, y = chao(s); return `<g transform="translate(330,${f1(y)}) scale(${s})">` + ink('M-120,-560 Q-120,-590 -90,-590 H-20 Q10,-590 10,-560 V-300 H-120 Z', '#26314a', 7) + line('M-100,-540 H-10', '#50628a', 6)
    + `<path d="M-116,-470 Q-60,-500 16,-470 L20,-320 H-120 Z" fill="#7a5a3a" stroke="${INK}" stroke-width="6"/><path d="M-50,-480 V-330" stroke="#4a3622" stroke-width="6"/>` // jaqueta esquecida no encosto
    + obj('M-150,-330 H96 V0 H-150 Z', '#5a6474', '#3a4250', 10) + ink('M-160,-352 H108 V-322 H-160 Z', '#8a94a4', 6)
    + `<rect x="-120" y="-388" width="112" height="38" rx="5" fill="#2d3640" stroke="${INK}" stroke-width="5"/><g fill="#d8b04a" stroke="${INK}" stroke-width="3"><circle cx="-96" cy="-388" r="12"/><circle cx="-66" cy="-388" r="12"/><circle cx="-36" cy="-388" r="12"/></g>`
    + ink('M20,-356 V-404 Q20,-410 26,-410 H60 Q66,-410 66,-404 V-356 Z', '#e9e4dc', 5) + line('M34,-420 q-6,-14 2,-26 M50,-420 q-6,-14 2,-26', '#fff', 4, 'opacity=".0"')
    + `<rect x="-128" y="-270" width="200" height="104" rx="6" fill="#f4ead0" stroke="${INK}" stroke-width="5"/>${txt(-28, -230, 'TROCO MÁX.', 28, '#2a1d17')}${txt(-28, -188, 'R$ 20', 40, '#c0303a')}</g>`; }

function onibus(t, c, o = {}) {
  GID = 0;
  const mov = o.moving !== false, tm = mov ? t : 2.2, lights = o.lights ?? 1;
  const falha = Math.sin(t * 2.7) > 0.86 && Math.sin(t * 37) > 0 ? 0.35 : 1, fl = lights * (o.flicker === false ? 1 : falha), fl2 = lights * (0.93 + 0.07 * Math.sin(t * 29));
  const osv = o.osvaldo, grupo = o.group ? (o.group === true ? {} : o.group) : null, sO = osv ? osvS(osv.u ?? 0) : 0, flash = osv ? (osv.flash || 0) : 0, dir = osv ? (osv.dir ?? 1) : 1;
  const luz0 = lights > 0.35 ? LFLUO : { dir: [-0.8, -0.5], rim: '#7f9fe0', rimW: 6 };
  let s = `<rect x="-600" y="-400" width="2400" height="2900" fill="#1a2433"/>`;
  // ---- vidro traseiro
  s += `<clipPath id="onBack"><rect x="400" y="660" width="280" height="190" rx="14"/></clipPath><g clip-path="url(#onBack)"><rect x="380" y="640" width="320" height="230" fill="#141c3a"/>`;
  for (let i = 0; i < 6; i++) { const ph = (tm * 0.5 + i / 6) % 1; s += `<circle cx="${f1(540 + (i % 2 ? 1 : -1) * (26 + ph * 240))}" cy="${f1(706 - ph * 34)}" r="${f1(3 + ph * 13)}" fill="#ffd36b" opacity="${(0.9 - ph * 0.6).toFixed(2)}"/>`; }
  s += `<g transform="translate(380,820) scale(.22)">${cityRow(t, 0, '#1d2850', -tm * 200, 3000).replace(/<rect x="(\d{4,}|-[3-9]\d\d|-\d{4,})[^>]*>/g, '')}</g>${orvalho((u, v) => [400 + u * 280, 660 + v * 190], 46, 5, t, 1.7, 0.45, 3)}<path d="M420,660 h50 l-60,150 v-120 Z" fill="#fff" opacity=".06"/></g><rect x="400" y="660" width="280" height="190" rx="14" fill="none" stroke="${INK}" stroke-width="8"/><rect x="408" y="668" width="264" height="174" rx="10" fill="none" stroke="#3a4a66" stroke-width="3"/>`;
  s += `<g transform="translate(596,670) scale(.36)">${SAIDA}</g>`;
  // ---- paredes
  s += ink('M-600,-400 L400,640 L400,880 L-600,2500 Z', '#2c3a52', 6) + ink('M1680,-400 L680,640 L680,880 L1680,2500 Z', '#283650', 6);
  for (const sd of [-1, 1]) {
    s += ink(wq(sd, 0, 1, 1, 2), '#0f1830', 6);
    // luzes lá fora
    if (mov) for (let i = 0; i < 3; i++) { const u = (tm * 0.55 + i / 3 + (sd > 0 ? 0.33 : 0)) % 1, u1 = u + 0.03 + 0.1 * u; s += `<path d="${wq(sd, u, u1, 1, 2)}" fill="#ffcf7a" opacity="${(0.5 * Math.sin(u * Math.PI)).toFixed(2)}" ${SCR}/>`; }
    else { const r = rng(sd + 40); let d = ''; for (let i = 0; i < 14; i++) { const u = r() * r() * 0.6, p = wall(sd, u, 1.45 + r() * 0.3); d += dot(p[0], p[1], 2 + u * 14); } s += fill(d, '#ffb347', `opacity="${(0.4 + 0.05 * Math.sin(t * 3)).toFixed(2)}"`); }
    // embaçado, orvalho e reflexo por janela
    for (let i = 0; i < 6; i++) { const a = PIL[i], b = PIL[i + 1], fn = (u, v) => wall(sd, lerp(a, b, u), 1.02 + v * 0.95);
      s += fill(wq(sd, a, b, 1.66, 2), '#9fc4d8', 'opacity=".13"') + (i ? orvalho(fn, [0, 10, 16, 22, 30, 34][i], 100 + i + sd * 20, t, 0.9 + i * 0.5, 0.42, i > 2 ? 3 : 1) : '');
      if (i > 1) s += fill(pl([fn(0.1, 0), fn(0.35, 0), fn(0.2, 0.9), fn(0.02, 0.9)]), '#bfe8ff', `opacity="${(0.08 * fl2 + 0.02).toFixed(3)}"`); }
    // colunas, borracha e trilho da janela basculante
    for (let i = 1; i < 7; i++) { const u = PIL[i], w = 0.004 + u * 0.05; s += ink(wq(sd, u - w, u + w, 0.98, 2.02), '#35455f', 4); if (i < 6) s += line(pl([wall(sd, u + w, 1.32), wall(sd, PIL[i + 1] - 0.004 - PIL[i + 1] * 0.05, 1.32)], false), '#3f5270', 2 + u * 16); }
    s += line(pl([wall(sd, 0, 2.08), wall(sd, 1, 2.08)], false), '#50648a', 4) + line(pl([wall(sd, 0, 2.3), wall(sd, 1, 2.3)], false), '#1d2839', 5) + line(pl([wall(sd, 0, 0.55), wall(sd, 1, 0.55)], false), '#1f2a3d', 3);
  }
  // cartazes acima das janelas
  s += naParede(1, 0.06, 0.13, 0.14, 0.9, 200, 130, CARTAZ.vacina) + naParede(1, 0.15, 0.245, 0.14, 0.9, 200, 130, CARTAZ.vagas) + naParede(1, 0.29, 0.44, 0.16, 0.88, 200, 130, CARTAZ.curso);
  s += naParede(-1, 0.13, 0.215, 0.14, 0.9, 200, 130, CARTAZ.lugar) + naParede(-1, 0.045, 0.1, 0.14, 0.9, 200, 130, CARTAZ.sumiu);
  // adesivos e martelinho
  s += naParede(1, 0.205, 0.3, 1.74, 1.96, 200, 60, SAIDA) + naParede(1, 0.115, 0.17, 1.72, 1.95, 200, 60, SAIDA) + naParede(-1, 0.105, 0.165, 1.72, 1.95, 200, 60, SAIDA);
  s += naParede(1, 0.193, 0.2, 1.1, 1.3, 30, 60, `<path d="M-20,0 H50 V18 H-20 Z M8,18 H22 V74 H8 Z" fill="#e0302a" stroke="${INK}" stroke-width="5"/>`);
  s += naParede(1, 0.2, 0.32, 2.2, 2.62, 200, 130, `<text x="8" y="70" ${FT} font-size="58" fill="#dfe6f0" opacity=".5" transform="rotate(-8 60 60)">ZN 031</text><path d="M10,92 q70,-26 160,-22" stroke="#dfe6f0" stroke-width="6" fill="none" opacity=".45"/>`);
  s += naParede(-1, 0.2, 0.27, 2.12, 2.5, 200, 130, `<path d="M20,110 l30,-80 l26,60 l30,-70 l20,90 M130,40 q50,-20 40,30 q-20,40 -44,10" stroke="#11131a" stroke-width="10" fill="none" opacity=".6"/>`);
  // porta traseira (parede esquerda, entre a 2ª e a 3ª fileira)
  const rd = o.rearDoor || 0; s += ink(wq(-1, 0.058, 0.1, 0.92, 2.9), rd > 0.05 ? '#0a1024' : '#42536f', 5);
  if (rd > 0.05) s += fill(wq(-1, 0.058, 0.1, 0.95, 2.88), '#a9c4e8', `opacity="${0.3 * rd}"`) + halo(320, 860, 90 * rd, '#bcd8ff', 0.4 * rd, 150 * rd);
  for (const [a, b] of [[0.058, 0.079], [0.079, 0.1]]) { const b2 = lerp(b, a + 0.003, rd), a2 = a; s += ink(wq(-1, a2, b2, 0.95, 2.88), '#93a2b2', 4) + (rd < 0.6 ? ink(wq(-1, a2 + 0.004, b2 - 0.004, 1.1, 2.3), '#101b34', 3) : ''); }
  // ---- teto
  s += ink('M-600,-400 L400,640 H680 L1680,-400 Z', '#202b3e', 6);
  s += [0.03, 0.08, 0.16, 0.3, 0.55].map(u => line(`M${400 - 1000 * u},${640 - 1040 * u} H${680 + 1000 * u}`, '#2f3d55', 2 + u * 8)).join('');
  const tube = (a, b, k) => fill(a, '#dffaf4', `opacity="${(0.12 + 0.8 * k).toFixed(2)}" stroke="${INK}" stroke-width="4"`) + (k > 0.5 ? line(b, '#ffffff', 7, 'opacity=".6"') : '');
  s += tube('M90,-400 L500,640 L520,640 L250,-400 Z', 'M175,-380 L509,636', fl) + tube('M990,-400 L580,640 L560,640 L830,-400 Z', 'M905,-380 L571,636', fl2);
  s += line('M330,-90 L390,-90 M302,60 L446,60 M690,60 L778,60 M730,-90 L806,-90', INK, 6);
  s += ink('M514,420 h52 l8,54 h-68 Z', '#4a5870', 4) + line('M518,434 h44 M514,448 h52 M512,462 h56', '#1b2433', 4); // saída de ar
  // letreiro interno
  s += CORR(-1) + CORR(1);
    // ---- chão
  s += fill('M-600,2500 L400,880 H680 L1680,2500 Z', '#1c1f2a') + ink('M380,880 L700,880 L1000,2500 L80,2500 Z', '#2a2f3d', 5) + line(PISO[0], '#414a5e', 4) + line(PISO[1], '#1b202b', 4);
  s += fill('M380,880 h9 L108,2500 H80 Z M700,880 h-9 L972,2500 h28 Z', '#c99a2e', 'opacity=".75"');
  s += fill('M560,900 L640,900 L760,2500 L470,2500 Z', '#cfeee8', `opacity="${(0.07 * fl2).toFixed(3)}"`); // reflexo da luz no piso
  { const y = chao(0.52); s += fill(`M${lerp(380, 80, (y - 880) / 1620) + 10},${y + 6} H${lerp(700, 1000, (y - 880) / 1620) - 10} v20 H${lerp(380, 80, (y - 880) / 1620) + 6} Z`, '#c99a2e', 'opacity=".8"'); }
  // papéis no chão
  s += `<g transform="translate(610,1330) rotate(18) scale(1,.5)">${ink('M-26,-20 L22,-26 L28,18 L-20,24 Z', '#e6e0d0', 3)}<path d="M-16,-8 L16,-12 M-14,2 L18,-2" stroke="#8a8478" stroke-width="3"/></g><g transform="translate(470,1560) rotate(-12) scale(1.3,.6)">${ink('M-60,-34 L50,-40 L62,30 L-52,40 Z', '#cfc9b8', 4)}<path d="M-46,-22 L40,-27 M-44,-6 L0,-8 M-42,8 L2,6 M-40,22 L6,20 M12,-8 L46,-10 L50,16 L16,18 Z" stroke="#77715f" stroke-width="5" fill="none"/></g><g transform="translate(505,1010) scale(.5,.28)">${ink('M-26,-20 L22,-26 L28,18 L-20,24 Z', '#d8d2c0', 3)}</g><g transform="translate(655,1690) rotate(74)">${ink('M-16,-34 H16 L11,28 H-11 Z', '#f0f0ea', 4)}<rect x="-14" y="-14" width="28" height="14" fill="#c0303a"/></g><g transform="translate(560,1185) rotate(-20) scale(1,.5)">${ink('M-12,-9 L14,-12 L16,8 L-10,12 Z', '#f2b33a', 3)}</g>`;

  // ---- itens em ordem de profundidade
  const itens = [], poeiraLuz = [];
  const lz = lights > 0.35 ? 1 : 0;
  // banco do fundo
  itens.push([0.24, () => { let g = `<g transform="translate(540,905) scale(.24)">${obj('M-540,-430 Q-540,-470 -500,-470 H500 Q540,-470 540,-430 V0 H-540 Z', '#2e5aa0', '#1d3c70', 14)}`;
    for (const k of [-432, -216, 0, 216, 432]) g += `<g transform="translate(${k},0) scale(.72,1)">${line(ESTAMPA[0], '#6f9be0', 6, 'opacity=".5"')}${line(ESTAMPA[1], '#f2b33a', 5, 'opacity=".45"')}</g>`;
    g += line('M-324,-460 V0 M-108,-460 V0 M108,-460 V0 M324,-460 V0', '#152c55', 9) + line('M-510,-432 H510', '#8fb4ee', 8, 'opacity=".6"') + '</g>';
    const almof = `<g transform="translate(540,905) scale(.24)">${obj('M-560,-40 H560 V140 H-560 Z', '#2a5394', '#1a3666', 10)}${line('M-560,-32 H560', '#7ea6e8', 7, 'opacity=".7"')}${line('M-324,-30 V136 M-108,-30 V136 M108,-30 V136 M324,-30 V136', '#152c55', 9)}${ink('M-540,140 H540 V250 H-540 Z', '#1b2230', 6)}</g>`;
    if (osv && !osv.hide && rise < 1) { const who = quem(osv.who || 'osvaldo'), y = lerp(905, 878, ease(rise)), P = osv.pose || (flash > 0.01 ? { ...POSE_LANT, head: 3 } : null) || { ...POSES.idle, uaL: 22, faL: -125, head: (osv.who === 'osvaldo_z' ? 0 : 4) };
      g += drawChar({ who, pose: P, face: osv.face || { blink: blinkAt(t), brow: 'worry' }, light: osv.light || luz0, x: 540, y, scale: 0.24, legs: false, t }) + almof + pernas(who, 540, y, 0.24, luz0);
      if (flash > 0) { const m = mao(P, 'R'); const L = { x: 540 + m.x * 0.24, y: y + m.y * 0.24 }; g += lente(L.x, L.y, 0.24, flash); alvo = L; }
      if (osv.watch) g += halo(506, 860, 44, '#7dffb0', 0.8) + `<circle cx="506" cy="860" r="${f1(6 + 3 * Math.sin(t * 25))}" fill="#7dffb0"/>`;
    } else g += almof;
    return g; }]);
  const rise = osv ? clamp((osv.u ?? 0) / 0.06) : 1; let alvo = null;
  // luz da lanterna: onde ela bate
  const sweep = osv ? (osv.sweep ?? Math.sin(t * 1.5)) : 0; let e = null;
  if (flash > 0.01) { const s2 = clamp(sO + (dir > 0 ? 0.13 : -0.09), 0.23, 1.02), k = Math.abs(sweep), kk = ease(clamp((k - 0.25) / 0.6)); e = { s: s2, x: 542 + Math.sign(sweep) * lerp(k * 90, 470, kk) * s2, y: lerp(chao(s2), chao(s2) - 560 * s2, kk), rx: lerp(250, 200, kk) * s2, ry: lerp(80, 220, kk) * s2 }; }
  // fileiras
  const pax = { 3: ['marta', null], 2: [null, 'nina'], 1: [null, 'kaua'], 0: ['zelia', null] };
  ROWS.forEach(([xl, xr, y, sc], r) => itens.push([sc, () => { let g = '';
    [xl, xr].forEach((x, k) => { const who = pax[r][k], ov = (o.pax || {})[who] || {}, i = r * 2 + k, sd = k ? 1 : -1; g += encosto(x, y, sc, i + (r > 1 ? 1 : 0));
      let depois = '';
      if (who && !ov.hide && !grupo) {
        const per = e && dir > 0 ? clamp(1 - Math.abs(e.s - sc) / 0.14) * clamp(sd * sweep * 1.6 - 0.1) : 0, olhaO = osv && (osv.u || 0) > 0 ? sO : 0, atras = olhaO && olhaO < sc;
        const L = ov.light || luz0, prop = ov.prop; let P = ov.pose || { ...(prop ? POSE_COLO : POSES.idle), torso: per * 5 * sd, head: Math.sin(t * 1.3 + r) * 3 + (osv ? -5 * sd : 0) + per * 12 * sd };
        const F = ov.face || { look: osv && olhaO ? [-sd * (atras ? 0.9 : 0.7), atras ? -0.1 : 0.1] : [0, 0.2], turn: osv && olhaO ? -sd * (atras ? 0.45 : 0.3) * (1 - per) + sd * 0.3 * per : 0, brow: per > 0.2 ? 'fear' : olhaO ? 'worry' : (o.paxBrow || 'neutral'), wide: per > 0.2 ? 0.5 * (1 - per) : 0, blink: Math.max(blinkAt(t, r * 0.7 + k), per > 0.55 ? 0.94 : 0) };
        const yy = y + per * 26 * sc;
        g += drawChar({ who, pose: P, face: F, light: per > 0.15 ? { dir: [-sd * 0.9, -0.3], rim: '#fff3c4', rimW: 11 } : L, x, y: yy, scale: sc, legs: false, t });
        depois = pernas(who, x, y, sc, L);
        if (prop) { const pp = typeof prop === 'function' ? prop(t) : PROP[prop] ? PROP[prop](t, L, ov.propOn || 0) : prop; depois += `<g transform="translate(${x},${yy}) scale(${sc})">${pp}${typeof prop === 'string' && PROP[prop] ? MAOS_COLO(who, P, L) : ''}</g>`;
          if (prop === 'celular') { const gl = ov.propOn ?? 1; depois += halo(x, yy - 330 * sc, 210 * sc, '#bfe6ff', 0.55 * gl); } }
        if (o.cold !== false && !(ov.semBafo)) depois += bafo(t, x + 72 * sc, yy - 345 * sc, sc, r * 0.23 + k * 0.4);
      }
      g += assento(x, y, sc, i) + depois; });
    // barras (afastadas dos rostos)
    if (!o.noPoles) { const B = [[[362, 1], [630, 1]], [[null], [null]], [[492, 0], [606, 0]], [[504, 1], [584, 0]]][r]; B.forEach(([x, b]) => { if (x) g += barra(x, sc, b, o); }); }
    return g; }]));
  // catraca e cobrador
  if (o.catraca !== false) { itens.push([0.5201, () => cobrador()]); itens.push([0.5202, () => catraca(t, o.giro ?? (osv ? sstep(0.485, 0.565, sO) : 0))]); }
  // alças
  for (const q of [0.3, 0.37, 0.44, 0.52, 0.62]) itens.push([q + 0.003, () => alcas(tm === t ? t : t * 0.4, q, -1, mov) + alcas(tm === t ? t + 1 : t * 0.4, q, 1, mov)]);
  const LED = o.led || 'PRÓX. PARADA'; const ledS = line('M462,470 V512 M618,470 V512', INK, 9) + obj('M434,506 H646 V562 H434 Z', '#2a3040', '#171b26', 4) + `<rect x="442" y="513" width="196" height="42" fill="#0b0d12"/>` + txt(540, 543, LED, f1(Math.min(26, 158 / (LED.length * 0.8))), '#ffb02e', `opacity="${lights > 0.1 ? 1 : 0.12}"`); itens.push([0.47, () => ledS]);
  // Osvaldo no corredor
  if (osv && !osv.hide && rise >= 1) itens.push([sO, () => { const st = o.osvaldoParado || osv.parado ? 0 : Math.sin(t * 5.2), who = quem(osv.who || 'osvaldo'), y = quadrilEmPe(sO) - Math.abs(st) * 7 * sO, L = osv.light || luz0;
    const w = { thL: 3 + st * 3, shL: -Math.max(0, st) * 5, thR: -3 + st * 3, shR: Math.max(0, -st) * 5, torso: st * 1.6 };
    const P = { ...(osv.pose || (dir > 0 ? { ...POSE_LANT, head: -st * 2 + 4 } : { ...POSE_COSTAS, head: 3 })), ...(osv.pose && osv.pose.torso != null ? {} : w), ...(osv.parado ? {} : { thL: w.thL, shL: w.shL, thR: w.thR, shR: w.shR }) };
    const x = 542 + st * 4 * sO, a = { pose: P, light: L, x, y, scale: sO, t };
    if (dir > 0) { let g = drawChar({ ...a, who, face: osv.face || { look: [0, 0], blink: blinkAt(t) } }); const m = mao(P, 'R'); alvo = { x: x + m.x * sO, y: y + m.y * sO };
      if (osv.lanterna !== false) g += lente(alvo.x, alvo.y, sO, flash) + `<g transform="translate(${f1(x)},${f1(y)}) scale(${sO})">${part(dot(m.x + 30, m.y + 18, 20), CAST[who].skin, L, 0, 6)}</g>`;
      return g; }
    const m = mao(P, 'L'); alvo = { x: x + m.x * sO, y: y + m.y * sO };
    return (e ? feixe(alvo, e, flash) + halo(x, y - 230 * sO, 420 * sO, '#fff3c4', 0.75 * flash) : '') + costas(osv.who || 'osvaldo', a); }]);
  itens.sort((a, b) => a[0] - b[0]).forEach(k => { s += k[1](); });

  // ---- porta da frente (parede esquerda, na frente da Zélia)
  const dp = o.door || 0; s += ink(wq(-1, 0.3, 0.62, 0.7, 3.05), '#111a2a', 7) + fill(wq(-1, 0.315, 0.6, 0.85, 3), '#0c1428');
  if (dp > 0.05) s += halo(wall(-1, 0.42, 2)[0], 900, 260, '#a9c4e8', 0.35 * dp, 620);
  for (const [a, b, k] of [[0.315, 0.455, 0], [0.46, 0.6, 1]]) { const a2 = k ? lerp(a, b - 0.03, dp) : a, b2 = k ? b : lerp(b, a + 0.03, dp); s += ink(wq(-1, a2, b2, 0.85, 3), '#b4c0ca', 6) + (dp < 0.7 ? ink(wq(-1, a2 + 0.018, b2 - 0.018, 1.0, 2.35), '#111c36', 5) + orvalho((u, v) => wall(-1, lerp(a2 + 0.02, b2 - 0.02, u), 1.02 + v * 1.3), 20, 60 + k, t, 3.5, 0.4, 2) + line(pl([wall(-1, (a2 + b2) / 2, 2.45), wall(-1, (a2 + b2) / 2, 2.8)], false), '#7f8d99', 10) : ''); }
  if (dp < 0.4) s += naParede(-1, 0.335, 0.435, 2.42, 2.62, 200, 60, `${ink(rect(0, 0, 200, 60), '#f2b33a', 5)}${txt(100, 26, 'NÃO FIQUE', 24, '#1a1a20')}${txt(100, 51, 'NA PORTA', 24, '#1a1a20')}`);

  // ---- escuro (luzes apagadas)
  if (lights < 0.99) s += `<rect x="-600" y="-400" width="2400" height="2900" fill="#0a1230" opacity="${(0.62 * (1 - lights)).toFixed(2)}" style="mix-blend-mode:multiply"/><rect x="-600" y="-400" width="2400" height="2900" fill="#050a1c" opacity="${(0.36 * (1 - lights)).toFixed(2)}"/>`;
  else if (falha < 1 && o.flicker !== false) s += `<rect x="-600" y="-400" width="2400" height="2900" fill="#050a1c" opacity=".22"/>`;
  s += halo(540, 640, 420, '#bff5ea', 0.2 * fl2, 260);
  if (o.stop) s += halo(362, chao(0.6) - 480, 60, '#ff5040', 0.8) + halo(622, chao(0.45) - 360, 50, '#ff5040', 0.8);
  // lanterna indo pro fundo: a luz contorna o corpo (recorta a silhueta para não clarear as costas)
  if (e && alvo && dir < 0 && rise >= 1) { const y = quadrilEmPe(sO), X = v => f1(542 + v * sO), Y = v => f1(y + v * sO); s += `<clipPath id="onSil"><path clip-rule="evenodd" d="M-600,-400 H1800 V2500 H-600 Z M${X(-60)},${Y(-310)} C${X(-130)},${Y(-400)} ${X(-110)},${Y(-552)} ${X(0)},${Y(-552)} C${X(110)},${Y(-552)} ${X(130)},${Y(-400)} ${X(60)},${Y(-310)} L${X(112)},${Y(-290)} L${X(140)},${Y(20)} L${X(92)},${Y(40)} L${X(88)},${Y(445)} H${X(-88)} L${X(-92)},${Y(40)} L${X(-140)},${Y(-60)} L${X(-112)},${Y(-290)} Z"/></clipPath><g clip-path="url(#onSil)">${halo(lerp(542, e.x, 0.45), y - 200 * sO, 620 * sO, '#fff3c4', 0.6 * flash, 560 * sO)}${feixe({ x: 542 + Math.sign(sweep) * 60 * sO, y: y - 150 * sO }, e, 0.9 * flash)}</g>`; }
  // lanterna vindo pra câmera: feixe por cima de tudo que está atrás dela
  if (e && alvo && (dir > 0 || rise < 1)) s += feixe(alvo, e, flash) + halo(alvo.x, alvo.y, 230 * sO, '#fff6d6', 0.95 * flash) + `<circle cx="${f1(alvo.x)}" cy="${f1(alvo.y)}" r="${f1(20 * sO)}" fill="#fff" opacity="${flash}"/>` + line(`M${f1(alvo.x - 210 * sO)},${f1(alvo.y)} H${f1(alvo.x + 210 * sO)}`, '#fff6d6', 5 * sO, `opacity="${0.4 * flash}" ${SCR}`);
  if (lights < 0.5 && osv && quem(osv.who || 'osvaldo') !== 'osvaldo' && dir > 0 && rise >= 1) { const q = quadrilEmPe(sO) - 432 * sO; s += halo(542 - 38 * sO, q, 40 * sO, '#eaffd8', 0.6) + halo(542 + 38 * sO, q, 40 * sO, '#eaffd8', 0.6); }

  // ---- grupo em pé em volta do mapa (ep. 04)
  if (grupo) { const PG = { marta: { ...POSE_COLO, torso: 6, head: 6 }, kaua: { ...POSES.idle, torso: 7, head: 8, uaR: -40, faR: -6 }, zelia: { ...POSE_COLO, torso: 8, head: 4 }, nina: { ...POSE_COLO, torso: -7, head: -8, uaL: 40, faL: 6 } };
    for (const id of ['kaua', 'nina', 'marta', 'zelia']) { const g = (grupo.pax || {})[id] || (o.pax || {})[id] || {}; if (g.hide) continue; const [x, sc, dy] = EMPE[id], sd = x > 820 ? -1 : 1, y = quadrilEmPe(sc) + dy;
      s += drawChar({ who: id, pose: g.pose || { ...PG[id], head: PG[id].head + Math.sin(t * 1.1 + x) * 1.6 }, face: g.face || { look: [sd * 0.7, 0.8], turn: sd * 0.35, brow: 'neutral', smile: grupo.smile ?? 0, blink: blinkAt(t, x / 300) }, light: g.light || luz0, x, y, scale: sc, t });
      if (g.prop && PROP[g.prop]) s += `<g transform="translate(${x},${y - 20}) scale(${sc})">${PROP[g.prop](t, luz0, g.propOn || 0)}${MAOS_COLO(id, POSE_COLO, luz0)}</g>`;
      if (o.cold !== false) s += bafo(t, x + 72 * sc, y - 345 * sc, sc, x / 700); } }

  // ---- posto do motorista
  if (o.bento || grupo) { const b = o.bento || {}, L = b.light || luz0;
    if (!grupo) { // divisória de acrílico com aviso, garrafa e capa pendurada
      s += `<path d="M905,1000 H1240 V2000 H905 Z" fill="#9fd4e8" opacity=".1"/>` + ink('M893,985 h18 V2000 h-18 Z M893,985 H1240 v20 H893 Z', '#4a5668', 5) + line('M960,1040 l-34,150 M1010,1040 l-60,260', '#dff6ff', 9, 'opacity=".16"');
      s += `<g transform="translate(930,1060)">${ink(rect(0, 0, 140, 92, 6), '#f4ead0', 5)}${txt(70, 32, 'FALE COM O', 18, '#2a1d17')}${txt(70, 54, 'MOTORISTA SÓ', 16, '#2a1d17')}${txt(70, 78, 'NA PARADA', 21, '#c0303a')}</g>`; }
    s += ink('M690,1420 Q690,1376 734,1376 H906 Q950,1376 950,1420 V1960 H690 Z', '#23283a', 7) + line('M716,1420 V1900 M924,1420 V1900', '#3c445e', 7);
    const P = b.pose || (grupo ? { ...POSES.idle, uaL: 26, faL: -48, uaR: -26, faR: 48, head: -4 } : { ...POSES.idle, uaL: 30, faL: -60, uaR: -30, faR: 60, head: Math.sin(t * 0.8) * 2 });
    s += drawChar({ who: 'bento', pose: P, face: b.face || (grupo ? { look: [-0.7, 0.1], turn: -0.25, smile: grupo.smile ?? 0, blink: blinkAt(t) } : { look: [0, 0.3], brow: 'worry', blink: blinkAt(t) }), light: L, x: 820, y: 1720, scale: 1, legs: false, t });
    s += line('M772,1424 L868,1700', '#15171e', 22) + line('M772,1424 L868,1700', '#2c303c', 12); // cinto
    if (o.cold !== false) s += bafo(t, 896, 1378, 1, 0.5);
    // painel visto por trás e volante
    s += ink('M-600,2500 V1900 Q200,1850 420,1880 L520,1800 Q780,1760 1060,1800 L1240,1860 V2500 Z', '#15181f', 7) + line('M424,1884 L522,1806 Q780,1768 1058,1806', '#39404e', 7);
    s += `<g transform="translate(560,1826)"><rect x="-14" y="-4" width="60" height="16" fill="#5dff9a" opacity=".5"/></g>`;
    s += `<g transform="translate(800,1720) rotate(${f1(mov && !grupo ? Math.sin(t * 0.9) * 6 : 0)})"><ellipse rx="262" ry="96" fill="none" stroke="${INK}" stroke-width="48"/><ellipse rx="262" ry="96" fill="none" stroke="#22252e" stroke-width="36"/><path d="M-240,-30 Q-120,-98 0,-98 Q120,-98 240,-30" fill="none" stroke="#4a5060" stroke-width="7"/><path d="M-70,0 H70 M0,0 V96 M-250,6 L-60,0 M250,6 L60,0" stroke="#1a1d25" stroke-width="30"/><ellipse rx="66" ry="30" fill="#2a2e39" stroke="${INK}" stroke-width="6"/>${txt(0, 9, '1040', 24, '#8a94a8')}</g>`;
    for (const k of ['L', 'R']) { const m = mao(P, k); if (!b.semMaos && !b.pose) s += `<g transform="translate(820,1720)">${part(dot(m.x, m.y, 29), CAST.bento.skin, L, 0, 9, `<path d="M${f1(m.x - 12)},${f1(m.y + 4)} v18 M${f1(m.x + 1)},${f1(m.y + 6)} v18 M${f1(m.x + 13)},${f1(m.y + 4)} v16" stroke="${CAST.bento.skin[1]}" stroke-width="4"/>`)}</g>`; }
    if (grupo && grupo.map !== false) { // mapa aberto no volante
      s += `<g transform="translate(790,1770) rotate(-2)">${part('M-290,-62 L-150,-86 L0,-62 L150,-86 L290,-62 L320,96 L160,74 L0,100 L-160,74 L-320,96 Z', ['#e9dfc0', '#b9ab84'], L, 0, 10, '<path d="M-150,-86 L-160,74 M0,-62 V100 M150,-86 L160,74" stroke="#a89a72" stroke-width="5"/><path d="M-260,20 Q-180,-40 -90,10 T80,-10 T290,30 M-120,-70 Q-90,20 -130,90 M60,-70 Q90,10 40,90" stroke="#9fb8a0" stroke-width="7" fill="none"/>')}<path d="M-200,40 Q-120,-30 -20,24 T190,-14" fill="none" stroke="#e04a2a" stroke-width="10" stroke-dasharray="20 12"/><circle cx="-200" cy="40" r="15" fill="#2f6fd0" stroke="${INK}" stroke-width="5"/><path d="M190,-14 l-18,-34 a20,20 0 1 1 36,0 Z" fill="#c0303a" stroke="${INK}" stroke-width="5"/></g>` + halo(790, 1700, 330, '#ffe6b0', 0.28, 150);
      for (const k of ['L', 'R']) { const sx = k === 'L' ? -1 : 1; s += `<g transform="translate(${790 + sx * 268},1756)">${part(dot(0, 0, 32), CAST.bento.skin, L, 0, 9, `<path d="M${-sx * 6},-8 h${-sx * 22} M${-sx * 6},4 h${-sx * 24} M${-sx * 6},16 h${-sx * 20}" stroke="${CAST.bento.skin[1]}" stroke-width="4"/>`)}</g>`; } }
  }
  // retrovisor interno, com a fitinha
  if (o.espelho !== false) { s += `<g transform="translate(540,140)"><rect x="-8" y="-540" width="16" height="540" fill="#111"/>${obj('M-300,-20 H300 Q330,-20 330,10 V120 Q330,150 300,150 H-300 Q-330,150 -330,120 V10 Q-330,-20 -300,-20 Z', '#2a2d33', '#16181c', 6)}<rect x="-300" y="0" width="600" height="130" rx="18" fill="#3c4c66"/><path d="M-120,130 L-40,50 H60 L140,130 Z" fill="#2a3448"/><path d="M-96,0 L-44,50 M96,0 L64,50" stroke="#dffaf4" stroke-width="12" opacity="${(0.6 * fl2).toFixed(2)}"/><path d="M-270,10 h110 l-90,112 h-20 Z" fill="#fff" opacity=".1"/></g>`; }
  s += dustQ(t, [[200, 0], [880, 0], [880, 1200], [200, 1200]], 26, 4, '#e0fff8');
  return s;
}
SETS.onibus = { draw: onibus, ref: { x: 540, y: 960 }, grade: '#0e2a2e', shake: true };
// ---------- mãos grandes (close) ----------
const cima = (w, L) => { const r = w / 2; return `M${-r},0 L${-r * 0.92},${-L} A${r * 0.92},${r * 0.92} 0 0 1 ${r * 0.92},${-L} L${r},0 A${r},${r} 0 0 1 ${-r},0 Z`; };
// dedo que aponta para cima a partir de (x,y): duas falanges, dobra b, unha opcional
const dedo = (x, y, a, w, L1, L2, b, cols, L, op = {}) => `<g transform="translate(${x},${y}) rotate(${a})">${part(cima(w, L1), cols, L, a, 9, op.ruga ? line(`M${-w * 0.3},${-L1 * 0.5} q${w * 0.3},8 ${w * 0.6},0 M${-w * 0.3},${-L1 * 0.5 - 12} q${w * 0.3},8 ${w * 0.6},0`, cols[1], 4) : '')}<g transform="translate(0,${-L1}) rotate(${b})">${part(cima(w * 0.93, L2), cols, L, a + b, 8, (op.unha ? `<path d="M${-w * 0.24},${-L2 - w * 0.02} Q${-w * 0.26},${-L2 - w * 0.4} 0,${-L2 - w * 0.4} Q${w * 0.26},${-L2 - w * 0.4} ${w * 0.24},${-L2 - w * 0.02} Q0,${-L2 + w * 0.12} ${-w * 0.24},${-L2 - w * 0.02} Z" fill="${op.unha}" stroke="${cols[1]}" stroke-width="4"/>` : '') + line(`M${-w * 0.26},-6 q${w * 0.26},9 ${w * 0.52},0`, cols[1], 4))}</g></g>`;
const LPAINEL = { dir: [-0.4, -0.9], rim: '#a8fff0', rimW: 7 };

// =====================================================================
// SETS.painel — close do painel do motorista
// =====================================================================
function ponteiro(x, y, r, v, a0, a1, col) { const a = lerp(a0, a1, clamp(v)); return `<g transform="translate(${x},${y}) rotate(${f1(a)})"><path d="M-7,${r * 0.18} L0,${-r * 0.8} L7,${r * 0.18} Z" fill="${col}" stroke="${INK}" stroke-width="3"/></g><circle cx="${x}" cy="${y}" r="${r * 0.12}" fill="#2a2e39" stroke="${INK}" stroke-width="4"/>`; }
const escala = (x, y, r, a0, a1, n, m) => { let a = '', b = ''; for (let i = 0; i <= n; i++) { const q = lerp(a0, a1, i / n) * D2R, S = Math.sin(q), C = -Math.cos(q), g = i % m === 0, r1 = r * (g ? 0.76 : 0.84); const d = `M${f1(x + S * r1)},${f1(y + C * r1)} L${f1(x + S * r * 0.93)},${f1(y + C * r * 0.93)} `; g ? a += d : b += d; } return line(a, '#e8f4ff', 6) + line(b, '#8fa6c0', 3); };
function foto(x, y, rot, s) { // Júlia na polaroide, presa com fita
  let who = 'julia'; if (!CAST.julia) { who = 'oni_julia'; CAST.oni_julia = CAST.oni_julia || { ...CAST.marta, skin: ['#c98d66', '#9a6247'], hair: ['#2a1d17', '#120c09'], top: ['#f2b33a', '#b87f1e'], topIn: '#8a5a10', badge: false, eye: '#2a1810' }; }
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-104,-124 H112 V150 H-104 Z" fill="#000" opacity=".35"/>${ink(rect(-110, -132, 220, 276, 4), '#f6f1e4', 6)}<clipPath id="onFoto"><rect x="-94" y="-116" width="188" height="196"/></clipPath><g clip-path="url(#onFoto)"><rect x="-94" y="-116" width="188" height="196" fill="#8fd0ee"/><path d="M-94,20 Q-40,-20 10,14 T94,4 V80 H-94 Z" fill="#5a9a54"/><path d="M-94,-6 l30,-24 l30,24 v40 h-60 Z M40,-10 l24,-20 l30,22 v40 h-54 Z" fill="#f4ead0" stroke="${INK}" stroke-width="3"/><path d="M-98,-4 l34,-28 l34,28 M36,-8 l28,-24 l34,24" stroke="#c0503a" stroke-width="7" fill="none"/>${drawChar({ who, pose: { ...POSES.idle, head: 5 }, face: { smile: 1, look: [0, 0] }, light: { dir: [-0.5, -0.8], rim: '#fff0c0', rimW: 6 }, x: 0, y: 146, scale: 0.42, legs: false, t: 0 })}</g><rect x="-94" y="-116" width="188" height="196" fill="none" stroke="${INK}" stroke-width="4"/>${txt(0, 122, 'JÚLIA', 32, '#3f6fa8', 'transform="rotate(-3)"')}<path d="M-50,-150 L52,-158 L56,-116 L-46,-108 Z" fill="#f2e6b0" opacity=".8" stroke="#a89a62" stroke-width="3"/></g>`;
}
function painel(t, c, o = {}) {
  GID = 0; const mov = o.moving !== false, tm = mov ? t : 3, L = LPAINEL, fuel = o.fuel || 0, door = o.door || 0, hand = o.hand || 0, tras = (o.which || 'tras') === 'tras';
  const pisca = fuel > 0 ? fuel * (o.blink === false ? 1 : 0.72 + 0.28 * Math.cos(t * 5)) : 0, bal = Math.sin(t * 1.9) * (mov ? 7 : 2) + Math.sin(t * 4.3) * (mov ? 2 : 0.4);
  // rua pelo para-brisa
  let s = par(c, 0.35, sky(-900, -700, 2900, 1500) + `<g transform="translate(-500,470) scale(.5)">${cityRow(t, 0, '#1d2850', 0, 5400)}</g>`);
  s += ink('M-900,440 H2000 V900 H-900 Z', '#232838', 5) + ink('M430,440 H560 L900,760 H40 Z', '#2b3042', 4);
  for (let i = 0; i < 5; i++) { const k = ((tm * 0.8 + i / 5) % 1) ** 2, y = 445 + k * 260; s += fill(pl([[494 - k * 8, y], [500 + k * 8, y], [500 + k * 14, y + 8 + k * 40], [492 - k * 14, y + 8 + k * 40]]), '#e8e0b0', 'opacity=".7"'); }
  for (let i = 0; i < 4; i++) { const k = ((tm * 0.35 + i / 4) % 1) ** 2, x = 580 + k * 900, y = 440 - k * 500; s += line(`M${x},${440 + k * 300} V${y} l${-30 - k * 130},${-4 - k * 10}`, '#12151e', 4 + k * 22) + halo(x - 30 - k * 130, y + 4, 24 + k * 170, '#ffcf7a', 0.9); }
  s += halo(500, 640, 560, '#fff1c0', 0.32, 200);
  s += orvalho((u, v) => [-60 + u * 1200, -20 + v * 600], 90, 12, t, 4.2, 0.4, 7);
  s += line(`M880,640 L${620 + Math.sin(t * 0.7) * 10},180`, INK, 22) + line(`M880,640 L${620 + Math.sin(t * 0.7) * 10},180`, '#2b303c', 12) + fill('M-900,-700 H2000 V40 Q540,-10 -900,40 Z', '#0b0d13') + line('M-900,42 Q540,-8 2000,42', '#2a303d', 10);
  // terço e fitinha pendurados no espelho
  s += `<g transform="translate(330,20) rotate(${f1(bal)})">${line('M-46,0 C-70,150 -40,260 0,300 C40,260 70,150 46,0', '#5a3a22', 4)}<g fill="#8a5630" stroke="${INK}" stroke-width="3">${[...Array(21)].map((_, i) => { const k = i / 20, a = k < 0.5 ? k * 2 : (1 - k) * 2, sg = k < 0.5 ? -1 : 1, m = 1 - a, bx = m ** 3 * 46 + 3 * m * m * a * 70 + 3 * m * a * a * 40, by = 3 * m * m * a * 150 + 3 * m * a * a * 260 + a ** 3 * 300; return `<circle cx="${f1(sg * bx)}" cy="${f1(by)}" r="${i % 5 === 0 ? 11 : 8}"/>`; }).join('')}</g><g transform="translate(0,300) rotate(${f1(bal * 0.6)})">${line('M0,0 V40', '#5a3a22', 4)}<circle cy="26" r="8" fill="#8a5630" stroke="${INK}" stroke-width="3"/>${ink('M-9,40 H9 V66 H32 V84 H9 V136 H-9 V84 H-32 V66 H-9 Z', '#c89a5a', 5)}</g></g>`;
  s += `<g transform="translate(410,10) rotate(${f1(bal * 1.25)})">${part(`M-14,0 H14 L${20 + bal},210 L${2 + bal},192 L${-10 + bal},214 Z`, ['#e04a7a', '#9a2c50'], L, 0, 6)}<g transform="translate(4,20) rotate(86)">${`<text x="0" y="6" ${FT} font-size="17" fill="#fff" letter-spacing="2">BOA VIAGEM</text>`}</g>${part(`M10,0 H34 L${52 + bal},170 L${36 + bal},158 L${24 + bal},176 Z`, ['#f2b33a', '#b07a1c'], L, 0, 6)}</g>`;
  // corpo do painel
  s += part('M-900,720 V640 Q-200,560 540,556 Q1280,560 2000,640 V720 Z', ['#2c3240', '#1d212b'], L, 0, 10, line('M-300,622 Q540,572 1380,622', '#3d4556', 6));
  s += ink('M-900,690 Q540,610 2000,690 V2700 H-900 Z', '#1c202a', 7) + line('M-900,712 Q540,632 2000,712', '#3f485a', 6);
  s += fill('M-900,1010 Q540,980 2000,1010 V2700 H-900 Z', '#161922') + line('M-900,1010 Q540,980 2000,1010', '#2c3240', 6);
  // cúpula dos instrumentos
  s += part('M300,980 V770 Q300,640 440,640 H920 Q1050,640 1050,770 V980 Q1050,1010 1020,1010 H330 Q300,1010 300,980 Z', ['#2a2f3b', '#181b23'], L, 0, 12) + ink('M326,960 V780 Q326,668 446,668 H908 Q1024,668 1024,780 V960 Q1024,984 1000,984 H350 Q326,984 326,960 Z', '#0b0e14', 5);
  // velocímetro
  const kmh = o.speed ?? (mov ? 32 + Math.sin(t * 0.8) * 3 : 0), vx = 500, vy = 826;
  s += `<circle cx="${vx}" cy="${vy}" r="146" fill="#10151f" stroke="#5a6478" stroke-width="7"/>` + escala(vx, vy, 146, -130, 130, 24, 4) + [0, 20, 40, 60, 80, 100, 120].map((v, i) => { const a = (-130 + 260 * i / 6) * D2R; return txt(f1(vx + Math.sin(a) * 86), f1(vy - Math.cos(a) * 86 + 9), v, 25, '#cfe4ff'); }).join('') + txt(vx, vy + 66, 'km/h', 20, '#8fa6c0') + `<rect x="${vx - 52}" y="${vy + 82}" width="104" height="30" rx="4" fill="#05070b" stroke="#3a4252" stroke-width="3"/>${txt(vx, vy + 105, '481 040', 20, '#e8f4ff')}` + ponteiro(vx, vy, 146, kmh / 120, -130, 130, '#ff5a3a');
  // combustível
  const cx = 826, cy = 800, tank = o.tank ?? 0.07;
  s += `<circle cx="${cx}" cy="${cy}" r="112" fill="#10151f" stroke="#5a6478" stroke-width="7"/>` + escala(cx, cy, 112, -80, 80, 8, 4); { const A0 = -80 * D2R, A1 = -52 * D2R, r = 92; s += line(`M${f1(cx + Math.sin(A0) * r)},${f1(cy - Math.cos(A0) * r)} A${r},${r} 0 0 1 ${f1(cx + Math.sin(A1) * r)},${f1(cy - Math.cos(A1) * r)}`, '#e0302a', 12); }
  s += txt(cx - 62, cy + 26, 'R', 30, '#ff6a5a') + txt(cx + 64, cy + 26, 'C', 30, '#cfe4ff') + ponteiro(cx, cy, 112, tank + Math.sin(t * 9) * 0.004, -80, 80, '#ff5a3a');
  const bomba = `<path d="M-20,24 V-20 Q-20,-26 -14,-26 H8 Q14,-26 14,-20 V24 Z M-26,24 H20 M-12,-16 H6 V-2 H-12 Z M14,-6 q12,0 12,12 v8 q0,8 7,8 t7,-8 v-22 l-12,-12" fill="none" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
  s += `<g transform="translate(${cx - 4},${cy + 66})">${bomba} stroke="#4a4030"/><g opacity="${pisca.toFixed(2)}">${bomba} stroke="#ffae1f"/></g></g>`;
  if (pisca > 0) s += halo(cx, cy + 66, 190, '#ffae1f', 0.85 * pisca) + `<g transform="translate(${cx},${cy + 142})" opacity="${pisca.toFixed(2)}">${ink(rect(-88, -20, 176, 36, 6), '#3a2606', 4)}${txt(0, 8, 'RESERVA', 27, '#ffc04a', 'letter-spacing="2"')}</g>`;
  // luzes espia
  s += [['#3a1414', '#ff4a3a', door], ['#123a1c', '#5dff9a', o.moving === false ? 0 : 0.9], ['#14264a', '#5aa8ff', o.farol ?? 1]].map(([a, b, k], i) => `<circle cx="${962 + (i === 1 ? 22 : 0)}" cy="${734 + i * 44}" r="13" fill="${a}" stroke="${INK}" stroke-width="4"/><circle cx="${962 + (i === 1 ? 22 : 0)}" cy="${734 + i * 44}" r="10" fill="${b}" opacity="${k}"/>`).join('');
  s += line('M352,772 Q360,694 450,692 H560', '#dff6ff', 8, 'opacity=".12"');
  // foto da Júlia
  s += foto(158, 800, -6, 0.98);
  // relógio e termômetro
  s += part(rect(40, 996, 300, 92, 12), ['#2a2f3b', '#181b23'], L, 0, 8) + `<rect x="54" y="1010" width="272" height="64" rx="6" fill="#06120c" stroke="${INK}" stroke-width="4"/>${txt(132, 1057, o.clock || '03:20', 42, '#5dff9a')}${txt(262, 1055, o.temp || '14°C', 34, '#7fd0ff')}` + halo(190, 1042, 190, '#5dff9a', 0.22, 90);
  // rádio PX da empresa
  const rad = o.radio || 0; s += part(rect(30, 1106, 320, 128, 12), ['#343a44', '#1f232a'], L, 0, 8) + `<rect x="48" y="1122" width="150" height="52" rx="5" fill="${rad ? '#5dff9a' : '#2e6b46'}" stroke="${INK}" stroke-width="4"/>${txt(122, 1160, 'PX 19', 32, '#0b2a18')}<path d="M54,1186 H190 M54,1198 H190 M54,1210 H190" stroke="#0d0f14" stroke-width="6"/><circle cx="236" cy="1148" r="25" fill="#14171d" stroke="${INK}" stroke-width="5"/><path d="M236,1148 l10,-18" stroke="#fff" stroke-width="5"/><circle cx="304" cy="1148" r="25" fill="#14171d" stroke="${INK}" stroke-width="5"/><path d="M304,1148 l-14,-14" stroke="#fff" stroke-width="5"/>${txt(272, 1212, 'EMPRESA', 21, '#aab4c4')}`;
  if (rad) s += halo(122, 1148, 220, '#5dff9a', 0.4 * rad);
  s += line('M44,1230 q-26,30 6,46 t0,44 t10,42 t30,26', INK, 16) + line('M44,1230 q-26,30 6,46 t0,44 t10,42 t30,26', '#3a404c', 9) + `<g transform="translate(110,1400) rotate(14)">${part('M-52,-60 Q-52,-78 -34,-78 H34 Q52,-78 52,-60 L42,70 Q0,88 -42,70 Z', ['#343a44', '#1d2128'], L, 0, 9, '<path d="M-28,-46 H28 M-28,-30 H28 M-28,-14 H28 M-28,2 H28" stroke="#0d0f14" stroke-width="7"/>')}<rect x="-62" y="-30" width="16" height="50" rx="5" fill="#c0303a" stroke="${INK}" stroke-width="4"/></g>`;
  // botões das portas
  s += part(rect(392, 1024, 650, 206, 16), ['#262b36', '#171a22'], L, 0, 9) + (door > 0.05 ? '' : txt(717, 1060, 'PORTAS', 26, '#8a94a8', 'letter-spacing="6"'));
  const bt = (x, a, b, on, press) => txt(x, 1096, a, 25, '#e8f0fa') + `<g transform="translate(${x},${1158 + press * 5})"><rect x="-100" y="-46" width="200" height="92" rx="14" fill="#0c0e13"/><g transform="scale(${1 - press * 0.04})">${part(rect(-90, -40, 180, 76, 12), on > 0.05 ? ['#ffb02e', '#c07a14'] : [b, '#4a1512'], L, 0, 8)}<path d="M-34,-20 H-6 V18 H-34 Z M6,-20 H34 V18 H6 Z M-12,-1 H-28 M12,-1 H28" fill="none" stroke="${on > 0.05 ? '#3a2606' : '#f4d0c8'}" stroke-width="6" stroke-linejoin="round"/></g></g>` + (on > 0.05 ? halo(x, 1158, 210, '#ffb02e', 0.7 * on) : '');
  const pr = clamp((hand - 0.75) / 0.25); s += bt(556, 'DIANTEIRA', '#3f7a4a', tras ? 0 : door, tras ? 0 : pr) + bt(872, 'TRASEIRA', '#a8322a', tras ? door : 0, tras ? pr : 0);
  if (door > 0.05) s += `<g opacity="${clamp(door * 2).toFixed(2)}">${ink(rect(604, 1032, 226, 38, 6), '#2a0a08', 5)}${txt(717, 1060, 'PORTA ABERTA', 23, '#ff6a4a')}</g>`;
  // bilhete e papel
  s += `<g transform="translate(400,1330) rotate(-4)">${ink(rect(0, -40, 190, 120), '#f2e27a', 5)}${txt(95, -4, 'OURO PRETO', 23, '#2a2a5a')}${txt(95, 28, 'SÁB. BUSCAR', 21, '#2a2a5a')}${txt(95, 60, 'A JÚLIA!', 25, '#c0303a')}</g>`;
  // volante
  const g0 = mov ? Math.sin(t * 0.9) * 5 : 0; s += `<g transform="translate(540,2010) rotate(${f1(o.wheel ?? g0)})"><circle r="560" fill="none" stroke="${INK}" stroke-width="88"/><circle r="560" fill="none" stroke="#1f232c" stroke-width="74"/><path d="M-430,-372 A568,568 0 0 1 430,-372" fill="none" stroke="#596276" stroke-width="10" stroke-linecap="round"/><path d="M-150,-540 A560,560 0 0 1 150,-540" fill="none" stroke="#3a2f28" stroke-width="74"/><path d="M-120,-582 l24,72 M-60,-594 l14,74 M0,-598 v76 M60,-594 l-14,74 M120,-582 l-24,72" stroke="#15110e" stroke-width="8"/>${part('M-520,-60 L-120,-150 H120 L520,-60 V40 L140,30 L90,560 H-90 L-140,30 L-520,40 Z', ['#2a2f3a', '#1a1d25'], L, 0, 12)}<circle r="170" fill="#232732" stroke="${INK}" stroke-width="8"/>${txt(0, -30, '1040', 74, '#6f7a90')}</g>`;
  // mão do Bento
  if (hand > 0.01) { const S = CAST.bento, J = S.jacket || S.top, k = ease(hand), alvoX = tras ? 872 : 556, x = lerp(alvoX + 330, alvoX, k), y = lerp(2050, 1160 + pr * 5, k), rr = -24;
    s += `<g transform="translate(${f1(x)},${f1(y)}) rotate(${rr}) translate(54,300)">` + part('M-118,110 L-150,900 H190 L128,110 Q0,80 -118,110 Z', J, L, rr, 18, '<path d="M-110,190 Q0,160 126,190 M-60,300 q60,40 130,10" stroke="' + J[1] + '" stroke-width="9" fill="none"/>') + part('M-108,96 Q0,66 118,96 L124,160 Q0,130 -114,160 Z', [J[1], S.topIn], L, rr, 6)
      + dedo(-54, -76, 0, 58, 96, 86, 0, S.skin, L, { unha: '#f0c4a4' }) + part('M-92,110 Q-112,-20 -84,-84 Q-40,-112 40,-100 Q110,-92 116,-20 L102,112 Q0,140 -92,110 Z', S.skin, L, rr, 16)
      + [[4, -70, 0], [56, -58, 6], [100, -36, 14]].map(([a, b, r]) => `<g transform="translate(${a},${b}) rotate(${r})">${part('M-27,46 Q-32,-34 0,-38 Q32,-34 27,46 Q0,64 -27,46 Z', S.skin, L, rr, 9, `<path d="M-14,34 q14,10 28,0" stroke="${S.skin[1]}" stroke-width="4" fill="none"/>`)}</g>`).join('') + dedo(-84, 60, 38, 60, 70, 56, 24, S.skin, L, { unha: '#f0c4a4' }) + '</g>'; }
  s += dustQ(t, [[0, 0], [1080, 0], [1080, 900], [0, 900]], 14, 9, '#e0fff8');
  return s;
}
SETS.painel = { draw: painel, ref: { x: 540, y: 960 }, grade: '#0e2230', shake: true };

// =====================================================================
// SETS.braco — a doutora Marta examina o braço do Osvaldo
// =====================================================================
const LUVA = ['#8fd3ea', '#4f93b4'];
function braco(t, c, o = {}) {
  GID = 0; const lz = o.light ?? 1, inf = o.mancha ?? 0.45, tr = Math.sin(t * 17) * 1.2 * (o.tremor ?? 1), ex = Math.sin(t * 0.8) * 10, L = { dir: [-0.5, -0.86], rim: '#fff3c4', rimW: 8 }, LF = { dir: [0.3, -0.9], rim: '#8fc8e8', rimW: 6 }, CO = CAST.osvaldo;
  // interior escuro, desfocado
  let bg = `<rect x="-900" y="-700" width="2900" height="3400" fill="#101726"/><path d="M-900,-200 L1980,-60 V420 L-900,560 Z" fill="#0d1530"/><path d="M-900,560 L1980,420 V520 L-900,680 Z" fill="#26334c"/>` + [[-120, 460], [330, 420], [760, 400], [1130, 380]].map(([x, y]) => `<rect x="${x}" y="${y}" width="330" height="900" rx="46" fill="#22437c"/><rect x="${x + 40}" y="${y + 26}" width="250" height="12" fill="#6f9be0" opacity=".6"/>`).join('') + `<rect x="250" y="-700" width="30" height="2600" fill="#b98a2c"/><rect x="940" y="-700" width="26" height="2600" fill="#a87c28"/><circle cx="265" cy="300" r="26" fill="#e0302a"/><path d="M-900,1400 H2000 V2700 H-900 Z" fill="#141824"/>`;
  { const r = rng(21); for (let i = 0; i < 12; i++) bg += `<circle cx="${f1(-100 + r() * 1300)}" cy="${f1(20 + r() * 340)}" r="${f1(10 + r() * 26)}" fill="${r() > 0.6 ? '#7fb8ff' : '#ffb347'}" opacity="${(0.25 + r() * 0.35).toFixed(2)}"/>`; }
  let s = par(c, 0.6, `<g filter="url(#fBlur)">${bg}</g>`);
  s += halo(560, 800, 820, '#bfe0ff', 0.16);
  // jaleco da Marta ao fundo, à esquerda, e a farda do Osvaldo à direita
  s += `<g transform="translate(540,830) rotate(${f1(-24 + tr * 0.15)})">`;
  // mão que apoia por baixo (dedos aparecem depois, por cima)
  s += '<g transform="translate(-110,26)">' + part('M-190,60 Q-220,220 -120,330 L-60,560 H180 L110,320 Q130,160 40,60 Z', LUVA, LF, -24, 16, '<path d="M-90,440 Q20,410 140,440 M-84,470 Q26,440 146,470" stroke="#4f93b4" stroke-width="8" fill="none"/>') + part('M-120,540 Q50,490 210,540 L520,1900 H60 Z', CAST.marta.top, LF, -24, 20, '<path d="M0,620 L200,1700 M130,600 L330,1700" stroke="#a9b4bc" stroke-width="10" fill="none"/><path d="M-116,580 Q50,530 214,580" stroke="#a9b4bc" stroke-width="7" fill="none"/>') + '</g>';
  // antebraço: cotovelo à direita, punho à esquerda
  const pele = CO.skin, FORE = 'M470,-150 C300,-168 120,-150 -60,-116 C-180,-96 -270,-78 -350,-76 L-350,70 C-260,78 -160,104 -40,128 C140,160 320,166 470,150 Z';
  s += part('M-330,-84 Q-420,-112 -500,-96 Q-590,-80 -612,-10 Q-622,60 -560,92 Q-460,124 -330,78 Z', pele, L, -24, 18, `<path d="M-560,-60 q-26,20 -20,50 M-590,-20 q40,8 74,-4 M-588,24 q40,10 74,0 M-560,64 q34,6 60,-4" stroke="${pele[1]}" stroke-width="7" fill="none"/>`);
  s += part('M-430,-92 Q-476,-150 -548,-128 Q-580,-112 -560,-84 Q-500,-86 -470,-52 Z', pele, L, -24, 9);
  s += part(FORE, pele, L, -24, 26, `<g fill="none" stroke-linecap="round"><path d="M-330,-30 C-220,-44 -120,-20 -20,-46 S180,-96 330,-84" stroke="${mixCor(pele[1], '#5a7a58', inf)}" stroke-width="8" opacity="${0.35 + 0.4 * inf}"/><path d="M-120,-22 C-80,20 0,60 120,72 S300,96 420,92" stroke="${mixCor(pele[1], '#5a7a58', inf)}" stroke-width="7" opacity="${0.3 + 0.4 * inf}"/></g><path d="M-250,-60 l10,12 M-210,40 l12,8 M200,-100 l12,10 M260,30 l14,6 M300,-40 l14,8 M-60,86 l12,8 M330,90 l14,4 M230,-40 l10,10 M-290,20 l10,8" stroke="${CO.hair[1]}" stroke-width="5" opacity=".45" stroke-linecap="round"/><path d="M-338,-70 q14,70 0,132 M-318,-72 q12,70 0,136" stroke="${pele[1]}" stroke-width="6" fill="none"/>`);
  // a marca: dois arcos de dentes, sem sangue
  { const N = 'onM' + (GID++); s += `<radialGradient id="${N}"><stop offset="0" stop-color="#7a4a5a" stop-opacity="${0.5}"/><stop offset=".6" stop-color="#6c5a4e" stop-opacity="${0.22 + 0.2 * inf}"/><stop offset="1" stop-color="#6c7d5e" stop-opacity="0"/></radialGradient><ellipse cx="60" cy="0" rx="168" ry="124" fill="url(#${N})"/>`;
    const arco = (sg, n, rx, ry, e) => [...Array(n)].map((_, i) => { const a = lerp(-54, 54, i / (n - 1)) * D2R, x = 60 + Math.sin(a) * rx, y = sg * Math.cos(a) * ry, w = Math.abs(i - (n - 1) / 2) < 1.2 ? 12 : Math.abs(i - (n - 1) / 2) < 2.2 ? 9 : 10; return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(sg * -1 * a / D2R * (sg > 0 ? 1 : -1) * (sg > 0 ? 1 : 1))})"><path d="M${-w},-7 Q0,${-13 * e} ${w},-7 Q${w + 3},4 ${w - 3},8 Q0,12 ${-w + 3},8 Q${-w - 3},4 ${-w},-7 Z" fill="#94504a" stroke="#6e3538" stroke-width="3" opacity=".9"/><path d="M${-w + 3},11 Q0,16 ${w - 3},11" stroke="#f0c0a0" stroke-width="3" fill="none" opacity=".55"/></g>`; }).join('');
    s += arco(-1, 7, 112, 82, 1) + arco(1, 6, 98, 78, 1); }
  // manga preta erguida (dobras) à direita
  s += part('M400,-206 Q360,-196 372,-120 Q352,-20 374,90 Q366,190 412,206 L1300,330 V-330 Z', CO.top, LF, -24, 18, '<path d="M430,-196 Q396,0 440,200 M480,-206 Q452,-10 492,210 M560,-216 Q520,-60 570,60 M600,220 Q570,120 610,20 M700,-230 q-40,120 10,220" stroke="#0c0c10" stroke-width="10" fill="none"/><path d="M405,-190 Q372,0 414,192" stroke="#4a4a54" stroke-width="8" fill="none"/>') + `<g transform="translate(720,-60) rotate(4)">${ink(rect(-90, -60, 190, 120, 14), '#20222c', 6)}${txt(4, -8, 'SHOPPING', 30, '#e9c04a')}${txt(4, 28, 'SEGURANÇA', 25, '#e9e4dc')}</g>`;
  // dedos da luva por cima do braço
  s += '<g transform="translate(-110,26)">' + [[-150, 150, 8, 46], [-86, 168, 4, 60], [-20, 178, 0, 58], [44, 178, -6, 44]].map(([x, y, r, l]) => dedo(x, y, r, 60, l, 46, -4, LUVA, LF)).join('') + dedo(-196, 120, -14, 66, 120, 84, 26, LUVA, LF) + '</g>';
  s += '</g>';
  // mão com a lanterninha (vem de cima, à esquerda)
  const px = 330 + ex, py = 470 + Math.cos(t * 0.8) * 6, e = { x: 592, y: 806, rx: 225, ry: 190 };
  if (lz > 0) s += feixe({ x: px + 34, y: py + 46 }, e, 0.62 * lz);
  s += `<g transform="translate(${f1(px)},${f1(py)}) rotate(-38)">`;
  s += part('M-120,-70 Q-140,-190 -90,-260 L-130,-1000 H190 L130,-260 Q150,-150 110,-60 Z', LUVA, LF, -38, 14, '<path d="M-100,-250 Q10,-226 130,-250 M-96,-276 Q10,-252 130,-276" stroke="#4f93b4" stroke-width="8" fill="none"/>') + part('M-150,-330 Q10,-290 170,-330 L210,-1100 H-190 Z', CAST.marta.top, LF, -38, 18, '<path d="M-60,-360 L-80,-1000 M70,-360 L100,-1000" stroke="#b9c2c8" stroke-width="9"/>');
  s += part('M-24,-190 H24 V36 H-24 Z', ['#c9d2da', '#7f8b96'], LF, -38, 8) + part('M-32,36 H32 L36,78 H-36 Z', ['#3b414c', '#22262e'], LF, -38, 6) + `<ellipse cx="0" cy="78" rx="34" ry="11" fill="${lz > 0.05 ? '#fffbe2' : '#8a93a0'}" stroke="${INK}" stroke-width="5"/><rect x="-9" y="-120" width="18" height="34" rx="6" fill="#c0303a" stroke="${INK}" stroke-width="4"/>`;
  s += [[84, -110, -112, 50, 78], [90, -56, -106, 54, 70], [84, -4, -98, 50, 58]].map(([x, y, r, l, m]) => dedo(x, y, r, 54, l, m, 10, LUVA, LF)).join('') + dedo(-104, -80, 62, 60, 70, 62, 34, LUVA, LF) + '</g>';
  if (lz > 0.05) s += halo(px + 48, py + 60, 90, '#fff8dc', 0.9 * lz);
  s += dustQ(t, [[300, 480], [520, 440], [820, 900], [420, 980]], 18, 31, '#fff6d6') + bafo(t, 170, 1010, 2.2, 0.2) + bafo(t, 900, 420, 2.2, 0.65);
  return s;
}
function mixCor(a, b, k) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(lerp(v, y[i], k)).toString(16).padStart(2, '0')).join(''); }
SETS.braco = { draw: braco, ref: { x: 540, y: 860 }, grade: '#101a30' };

// =====================================================================
// SETS.bolsa — a bolsa aberta da Dona Zélia, no colo, vista de cima
// =====================================================================
const carretel = (x, y, r, col, dk, s = 1) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})">${part('M-44,-46 H44 L36,-30 H-36 Z', ['#d9b684', '#a37f50'], LBOL, r, 5)}${part('M-36,-32 H36 Q42,0 36,32 H-36 Q-42,0 -36,-32 Z', [col, dk], LBOL, r, 9, `<path d="M-40,-20 L40,-12 M-40,-8 L40,0 M-40,4 L40,12 M-40,16 L40,24" stroke="${dk}" stroke-width="4"/>`)}${part('M-36,30 H36 L44,46 H-44 Z', ['#d9b684', '#a37f50'], LBOL, r, 5)}</g>`;
const LBOL = { dir: [-0.3, -0.95], rim: '#dff6ff', rimW: 6 };
function bolsa(t, c, o = {}) {
  GID = 0; const grip = clamp(o.grip || 0), ph = clamp(o.phone || 0), L = ph > 0.3 ? { dir: [-0.5, 0.6], rim: '#9fdcff', rimW: 8 } : LBOL, Z = CAST.zelia, vib = ph > 0 ? Math.sin(t * 70) * 4 * ph * (Math.sin(t * 5) > -0.3 ? 1 : 0) : 0;
  let s = `<rect x="-900" y="-700" width="2900" height="3400" fill="#141a28"/>`;
  // banco e colo
  s += part('M-300,-300 H1380 V760 H-300 Z', ['#2e5aa0', '#1d3c70'], LBOL, 0, 14) + `<g transform="translate(80,120) scale(1.5)" opacity=".7">${line(ESTAMPA[0], '#6f9be0', 6)}</g><g transform="translate(860,300) scale(1.5)" opacity=".7">${line(ESTAMPA[1], '#f2b33a', 5)}</g>`;
  s += part('M-200,2500 V900 Q-160,420 200,360 H880 Q1240,420 1280,900 V2500 Z', ['#5a4668', '#3b2d46'], LBOL, 0, 22, '<path d="M140,420 Q40,1100 90,2300 M940,420 Q1040,1100 1000,2300 M540,1500 V2400 M-40,800 Q-100,1500 -60,2300 M1130,800 Q1180,1500 1140,2300" stroke="#3b2d46" stroke-width="10" fill="none"/>');
  // tronco com o xale vermelho (parte de cima do quadro)
  s += part('M170,-400 H910 Q960,120 880,420 Q540,500 200,420 Q120,120 170,-400 Z', Z.top, LBOL, 0, 18);
  const tri = (x0, y0, x1, y1, n) => { let d = ''; for (let i = 0; i <= n; i++) { const k = i / n, x = lerp(x0, x1, k), y = lerp(y0, y1, k); d += `M${f1(x)},${f1(y)} q${i % 2 ? 6 : -6},30 0,${54 + (i % 3) * 8} `; } return d; };
  s += part('M1140,-400 H430 Q470,100 600,420 Q860,560 1120,600 Q1200,100 1140,-400 Z', Z.shawl, LBOL, 0, 20, `<path d="M1040,-300 Q980,200 1040,560 M920,-300 Q850,160 900,540 M790,-300 Q720,140 760,500 M680,-300 Q630,100 670,460" stroke="${Z.shawl[1]}" stroke-width="8" fill="none"/><path d="M1140,120 Q840,190 480,60 M1140,300 Q840,370 540,250 M1140,-60 Q840,10 440,-120 M1140,470 Q860,500 600,390" stroke="#e06a70" stroke-width="7" fill="none" stroke-dasharray="20 14"/>`);
  s += line(tri(-30, 604, 560, 420, 17) + tri(600, 424, 1110, 604, 15), '#7d1a22', 9) + part('M-60,-400 H680 Q660,120 566,410 Q260,560 -40,600 Q-120,100 -60,-400 Z', Z.shawl, LBOL, 0, 20, `<path d="M40,-300 Q100,200 40,570 M160,-300 Q230,160 180,550 M290,-300 Q360,140 320,510 M430,-300 Q490,100 450,460 M570,-300 Q600,60 540,400" stroke="${Z.shawl[1]}" stroke-width="8" fill="none"/><path d="M-60,120 Q240,190 640,80 M-60,300 Q240,370 600,250 M-60,-60 Q240,10 670,-90 M-50,480 Q260,480 570,370" stroke="#e06a70" stroke-width="7" fill="none" stroke-dasharray="20 14"/>`) + `<g transform="translate(590,250)"><circle r="40" fill="#d8b04a" stroke="${INK}" stroke-width="6"/><circle r="22" fill="#6b4a7a" stroke="${INK}" stroke-width="4"/><circle cx="-8" cy="-8" r="6" fill="#fff" opacity=".7"/></g>`;
  // alça de trás e boca da bolsa
  s += line('M250,760 C200,470 880,470 830,760', INK, 50) + line('M250,760 C200,470 880,470 830,760', '#6e4526', 36) + line('M262,730 C230,498 850,498 818,730', '#a87242', 5, 'stroke-dasharray="16 12"');
  const BOCA = 'M110,900 C110,690 300,640 540,640 C780,640 970,690 970,900 C970,1090 780,1160 540,1160 C300,1160 110,1090 110,900 Z';
  s += part('M70,900 C60,640 290,590 540,590 C790,590 1020,640 1010,900 L1070,1640 Q1060,1800 900,1810 H180 Q20,1800 10,1640 Z', ['#8a5a34', '#5c3a20'], LBOL, 0, 16) + ink(BOCA, '#2a1710', 8) + fill('M150,900 C150,730 320,684 540,684 C760,684 930,730 930,900 C930,1060 760,1120 540,1120 C320,1120 150,1060 150,900 Z', '#1c0f0a');
  s += `<clipPath id="onBoca"><path d="${BOCA}"/></clipPath><g clip-path="url(#onBoca)">`;
  if (ph > 0) s += halo(700, 850, 460, '#8fd0ff', 0.9 * ph);
  // foto do neto
  s += `<g transform="translate(306,800) rotate(-14)">${ink(rect(-96, -120, 192, 240, 4), '#f6f1e4', 6)}<rect x="-80" y="-104" width="160" height="164" fill="#f2c98a" stroke="${INK}" stroke-width="4"/><circle cy="-26" r="42" fill="#e8b48e" stroke="${INK}" stroke-width="5"/><path d="M-44,-34 Q-46,-78 0,-78 Q46,-78 44,-34 Q20,-56 -44,-34 Z" fill="#5a3a22" stroke="${INK}" stroke-width="4"/><circle cx="-15" cy="-24" r="5" fill="${INK}"/><circle cx="15" cy="-24" r="5" fill="${INK}"/><path d="M-16,-6 Q0,10 16,-6" stroke="${INK}" stroke-width="5" fill="#fff"/><path d="M-56,60 Q-50,16 0,16 Q50,16 56,60 Z" fill="#2f8f5a" stroke="${INK}" stroke-width="5"/>${txt(0, 98, 'NETO', 30, '#6b4a7a')}</g>`;
  // celular (ao fundo, à direita)
  s += `<g transform="translate(${f1(716 + vib)},${f1(838 + vib * 0.4)}) rotate(16)">${part('M-78,-146 Q-78,-160 -64,-160 H64 Q78,-160 78,-146 V146 Q78,160 64,160 H-64 Q-78,160 -78,146 Z', ['#3a3f4a', '#1f232b'], L, 16, 8)}<rect x="-64" y="-140" width="128" height="280" rx="6" fill="${ph > 0.02 ? '#cfeaff' : '#0d1016'}" stroke="${INK}" stroke-width="4"/>` + (ph > 0.02 ? `<g opacity="${ph}"><rect x="-64" y="-140" width="128" height="280" rx="6" fill="#4a9ae0"/>${txt(0, -92, 'NETO', 32, '#fff')}${txt(0, -64, 'LIGANDO', 19, '#dff2ff')}<circle cy="-6" r="36" fill="#e8b48e" stroke="${INK}" stroke-width="4"/><path d="M-36,-14 Q-34,-46 0,-46 Q34,-46 36,-14 Q10,-28 -36,-14 Z" fill="#5a3a22"/><circle cx="-34" cy="88" r="21" fill="#e0302a"/><circle cx="34" cy="88" r="${f1(21 + 3 * Math.sin(t * 12))}" fill="#3fbf5a"/></g>` : `<path d="M-50,-126 L10,-126 L-50,20 Z" fill="#fff" opacity=".08"/>`) + '</g>';
  // óculos, terço, linhas, balas
  s += `<g transform="translate(560,760) rotate(-8)"><g fill="#cfe6ff" fill-opacity=".22" stroke="${INK}" stroke-width="16"><circle cx="-62" r="52"/><circle cx="62" r="52"/></g><g fill="none" stroke="#d8b04a" stroke-width="7"><circle cx="-62" r="52"/><circle cx="62" r="52"/><path d="M-12,-4 Q0,-16 12,-4 M114,-8 L190,40"/></g><path d="M-86,-20 l22,-18 M38,-20 l22,-18" stroke="#fff" stroke-width="7" opacity=".6" stroke-linecap="round"/></g>`;
  s += carretel(236, 960, -18, '#2f6fd0', '#1c4488', 1.05) + carretel(872, 1010, 22, '#2f8f5a', '#1e5e3b', 1.05) + carretel(330, 1052, 10, '#c0303a', '#7d1a22', 1.12) + carretel(806, 1086, -8, '#f2b33a', '#a8741a', 0.95);
  s += line('M262,990 C300,1090 420,960 470,1050 S590,1130 640,1060', '#5a90e0', 5);
  // fita métrica
  { const F = 'M900,850 C820,800 780,960 860,966 C930,966 930,880 870,900 C800,930 730,1010 640,1030'; s += line(F, INK, 42) + line(F, '#f2e27a', 30) + line(F, '#3a3a20', 12, 'stroke-dasharray="3 15" stroke-linecap="butt"').replace('stroke-linecap="round" ', ''); }
  // terço
  { let d = ''; for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; d += dot(486 + Math.cos(a) * 84, 930 + Math.sin(a) * 48, 10); } s += ink(d, '#e9e4dc', 4) + ink('M480,982 h14 v14 h16 v12 h-16 v34 h-14 v-34 h-16 v-12 h16 Z', '#d8b04a', 4); }
  s += `<g transform="translate(596,1090) rotate(-20)">${ink('M-30,-16 H30 V16 H-30 Z M-30,-14 L-52,-22 V22 L-30,14 Z M30,-14 L52,-22 V22 L30,14 Z', '#e04a7a', 5)}</g>` + `<g transform="translate(420,1040)"><circle r="21" fill="#7fc8c0" stroke="${INK}" stroke-width="5"/><path d="M-6,-6 h1 M6,-6 h1 M-6,6 h1 M6,6 h1" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g><g transform="translate(712,1000)"><circle r="18" fill="#e08a3a" stroke="${INK}" stroke-width="5"/><path d="M-5,-5 h1 M5,-5 h1 M-5,5 h1 M5,5 h1" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>`;
  // faca: lâmina some no fundo, cabo de madeira para fora
  s += `<g transform="translate(560,985) rotate(38)">${part('M-22,-40 H22 L18,-250 Q0,-300 -22,-250 Z', ['#cfd8e0', '#8a96a2'], L, 38, 10, '<path d="M10,-50 V-240" stroke="#fff" stroke-width="5" opacity=".7"/>')}</g>`;
  s += '</g>';
  s += `<g transform="translate(560,985) rotate(38)">${part('M-34,-52 H34 V-26 H-34 Z', ['#b8a060', '#7a6838'], L, 38, 5)}${part('M-30,-28 H30 Q42,60 32,130 Q44,190 26,214 H-26 Q-44,190 -32,130 Q-42,60 -30,-28 Z', ['#7a4a2a', '#4c2c18'], L, 38, 9, '<path d="M-14,-20 Q-22,90 -12,200 M8,-20 Q2,90 12,200" stroke="#4c2c18" stroke-width="5" fill="none"/>')}<circle cy="14" r="8" fill="#e0c878" stroke="${INK}" stroke-width="4"/><circle cy="76" r="8" fill="#e0c878" stroke="${INK}" stroke-width="4"/><circle cy="150" r="8" fill="#e0c878" stroke="${INK}" stroke-width="4"/></g>`;
  // aba da frente com bordado
  s += part('M104,930 C130,1100 320,1166 540,1166 C760,1166 950,1100 976,930 L1012,900 L1070,1640 Q1060,1800 900,1810 H180 Q20,1800 10,1640 L68,900 Z', ['#9a6638', '#643f22'], L, 0, 18, '<path d="M96,1010 C180,1170 340,1210 540,1210 C740,1210 900,1170 984,1010" stroke="#d8a86a" stroke-width="6" fill="none" stroke-dasharray="18 14"/><g fill="#c0303a" stroke="#4c1016" stroke-width="5"><circle cx="540" cy="1440" r="42"/><circle cx="478" cy="1420" r="34"/><circle cx="602" cy="1420" r="34"/><circle cx="508" cy="1500" r="34"/><circle cx="572" cy="1500" r="34"/></g><circle cx="540" cy="1450" r="24" fill="#f2b33a"/><path d="M430,1470 Q330,1420 280,1500 Q360,1540 430,1490 M650,1470 Q750,1420 800,1500 Q720,1540 650,1490" fill="#3f7a4a" stroke="#1e3e26" stroke-width="5"/>');
  // mão enrugada
  { const k = ease(grip), hx = lerp(700, 624, k), hy = lerp(1215, 1088, k), rr = lerp(-26, -40, k), Sk = Z.skin, op = { unha: '#f6cdbb', ruga: true };
    s += `<g transform="translate(${f1(hx + Math.sin(t * 13) * 1.6 * k)},${f1(hy)}) rotate(${f1(rr)})">`;
    s += dedo(-70, -6, lerp(-26, -62, k), 56, 74, 66, lerp(6, 34, k), Sk, L, op); // polegar por trás do cabo
    s += part('M-86,150 L-150,900 H250 L120,140 Z', Z.top, L, rr, 18, '<path d="M-70,300 q90,40 190,0" stroke="#47304f" stroke-width="9" fill="none"/>') + part('M-98,150 Q10,110 128,146 L134,206 Q10,170 -104,210 Z', ['#e9e4dc', '#b0a89c'], L, rr, 7);
    s += part('M-80,146 Q-104,30 -78,-44 Q-20,-84 60,-70 Q122,-52 120,30 L110,144 Q10,172 -80,146 Z', Sk, L, rr, 16, `<g fill="none" stroke="${Sk[1]}" stroke-width="5" stroke-linecap="round"><path d="M-46,110 Q-50,40 -44,-20 M0,120 Q-6,50 4,-30 M50,120 Q52,50 48,-24 M-60,60 q18,10 34,0 M16,70 q18,10 34,-2 M70,90 q14,8 26,-2 M-30,134 q40,14 80,0"/></g><circle cx="-26" cy="78" r="6" fill="${Sk[1]}" opacity=".6"/><circle cx="72" cy="40" r="7" fill="${Sk[1]}" opacity=".6"/><circle cx="30" cy="100" r="5" fill="${Sk[1]}" opacity=".6"/>`);
    s += [[-54, -40, -10, 52, 82, 70], [-6, -56, -2, 54, 90, 76], [44, -52, 6, 52, 84, 70], [90, -28, 16, 46, 66, 56]].map(([x, y, a, w, l1, l2], i) => dedo(x, y, a + lerp(0, -14, k), w, l1 * lerp(1, 0.86, k), l2 * lerp(1, 0.66, k), lerp(-10, -104, k), Sk, L, op) + (i === 2 ? `<g transform="translate(${x},${y}) rotate(${a + lerp(0, -14, k)})"><rect x="-29" y="-40" width="58" height="15" rx="6" fill="#e8c24a" stroke="${INK}" stroke-width="4"/></g>` : '')).join('');
    s += '</g>'; }
  // ondas do toque
  if (ph > 0.02) { s += halo(716, 830, 300, '#bfe6ff', 0.55 * ph); for (let i = 0; i < 3; i++) { const q = (t * 1.1 + i / 3) % 1, r = 190 + q * 330; s += `<path d="M${f1(716 - r * 0.75)},${f1(820 - r * 0.6)} A${f1(r)},${f1(r)} 0 0 1 ${f1(716 + r * 0.75)},${f1(820 - r * 0.6)}" fill="none" stroke="#dff4ff" stroke-width="${f1(13 * (1 - q) + 3)}" stroke-linecap="round" opacity="${(ph * Math.sin(Math.min(1, q * 1.2) * Math.PI) * 0.85).toFixed(2)}"/>`; } }
  s += dustQ(t, [[100, 100], [980, 100], [980, 1100], [100, 1100]], 12, 17, '#e0fff8');
  return s;
}
SETS.bolsa = { draw: bolsa, ref: { x: 540, y: 960 }, grade: '#141a34', shake: true };

// =====================================================================
// exterior: homografia do quadrado unitário para um quadrilátero [tl,tr,br,bl]
// =====================================================================
function homog([p0, p1, p2, p3]) { const dx1 = p1[0] - p2[0], dx2 = p3[0] - p2[0], dx3 = p0[0] - p1[0] + p2[0] - p3[0], dy1 = p1[1] - p2[1], dy2 = p3[1] - p2[1], dy3 = p0[1] - p1[1] + p2[1] - p3[1], den = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / den, h = (dx1 * dy3 - dx3 * dy1) / den, a = p1[0] - p0[0] + g * p1[0], b = p3[0] - p0[0] + h * p3[0], d = p1[1] - p0[1] + g * p1[1], e = p3[1] - p0[1] + h * p3[1];
  return (u, v) => { const w = g * u + h * v + 1; return [(a * u + b * v + p0[0]) / w, (d * u + e * v + p0[1]) / w]; }; }
const q4 = (F, u0, v0, u1, v1) => pl([F(u0, v0), F(u1, v0), F(u1, v1), F(u0, v1)]);
const noQ = (F, u0, v0, u1, v1, w, h, inner) => onQuad(F(u0, v0), F(u1, v0), F(u0, v1), w, h, inner);
const elipseQ = (F, u, v, ru, rv, col, w = 6) => { const P = [...Array(20)].map((_, i) => F(u + Math.cos(i / 20 * 6.2832) * ru, v + Math.sin(i / 20 * 6.2832) * rv)); return ink(pl(P), col, w); };
// lateral do ônibus (u: 0 = traseira, 1 = frente · v: 0 teto, 1 barra da saia)
function lateral(F, t, op = {}) { const luz = op.lights ?? 1, g0 = F(0, 0), g1 = F(1, 0), [id, gr] = gradL(g0[0], 0, g1[0], 0, [[0, '#cfd5dc'], [1, '#8f99a8']]); let s = gr + `<path d="${q4(F, 0, 0, 1, 1)}" fill="url(#${id})" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  s += fill(q4(F, 0, 0, 1, 0.05), '#e9ecef') + ink(q4(F, 0, 0.6, 1, 0.78), '#2f6fd0', 5) + fill(q4(F, 0, 0.72, 1, 0.78), '#21509a') + fill(q4(F, 0, 0.8, 1, 0.825), '#f2b33a') + fill(q4(F, 0, 0.93, 1, 1), '#5a6270');
  const jan = op.janelas || [[0.02, 0.1], [0.27, 0.38], [0.4, 0.51], [0.53, 0.64], [0.66, 0.77], [0.79, 0.88]];
  jan.forEach(([a, b], i) => { s += ink(q4(F, a, 0.13, b, 0.52), '#13203a', 6) + fill(q4(F, a + 0.006, 0.145, b - 0.006, 0.505), '#bff6ea', `opacity="${(0.88 * luz).toFixed(2)}"`) + fill(pl([F(a + 0.01, 0.15), F(lerp(a, b, 0.4), 0.15), F(lerp(a, b, 0.15), 0.5), F(a + 0.01, 0.5)]), '#fff', 'opacity=".16"');
    if ((op.gente || [1, 3, 4]).includes(i)) { const m = (a + b) / 2; s += elipseQ(F, m, 0.32, (b - a) * 0.2, 0.065, '#24303f', 0) + fill(pl([F(a + (b - a) * 0.2, 0.5), F(a + (b - a) * 0.32, 0.41), F(a + (b - a) * 0.68, 0.41), F(a + (b - a) * 0.8, 0.5)]), '#24303f'); } });
  return s; }

// =====================================================================
// SETS.curva — o ônibus na curva, porta de trás aberta, Osvaldo indo embora
// =====================================================================
function curva(t, c, o = {}) {
  GID = 0; const k = clamp(o.k ?? 0), door = o.door ?? 1, HZ = 899, L = { dir: [-0.9, -0.35], rim: '#cfe8ff', rimW: 9 };
  let s = par(c, 0.15, sky(-1400, -900, 4000, 2000) + `<circle cx="560" cy="300" r="46" fill="#eef3ff"/>` + halo(560, 300, 190, '#cfe0ff', 0.5));
  s += par(c, 0.3, `<g transform="translate(-200,930) scale(.42)">${cityRow(t, 0, '#1a2450', 900)}</g>`);
  s += par(c, 0.5, ink('M-1400,900 Q-200,820 500,880 Q760,800 900,826 Q1100,780 1300,840 L2600,800 V1100 H-1400 Z', '#141b36', 5) + ink([[690, 60], [760, 90], [842, 74], [940, 110], [1040, 84], [1130, 120], [1240, 96]].map(([x, h]) => `M${x - h * 0.5},880 Q${x - h * 0.6},${880 - h} ${x},${880 - h * 1.7} Q${x + h * 0.6},${880 - h} ${x + h * 0.5},880 Z`).join(' '), '#101630', 4));
  // pista em curva, acostamento, defensa
  s += ink(`M-1400,${HZ} H2600 V3000 H-1400 Z`, '#1a2030', 5) + ink('M560,905 C640,915 700,960 660,1080 C620,1240 300,1500 -500,1900 L-1400,2300 V3000 H2600 V1720 C1700,1400 1050,1150 900,1010 C840,950 800,915 760,905 Z', '#262b3a', 6);
  s += line('M705,935 C745,985 760,1040 790,1090 M830,1140 C900,1215 960,1262 1040,1310 M1130,1360 C1280,1440 1400,1500 1560,1570', '#e8e0b0', 12, 'opacity=".6"');
  s += fill('M250,1240 L700,1040 L980,1110 L1300,1700 L200,1900 Z', '#5a6a90', 'opacity=".12"');
  // defensa metálica do lado de fora da curva
  { const D = [...Array(9)].map((_, i) => { const q = i / 8, z = 1 / lerp(7, 1, q), x = 760 + 620 * (z - 1 / 7) * 1.17, y = HZ + 14 + 300 * (z - 1 / 7) * 1.17; return [x, y, z]; }); for (const [x, y, z] of D) s += ink(`M${f1(x - 8 * z)},${f1(y)} h${f1(16 * z + 2)} v${f1(-150 * z)} h${f1(-16 * z - 2)} Z`, '#4a5266', 3); s += ink(pl([...D.map(p => [p[0], p[1] - 165 * p[2]]), ...D.slice().reverse().map(p => [p[0], p[1] - 88 * p[2]])]), '#8a94a8', 5) + line(pl(D.map(p => [p[0], p[1] - 126 * p[2]]), false), '#5a6478', 5) + D.filter((_, i) => i % 2).map(p => fill(rect(f1(p[0] - 6 * p[2]), f1(p[1] - 140 * p[2]), f1(18 * p[2]), f1(26 * p[2])), '#ff8a2a')).join(''); }
  // placa de curva e poça
  s += line('M1010,1150 V880', INK, 16) + line('M1010,1150 V880', '#6a7488', 9) + `<g transform="translate(1010,850) rotate(4)">${part('M-62,-74 H62 V74 H-62 Z', ['#f2b33a', '#a8741a'], { dir: [-0.8, -0.4], rim: '#fff0c0', rimW: 6 }, 0, 6, '<path d="M34,-52 L-26,0 L34,52 H4 L-50,0 L4,-52 Z" fill="#1a1a20"/>')}</g>` + fill('M700,1290 Q820,1250 960,1286 Q1010,1330 880,1352 Q730,1360 700,1290 Z', '#101830', 'opacity=".8"') + halo(850, 1310, 120, '#ffcf7a', 0.55, 24);
  // poste ao longe
  s += line('M888,930 V560 Q888,520 846,520 H806', INK, 18) + line('M888,930 V560 Q888,520 846,520 H806', '#3a4256', 9) + ink('M786,512 h40 l6,14 h-52 Z', '#222736', 4) + halo(806, 534, 210, '#ffcf7a', 0.85) + `<path d="M794,532 H820 L960,1010 H640 Z" fill="url(#gSod)" opacity=".38" ${SCR}/>` + halo(800, 1006, 230, '#ffcf7a', 0.4, 46);
  // neblina
  const nev = (y, sz, op, ph) => [0, 1, 2, 3].map(i => halo(((i * 420 + t * 16 + ph) % 1700) - 240, y + (i % 2) * 24, sz * 1.5, '#b8c8e8', op, sz * 0.42)).join('');
  s += nev(930, 330, 0.42, 0);
  // ---- Osvaldo
  const kk = clamp((k - 0.12) / 0.88), desce = ease(clamp(k / 0.12)), sc = 1 / lerp(1 / 0.4, 1 / 0.1, ease(kk) * 0.55 + kk * 0.45), pe = HZ + 861 * sc, ox = lerp(lerp(338, 470, desce), 818, (0.4 - sc) / 0.3), oy = pe - 440 * sc - lerp(74, 0, desce), st = k > 0.001 && k < 1 ? Math.sin(t * 5.2) : 0, fade = lerp(1, 0.4, clamp((kk - 0.55) / 0.45));
  const osv = () => { const P = { ...POSE_COSTAS, thL: 3 + st * 5, shL: -Math.max(0, st) * 9, thR: -3 + st * 5, shR: Math.max(0, -st) * 9, torso: st * 1.8, head: 3 }, m = mao(P, 'L'), al = { x: ox + (m.x + 40) * sc, y: oy + m.y * sc }, sw = Math.sin(t * 1.4), s2 = sc * 0.72, e = { x: ox + (90 + sw * 260) * sc, y: HZ + 861 * s2, rx: 300 * sc, ry: 70 * sc };
    return (o.lanterna === false ? '' : feixe(al, e, 0.9 * desce) + halo(al.x, al.y, 300 * sc + 26, '#fff3c4', 0.85)) + `<g opacity="${fade.toFixed(2)}">${costas(o.who || 'osvaldo_z', { pose: P, light: kk < 0.4 ? L : { dir: [0.4, -0.9], rim: '#ffcf7a', rimW: 8 }, x: ox, y: oy, scale: sc, t })}</g>`; };
  // ---- ônibus
  const F = homog([[250, 470], [640, 690], [640, 1062], [250, 1232]]), Rr = homog([[-190, 500], [250, 470], [250, 1232], [-190, 1200]]), tr = o.moving === false ? 0 : Math.sin(t * 12) * 1.4;
  s += fill('M-230,1200 L250,1290 L700,1076 L640,1040 L250,1180 Z', '#05070d', 'opacity=".6"');
  s += `<g transform="translate(0,${f1(tr)})">`;
  for (const [u, a] of [[0.4, 0], [0.86, 0]]) s += elipseQ(F, u, 0.995, 0.05, 0.1, '#15171d', 7) + elipseQ(F, u, 0.995, 0.024, 0.05, '#8a92a0', 5);
  s += lateral(F, t, { lights: o.lights ?? 0.95 });
  for (const u of [0.4, 0.86]) s += ink(pl([...Array(11)].map((_, i) => { const a = Math.PI + i / 10 * Math.PI; return F(u + Math.cos(a) * 0.058, 0.96 + Math.sin(a) * 0.12); })), '#0c0e14', 5) + elipseQ(F, u, 0.99, 0.045, 0.092, '#1b1d24', 6) + elipseQ(F, u, 0.99, 0.02, 0.042, '#9aa2b0', 4);
  s += noQ(F, 0.28, 0.635, 0.5, 0.705, 200, 40, txt(100, 34, 'ÚLTIMA LINHA', 28, '#ffffff'));
  s += noQ(F, 0.03, 0.62, 0.1, 0.74, 100, 60, txt(50, 46, '1040', 42, '#ffffff'));
  // porta traseira
  s += ink(q4(F, 0.125, 0.09, 0.25, 0.95), '#0d1424', 7) + fill(q4(F, 0.135, 0.11, 0.24, 0.93), '#d8fff6', `opacity="${(0.25 + 0.7 * door).toFixed(2)}"`);
  s += fill(q4(F, 0.135, 0.72, 0.24, 0.8), '#7d8a98') + fill(q4(F, 0.135, 0.84, 0.24, 0.93), '#5d6876') + fill(q4(F, 0.135, 0.8, 0.24, 0.815), '#f2b33a') + ink(q4(F, 0.185, 0.12, 0.191, 0.72), '#f2b33a', 3);
  const fd = lerp(0.052, 0.012, door); s += ink(q4(F, 0.135, 0.11, 0.135 + fd, 0.93), '#b4c0ca', 5) + ink(q4(F, 0.24 - fd, 0.11, 0.24, 0.93), '#b4c0ca', 5);
  // traseira
  { const [id, g] = gradL(-190, 0, 250, 0, [[0, '#8f99a8'], [1, '#d9dee4']]); s += g + `<path d="${q4(Rr, 0, 0, 1, 1)}" fill="url(#${id})" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`; }
  s += ink(q4(Rr, 0.08, 0.15, 0.92, 0.47), '#13203a', 7) + fill(q4(Rr, 0.1, 0.165, 0.9, 0.455), '#bff6ea', `opacity="${0.85 * (o.lights ?? 0.95)}"`);
  s += `<clipPath id="onVT"><path d="${q4(Rr, 0.1, 0.165, 0.9, 0.455)}"/></clipPath><g clip-path="url(#onVT)">${[['marta', -60, 0.4, 'fear'], ['kaua', 120, 0.44, 'worry']].map(([who, x, sz, brow]) => drawChar({ who, pose: { ...POSES.idle, uaR: -30, faR: -130, head: 4 }, face: { look: [0.9, 0.2], turn: 0.4, brow, blink: blinkAt(t, x) }, light: { dir: [0, -1], rim: '#eafffa', rimW: 6 }, x, y: 905, scale: sz * 0.9, legs: false, t })).join('')}</g>` + orvalho((u, v) => Rr(0.1 + u * 0.8, 0.165 + v * 0.29), 50, 77, t, 2.6, 0.55, 4) + line(pl([Rr(0.5, 0.44), Rr(0.24, 0.24)], false), '#1a1d25', 7);
  s += ink(q4(Rr, 0.14, 0.035, 0.86, 0.12), '#0b0d12', 5) + noQ(Rr, 0.14, 0.035, 0.86, 0.12, 300, 60, txt(150, 45, '1040 CENTRO', 38, '#ffb02e'));
  s += ink(q4(Rr, 0, 0.6, 1, 0.78), '#2f6fd0', 5) + fill(q4(Rr, 0, 0.8, 1, 0.825), '#f2b33a') + noQ(Rr, 0.1, 0.51, 0.9, 0.58, 300, 40, txt(150, 32, 'MANTENHA DISTÂNCIA', 25, '#3a4252')) + ink(q4(Rr, 0.36, 0.86, 0.64, 0.92), '#e9e4dc', 4) + noQ(Rr, 0.36, 0.86, 0.64, 0.92, 120, 44, txt(60, 34, 'LUX·1040', 25, '#1a1a20')) + ink(q4(Rr, -0.01, 0.94, 1.01, 1), '#3a404c', 6) + line(pl([Rr(0.3, 0.66), Rr(0.7, 0.66)], false) + pl([Rr(0.3, 0.7), Rr(0.7, 0.7)], false) + pl([Rr(0.3, 0.74), Rr(0.7, 0.74)], false), '#1b4488', 6);
  for (const u of [0.03, 0.87]) s += ink(q4(Rr, u, 0.83, u + 0.1, 0.92), '#ff3a2a', 5) + ink(q4(Rr, u, 0.62, u + 0.1, 0.67), '#ff8a2a', 4);
  s += '</g>' + halo(218, 1144, 190, '#ff3a2a', 0.75) + halo(-150, 1120, 170, '#ff3a2a', 0.7) + halo(60, 1280, 380, '#ff3a2a', 0.32, 70);
  // luz da porta derramando na neblina
  if (door > 0.02) { const a = F(0.135, 0.11), b = F(0.24, 0.11), d = F(0.24, 0.95), e2 = F(0.135, 0.95); s += halo((a[0] + b[0]) / 2, 900, 240 * door, '#dffff8', 0.6, 380) + halo(470, 1240, 330, '#dffff8', 0.75 * door, 105) + halo(400, 1210, 150, '#f4fffc', 0.5 * door, 50); }
  s += osv();
  // escapamento e neblina da frente
  for (let i = 0; i < 5; i++) { const q = (t * 0.35 + i / 5) % 1; s += halo(-40 - q * 60, 1230 - q * 60, 40 + q * 120, '#c8d4e8', 0.35 * (1 - q)); }
  s += nev(1130, 420, 0.15, 300 + t * 6) + par(c, 1.3, nev(1620, 620, 0.13, 700));
  return s;
}
SETS.curva = { draw: curva, ref: { x: 540, y: 960 }, grade: '#14204a' };

// =====================================================================
// SETS.retro — retrovisor externo, Osvaldo diminuindo
// =====================================================================
function retro(t, c, o = {}) {
  GID = 0; const k = clamp(o.k ?? 0), mov = o.moving !== false, tm = mov ? t : 2, HZ = 660, vx = 430;
  // rua ao lado, fora de foco (gradientes)
  let s = par(c, 0.35, sky(-1200, -800, 3400, 2400) + `<g transform="translate(-300,860) scale(.62)">${cityRow(t, 0, '#18224a', tm * 40)}</g>`);
  s += ink('M-1200,860 H2400 V3000 H-1200 Z', '#1c2130', 5) + fill('M-1200,960 H2400 V985 H-1200 Z', '#3a4258');
  for (let i = 0; i < 7; i++) { const x = ((i * 330 - tm * 420) % 2310 + 2310) % 2310 - 600; s += halo(x, 330 + (i % 3) * 110, 90 + (i % 2) * 40, i % 3 ? '#ffb347' : '#8fc0ff', 0.6); }
  for (let i = 0; i < 6; i++) { const x = ((i * 500 - tm * 900) % 3000 + 3000) % 3000 - 900; s += fill(rect(x, 1300, 240, 18), '#e8e0b0', 'opacity=".4"'); }
  // lateral do ônibus em primeiro plano (direita): coluna, vidro do motorista com orvalho
  s += par(c, 1.15, part('M930,-700 H2300 V2800 H900 Q880,1500 930,900 Z', ['#d5dae0', '#949da9'], { dir: [-0.9, -0.3], rim: '#ffcf7a', rimW: 10 }, 0, 14) + ink('M1010,-700 H2300 V1130 H1000 Q984,800 1010,-700 Z', '#0f1a2c', 10) + fill('M1040,-700 H2300 V1100 H1030 Q1014,800 1040,-700 Z', '#bff6ea', 'opacity=".2"') + orvalho((u, v) => [1030 + u * 200, 60 + v * 1050], 60, 45, t, 5, 0.5, 5) + ink('M892,1420 H2300 V1700 H888 Z', '#2f6fd0', 7) + fill('M886,1730 H2300 V1762 H886 Z', '#f2b33a') + `<g transform="translate(985,1330)">${txt(0, 0, '1040', 50, '#2f6fd0')}</g>`);
  // braços do espelho
  s += line('M960,420 L800,470 M960,1130 L800,1070', INK, 52) + line('M960,420 L800,470 M960,1130 L800,1070', '#2b303b', 38) + line('M956,410 L800,458 M956,1120 L800,1060', '#5a6478', 7) + `<g fill="#8a94a4" stroke="${INK}" stroke-width="4"><circle cx="944" cy="426" r="13"/><circle cx="944" cy="1124" r="13"/></g>`;
  // carcaça
  s += part('M110,400 Q110,300 214,300 H746 Q850,300 850,400 V1110 Q850,1212 746,1212 H214 Q110,1212 110,1110 Z', ['#2c313c', '#171a21'], { dir: [-0.7, -0.7], rim: '#9fc0ff', rimW: 9 }, 0, 16);
  const M = rect(148, 338, 664, 836, 66); s += `<clipPath id="onRet"><path d="${M}"/></clipPath><g clip-path="url(#onRet)">`;
  // ---- reflexo
  s += `<rect x="140" y="330" width="680" height="860" fill="#131b3c"/>` + `<g transform="translate(150,670) scale(.3)">${cityRow(t, 0, '#1f2b5c', 0)}</g>` + halo(vx, HZ - 20, 420, '#8fa8e0', 0.4, 190);
  s += ink(`M100,${HZ} H860 V1200 H100 Z`, '#1b2131', 4) + ink(`M${vx - 14},${HZ} H${vx + 18} L980,1240 H60 Z`, '#2a3042', 5) + fill(`M60,1240 L${vx - 14},${HZ} L${vx - 40},${HZ} L-300,1240 Z`, '#363d52');
  for (let i = 0; i < 6; i++) { const q = 1 - ((tm * 0.35 + i / 6) % 1), z = q ** 2.2, a = HZ + 6 + z * 560, b = a + 6 + z * 80, X = y => lerp(vx, 330, (y - HZ) / 560); s += fill(pl([[X(a) - 2 - z * 10, a], [X(a) + 2 + z * 10, a], [X(b) + 3 + z * 13, b], [X(b) - 3 - z * 13, b]]), '#e8e0b0', 'opacity=".7"'); }
  for (let i = 0; i < 5; i++) { const q = 1 - ((tm * 0.14 + i / 5) % 1), z = 0.05 + q ** 2.4 * 1.3, x = vx - 330 * z, y0 = HZ + 260 * z, y1 = HZ - 560 * z; s += line(`M${f1(x)},${f1(y0)} V${f1(y1)} q0,${f1(-30 * z)} ${f1(40 * z)},${f1(-30 * z)} h${f1(50 * z)}`, '#0f1424', 3 + 20 * z) + halo(x + 100 * z, y1 - 24 * z, 20 + 210 * z, '#ffcf7a', 0.9) + halo(x + 160 * z, HZ + 280 * z, 230 * z, '#ffcf7a', 0.35, 50 * z); }
  // lateral do ônibus dentro do espelho (à direita)
  s += lateral(homog([[596, 560], [900, 130], [900, 1290], [596, 760]]), t, { lights: o.lights ?? 0.8, janelas: [[0.05, 0.22], [0.25, 0.42], [0.45, 0.62], [0.65, 0.82], [0.85, 0.98]], gente: [1, 3] }) + halo(600, 742, 70, '#ff3a2a', 0.7);
  // Osvaldo
  { const sc = 1 / lerp(1 / 0.46, 1 / 0.055, k * 0.6 + k * k * 0.4), pe = HZ + 6 + 900 * sc, ox = lerp(vx - 4, 372, clamp((sc - 0.055) / 0.4)), oy = pe - 440 * sc, st = Math.sin(t * 5.2), sw = Math.sin(t * 1.5), frente = !!o.frente, P = { ...(frente ? POSE_LANT : POSE_COSTAS), thL: 3 + st * 3, shL: -Math.max(0, st) * 6, thR: -3 + st * 3, shR: Math.max(0, -st) * 6, torso: st * 1.6, head: 3 }, m = mao(P, frente ? 'R' : 'L'), al = { x: ox + m.x * sc, y: oy + m.y * sc }, s2 = sc * (frente ? 1.35 : 0.72), e = { x: ox + sw * 330 * sc, y: HZ + 6 + 900 * s2, rx: 300 * sc, ry: 76 * sc }, a = { pose: P, light: { dir: [-0.7, -0.6], rim: '#ffcf7a', rimW: 9 }, x: ox, y: oy, scale: sc, t }, fd = lerp(1, 0.45, clamp((k - 0.6) / 0.4));
    s += fill(dot(ox, pe, 1), '#000') + `<ellipse cx="${f1(ox)}" cy="${f1(pe)}" rx="${f1(150 * sc)}" ry="${f1(24 * sc)}" fill="#000" opacity=".4"/>`;
    if (frente) s += `<g opacity="${fd.toFixed(2)}">${drawChar({ ...a, who: quem(o.who || 'osvaldo_z'), face: { look: [0, 0] } })}</g>` + lente(al.x, al.y, sc, 1) + feixe(al, e, 0.9) + halo(al.x, al.y, 200 * sc + 26, '#fff6d6', 1);
    else s += feixe(al, e, 1) + halo(al.x + sw * 60 * sc, al.y, 260 * sc + 24, '#fff3c4', 0.95) + `<g opacity="${fd.toFixed(2)}">${costas(o.who || 'osvaldo_z', a)}</g>` + (k > 0.55 ? halo(al.x + sw * 14, al.y, 34, '#fffbe2', clamp((k - 0.55) * 3) * (0.55 + 0.45 * Math.max(0, sw))) : ''); }
  for (let i = 0; i < 4; i++) s += halo(((i * 260 + t * 12) % 1000) - 40, HZ + 40 + (i % 2) * 60, 260, '#b8c8e8', 0.26 + 0.2 * k, 60);
  // vidro: reflexo, embaçado nas bordas, orvalho
  s += fill('M148,338 H420 L148,900 Z', '#fff', 'opacity=".05"') + `<path d="${M}" fill="none" stroke="#cfe4f4" stroke-width="70" opacity=".1"/>` + orvalho((u, v) => { const a = u * 6.2832, r = 0.72 + 0.28 * v; return [480 + Math.cos(a) * 332 * r, 756 + Math.sin(a) * 418 * r]; }, 120, 63, t, 4.4, 0.55, 0) + orvalho((u, v) => [170 + u * 620, 350 + v * 800], 34, 64, t, 3.4, 0.5, 7);
  s += `</g><path d="${M}" fill="none" stroke="${INK}" stroke-width="9"/>`;
  s += `<g opacity=".8">${txt(480, 1152, 'OBJETOS ESTÃO MAIS PERTO DO QUE PARECEM', 21, '#e8f0fa')}</g>`;
  // espelhinho convexo
  s += part(rect(250, 1250, 460, 210, 60), ['#2c313c', '#171a21'], { dir: [-0.7, -0.7], rim: '#9fc0ff', rimW: 8 }, 0, 12) + line('M480,1206 V1256', INK, 40) + line('M480,1206 V1256', '#2b303b', 26) + `<clipPath id="onRet2"><path d="${rect(276, 1276, 408, 158, 44)}"/></clipPath><g clip-path="url(#onRet2)"><rect x="270" y="1270" width="420" height="170" fill="#141c3c"/><path d="M270,1440 V1370 Q480,1320 690,1370 V1440 Z" fill="#2a3042"/><path d="M600,1270 Q560,1350 600,1440 H700 V1270 Z" fill="#c4ccd6" stroke="${INK}" stroke-width="5"/><path d="M640,1290 Q610,1350 640,1400 H700 V1290 Z" fill="#bff6ea" opacity=".8"/>${halo(360, 1330, 60, '#ffcf7a', 0.9)}${halo(450, 1344, 26, '#fff6d6', 0.8)}${orvalho((u, v) => [280 + u * 400, 1280 + v * 150], 26, 65, t, 3, 0.5, 2)}</g><path d="${rect(276, 1276, 408, 158, 44)}" fill="none" stroke="${INK}" stroke-width="7"/>`;
  // gotas pingando da carcaça
  for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i * 0.37) % 1, x = [190, 420, 760][i]; s += q < 0.6 ? fill(dot(x, 1214 + q * 6, 4 + q * 7), '#cfeaf6', 'opacity=".7"') : fill(`M${x},${1218 + (q - 0.6) ** 2 * 3600} q-7,14 0,20 q7,-6 0,-20 Z`, '#cfeaf6', 'opacity=".7"'); }
  return s;
}
SETS.retro = { draw: retro, ref: { x: 540, y: 960 }, grade: '#14204a', shake: true };
})();
