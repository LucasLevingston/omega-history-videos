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

// ---------- eps. 06 a 09 ----------
//   propSinalizador(t,{on,fumaca,ang}) sinalizador de mão 24×150 (chama em cima, em y≈-104); on 0..1; ang = giro do conjunto (só a fumaça continua subindo)
//   propPrancheta({titulo})            prancheta 150×200 com a escala dos ônibus, clipe e caneta
//   propGarrafa({nivel})               garrafa de água de 2 L, 78×220; nivel 0..1
//   propBiscoito({sabor,aberto})       pacote 170×120; sabor 0 polvilho, 1 maisena, 2 água e sal
//   propKit({aberto})                  caixa de primeiros socorros 220×150; aberto = tampa em pé com gaze, frascos e termômetro
//   propRadinho(t,{on,amp})            rádio de mão (HT) 70×150 com antena; amp 0..1 = ondas de voz
//   propLenco({aberto})                lenço azul de bolinhas da Zélia; dobrado (150×90) ou aberto em triângulo
function propSinalizador(t = 0, o = {}) {
  const { L, S } = AD, on = +(o.on == null ? 1 : o.on), g = AD.id(), g2 = AD.id(), ang = o.ang || 0, fr = Math.floor(t * 24);
  const h = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  let s = `<g transform="rotate(${ang})">`;
  if (on) s += `<radialGradient id="${g}"><stop offset="0" stop-color="#ff5a3a" stop-opacity=".85"/><stop offset=".4" stop-color="#ff2a1a" stop-opacity=".32"/><stop offset="1" stop-color="#ff2a1a" stop-opacity="0"/></radialGradient><radialGradient id="${g2}"><stop offset="0" stop-color="#ff9a8a" stop-opacity=".5"/><stop offset="1" stop-color="#a85a5a" stop-opacity="0"/></radialGradient>`;
  if (on && o.fumaca !== false) { s += `<g transform="translate(0,-110) rotate(${-ang})">`; for (let i = 0; i < 7; i++) { const q = (t * .5 + i / 7) % 1; s += `<ellipse cx="${Math.sin(i * 2.1 + t) * 16 + q * 46}" cy="${-30 - q * 210}" rx="${20 + q * 46}" ry="${18 + q * 36}" fill="url(#${g2})" opacity="${(on * Math.sin(q * Math.PI) * .8).toFixed(3)}"/>`; } s += '</g>'; }
  s += obj('M-12,-74 H12 V70 Q12,78 4,78 H-4 Q-12,78 -12,70 Z', '#d8352a', '#8c1d17', 6) + S(rect(-14, 6, 28, 72, 6), '#2b2f3a', 4) + L('M-8,20 H8 M-8,32 H8 M-8,44 H8 M-8,56 H8', '#565c70', 3) + `<rect x="-11" y="-46" width="22" height="26" fill="#f2ead8"/>` + L('M-6,-38 H6 M-6,-32 H6 M-6,-26 H3', '#8c1d17', 2.5) + S(rect(-14, -84, 28, 14, 3), on ? '#ffcf9a' : '#5a4a44', 4);
  if (on) {
    const f = .86 + h(fr, 1) * .28, w = (h(fr, 2) - .5) * 12;
    s += `<circle cy="-112" r="${190 * f}" fill="url(#${g})" opacity="${on}" style="mix-blend-mode:screen"/><g transform="translate(0,-82) scale(${on},${on * f})"><path d="M-15,4 C-34,-26 -20,-52 ${w - 6},-92 C${w + 6},-60 32,-40 15,4 Q0,12 -15,4 Z" fill="#ff3a24"/><path d="M-10,3 C-22,-20 -10,-36 ${w * .6},-62 C10,-40 22,-24 10,3 Q0,8 -10,3 Z" fill="#ff9a6a"/><path d="M-6,2 C-12,-12 -4,-22 ${w * .3},-36 C6,-22 12,-12 6,2 Z" fill="#fff6ec"/></g>`;
    let fa = '', fb = ''; for (let i = 0; i < 18; i++) { const c = Math.floor(t * 2.6 + i / 18), q = (t * 2.6 + i / 18) % 1, a = (h(i, c) - .5) * 2.6, v = 60 + h(i, c + 9) * 130, x = Math.sin(a) * v * q, y = -100 - Math.cos(a) * v * q + 90 * q * q, d = `M${x.toFixed(1)},${y.toFixed(1)} l${(-Math.sin(a) * 11 * (1 - q)).toFixed(1)},${(Math.cos(a) * 11 * (1 - q)).toFixed(1)} `; if (q < .55) fa += d; else fb += d; }
    s += L(fa, '#fff0c8', 5) + L(fb, '#ff8a4a', 3.5);
  }
  return AD.G('0,-40,0,1', s + '</g>');
}

function propPrancheta(o = {}) {
  const { L, S, T } = AD; let s = obj(rect(-75, -100, 150, 200, 10), '#a8713e', '#734a26', 9) + `<path d="M-64,-78 H64 V90 H-64 Z" fill="#cfc8b6" transform="rotate(1.500)"/>` + S(rect(-64, -80, 128, 168, 2), '#f7f3e8', 3);
  s += T(o.titulo || 'ESCALA DA NOITE', -4, -47, 11.2, '#1d2a3a') + `<rect x="-56" y="-38" width="112" height="14" fill="#ff7a1f"/>` + T('CARRO', -50, -28, 8.5, '#fff', 'start') + T('SAÍDA', 0, -28, 8.5, '#fff') + T('OK', 44, -28, 8.5, '#fff');
  [['0512', '21:10', 1], ['0877', '21:25', 1], ['1040', '22:00', 0], ['1106', '22:15', 1], ['1204', '22:40', 1]].forEach(([a, b, k], i) => { const y = -10 + i * 18; s += (k ? '' : `<rect x="-58" y="${y - 12}" width="116" height="16" fill="#ffd9d2"/>`) + T(a, -50, y, 11, k ? '#33404f' : '#d8352a', 'start') + T(b, 0, y, 11, '#33404f') + (k ? L(`M38,${y - 5} l4,5 l8,-10`, '#2f8f5a', 3) : L(`M38,${y - 9} l10,9 M48,${y - 9} l-10,9`, '#d8352a', 3)) + L(`M-56,${y + 5} H56`, '#d3ccba', 1.5); });
  s += S(rect(-34, -112, 68, 26, 6), '#c3cad2', 4.5) + S(rect(-15, -124, 30, 16, 6), '#8f98a0', 4) + L('M-26,-104 H26', '#fff', 3) + `<g transform="translate(64,-6) rotate(4)">${S(rect(-6, -52, 12, 92, 5), '#2f6fd0', 3.5)}${S('M-6,40 H6 L0,54 Z', '#f2ead8', 3)}</g>`;
  return AD.G('-60,-52,-6,1', s);
}

function propGarrafa(o = {}) {
  const { L, S, T } = AD, n = o.nivel == null ? .9 : o.nivel, id = AD.id(), out = 'M-15,-86 V-72 C-18,-56 -39,-50 -39,-26 V-6 Q-34,2 -39,10 V92 Q-39,106 -26,106 L-14,100 L0,106 L14,100 L26,106 Q39,106 39,92 V10 Q34,2 39,-6 V-26 C39,-50 18,-56 15,-72 V-86 Z', y = 104 - 160 * n;
  return AD.G('0,-4,0,1', `<clipPath id="${id}"><path d="${out}"/></clipPath><path d="${out}" fill="#d6efff" opacity=".45"/><g clip-path="url(#${id})"><path d="M-50,${y} Q0,${y + 5} 50,${y} V120 H-50 Z" fill="#6fc3ee" opacity=".75"/><ellipse cy="${y + 1}" rx="${n > .85 ? 26 : 40}" ry="5" fill="#c8ecff"/><path d="M18,-60 Q50,0 28,110 H50 V-60 Z" fill="#2a6f9e" opacity=".35"/><rect x="-45" y="18" width="90" height="46" fill="#2f7fd0"/><path d="M-45,64 L-20,48 L-6,56 L14,43 L45,62 V64 Z" fill="#f2f8ff" opacity=".9"/></g>` + T('SERRA FRIA', 0, 35, 10, '#fff')
    + `<path d="${out}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` + L('M-26,-32 Q-29,-24 -28,-10 M-28,72 V92', '#fff', 6, 'opacity=".9"') + L('M-34,78 H34 M-34,-14 H34', '#4f9cc8', 2.5, 'opacity=".7"') + obj(rect(-19, -108, 38, 25, 5), '#2f7fd0', '#1d528c', 5) + L('M-10,-103 V-89 M0,-103 V-89 M10,-103 V-89', '#8cc0f2', 3) + S(rect(-18, -84, 36, 7, 3), '#e8f4ff', 3));
}

function propBiscoito(o = {}) {
  const { L, S, T } = AD, k = ((o.sabor || 0) % 3 + 3) % 3, [c, d, h, n, sub] = [['#f2c230', '#b3861a', '#c8322a', 'POLVILHO', 'DA ROÇA'], ['#d8453a', '#93261f', '#fff3d0', 'MAISENA', 'BOA TARDE'], ['#2f8f7a', '#1c5e50', '#ffe58a', 'ÁGUA E SAL', 'TREM BÃO']][k], id = AD.id();
  let z = 'M-85,-52 '; for (let i = 0; i < 8; i++) z += `L${-78 + i * 21},${-60} L${-68 + i * 21},${-52} `; z += 'Q78,-10 85,52 '; for (let i = 0; i < 8; i++) z += `L${78 - i * 21},60 L${68 - i * 21},52 `; z += 'Q-78,10 -85,-52 Z';
  const bis = (x, y, r) => `<g transform="translate(${x},${y}) rotate(${r})">${k === 0 ? `<circle r="17" fill="#f3dcae" stroke="${INK}" stroke-width="4"/><circle r="6" fill="${d}" stroke="${INK}" stroke-width="3"/>` : S(rect(-18, -14, 36, 28, 5), '#e8b86a', 4) + L('M-9,-5 h0 M0,-5 h0 M9,-5 h0 M-9,5 h0 M0,5 h0 M9,5 h0', '#9a6a2c', 4)}</g>`;
  let s = o.aberto ? bis(92, -20, 12) + bis(104, 14, -20) : '';
  s += obj(z, c, d, 10) + `<clipPath id="${id}"><path d="${z}"/></clipPath><g clip-path="url(#${id})"><path d="M-90,-46 H90 M-90,46 H90" stroke="${d}" stroke-width="5"/><ellipse cx="38" cy="22" rx="58" ry="30" fill="#fff" opacity=".18"/><path d="M-60,-40 Q-30,-46 0,-38" stroke="#fff" stroke-width="7" fill="none" opacity=".55" stroke-linecap="round"/></g>`;
  s += S('M-68,-24 Q0,-38 68,-24 L64,8 Q0,-4 -64,8 Z', h, 4) + T(n, 0, -4, k === 2 ? 19 : 22, k === 0 ? '#fff' : d) + T(sub, -26, 30, 13, k === 1 ? '#fff3d0' : k === 0 ? '#7a2a14' : '#fff') + bis(44, 26, 14) + T('200 g', -52, 44, 8, '#fff');
  return AD.G('0,-52,0,1', s);
}

function propKit(o = {}) {
  const { L, S, T } = AD, cz = `<g>${S('M-13,-34 H13 V-13 H34 V13 H13 V34 H-13 V13 H-34 V-13 H-13 Z', '#fff', 4.5)}</g>`; let s = '';
  if (o.aberto) {
    s += obj('M-104,-56 L-96,-150 Q-94,-160 -84,-160 H84 Q94,-160 96,-150 L104,-56 Z', '#23805a', '#155239', 8) + S('M-90,-64 L-84,-146 H84 L90,-64 Z', '#dfeee6', 4) + `<g transform="translate(0,-108) scale(.7)">${S('M-13,-34 H13 V-13 H34 V13 H13 V34 H-13 V13 H-34 V-13 H-13 Z', '#2fa070', 4.5)}</g>` + T('PRIMEIROS', -54, -120, 9, '#155239') + T('SOCORROS', 54, -120, 9, '#155239');
    s += S('M-108,-58 H108 V-20 H-108 Z', '#123a2a', 5);
    s += S('M-94,-30 V-66 Q-94,-76 -78,-76 Q-62,-76 -62,-66 V-30 Z', '#f7f3ea', 4) + `<ellipse cx="-78" cy="-66" rx="9" ry="4" fill="#c9c0ae"/>` + L('M-90,-50 H-66 M-90,-42 H-66', '#d8d0be', 2.5) + S(rect(-52, -88, 28, 60, 6), '#8a4a22', 4) + S(rect(-48, -100, 20, 14, 4), '#f2ead8', 4) + `<rect x="-50" y="-68" width="24" height="22" fill="#f7f3ea"/>` + T('IODO', -38, -54, 6.8, '#8a4a22') + S(rect(-14, -74, 44, 46, 4), '#4a90d8', 4) + T('GAZE', 8, -48, 12, '#fff') + `<g transform="translate(50,-58) rotate(16)">${S(rect(-6, -34, 12, 62, 6), '#eef4f8', 3.5)}${L('M0,-18 V18', '#d8352a', 4)}</g><g transform="translate(82,-52) rotate(-10)">${S(rect(-13, -30, 26, 50, 5), '#f2b8a0', 3.5)}${L('M-6,-14 h0 M6,-14 h0 M-6,0 h0 M6,0 h0 M-6,12 h0 M6,12 h0', '#fff', 7)}</g>`;
    s += obj('M-110,-34 H110 V62 Q110,76 96,76 H-96 Q-110,76 -110,62 Z', '#2fa070', '#1d6a49', 12) + `<g transform="translate(0,22)">${cz}</g>`;
  } else s += L('M-34,-76 V-98 Q-34,-106 -26,-106 H26 Q34,-106 34,-98 V-76', INK, 18) + L('M-34,-76 V-98 Q-34,-106 -26,-106 H26 Q34,-106 34,-98 V-76', '#dfeee6', 9) + obj(rect(-110, -76, 220, 152, 16), '#2fa070', '#1d6a49', 12) + L('M-110,-30 H110', INK, 5) + L('M-104,-24 H104', '#155239', 3) + `<g transform="translate(0,16)">${cz}</g>`;
  s += S(rect(-84, -42, 24, 26, 4), '#d8dde0', 4) + S(rect(60, -42, 24, 26, 4), '#d8dde0', 4) + L('M-96,62 H-40 M-98,-10 V40', '#7fd8b0', 4, 'opacity=".7"') + `<g transform="translate(78,48) rotate(-24)">${S(rect(-24, -8, 48, 16, 7), '#f2b88a', 3)}${L('M-5,-3 h0 M5,-3 h0 M-5,3 h0 M5,3 h0', '#a86a44', 3.5)}</g>`;
  return AD.G(o.aberto ? '0,0,0,0' : '0,100,0,1', s);
}

function propRadinho(t = 0, o = {}) {
  const { L, S, T } = AD, on = o.on == null ? 1 : +o.on, a = +(o.amp || 0); let s = '';
  if (a) for (let i = 0; i < 3; i++) { const q = (t * 1.6 + i / 3) % 1; s += L(`M${48 + q * 34},${-18 - q * 16} Q${62 + q * 42},8 ${48 + q * 34},${34 + q * 16}`, '#7dffb0', 6, `opacity="${((1 - q) * .8 * a).toFixed(3)}"`); }
  s += S('M-26,-70 L-23,-168 Q-18,-176 -13,-168 L-10,-70 Z', '#23262f', 4.5) + S(rect(6, -86, 22, 18, 4), '#565c70', 4) + obj('M-35,-72 H35 V66 Q35,76 25,76 H-25 Q-35,76 -35,66 Z', '#f0b02a', '#a87510', 8) + S('M-35,-24 H35 V66 Q35,76 25,76 H-25 Q-35,76 -35,66 Z', '#2b2f3a', 4);
  s += S(rect(-26, -62, 52, 28, 4), on ? '#7dffb0' : '#40524a', 4) + T('CANAL 7', 0, -44, 10, '#0b3a1f') + (a ? L(`M-20,-39 ${[...Array(9)].map((_, i) => `L${-20 + i * 5},${(-39 + Math.sin(t * 34 + i * 1.8) * 3 * a).toFixed(1)}`).join(' ')}`, '#0b3a1f', 2) : '') + `<circle cx="27" cy="-14" r="4.500" fill="${on ? '#ff4a3a' : '#5a3030'}"/>`;
  s += L('M-20,2 H20 M-20,12 H20 M-20,22 H20 M-20,32 H20 M-20,42 H20', '#0f1116', 5) + S(rect(-41, -8, 9, 38, 4), '#d8352a', 3.5) + L('M-24,62 H8', '#f0b02a', 4) + L('M-28,-66 H-4', '#ffe09a', 4, 'opacity=".8"');
  return AD.G('0,-30,0,0', s);
}

function propLenco(o = {}) {
  const { L, S } = AD, id = AD.id(), out = o.aberto ? 'M-130,-62 Q0,-40 130,-62 L142,-44 Q80,30 6,96 Q-70,30 -140,-46 Z' : 'M-75,-38 Q0,-50 72,-40 L78,30 Q30,46 -20,38 L-72,44 Z'; let b = '';
  for (let r = 0; r < 8; r++) for (let i = -6; i <= 6; i++) b += `M${i * 24 + (r % 2) * 12},${-58 + r * 20} h0 `;
  let s = obj(out, '#3b7be0', '#234f9c', 10) + `<clipPath id="${id}"><path d="${out}"/></clipPath><g clip-path="url(#${id})">${L(b, '#f2f7ff', 8)}</g>`;
  s += o.aberto ? L('M-116,-40 Q-40,20 4,76 M118,-42 Q60,24 8,76', '#a8c8fa', 3.5, 'stroke-dasharray="8 7"') + L('M-60,-36 Q-30,0 -20,34 M50,-34 Q30,0 24,30', '#234f9c', 4) : L('M-74,2 Q0,-10 76,-4', '#1a3d7c', 5) + L('M-70,8 Q0,-3 74,2 M-66,-30 Q0,-42 66,-32', '#a8c8fa', 3, 'stroke-dasharray="8 7"') + S('M72,-6 L92,8 L78,22 Z', '#3b7be0', 4);
  return AD.G('0,0,0,1', s);
}
