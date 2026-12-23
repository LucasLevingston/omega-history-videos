// aderecos.js — objetos de mão da série ÚLTIMA LINHA. Carregar depois de base.js (usa obj, rect e INK).
// Cada função devolve SVG centrado na origem, nas MESMAS unidades do boneco (cabeça ≈ 190 de largura): em close, escale por fora.
// O grupo de fora leva data-h="dx,dy,giro,dedosPorCima": é assim que drawChar({prop, propL}) sabe onde a mão segura. Solto na cena, é ignorado.
//   propFone(t,{ring,back,batt,hora}) celular 74×138; ring = tocando (treme, tela acesa, ondas); back = mostra as costas do aparelho
//   propMapa(t,{route,balanco})       mapa de papel 250×180 BH → Ouro Preto; route 0..1 = quanto do traço vermelho já foi feito
//   propCaixaSom(t,{on,batt})         caixa de som 230×140 com alça, fita e adesivos; on 0..1 = cones pulsam e LEDs dançam; batt 0..1
//   propLanterna({on})                lanterna deitada, facho para +x (boca da luz em x=74)
//   feixeLanterna(ang,len,{cor,abre}) feixe em cone saindo da origem (ang em graus, 0 = +x)
//   propBalde({agua})  propRodo(t,{pano})  propBico({gota})  propFaca()  propMochila({aberta})
const AD = (() => {
  const L = (d, c, w = 4, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const S = (d, f, w = 4, x = '') => `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" ${x}/>`;
  const T = (s, x, y, z, c, a = 'middle', e = '') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="M9" font-size="${z}" fill="${c}" ${e}>${s}</text>`;
  const G = (h, s) => `<g data-h="${h}">${s}</g>`;
  let n = 0; const id = () => 'ad' + (n++);
  return { L, S, T, G, id };
})();

function propFone(t = 0, o = {}) {
  const ring = +(o.ring || 0), batt = o.batt == null ? .6 : o.batt, w = ring ? Math.sin(t * 70) * 3 * (Math.sin(t * 5) > -.3 ? 1 : 0) : 0, hora = o.hora || '03:20', { L, S, T } = AD;
  let s = `<g transform="rotate(${w})">`;
  if (ring) for (let i = 0; i < 3; i++) { const q = (t * 1.3 + i / 3) % 1; s += L(`M${-52 - q * 40},${-30 - q * 18} Q${-68 - q * 52},0 ${-52 - q * 40},${30 + q * 18} M${52 + q * 40},${-30 - q * 18} Q${68 + q * 52},0 ${52 + q * 40},${30 + q * 18}`, '#8fe9ff', 6, `opacity="${(1 - q) * .8 * ring}"`); }
  s += obj(rect(-37, -69, 74, 138, 14), '#3a3f4c', '#1d2029', 8);
  if (o.back) s += S(rect(-28, -60, 26, 40, 9), '#23262f', 3.5) + `<circle cx="-15" cy="-49" r="7" fill="#0c0d12" stroke="#6a7080" stroke-width="2.5"/><circle cx="-15" cy="-31" r="7" fill="#0c0d12" stroke="#6a7080" stroke-width="2.5"/><circle cx="8" cy="-52" r="3.5" fill="#fff3c0"/>` + S('M4,8 l9,18 l20,3 l-14,14 l3,20 l-18,-9 l-18,9 l3,-20 l-14,-14 l20,-3 Z', '#ffb02e', 3, 'transform="translate(-1,2) scale(.62)"') + L('M22,-58 L4,-30 L16,-22 L-2,4', '#8a90a0', 2, 'opacity=".7"');
  else {
    s += `<rect x="-31" y="-61" width="62" height="122" rx="8" fill="${ring ? '#bff0ff' : '#1a2c4e'}"/>` + (ring ? '' : `<path d="M-31,10 Q0,-20 31,14 V53 Q31,61 23,61 H-23 Q-31,61 -31,53 Z" fill="#2b4a7e"/>`) + `<circle cx="4" cy="-51" r="3" fill="#0b0c12"/>`;
    s += T(hora, -26, -47, 9, ring ? '#123' : '#dfe8ff', 'start') + `<rect x="13" y="-54" width="14" height="7" rx="2" fill="none" stroke="${ring ? '#123' : '#dfe8ff'}" stroke-width="1.5"/><rect x="14.500" y="-52.500" width="${11 * batt}" height="4" fill="${batt < .1 ? '#ff4a3a' : '#39d47c'}"/>`;
    if (ring) s += `<circle cy="-18" r="16" fill="#5a7fd8" stroke="${INK}" stroke-width="3"/><circle cy="-22" r="6" fill="#fff"/><path d="M-10,-8 Q0,-20 10,-8 Z" fill="#fff"/>` + T('CHAMANDO', 0, 16, 9, '#123') + `<circle cx="-15" cy="40" r="10" fill="#e0453a"/><circle cx="15" cy="${40 - Math.abs(Math.sin(t * 6)) * 5}" r="10" fill="#2fbf6a"/>`;
    else s += T(hora, 0, -14, 19, '#fff') + `<rect x="-24" y="6" width="48" height="16" rx="5" fill="#fff" opacity=".85"/><rect x="-24" y="26" width="48" height="16" rx="5" fill="#fff" opacity=".55"/>` + L('M-18,12 h20 M-18,17 h32 M-18,32 h26', '#456', 2.5);
    s += `<path d="M-31,-40 L4,-61 H20 L-31,-14 Z" fill="#fff" opacity=".16"/>`;
  }
  return AD.G('0,-44,0,0', s + S('M36,-34 h6 v22 h-6 Z', '#20232b', 2.5) + '</g>');
}

function propMapa(t = 0, o = {}) {
  const { L, S, T } = AD, k = o.route == null ? 1 : o.route, b = (o.balanco == null ? 1 : o.balanco) * Math.sin(t * 1.7) * 2;
  const out = `M-125,${-84 + b} L-62,-92 L0,${-84 - b} L62,-92 L125,${-84 + b} L122,${84 - b} L62,92 L0,${84 + b} L-62,92 L-122,${84 - b} Z`, id = AD.id();
  let s = obj(out, '#f0e4c4', '#cdbd94', 6) + `<clipPath id="${id}"><path d="${out}"/></clipPath><g clip-path="url(#${id})">`;
  s += `<path d="M-130,-100 H-70 Q-50,-60 -84,-30 Q-110,0 -130,-6 Z M130,20 Q90,24 80,60 Q74,90 100,100 H130 Z M-20,40 Q10,30 26,56 Q20,84 -14,80 Q-36,62 -20,40 Z" fill="#b9d09a"/>` + L('M-130,40 Q-90,24 -60,46 T10,20 T70,-20 T130,-50', '#8fbcd8', 7) + L('M20,-96 Q10,-50 40,-20 M-20,96 Q-30,40 -70,0', '#8fbcd8', 3.5);
  s += L('M-130,-50 L-60,-40 L-10,-70 L60,-60 L130,-84 M-100,96 L-60,46 L0,-6 L50,10 L130,0 M-60,-40 L-60,46 M50,10 L64,96 M-10,-70 L0,-6', '#c9a16a', 4) + L('M-110,60 h20 M-108,72 h28 M84,-66 l12,8 M20,64 l10,-8 M-30,-20 l-10,8', '#a08a60', 2.5);
  s += `<path d="M-62,-94 V94 M62,-94 V94" stroke="#a8966c" stroke-width="3" opacity=".8"/><path d="M0,-90 V90" stroke="#fff8e0" stroke-width="4" opacity=".9"/><path d="M-62,-94 L0,-84 V88 L-62,94 Z M62,-94 L130,-84 V88 L62,94 Z" fill="#7a6636" opacity=".13"/>`;
  s += L('M-78,-52 C-50,-30 -44,-6 -14,2 C14,10 18,34 44,36 C62,38 66,52 78,56', '#d8352a', 6, `pathLength="1" stroke-dasharray="${k} 2"`) + '</g>';
  s += `<circle cx="-78" cy="-52" r="8" fill="#fff" stroke="#d8352a" stroke-width="5"/>` + T('BH', -78, -66, 17, '#33261a') + L('M70,48 L86,64 M86,48 L70,64', '#d8352a', 6) + T('OURO PRETO', 66, 80, 13, '#33261a');
  s += `<g transform="translate(98,-44)">${L('M0,-20 V16 M-12,0 H12', '#6a5a3a', 3)}<path d="M0,-24 L6,-10 H-6 Z" fill="#d8352a"/></g>` + S('M-40,58 q14,-10 26,2 q-6,16 -20,12 Z', '#a8824a', 0, 'opacity=".4"');
  return AD.G('-116,-2,0,1', s);
}

function propCaixaSom(t = 0, o = {}) {
  const { L, S, T } = AD, on = +(o.on == null ? 0 : o.on), beat = on * Math.pow(Math.abs(Math.sin(t * Math.PI * 2)), 6), batt = o.batt == null ? .8 : o.batt;
  let s = L('M-70,-66 C-70,-104 70,-104 70,-66', INK, 22) + L('M-70,-66 C-70,-104 70,-104 70,-66', '#3a3d49', 13);
  s += obj(rect(-115, -70, 230, 140, 26), '#2c2f3a', '#171922', 12) + `<rect x="-103" y="-58" width="206" height="116" rx="18" fill="#1b1d26"/>`;
  s += [...Array(9)].map((_, i) => L(`M${-92 + i * 23},-52 V52`, '#282b37', 3)).join('');
  for (const x of [-58, 58]) s += `<g transform="translate(${x},2)"><circle r="42" fill="#0d0e14" stroke="${INK}" stroke-width="6"/><circle r="38" fill="none" stroke="${on ? '#39ff9c' : '#3f5a50'}" stroke-width="4" opacity="${.5 + .5 * beat}"/><circle r="${29 + beat * 4}" fill="#3a3e4c"/><circle r="${29 + beat * 4}" fill="none" stroke="#565c70" stroke-width="3"/><circle r="${12 + beat * 3}" fill="#171922" stroke="#6a7086" stroke-width="3"/><path d="M-20,-16 Q-10,-28 6,-27" stroke="#aab2c8" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/></g>`;
  for (let i = 0; i < 5; i++) { const h = on ? .5 + .5 * Math.sin(t * (9 + i * 2.3) + i * 1.9) : 0; for (let j = 0; j < 4; j++) s += `<rect x="${-13 + i * 5.6}" y="${20 - j * 9}" width="4" height="6.500" rx="1" fill="${on && h * 4 > j ? ['#39ff9c', '#39ff9c', '#ffd02e', '#ff5fb4'][j] : '#2f3342'}"/>`; }
  for (let i = 0; i < 4; i++) s += `<circle cx="${-10 + i * 7}" cy="40" r="2.6" fill="${batt * 4 > i ? (batt < .3 ? '#ff4a3a' : '#5affc0') : '#2f3342'}"/>`;
  s += `<circle cx="0" cy="-40" r="8" fill="#2f3342" stroke="${INK}" stroke-width="3"/>` + L('M0,-45 v5', on ? '#39ff9c' : '#7a8096', 3);
  s += `<g transform="translate(84,-52) rotate(24)">${S('M-34,-9 H34 l-4,5 l4,5 l-4,8 H-34 l4,-5 l-4,-5 Z', '#c9ccd2', 3.5)}${L('M-22,-3 h40 M-16,4 h30', '#a4a8b2', 2)}</g>`;
  s += `<g transform="translate(-92,48) rotate(-14)">${S('M0,-17 L5,-6 L17,-5 L8,3 L11,15 L0,9 L-11,15 L-8,3 L-17,-5 L-5,-6 Z', '#ffd02e', 3)}</g><g transform="translate(94,46) rotate(10)">${S(rect(-24, -11, 48, 22, 6), '#ff5fb4', 3)}${T('NINA', 0, 6, 15, '#fff')}</g><g transform="translate(-96,-48)">${S('M0,10 C-20,-4 -10,-18 0,-8 C10,-18 20,-4 0,10 Z', '#ff5a4a', 3)}</g>`;
  if (on) for (let i = 0; i < 3; i++) { const q = (t * 1.5 + i / 3) % 1; s += L(`M${-128 - q * 46},${-36 - q * 20} Q${-146 - q * 56},0 ${-128 - q * 46},${36 + q * 20} M${128 + q * 46},${-36 - q * 20} Q${146 + q * 56},0 ${128 + q * 46},${36 + q * 20}`, '#39ff9c', 6, `opacity="${(1 - q) * .7 * on}"`); }
  return AD.G('0,94,0,1', s);
}

function propLanterna(o = {}) {
  const { L, S } = AD, on = o.on == null ? 1 : o.on, g = AD.id();
  return AD.G('28,0,0,1', L('M-74,4 q-22,10 -14,30 q10,10 14,-8', '#15171c', 5) + obj('M-74,-17 Q-80,-17 -80,-10 V10 Q-80,17 -74,17 H34 V-17 Z', '#454a55', '#25282f', 8) + L('M-60,-14 V14 M-50,-14 V14 M-40,-14 V14 M-30,-14 V14 M-20,-14 V14', '#1b1d23', 4) + S(rect(0, -21, 22, 10, 4), '#e0453a', 3)
    + obj('M34,-17 L48,-29 H70 V29 H48 L34,17 Z', '#6a7180', '#3a3f4a', 8) + L('M54,-28 V28 M61,-28 V28', '#2a2d35', 3) + `<ellipse cx="72" rx="7" ry="27" fill="${on ? '#fff6c8' : '#8a93a0'}" stroke="${INK}" stroke-width="4"/>` + (on ? `<radialGradient id="${g}"><stop offset="0" stop-color="#fff0b0" stop-opacity=".8"/><stop offset="1" stop-color="#fff0b0" stop-opacity="0"/></radialGradient><circle cx="74" r="62" fill="url(#${g})" style="mix-blend-mode:screen"/>` : '') + L('M-66,-10 H30', '#8d95a5', 3, 'opacity=".7"'));
}
function feixeLanterna(ang = 0, len = 900, o = {}) {
  const c = o.cor || '#fff0b8', a = o.abre == null ? .26 : o.abre, w = len * a, id = AD.id();
  const cone = (k, op) => `<path d="M0,-${18 * k} L${len},${-w * k} Q${len + w * .55 * k},0 ${len},${w * k} L0,${18 * k} Z" fill="url(#${id})" opacity="${op}"/>`;
  return `<g transform="rotate(${ang})" style="mix-blend-mode:screen"><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${len + w * .4}" y2="0"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset=".35" stop-color="${c}" stop-opacity=".45"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>${cone(1, .42)}${cone(.68, .45)}${cone(.34, .55)}<ellipse rx="26" ry="34" fill="${c}" opacity=".55"/></g>`;
}

function propBalde(o = {}) {
  const { L, S } = AD, ag = o.agua || '#7f9aa8';
  return AD.G('0,112,0,1', L('M-66,-46 C-60,-128 60,-128 66,-46', INK, 11) + L('M-66,-46 C-60,-128 60,-128 66,-46', '#c3cad2', 5) + S(rect(-18, -114, 36, 13, 6), '#e8e4dc', 3.5)
    + obj('M-70,-48 L-52,58 Q0,74 52,58 L70,-48 Z', '#c8322a', '#84201b', 14) + `<ellipse cy="-48" rx="70" ry="17" fill="#6a1814" stroke="${INK}" stroke-width="6"/><ellipse cy="-43" rx="58" ry="11" fill="${ag}"/><path d="M-36,-45 q14,-6 28,0 M8,-40 q14,-5 26,0" stroke="#dff2fa" stroke-width="3.500" fill="none" stroke-linecap="round"/>`
    + `<path d="M-60,-10 Q0,8 60,-10 L57,8 Q0,26 -57,8 Z" fill="#f2c230" stroke="${INK}" stroke-width="3.500"/>` + L('M-46,-22 L-38,44', '#f08a7a', 5, 'opacity=".6"') + S('M-78,-52 h14 v16 h-14 Z M64,-52 h14 v16 h-14 Z', '#8f98a0', 3) + L('M30,28 q4,10 0,20', '#5a1512', 4));
}
// cabo comprido com o pano embaixo; nas poses mop/mopB o cabo segue as duas mãos e o pano (data-nivel) fica no chão
function propRodo(t = 0, o = {}) {
  const { L, S } = AD, w = Math.sin(t * 3) * 5;
  let s = obj(rect(-8, -330, 16, 590, 7), '#d8a860', '#9a7238', 5) + L('M-3,-300 V240', '#f2d09a', 2.5, 'opacity=".8"') + S(rect(-10, -334, 20, 40, 8), '#c8322a', 4);
  s += '<g data-nivel="">' + S('M-14,226 H14 L20,262 H-20 Z', '#8f98a0', 4) + obj(rect(-96, 256, 192, 20, 7), '#c8322a', '#84201b', 5) + `<rect x="-90" y="276" width="180" height="9" fill="#15151a"/>`;
  if (o.pano !== false) s += obj(`M-104,262 Q-60,248 0,262 T104,260 Q${112 + w},282 ${104 + w},304 Q80,296 62,306 T18,304 T-28,308 T-70,302 T${-108 + w},306 Q-116,280 -104,262 Z`, '#b9b2a0', '#837c6a', 8) + L(`M-70,268 q-6,16 ${w},30 M-24,266 q6,18 0,34 M26,266 q-6,16 ${w},32 M70,266 q8,14 4,28`, '#837c6a', 4) + `<path d="M-50,284 q16,-8 28,2 q-8,12 -24,8 Z" fill="#6a5a3a" opacity=".5"/>`;
  return AD.G('0,312,0,1', `<g transform="translate(0,-22)">${s}</g></g>`);
}
// bico de bomba: cano para a esquerda e para baixo, mangueira saindo atrás
function propBico(o = {}) {
  const { L, S } = AD;
  return AD.G('-34,6,0,1', L('M66,18 C104,30 104,84 84,140', INK, 28) + L('M66,18 C104,30 104,84 84,140', '#23252d', 19) + L('M72,24 C96,36 96,84 78,134', '#5a5f6e', 3.5)
    + obj('M-40,-22 L-112,-2 Q-128,4 -130,20 L-134,46 L-114,48 L-110,26 Q-108,18 -98,16 L-36,6 Z', '#c3cad2', '#7f8892', 7) + L('M-52,-12 L-108,4', '#fff', 4, 'opacity=".7"')
    + L('M-22,20 C-24,66 50,70 62,26', INK, 15) + L('M-22,20 C-24,66 50,70 62,26', '#4a4f5c', 7) + S('M-4,18 L18,18 L8,48 Q0,54 -4,46 Z', '#c3cad2', 4)
    + obj('M-46,-34 Q-46,-42 -36,-42 H34 Q72,-38 76,-2 L78,30 L54,34 L46,16 H-36 Q-46,16 -46,8 Z', '#c8322a', '#84201b', 9) + S(rect(-32, -32, 48, 20, 5), '#f2c230', 3.5) + AD.T('COMUM', -8, -18, 9.5, '#3a1410') + L('M52,-20 Q64,-8 64,16', '#f08a7a', 4, 'opacity=".7"')
    + (o.gota ? `<path d="M-124,${58 + 26 * o.gota} c5,8 7,11 7,15 a7,7 0 0 1 -14,0 c0,-4 2,-7 7,-15 Z" fill="#ffcf5a" stroke="${INK}" stroke-width="3"/>` : ''));
}
// só o cabo e o começo da lâmina (o corte reto da lâmina fica atrás da borda da bolsa)
function propFaca() {
  const { L, S } = AD;
  return AD.G('0,-46,0,1', obj('M-15,-22 H17 L20,-86 L-15,-86 Z', '#dfe6ec', '#97a3ae', 9) + L('M10,-28 L12,-80', '#fff', 4) + L('M-9,-34 V-80', '#7f8b96', 2.5) + S(rect(-19, -26, 38, 14, 4), '#b98a3a', 4)
    + obj('M-15,-14 H15 Q20,24 14,56 Q18,80 6,84 H-6 Q-18,80 -14,56 Q-20,24 -15,-14 Z', '#7a4a2a', '#4a2a16', 8) + L('M-6,0 Q-9,30 -5,66 M6,4 Q8,34 5,60', '#a06a40', 2.5) + [6, 34, 62].map(y => `<circle cy="${y}" r="4.500" fill="#e8c25a" stroke="${INK}" stroke-width="2.500"/>`).join(''));
}
function propMochila(o = {}) {
  const { L, S } = AD;
  let s = L('M-20,-92 C-20,-120 20,-120 20,-92', INK, 15) + L('M-20,-92 C-20,-120 20,-120 20,-92', '#c8941a', 7) + L('M-74,-40 C-104,0 -100,50 -78,74 M74,-40 C104,0 100,50 78,74', INK, 20) + L('M-74,-40 C-104,0 -100,50 -78,74 M74,-40 C104,0 100,50 78,74', '#c8941a', 12);
  s += obj('M-80,-44 C-80,-112 80,-112 80,-44 L86,66 Q86,92 60,92 H-60 Q-86,92 -86,66 Z', '#ffcf2e', '#c8941a', 14);
  s += o.aberta ? S('M-66,-40 Q0,-86 66,-40 Q0,-20 -66,-40 Z', '#6a4a10', 4) + S('M-34,-46 L-28,-84 L-12,-84 L-10,-42 Z', '#7fc0e8', 3.5) + S('M8,-44 L14,-78 h9 L30,-46 Z', '#fff', 3.5) + S('M34,-46 L42,-72 h8 L50,-46 Z', '#ff8ab0', 3.5) : L('M-70,-34 C-60,-84 60,-84 70,-34', '#a87a10', 5) + L('M-70,-34 C-60,-84 60,-84 70,-34', '#fff2b8', 2.5, 'stroke-dasharray="3 5"') + S('M62,-42 h12 v20 h-12 Z', '#e8edf0', 3);
  s += S('M-56,2 H56 V60 Q56,76 40,76 H-40 Q-56,76 -56,60 Z', '#f2ba1c', 4.5) + L('M-48,14 H48', '#a87a10', 4) + `<g transform="translate(-22,44)"><circle r="17" fill="#fff" stroke="${INK}" stroke-width="3.500"/><circle cx="-5" cy="-3" r="2.500" fill="${INK}"/><circle cx="5" cy="-3" r="2.500" fill="${INK}"/>${L('M-7,4 Q0,11 7,4', INK, 3)}</g><g transform="translate(26,44) rotate(12)">${S('M0,-16 L5,-5 L16,-4 L8,3 L10,15 L0,9 L-10,15 L-8,3 L-16,-4 L-5,-5 Z', '#ff5a7a', 3)}</g>` + AD.T('JÚLIA', 0, -10, 19, '#7a4a08');
  s += L('M80,-6 v26', INK, 4) + S('M72,20 h16 v24 q-8,8 -16,0 Z', '#7fc0e8', 3);
  return AD.G('0,108,0,1', s);
}
