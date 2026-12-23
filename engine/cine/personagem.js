// personagem.js — boneco em peças (rig) com pivôs, sombra em 2 tons, luz de recorte e contorno de nanquim.
// O MESMO arquivo serve para todos os episódios: só muda pose, expressão e luz, nunca o desenho.
// Coordenadas locais: quadril em (0,0), y para baixo; ângulo 0 = membro pendurado para baixo; positivo = horário.

(function () {
  let UID = 0;
  const INK = '#120b16';

  // ---------- elenco ----------
  const CAST = {
    caio: {
      skin: ['#f0b48c', '#c47f62'], hair: ['#2b1a14', '#140c09'], top: ['#e0902f', '#a85c1e'],
      topIn: '#7a3f14', pants: ['#2f3e5c', '#1d2740'], shoe: ['#e9e4dc', '#a49d95'], eye: '#2a1810',
      hairStyle: 'messy', zombie: false,
    },
    porteiro: {
      skin: ['#9fb08c', '#6c7d5e'], hair: ['#3a3a36', '#222220'], top: ['#3d5a7a', '#263b54'],
      topIn: '#1b2a3d', pants: ['#2b2f38', '#191b21'], shoe: ['#2a2420', '#120e0c'], eye: '#ffffff',
      hairStyle: 'cap', zombie: true,
    },
    legionario: {
      skin: ['#93a882', '#62744f'], hair: ['#b8902e', '#7a5c18'], top: ['#9c2a22', '#611712'],
      topIn: '#3a0d0a', pants: ['#6b5a44', '#463a2b'], shoe: ['#5a3d24', '#36230f'], eye: '#ffffff',
      hairStyle: 'helmet', zombie: true,
    },
    camponesa: {
      skin: ['#a3b38f', '#6f7f5f'], hair: ['#3b2a20', '#1f150f'], top: ['#5e6b3a', '#3b4424'],
      topIn: '#262c16', pants: ['#4a3b2c', '#2e241a'], shoe: ['#3a2a1c', '#21170e'], eye: '#ffffff',
      hairStyle: 'messy', zombie: true,
    },
    bento: {
      skin: ['#c98d66', '#9a6247'], hair: ['#2a1d17', '#120c09'], top: ['#3f6fa8', '#284a75'],
      topIn: '#1d3557', pants: ['#2b3346', '#191e2b'], shoe: ['#2a2420', '#120e0c'], eye: '#2a1810',
      hairStyle: 'short', jacket: ['#4a6d96', '#2e4766'], badge: true, stubble: true, zombie: false,
    },
    osvaldo: {
      skin: ['#b98262', '#8a5a42'], hair: ['#3a2a22', '#1c140f'], top: ['#2a2a30', '#141418'],
      topIn: '#0c0c10', pants: ['#22222a', '#121216'], shoe: ['#141414', '#050505'], eye: '#2a1810',
      hairStyle: 'bald', mustache: true, badge: true, zombie: false,
    },
    zelia: {
      skin: ['#e8b48e', '#b8836a'], hair: ['#d9d4cc', '#a39e96'], top: ['#6b4a7a', '#47304f'],
      topIn: '#2e1f34', pants: ['#3a2f3f', '#231c27'], shoe: ['#3a2a1c', '#21170e'], eye: '#2a1810',
      hairStyle: 'bun', glasses: true, shawl: ['#c0303a', '#7d1a22'], zombie: false,
    },
    kaua: {
      skin: ['#8c5a3c', '#633c26'], hair: ['#1a120e', '#0a0605'], top: ['#2f8f5a', '#1e5e3b'],
      topIn: '#123d26', pants: ['#2b3346', '#191e2b'], shoe: ['#e9e4dc', '#a49d95'], eye: '#1a0e08',
      hairStyle: 'cap', capColor: ['#e04a2a', '#9a2c16'], bag: true, zombie: false,
    },
    marta: {
      skin: ['#f0c09a', '#c48e70'], hair: ['#3b2418', '#1e110a'], top: ['#eef2f4', '#b9c2c8'],
      topIn: '#8a98a2', pants: ['#3b4a63', '#222b3c'], shoe: ['#e9e4dc', '#a49d95'], eye: '#3a2214',
      hairStyle: 'long', badge: true, zombie: false,
    },
    nina: {
      skin: ['#6e4430', '#4c2c1e'], hair: ['#d94fa0', '#8f2a68'], top: ['#262233', '#14121d'],
      topIn: '#0a0910', pants: ['#1d1b26', '#0e0d13'], shoe: ['#f2f2f2', '#b0b0b0'], eye: '#1a0e08',
      hairStyle: 'long', headphones: true, zombie: false,
    },
  };

  // ---------- caracterização (campos opcionais; quem não tem o campo sai com o desenho básico) ----------
  // rosto:  eye2 (íris clara), lid 0..1 (pálpebra em repouso), lashes, liner, lip (cor), wrinkles 1|2, forehead, cheeksMarked, bags,
  //         goatee [claro, sombra] (bigode + cavanhaque), scowl (graus de cenho fechado fixo), freckles, scar, earring, piercing, stubble, mustache, gray (fios grisalhos no bigode), hairHi (cor das mechas)
  // roupa:  outfit (ver OUTFITS), nameTag, sleeve 'short'|'none', fore/arm (cores da manga), torn (tecido rasgado), build (largura do corpo)
  // corpo:  childScale (criança: corpo menor e cabeça maior), pack (cores da mochila que aparece com o.mochila:true)
  const add = (id, o) => Object.assign(CAST[id], o);
  add('bento', { outfit: 'motorista', nameTag: 'BENTO', eye2: '#8a5530', lid: .24, bags: true, hairHi: '#5a4034', cuff: 'reflect' });
  add('zelia', { outfit: 'xale', eye2: '#8a6238', lid: .28, lashes: true, wrinkles: 2, cheeksMarked: true, hairHi: '#f6f3ee', lip: '#b5655c' });
  add('kaua', { outfit: 'entregador', eye2: '#6a3f22', lid: .14, scar: true, earring: '#f2d24a', capUp: 18, capLogo: true, cuff: 'rib', pack: ['#e04a2a', '#9a2c16'] });
  add('marta', { outfit: 'jaleco', eye2: '#9a6a3a', lid: .2, lashes: true, freckles: true, bags: true, hairHi: '#6b4632', lip: '#c9746a' });
  add('nina', { outfit: 'moletom', eye2: '#7a4a2a', lid: .2, lashes: true, liner: true, piercing: true, hairHi: '#ff8fcb', lip: '#9c3f58', cuff: 'rib', seam: '#4a4460' });
  add('osvaldo', { outfit: 'seguranca', eye2: '#7a4d2c', lid: .28, forehead: true, wrinkles: 1, gray: '#b9b4ac', seam: '#4c4c58', patch: true });
  const ZS = ['#9fb08c', '#6c7d5e'];
  CAST.osvaldo_z = { ...CAST.osvaldo, skin: ZS, eye: '#ffffff', zombie: true, keep: true };
  CAST.frentista = {
    skin: ZS, hair: ['#4a4038', '#2a231e'], top: ['#c8322a', '#84201b'], topIn: '#5a1512', pants: ['#3a3d48', '#23252d'], shoe: ['#2a2622', '#121010'], eye: '#fff',
    hairStyle: 'cap', capColor: ['#f2c230', '#b3861a'], capUp: 12, capLogo: 'gota', zombie: true, keep: true, outfit: 'frentista', badge: true, sleeve: 'short', stubble: true, wrinkles: 1, forehead: true, torn: 1, cuff: 'band', band: '#f2c230',
  };
  CAST.julia = {
    skin: ['#d09670', '#a06a4c'], hair: ['#3a241a', '#1f120c'], top: ['#9cc3ea', '#6c93bd'], topIn: '#5a7fa8', pants: ['#9cc3ea', '#6c93bd'], shoe: ['#f29bb5', '#b96a84'], eye: '#2a1810', eye2: '#8a5530',
    hairStyle: 'braid', hairHi: '#6b4632', lid: .1, lashes: true, outfit: 'pijama', childScale: .62, pack: ['#ffcf2e', '#c8941a'], tie: '#ff5a7a', zombie: false,
  };
  const F = (o) => ({ skin: ZS, eye: '#fff', zombie: true, keep: true, torn: 1, hair: ['#3a3029', '#1e1814'], shoe: ['#3a3430', '#1b1816'], ...o });
  CAST.f1 = F({ hairStyle: 'hardhat', capColor: ['#f0c02a', '#ab8015'], top: ['#8b8f98', '#5c6069'], topIn: '#3c3f46', pants: ['#4a5a78', '#2e394e'], outfit: 'colete', sleeve: 'short', stubble: true, capUp: 6, torn: 2, build: 1.08 });
  CAST.f2 = F({ hairStyle: 'bob', hair: ['#5a2d1e', '#331710'], hairHi: '#8a4a34', top: ['#37466e', '#212b48'], topIn: '#e8e4dc', pants: ['#2c3554', '#1a2036'], shoe: ['#7a1f2a', '#4a1118'], outfit: 'blazer', lashes: true, lip: '#8a3a4a', seam: '#5a6a96', torn: 3, build: .93 });
  CAST.f3 = F({ hairStyle: 'messy', hair: ['#6a4a22', '#3f2a11'], hairHi: '#96703a', top: ['#e6e8e4', '#a9afa9'], topIn: '#2f6b8a', pants: ['#2c4a6a', '#1a2e44'], shoe: ['#d8d4cc', '#97918a'], outfit: 'escola', sleeve: 'short', cuff: 'band', band: '#2f6b8a', freckles: true, pack: ['#6a4a9a', '#432c66'], packOn: true, torn: 4, build: .92 });
  CAST.f4 = F({ hairStyle: 'fedora', capColor: ['#7a5c3e', '#4c3724'], hair: ['#d8d4cc', '#9a958c'], top: ['#b98a52', '#7f5c33'], topIn: '#5a3f22', pants: ['#5a4a3c', '#392e25'], outfit: 'suspensorio', capUp: 6, torn: 1, mustache: true, gray: '#f4f1ea', wrinkles: 2, forehead: true });
  CAST.f5 = F({ hairStyle: 'pony', hair: ['#1e1a22', '#0e0c11'], hairHi: '#4a4356', top: ['#ff5a8a', '#b93560'], topIn: '#8a2446', pants: ['#23232e', '#121219'], shoe: ['#5affc0', '#2aa87c'], outfit: 'corrida', sleeve: 'none', lashes: true, band: '#5affc0', torn: 2, build: .92 });
  CAST.f6 = F({ hairStyle: 'chef', capColor: ['#f2f0ea', '#b5b2a8'], top: ['#f2f0ea', '#b5b2a8'], topIn: '#8a877e', pants: ['#55585f', '#34363c'], shoe: ['#222', '#0c0c0c'], outfit: 'cozinha', mustache: true, build: 1.16, torn: 3, seam: '#8f8c82' });

  // garagem (eps. 09+): Válter e os dois da guarita. Zélia em pé usa a mesma saia roxa que tem sentada no ônibus (skirt = [claro, sombra, barra]).
  add('zelia', { skirt: ['#5a4668', '#3b2d46', '#c0a0d0'] });
  CAST.valter = {
    skin: ['#d9a07c', '#a56f54'], hair: ['#c9c6c0', '#8b8780'], hairHi: '#f4f2ec', brow: '#a19c94', top: ['#c3d3e2', '#8fa3b6'], topIn: '#7d92a6', pants: ['#4a4438', '#2f2a22'], shoe: ['#2e2018', '#150d08'], eye: '#1d1a18', eye2: '#5f6f74',
    hairStyle: 'ralo', lid: .36, scowl: 13, goatee: ['#f1eee8', '#b9b4aa'], wrinkles: 1, forehead: true, bags: true, outfit: 'chefe', badge: true, build: 1.12, zombie: false,
  };
  CAST.g1 = {
    skin: ['#a56a48', '#774831'], hair: ['#2a1a16', '#140b09'], hairHi: '#6a4436', top: ['#2f7480', '#1d4c56'], topIn: '#173d45', seam: '#6fb0b8', pants: ['#2f7480', '#1d4c56'], shoe: ['#5a4030', '#33231a'], eye: '#1a0e08', eye2: '#7a4a2a',
    hairStyle: 'crespo', band: '#e8a52e', lid: .2, lashes: true, lip: '#a04c44', bags: true, outfit: 'macacao', build: .97, zombie: false,
  };
  CAST.g2 = {
    skin: ['#e2ab86', '#b07a5c'], hair: ['#4a2f1e', '#2a190f'], hairHi: '#7a5236', top: ['#8c4a3a', '#5d2d24'], topIn: '#d9c7a4', seam: '#b9705c', pants: ['#3a4150', '#242936'], shoe: ['#c9a06a', '#8d6c42'], eye: '#1d2a22', eye2: '#5f8a62',
    hairStyle: 'touca', capColor: ['#4f6b4a', '#33472f'], capUp: 8, lid: .1, freckles: true, outfit: 'jaqueta', cuff: 'rib', build: .95, zombie: false,
  };

  // ---------- formas (caminhos locais, pivô na origem) ----------
  const capsule = (w, L) => {
    const r = w / 2;
    return `M${-r},0 A${r},${r} 0 0 1 ${r},0 L${r * 0.92},${L} A${r * 0.92},${r * 0.92} 0 0 1 ${-r * 0.92},${L} Z`;
  };
  const ellipse = (cx, cy, rx, ry) =>
    `M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy} Z`;
  const TORSO = 'M-78,6 C-84,-90 -104,-200 -98,-262 C-94,-296 -60,-306 0,-306 C60,-306 94,-296 98,-262 C104,-200 84,-90 78,6 C40,18 -40,18 -78,6 Z';
  const HOOD = 'M-70,-300 C-80,-336 -40,-352 0,-352 C40,-352 80,-336 70,-300 C40,-284 -40,-284 -70,-300 Z';
  const HEAD = 'M-92,-118 C-96,-190 -52,-236 2,-236 C58,-236 98,-192 94,-118 C92,-60 58,-6 2,-4 C-56,-6 -90,-58 -92,-118 Z';
  const NECK = 'M-24,10 L-22,-34 L22,-34 L24,10 Z';
  const HAIR_MESSY = 'M-98,-128 C-110,-200 -70,-262 -6,-258 C-30,-276 20,-284 34,-262 C60,-274 96,-246 92,-214 C110,-196 106,-150 96,-126 C88,-160 70,-186 44,-196 C30,-176 -6,-170 -30,-190 C-52,-172 -78,-160 -98,-128 Z';
  const CAP = 'M-96,-150 C-98,-226 -46,-250 4,-250 C56,-250 100,-226 96,-150 C40,-170 -40,-170 -96,-150 Z M-96,-150 C-60,-160 30,-162 130,-146 C134,-136 120,-128 96,-132 C40,-146 -40,-146 -96,-140 Z';
  const HELMET = 'M-100,-140 C-104,-232 -50,-258 2,-258 C58,-258 104,-232 100,-140 L84,-130 C80,-180 60,-200 2,-202 C-56,-200 -80,-180 -84,-130 Z M-14,-258 C-30,-330 30,-336 70,-300 C40,-300 20,-290 14,-258 Z M-100,-140 L-110,-60 L-80,-70 L-84,-130 Z M100,-140 L110,-60 L80,-70 L84,-130 Z';
  const HAIR_SHORT = 'M-98,-132 C-104,-206 -62,-252 2,-252 C66,-252 106,-206 98,-132 C90,-168 70,-196 30,-204 C0,-196 -40,-196 -60,-188 C-80,-176 -92,-156 -98,-132 Z';
  const HAIR_BUN = 'M-98,-128 C-104,-210 -60,-248 2,-248 C64,-248 106,-210 98,-128 C88,-170 60,-200 2,-202 C-58,-200 -88,-170 -98,-128 Z M-46,-248 C-50,-300 50,-300 46,-248 C30,-238 -30,-238 -46,-248 Z';
  const HAIR_LONG_BACK = 'M-112,-150 C-120,-240 -60,-262 2,-262 C64,-262 122,-240 112,-150 L124,30 C90,50 60,40 50,20 L-50,20 C-60,40 -90,50 -124,30 Z';
  const HAIR_LONG_FRONT = 'M-100,-120 C-108,-210 -60,-254 2,-254 C64,-254 108,-210 100,-120 C80,-176 40,-206 -10,-200 C-50,-186 -80,-160 -100,-120 Z';
  const FOOT = 'M-30,-10 C-34,20 -30,38 -10,40 L52,40 C66,40 70,26 60,16 C46,4 24,-6 18,-14 Z';
  const HAND = ellipse(0, 14, 26, 28);

  const HAIR_BOB = 'M-116,-60 C-126,-210 -70,-262 2,-262 C74,-262 126,-210 116,-60 C104,-38 84,-40 78,-52 L-78,-52 C-84,-40 -104,-38 -116,-60 Z';
  const HARDHAT = 'M-100,-160 C-102,-240 -56,-276 2,-276 C60,-276 104,-240 102,-160 Z M-118,-160 C-60,-184 60,-184 122,-160 C126,-146 118,-142 108,-144 C50,-162 -50,-162 -104,-144 C-116,-142 -122,-148 -118,-160 Z';
  const FEDORA = 'M-84,-176 C-92,-250 -66,-282 -30,-276 C-10,-268 14,-268 32,-276 C68,-282 94,-250 88,-176 Z M-150,-170 C-90,-196 90,-196 152,-170 C150,-150 100,-146 90,-150 C40,-162 -40,-162 -88,-150 C-104,-146 -150,-150 -150,-170 Z';
  const CHEF = 'M-86,-170 L-90,-226 C-140,-240 -130,-310 -74,-304 C-60,-350 60,-350 76,-304 C132,-310 142,-240 94,-226 L90,-170 C40,-186 -40,-186 -86,-170 Z';
  const HAIR_BACKHEAD = 'M-96,-118 C-102,-200 -58,-254 2,-254 C64,-254 104,-200 98,-118 C94,-70 74,-34 48,-26 C20,-18 -20,-18 -46,-26 C-72,-34 -92,-70 -96,-118 Z';
  const CAPBACK = 'M-97,-138 C-100,-226 -46,-252 2,-252 C54,-252 102,-226 99,-138 C40,-118 -40,-118 -97,-138 Z';
  const RALO = 'M-97,-92 C-113,-124 -111,-178 -84,-203 C-74,-207 -71,-195 -75,-182 C-83,-160 -85,-134 -83,-110 Z M97,-92 C113,-124 111,-178 84,-203 C74,-207 71,-195 75,-182 C83,-160 85,-134 83,-110 Z';
  const TOUCA = 'M-98,-166 C-104,-236 -58,-282 0,-284 C60,-282 104,-236 100,-166 Z', TOUCA_BARRA = 'M-104,-190 C-60,-206 60,-206 106,-190 Q112,-168 104,-150 C50,-166 -50,-166 -102,-150 Q-112,-168 -104,-190 Z';
  const nuvem = (cx, cy, rx, ry, n, a0 = 0, a1 = 360) => { let d = ''; for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry, r = (rx + ry) / 2 * Math.PI * (a1 - a0) / 360 / n * 1.25; d += i ? `A${r.toFixed(1)},${r.toFixed(1)} 0 0 1 ${x.toFixed(1)},${y.toFixed(1)} ` : `M${x.toFixed(1)},${y.toFixed(1)} `; } return d + 'Z'; };
  const CRESPO = nuvem(0, -150, 128, 112, 15), CRESPO_TOPO = nuvem(0, -196, 106, 78, 10, 178, 362);
  // mão relaxada, punho fechado, apontando e espalmada (polegar para o lado de dentro: -x na mão direita)
  const HANDS = {
    open: ['M-19,-12 C-22,-2 -35,6 -37,20 C-38,31 -28,33 -24,23 C-25,32 -24,41 -18,46 C-12,50 -7,48 -5,45 C-1,52 8,51 10,45 C16,48 22,41 22,33 C27,26 26,6 20,-12 Z', 'M-5,45 L-6,27 M10,45 L9,26 M-24,23 C-22,17 -19,13 -14,12'],
    grip: ['M-20,-12 C-27,0 -29,14 -26,27 C-22,41 -8,42 0,41 C12,43 25,39 27,25 C29,10 26,-2 20,-12 Z', 'M-12,40 L-12,25 M1,41 L1,25 M14,39 L14,25 M-26,16 C-14,8 -2,10 6,17'],
    point: ['M-20,-12 C-27,0 -30,12 -26,22 C-23,30 -20,30 -17,29 L-18,64 C-17,75 -3,75 -3,64 L-2,38 C10,43 25,39 27,25 C29,10 26,-2 20,-12 Z', 'M-3,40 L-3,25 M12,40 L11,26 M-17,30 L-16,20'],
    flat: ['M-19,-12 C-24,0 -42,2 -46,16 C-46,27 -34,26 -25,18 L-28,46 C-27,56 -17,56 -15,47 L-12,56 C-10,66 0,65 1,56 L4,53 C7,62 16,59 16,50 L18,42 C22,47 29,42 28,34 C28,18 26,2 20,-12 Z', 'M-15,47 L-12,24 M1,56 L1,24 M16,48 L13,24'],
  };
  const mirrorX = s => `<g transform="scale(-1,1)">${s}</g>`;

  function lightLocal(L, ang) {
    const a = -ang * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return [L[0] * c - L[1] * s, L[0] * s + L[1] * c];
  }

  // Peça com cel-shading: cor base + sombra (lado oposto à luz) + luz de recorte (lado da luz) + contorno.
  // op (opcional): { line: caminho do contorno (padrão = d), joint: meia-largura da emenda sem luz de recorte (cotovelo/joelho), shade: true escurece também os detalhes de `extra` no lado da sombra }
  function part(d, cols, light, ang, shift, extra, op) {
    const [lx, ly] = lightLocal(light.dir, ang);
    const a = 'p' + (UID++), b = 'p' + (UID++);
    const rim = light.rim, rw = light.rimW == null ? 6 : light.rimW;
    const sh = op && op.shade ? `<path d="M-600,-600 H600 V600 H-600 Z ${d}" fill-rule="evenodd" fill="#0a0618" opacity=".3" transform="translate(${lx * shift},${ly * shift})"/>` : '';
    return `<g>
<clipPath id="${a}"><path d="${d}"/></clipPath>
<clipPath id="${b}"><path d="${d}" transform="translate(${-lx * rw},${-ly * rw})"/>${op && op.joint ? `<rect x="${-op.joint}" y="-40" width="${op.joint * 2}" height="58"/>` : ''}</clipPath>
<g clip-path="url(#${a})"><path d="${d}" fill="${rim}"/>
<g clip-path="url(#${b})"><path d="${d}" fill="${cols[1]}"/><path d="${d}" fill="${cols[0]}" transform="translate(${lx * shift},${ly * shift})"/>${extra || ''}${sh}</g></g>
<path d="${(op && op.line) || d}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></g>`;
  }
  // traço solto
  const ln = (d, c, w = 4, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const sh = (d, f, w = 4, x = '') => `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" ${x}/>`;

  // ---------- poses (listas de ângulos) ----------
  // Campos extras (todos numéricos e opcionais): front 1 = braço esquerdo na frente do corpo; headY = cabeça afundada nos ombros;
  // thK = comprimento da coxa (perspectiva, sentado/agachado); drop = quadril desce; back 1 = de costas; headFront 1 = cabeça virada para nós mesmo de costas;
  // tkL/tkR, skL/skR = comprimento da coxa/canela de cada perna (perspectiva); ftL/ftR = giro do pé; lado 1 = os dois pés apontam para +x; sombra = sobe a sombra do chão;
  // stick 1 = o adereço da mão direita se alinha com a mão esquerda (rodo); haL/haR = giro do pulso.
  const POSES = {
    idle:    { torso: 0, head: 0, uaL: 8, faL: -6, uaR: -8, faR: 6, thL: 3, shL: 0, thR: -3, shR: 0 },
    scared:  { torso: -3, head: 4, uaL: 18, faL: -128, uaR: -18, faR: 128, thL: 6, shL: -4, thR: -6, shR: 4 },
    flash:   { torso: 2, head: -4, uaL: 10, faL: -6, uaR: -60, faR: -40, thL: 3, shL: 0, thR: -3, shR: 0 },
    radio:   { torso: 2, head: -8, uaL: 8, faL: -4, uaR: -22, faR: 186, thL: 3, shL: 0, thR: -3, shR: 0 },
    finger:  { torso: 0, head: 6, uaL: 30, faL: 110, uaR: -30, faR: -110, thL: 3, shL: 0, thR: -3, shR: 0 },
    point:   { torso: 0, head: 0, uaL: 8, faL: -4, uaR: -70, faR: -10, thL: 3, shL: 0, thR: -3, shR: 0 },
    walkA:   { torso: 4, head: 6, uaL: -30, faL: -60, uaR: -40, faR: -70, thL: 22, shL: 10, thR: -18, shR: 22 },
    walkB:   { torso: 4, head: 6, uaL: -40, faL: -70, uaR: -30, faR: -60, thL: -18, shL: 22, thR: 22, shR: 10 },
  };
  // cinemática inversa: ângulos do braço para a mão chegar em (x,y) (espaço do tronco); cotovelo para fora e para baixo
  const UA = 146, FA = 150;
  function arm(side, x, y, low) {
    const sx = side === 'L' ? -1 : 1, dx = x - sx * 92, dy = y + 270;
    const D = Math.max(Math.abs(UA - FA) + 8, Math.min(UA + FA - 1, Math.hypot(dx, dy)));
    const base = Math.atan2(-dx, dy), c = Math.acos((UA * UA + D * D - FA * FA) / (2 * UA * D));
    let best = null;
    for (const s of [-1, 1]) { const u = base + s * c, ex = -Math.sin(u) * UA, ey = Math.cos(u) * UA, score = low ? ey : ex * sx + ey * .5;
      const tx = -Math.sin(base) * D, ty = Math.cos(base) * D, f = Math.atan2(-(tx - ex), ty - ey);
      let fa = (f - u) * 180 / Math.PI; while (fa > 180) fa -= 360; while (fa < -180) fa += 360;
      if (!best || score > best.score) best = { score, u: u * 180 / Math.PI, fa }; }
    return { ['ua' + side]: best.u, ['fa' + side]: best.fa };
  }
  const LEG = { thL: 3, shL: 0, thR: -3, shR: 0 };
  const hands = (L, R, o) => ({ torso: 0, head: 0, ...LEG, ...arm('L', ...L), ...arm('R', ...R), front: 1, ...o });
  Object.assign(POSES, {
    sit:       hands([-26, -22], [26, -18], { thK: .34, thL: 10, thR: -10, shL: -8, shR: 8 }),
    holdPhone: hands([-14, -128], [22, -168], { head: 5, headY: 6 }),
    holdMap:   hands([-112, -128], [112, -128], { head: 3, headY: 6 }),
    hug:       hands([52, -66], [-50, -50], { head: 4, headY: 8 }),
    mop:       hands([-2, -48], [36, -140], { torso: 5, head: 8, headY: 6, stick: 1, thL: 12, thR: -8 }),
    mopB:      hands([48, -48], [16, -140], { torso: -4, head: 10, headY: 6, stick: 1, thL: 8, thR: -12 }),
    reach:     { torso: 8, head: -4, uaL: 16, faL: -22, uaR: -92, faR: -8, thL: 14, shL: 4, thR: -16, shR: 10 },
    coughA:    hands([-30, -110], [20, -338, 1], { torso: 5, head: 10, headY: 12 }),
    coughB:    hands([-24, -104], [18, -330, 1], { torso: 10, head: 18, headY: 20 }),
    slump:     { torso: 7, head: 27, headY: 16, uaL: 3, faL: -10, uaR: -14, faR: 8, thL: 6, shL: -3, thR: -6, shR: 3 },
    shrink:    hands([-34, -222], [36, -206], { torso: -3, head: 6, headY: 30, thK: .84, drop: 33, thL: 8, shL: -10, thR: -8, shR: 10 }),
    turnBack:  { torso: -2, head: -5, uaL: 12, faL: 6, uaR: -10, faR: -4, thL: 4, shL: 0, thR: -4, shR: 0, back: 1, headFront: 1 },
  });
  // pernas das poses novas ficam no prumo mesmo com o tronco inclinado
  for (const k of ['sit', 'holdPhone', 'holdMap', 'hug', 'mop', 'mopB', 'reach', 'coughA', 'coughB', 'slump', 'shrink', 'turnBack']) { POSES[k].thL -= POSES[k].torso; POSES[k].thR -= POSES[k].torso; }
  const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * x * (x * (x * 6 - 15) + 10);
  const DEF = { thK: 1, tkL: 1, tkR: 1, skL: 1, skR: 1 };
  function mix(a, b, k) {
    k = ease(k); const o = {};
    for (const key in { ...a, ...b }) { const d = DEF[key] || 0, va = a[key] ?? (key in b && !(key in POSES.idle) ? d : b[key]), vb = b[key] ?? (key in POSES.idle ? va : d); o[key] = va + (vb - va) * k; }
    return o;
  }

  // ---------- repetidor andando: PASSO(t, vel, fase, o) ----------
  // Devolve a pose do repetidor na velocidade vel (0 = quase congelado, 1 = correndo torto), indo para +x (use flip para -x; face.turn .7 combina).
  //   vel: número (constante) OU função t => vel (quando a velocidade MUDA no plano: a fase é somada desde t=0 e o pé não dá salto).
  //   fase: qualquer número; muda o ponto do ciclo (e o jeito de cada um). o.frente:true = corre/anda na direção da câmera (joelho sobe em perspectiva).
  // O pé apoiado fica parado no chão quando o corpo anda na velocidade certa: x = x0 + dir * pose.avanco * scale (avanco já vem somado),
  //   ou PASSO.passada(vel) = unidades do boneco por segundo (× scale = px/s).
  // PASSO.face(t, vel, fase) = rosto pronto (boca, bafo frio quando lento). Junte com drawChar({frio: 1 - vel}).
  const lp = (a, b, k) => a + (b - a) * k, cl = x => x < 0 ? 0 : x > 1 ? 1 : x;
  const PS = v => 42 + 118 * v, PST = v => .78 - .4 * v, PF = v => .16 + 1.5 * Math.pow(v, .85), passada = v => 2 * PS(cl(v)) * PF(cl(v)) / PST(cl(v));
  function PASSO(t, vel, fase = 0, o = {}) {
    let ph = fase, av = 0, v;
    if (typeof vel === 'function') { const h = 1 / 30, n = Math.floor(Math.max(0, t) / h); for (let i = 0; i <= n; i++) { const a = i * h, d = Math.min(h, t - a), u = cl(vel(a + d / 2)); if (d <= 0) break; ph += PF(u) * d; av += passada(u) * d; } v = cl(vel(t)); }
    else { v = cl(vel == null ? 1 : vel); ph += t * PF(v); av = passada(v) * t; }
    const st = PST(v), S = PS(v), w = Math.PI * 2, jit = Math.sin(fase * 12.9 + 1) * .5, s1 = Math.sin(ph * w), c1 = Math.cos(ph * w), frio = 1 - v;
    const trem = frio * (Math.sin(t * 37 + fase * 5) * .5 + Math.sin(t * 23) * .4); // tremor de quem está congelando
    const P = { torso: lp(5, 15 + jit * 5, v) + s1 * lp(1, 4, v) + trem * .5, front: 0, headY: lp(12, 8, v), stick: 0 };
    P.head = lp(15 + jit * 10, -6 + jit * 8, v) + Math.sin(ph * w + 1) * lp(1.5, 9, v) + trem;
    // quadril: baixa no apoio, sobe no voo
    P.drop = lp(8, 46, v) - v * 26 * Math.max(0, Math.cos((ph * 2 - st * .5 * 2 - 1) * w / 2 * 1)) * .5; P.sombra = P.drop;
    if (o.frente) P.torso = lp(2, 3, v) + s1 * lp(1, 7, v) + trem * .5;
    for (const k of ['L', 'R']) {
      const p = (((ph + (k === 'L' ? .5 : 0)) % 1) + 1) % 1, manca = k === 'R' ? .62 : 1, sx = k === 'L' ? -1 : 1; let fx, lift = 0, ft = 0;
      if (p < st) { const q = p / st; fx = S * (1 - 2 * q); ft = lp(8, 38, v) * Math.pow(cl((q - .6) / .4), 2) - 10 * v * cl(1 - q * 6); }
      else { const q = (p - st) / (1 - st), e = q * q * (3 - 2 * q); fx = S * (2 * e - 1); lift = lp(16, 135, v) * manca * Math.sin(Math.PI * Math.pow(q, .8)); ft = lp(8, 38, v) * (1 - q) * (1 - q) * (1 + v * q * 3) - 10 * v * q; }
      if (o.frente) { // perspectiva: joelho vem para a câmera, canela dobra para trás
        const q = p < st ? 0 : (p - st) / (1 - st), a = Math.sin(Math.PI * q), z = lp(.12, 1, v) * manca;
        const enc = (405 - P.drop * .5) / 405; P['tk' + k] = enc - .46 * z * a * cl(q * 1.4); P['sk' + k] = enc - .6 * z * Math.sin(Math.PI * Math.pow(q, .65)); P['th' + k] = -sx * lp(1, 3, v) - P.torso + sx * 7 * a * z; P['sh' + k] = sx * 9 * a * z; P['ft' + k] = 0; continue;
      }
      lift += Math.max(0, Math.sin(ft * Math.PI / 180)) * 46;
      const fy = 405 - P.drop - lift, D = Math.min(404, Math.max(60, Math.hypot(fx, fy))), base = Math.atan2(-fx, fy), g = 180 / Math.PI;
      const a1 = Math.acos((205 * 205 + D * D - 4e4) / (410 * D)), a2 = Math.acos((4e4 + D * D - 205 * 205) / (400 * D));
      P['th' + k] = (base - a1) * g - P.torso; P['sh' + k] = (a1 + a2) * g; P['ft' + k] = ft; P['tk' + k] = 1; P['sk' + k] = 1;
    }
    P.lado = o.frente ? 0 : 1;
    if (o.frente) { P.headY = lp(14, 26, v); P.drop *= .5; P.sombra = P.drop;
      P.uaL = lp(6, 44, v) + v * 26 * s1; P.faL = lp(-8, -58, v) + v * 34 * c1; P.uaR = lp(-9, -58, v) + v * 22 * Math.sin(ph * w + .8); P.faR = lp(10, 34, v) + v * 46 * Math.sin(ph * w - .6); }
    else { P.uaL = lp(4, 34, v) + v * 40 * s1; P.faL = lp(-14, -34, v) + v * 38 * Math.sin(ph * w - 1.1); P.uaR = lp(-24 + jit * 8, -72 + jit * 14, v) + v * 20 * Math.sin(ph * w + .7); P.faR = lp(-16, -14, v) + v * 40 * Math.sin(ph * w - .7); }
    P.faL += trem * 2; P.faR -= trem * 2; P.haL = v * 22 * Math.sin(ph * w - 1.8); P.haR = lp(14, 0, v) + v * 26 * Math.sin(ph * w - 1.4);
    P.avanco = av;
    return P;
  }
  PASSO.passada = passada;
  PASSO.face = (t, vel, fase = 0) => { const v = cl(typeof vel === 'function' ? vel(t) : vel); return { mouth: lp(.18, .55, v) + v * .18 * Math.sin(t * 9 + fase * 6), brow: v > .5 ? 'angry' : 'neutral', turn: .55, breath: (1 - v) * .9, wide: v * .3 }; };
  Object.assign(POSES, { runA: PASSO(0, 1, 0), runB: PASSO(0, 1, .42), runC: PASSO(0, 1, .5), slowA: PASSO(0, 0, 0), slowB: PASSO(0, 0, .5) });
  window.PASSO = PASSO;

  // ---------- rosto ----------
  // face: { look:[-1..1,-1..1], turn:-1..1, blink:0..1, closed:bool, brow:'neutral'|'fear'|'worry'|'angry'|'sad', mouth:0..1 (abertura), smile:-1..1, wide:0..1,
  //         tear:0..1, sweat:0..1, breath:0..1 }  (tear/sweat/breath se movem com o.t)
  const drop = (x, y, s, op = 1) => `<g transform="translate(${x},${y}) scale(${s})" opacity="${op}"><path d="M0,-14 C5,-5 9,0 9,6 A9,9 0 1 1 -9,6 C-9,0 -5,-5 0,-14 Z" fill="#bfe8ff" stroke="#3d7fa8" stroke-width="3"/><circle cx="-3" cy="5" r="2.6" fill="#fff"/></g>`;
  function face(C, f, light, t, det) {
    const turn = f.turn || 0, tx = turn * 26, lk = f.look || [0, 0], wd = f.wide || 0;
    const eyeY = -122, ex = 38, k0 = C.childScale ? 1.14 : 1, rx = (21 + wd * 5) * k0, ry = (25 + wd * 7) * k0;
    const b = f.brow || 'neutral', D = C.skin[1];
    let bl = f.closed ? 1 : Math.max(0, Math.min(1, f.blink || 0));
    let s = '';
    if (det) { // marcas atrás dos olhos
      if (C.bags || C.zombie) for (const sx of [-1, 1]) s += `<path d="M${tx + sx * ex - 24},-108 Q${tx + sx * ex},-76 ${tx + sx * ex + 24},-108 Z" fill="${C.zombie ? '#4a5a42' : D}" opacity="${C.zombie ? .5 : .6}"/>`;
      if (C.forehead) s += ln(`M${tx - 40},-190 Q${tx},-197 ${tx + 40},-190 M${tx - 30},-204 Q${tx},-210 ${tx + 30},-204`, D, 4) + ln(`M${tx - 5},-150 L${tx - 6},-138 M${tx + 6},-150 L${tx + 7},-138`, D, 3.5);
      if (C.wrinkles) { s += ln(`M${tx - 26},-74 Q${tx - 42},-60 ${tx - 40},-42 M${tx + 26},-74 Q${tx + 42},-60 ${tx + 40},-42`, D, 4);
        if (C.wrinkles > 1) s += ln(`M-76,-126 l-12,-7 M-76,-118 l-14,2 M80,-126 l10,-7 M80,-118 l12,2`, D, 3.5) + ln(`M${tx - 58},-92 Q${tx - 40},-84 ${tx - 22},-91 M${tx + 22},-91 Q${tx + 40},-84 ${tx + 58},-92`, D, 3.5) + ln(`M${tx - 14},-24 Q${tx},-19 ${tx + 14},-24 M${tx - 26},-186 Q${tx},-192 ${tx + 26},-186`, D, 3.5); }
    }
    for (const sx of [-1, 1]) {
      const cx = tx + sx * ex * (1 - Math.abs(turn) * (sx * turn > 0 ? 0.25 : 0.05));
      if (C.zombie) {
        const zry = ry * .6 * Math.max(.06, 1 - bl);
        s += `<ellipse cx="${cx}" cy="${eyeY}" rx="${rx * 0.9}" ry="${zry}" fill="#e8f0d8" stroke="${INK}" stroke-width="5"/>`;
        if (bl < .6) s += `<ellipse cx="${cx + lk[0] * 6}" cy="${eyeY + 1}" rx="8" ry="${Math.min(8, zry * .7)}" fill="#cfdcbc"/><circle cx="${cx + lk[0] * 6}" cy="${eyeY + 1}" r="3" fill="#6c7d5e"/>`;
        if (det) { s += ln(`M${cx - sx * 17},${eyeY + 4} l${sx * 7},-2 M${cx + sx * 17},${eyeY + 3} l${-sx * 6},1`, '#a3685c', 2);
          s += ln(`M${cx - rx},${eyeY - zry * .55} Q${cx},${eyeY - zry - 9} ${cx + rx},${eyeY - zry * .4}`, INK, 6);
          if (C.lashes) s += ln(`M${cx + sx * rx * .8},${eyeY - zry * .7} l${sx * 11},-9 M${cx + sx * rx * .5},${eyeY - zry - 3} l${sx * 7},-10`, INK, 4);
          s += ln(`M${cx + sx * 26},${eyeY + 14} l${sx * 9},8 l${-sx * 3},9 l${sx * 7},8`, '#5a6b4e', 3); }
      } else if (bl > .82) { // olho fechado
        s += `<ellipse cx="${cx}" cy="${eyeY}" rx="${rx}" ry="${ry * .8}" fill="${D}" opacity=".45"/>` + ln(`M${cx - rx},${eyeY + 2} Q${cx},${eyeY + (f.smile > .3 ? -10 : 16)} ${cx + rx},${eyeY + 2}`, INK, 6);
        if (C.lashes) s += ln(`M${cx + sx * rx * .9},${eyeY + 5} l${sx * 9},6 M${cx + sx * rx * .5},${eyeY + 9} l${sx * 6},9`, INK, 4);
      } else {
        const L0 = Math.max(.03, (C.lid ?? .12) * (1 - wd) + (b === 'angry' ? .1 : 0) + (b === 'sad' ? .08 : 0) + Math.max(0, lk[1]) * .1), k = L0 + (1 - L0) * bl;
        const ly = -ry + 2 * ry * k, lx = rx * Math.sqrt(Math.max(0, 1 - (ly / ry) ** 2)), R = (12.5 - wd * 3) * k0, ix = lk[0] * 8, iy = lk[1] * 9 + 2;
        s += `<g transform="translate(${cx},${eyeY})"><ellipse rx="${rx}" ry="${ry}" fill="#fbf6ee"/>`;
        if (det) s += `<path d="M${-rx},-2 A${rx},${ry} 0 0 1 ${rx},-2 Q0,${-ry * .55} ${-rx},-2 Z" fill="#9fa6bd" opacity=".45"/>`;
        s += `<circle cx="${ix}" cy="${iy}" r="${R}" fill="${C.eye}"/>`;
        if (C.eye2) s += `<path d="M${ix - R * .74},${iy + 1} A${R * .76},${R * .76} 0 0 0 ${ix + R * .74},${iy + 1} Q${ix},${iy + R * .2} ${ix - R * .74},${iy + 1} Z" fill="${C.eye2}"/><circle cx="${ix}" cy="${iy}" r="${R * .42}" fill="#0a0508"/>`;
        s += `<circle cx="${ix - 4}" cy="${iy - 5}" r="3.8" fill="#fff"/><circle cx="${ix + 4.5}" cy="${iy + 4}" r="1.8" fill="#fff" opacity=".8"/>`;
        s += `<path d="M${-lx},${ly} A${rx},${ry} 0 ${k > .5 ? 1 : 0} 1 ${lx},${ly} Q0,${ly - 5 * (1 - k)} ${-lx},${ly} Z" fill="${C.skin[0]}"/><path d="M${-lx},${ly} A${rx},${ry} 0 ${k > .5 ? 1 : 0} 1 ${lx},${ly} Q0,${ly - 5 * (1 - k)} ${-lx},${ly} Z" fill="${D}" opacity=".55"/>`;
        s += `<ellipse rx="${rx}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="5"/>` + ln(`M${-lx},${ly} Q0,${ly - 5 * (1 - k)} ${lx},${ly}`, INK, C.liner ? 8 : C.lashes ? 7 : 5);
        if (C.liner) s += `<path d="M${sx * lx * .7},${ly - 3} L${sx * (rx + 17)},${ly - 9} L${sx * lx},${ly + 9} Z" fill="${INK}"/>`;
        if (C.lashes) s += ln(`M${sx * lx},${ly} l${sx * 11},-6 M${sx * lx * .82},${ly - 5} l${sx * 10},-11`, INK, 4);
        if (f.tear > 0) s += `<path d="M${-rx * .8},${ry * .55} Q0,${ry * .5 - 6 * f.tear} ${rx * .8},${ry * .55} Q0,${ry * 1.15} ${-rx * .8},${ry * .55} Z" fill="#9fdcff" opacity="${.5 + .4 * f.tear}"/>`;
        s += '</g>';
      }
      // sobrancelha
      if (C.zombie && !det) continue;
      const by = eyeY - ry - (C.capUp ? 6 : 16) - wd * 2 + (C.zombie ? 12 : 0) + (C.childScale ? 4 : 0);
      let inner = 0, outer = 0;
      if (b === 'fear') { inner = -12; outer = 5; }
      if (b === 'worry') { inner = -10; outer = 2; }
      if (b === 'angry') { inner = 10; outer = -6; }
      if (b === 'sad') { inner = -15; outer = 12; }
      if (C.scowl) { inner += C.scowl * (1 - wd); outer -= C.scowl * .5; }
      if (C.capUp) { inner *= .6; }
      const x0 = cx - sx * 4, x1 = cx + sx * 30, xa = x0 - sx * (4 + (det ? 6 : 0));
      const bw = C.childScale ? 7 : C.lashes ? 8 : 11;
      s += ln(`M${xa},${by + inner} Q${(x0 + x1) / 2},${by - 8 + (inner + outer) / 2} ${x1},${by + outer}`, C.brow || C.hair[1], C.capUp ? 9 : bw);
      if (det && C.hairHi && !C.capUp) s += ln(`M${xa + sx * 6},${by + inner + 1} l${sx * 4},-5 M${xa + sx * 16},${by + inner * .7 + outer * .2 - 1} l${sx * 5},-5`, C.hairHi, 2, 'opacity=".7"');
      if (det && C.scar && sx > 0) s += ln(`M${cx + 15},${by - 9} L${cx + 23},${by + 9}`, C.skin[0], 7) + ln(`M${cx + 16},${by - 8} L${cx + 29},${by + 20}`, '#d9a184', 3.5);
    }
    // nariz (sombra + linha + narina)
    if (det) s += `<path d="M${tx + 3},-104 Q${tx + 18},-84 ${tx + 15},-74 Q${tx + 4},-64 ${tx - 8},-72 Q${tx + 8},-78 ${tx + 3},-104 Z" fill="${D}" opacity=".55"/>`;
    s += ln(`M${tx + 2},-100 Q${tx + 12},-78 ${tx - 4},-74`, D, 5);
    if (det) s += ln(`M${tx - 9},-75 q3,4 6,2 M${tx + 9},-73 q4,1 5,-3`, INK, 3, 'opacity=".55"');
    // bochechas e marcas
    if (C.zombie) s += ln(`M${tx - 60},-96 q20,10 40,0 M${tx + 20},-96 q20,10 40,0`, '#55654a', 5) + (det ? `<path d="M-84,-82 Q-52,-66 -44,-30 Q-70,-44 -84,-82 Z M86,-82 Q54,-66 46,-30 Q72,-44 86,-82 Z" fill="${D}" opacity=".7"/>` : '');
    else { const o = C.cheeksMarked ? .62 : .42; s += `<ellipse cx="${tx - 58}" cy="-78" rx="16" ry="9" fill="#e88a78" opacity="${o}"/><ellipse cx="${tx + 58}" cy="-78" rx="16" ry="9" fill="#e88a78" opacity="${o}"/>`;
      if (det) s += ln(`M${tx - 64},-75 l6,-7 M${tx - 54},-75 l6,-7 M${tx + 50},-75 l6,-7 M${tx + 60},-75 l6,-7`, '#d06a58', 2.5, 'opacity=".55"');
      if (C.cheeksMarked) s += ln(`M${tx - 74},-70 Q${tx - 60},-60 ${tx - 46},-66 M${tx + 74},-70 Q${tx + 60},-60 ${tx + 46},-66`, D, 3.5); }
    if (det && C.freckles) s += [[-62, -88], [-50, -92], [-40, -84], [-54, -80], [-30, -90], [-68, -78], [34, -90], [44, -84], [54, -92], [64, -86], [56, -78], [-4, -94], [70, -77]].map(([x, y]) => `<circle cx="${tx + x}" cy="${y}" r="2.7" fill="${D}"/>`).join('');
    // bigode
    if (C.mustache) { s += sh(`M${tx - 40},-54 C${tx - 34},-72 ${tx - 14},-74 ${tx},-68 C${tx + 14},-74 ${tx + 34},-72 ${tx + 40},-54 C${tx + 24},-58 ${tx + 12},-57 ${tx},-60 C${tx - 12},-57 ${tx - 24},-58 ${tx - 40},-54 Z`, C.hair[0]);
      if (C.gray && det) s += ln(`M${tx - 32},-59 l7,-7 M${tx - 22},-60 l5,-8 M${tx - 11},-61 l2,-7 M${tx + 10},-61 l-2,-7 M${tx + 21},-60 l-4,-8 M${tx + 31},-59 l-7,-7`, C.gray, 3); }
    if (C.goatee) s += `<path d="M${tx - 36},-58 C${tx - 44},-30 ${tx - 30},-4 ${tx},2 C${tx + 30},-4 ${tx + 44},-30 ${tx + 36},-58 C${tx + 30},-46 ${tx + 26},-41 ${tx + 18},-39 Q${tx},-35 ${tx - 18},-39 C${tx - 26},-41 ${tx - 30},-46 ${tx - 36},-58 Z" fill="${C.goatee[0]}"/>` + ln(`M${tx - 36},-58 C${tx - 44},-30 ${tx - 30},-4 ${tx},2 C${tx + 30},-4 ${tx + 44},-30 ${tx + 36},-58`, INK, 4) + sh(`M${tx - 40},-52 C${tx - 34},-72 ${tx - 14},-74 ${tx},-68 C${tx + 14},-74 ${tx + 34},-72 ${tx + 40},-52 C${tx + 24},-58 ${tx + 12},-57 ${tx},-60 C${tx - 12},-57 ${tx - 24},-58 ${tx - 40},-52 Z`, C.goatee[0], 4)
      + (det ? ln(`M${tx - 30},-58 l7,-7 M${tx - 18},-60 l4,-8 M${tx + 18},-60 l-4,-8 M${tx + 30},-58 l-7,-7 M${tx - 26},-24 l6,10 M${tx - 10},-18 l2,12 M${tx + 10},-18 l-2,12 M${tx + 26},-24 l-6,10`, C.goatee[1], 3) : '');
    // boca
    const mo = f.mouth || 0, sm = f.smile || 0, my = C.mustache ? -45 : C.goatee ? -44 : -48, mw = 22 + mo * 4 + Math.max(0, sm) * 5, lip = C.zombie && !C.lip ? '#56664b' : C.lip || D;
    if (mo < 0.08) {
      if (det) s += `<path d="M${tx - mw * .62},${my + 3 + sm * 3} Q${tx},${my + 13 + sm * 9} ${tx + mw * .62},${my + 3 + sm * 3} Z" fill="${lip}" opacity="${C.lip ? .95 : .6}"/>` + (C.lip ? `<path d="M${tx - mw * .7},${my + sm * 3} Q${tx - 7},${my - 9 + sm * 5} ${tx},${my - 4 + sm * 5} Q${tx + 7},${my - 9 + sm * 5} ${tx + mw * .7},${my + sm * 3} Z" fill="${lip}"/>` : '');
      s += ln(`M${tx - mw},${my - sm * 5} Q${tx},${my + sm * 11} ${tx + mw},${my - sm * 5}`, INK, 6);
      if (det && Math.abs(sm) > .25) s += ln(sm > 0 ? `M${tx - mw - 5},${my - sm * 5 - 6} q-4,6 1,10 M${tx + mw + 5},${my - sm * 5 - 6} q4,6 -1,10` : `M${tx - mw - 2},${my - sm * 5 + 2} l-4,6 M${tx + mw + 2},${my - sm * 5 + 2} l4,6`, D, 4);
    } else {
      const h = 6 + mo * 26, cy = my - sm * 7, top = my - 6 + sm * 6, bot = my + h * 2 + sm * 4, id = 'p' + (UID++);
      const d = `M${tx - mw},${cy} Q${tx},${top} ${tx + mw},${cy} Q${tx},${bot} ${tx - mw},${cy} Z`;
      if (det) s += ln(`M${tx - mw * .5},${(cy + bot) / 2 + 7} Q${tx},${(cy + bot) / 2 + 12} ${tx + mw * .5},${(cy + bot) / 2 + 7}`, lip, 6, 'opacity=".8"');
      s += `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#4a1420"/><g clip-path="url(#${id})"><path d="M${tx - mw},${cy - 12} H${tx + mw} V${(cy + top) / 2 + 3 + mo * 4 + Math.max(0, sm) * 3} Q${tx},${(cy + top) / 2 + 6 + mo * 5 + sm * 4} ${tx - mw},${(cy + top) / 2 + 3 + mo * 4} Z" fill="${C.zombie ? '#d6d0a8' : '#fbf6ee'}"/><ellipse cx="${tx}" cy="${(cy + bot) / 2 + 3}" rx="${mw * .6}" ry="${h * .42}" fill="${C.zombie ? '#7a5a5e' : '#d0606a'}"/></g>`;
      s += sh(d, 'none', 5);
      if (det && C.lip) s += ln(`M${tx - mw},${cy} Q${tx},${top - 3} ${tx + mw},${cy}`, lip, 4);
      if (det && sm > .25) s += ln(`M${tx - mw - 6},${cy - 7} q-4,6 1,11 M${tx + mw + 6},${cy - 7} q4,6 -1,11`, D, 4);
    }
    if (det) s += ln(`M${tx - 9},-20 Q${tx},-16 ${tx + 9},-20`, D, 4, 'opacity=".8"');
    if (C.piercing && det) s += `<circle cx="${tx + 14}" cy="-78" r="4.5" fill="#f2f2f2" stroke="${INK}" stroke-width="2.5"/>` + ln(`M${tx - 14},${my + 6 + (mo < .08 ? sm * 6 : (3 + mo * 26) - sm * 1.5)} a5,6 0 0 0 10,1`, '#e8e8e8', 3.5);
    return s;
  }
  // gotas e vapor: por cima do cabelo e dos óculos
  function fluids(C, f, t) {
    let s = ''; const tx = (f.turn || 0) * 26;
    if (f.tear > 0) { const p = (t * .45) % 1; // trilho + lágrima descendo
      for (const [sx, q] of [[-1, p], [1, (p + .45) % 1]]) { const x = tx + sx * 46, y0 = -98, y1 = -98 + 66 * f.tear;
        s += ln(`M${x},${y0} Q${x + sx * 8},${(y0 + y1) / 2} ${x + sx * 4},${y1}`, '#bfe8ff', 5, 'opacity=".55"') + drop(x + sx * (5 * Math.sin(q * 3)), y0 + (y1 - y0) * q, .85, Math.min(1, f.tear * 1.6) * Math.min(1, (1 - q) * 5)); } }
    if (f.sweat > 0) [[-74, -168, 0], [70, -178, .37], [-52, -192, .62], [80, -120, .15], [-82, -108, .8], [30, -196, .5]].slice(0, 2 + Math.round(f.sweat * 4)).forEach(([x, y, o]) => { const q = (t * .3 + o) % 1; s += drop(x, y + q * q * 40, .8 + f.sweat * .3, Math.min(1, q * 6, (1 - q) * 4)); });
    if (f.breath > 0) { const id = 'p' + (UID++); s += `<radialGradient id="${id}"><stop offset="0" stop-color="#eef6ff" stop-opacity=".85"/><stop offset=".55" stop-color="#e2eeff" stop-opacity=".4"/><stop offset="1" stop-color="#e2eeff" stop-opacity="0"/></radialGradient>`;
      const ph = (t / 2.8) % 1, dir = (f.turn || 0) < -.1 ? -1 : 1;
      for (let i = 0; i < 7; i++) { const q = (ph - i * .075) / .6; if (q <= 0 || q >= 1) continue;
        const e = 1 - (1 - q) * (1 - q), x = tx + dir * (10 + e * (105 + i * 7)) + Math.sin(i * 2.4) * 16 * q, y = -44 + Math.cos(i * 1.9) * 15 * q - q * q * 48;
        s += `<ellipse cx="${x}" cy="${y}" rx="${9 + e * (30 + i * 3)}" ry="${7 + e * (22 + i * 2)}" fill="url(#${id})" opacity="${f.breath * Math.min(1, q * 6) * (1 - q) * .8}"/>`; } }
    return s;
  }

  // ---------- roupas: { t: detalhes recortados no tronco, over: por cima da gola, back: costas } ----------
  const badge = (x, y, col = '#3f6fa8') => ln(`M${x + 22},${y - 14} v14`, '#d8d8d8', 5) + `<rect x="${x}" y="${y}" width="44" height="58" rx="6" fill="#f5f2ea" stroke="${INK}" stroke-width="4"/><rect x="${x + 6}" y="${y + 7}" width="32" height="12" fill="${col}"/><circle cx="${x + 15}" cy="${y + 33}" r="7" fill="#b98262"/><path d="M${x + 7},${y + 48} q8,-12 16,0 Z" fill="#555"/>` + ln(`M${x + 28},${y + 31} h9 M${x + 28},${y + 38} h9 M${x + 28},${y + 46} h7`, '#8a8a8a', 2.5);
  const btn = (x, ys, c = '#f2ede2') => ys.map(y => `<circle cx="${x}" cy="${y}" r="5" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`).join('');
  const txt = (s, x, y, sz, c, fl, extra = '') => `<text transform="translate(${x},${y}) scale(${fl},1)" text-anchor="middle" font-family="M9,Montserrat,sans-serif" font-weight="900" font-size="${sz}" fill="${c}" ${extra}>${s}</text>`;
  const refl = d => ln(d, '#e8c93a', 24, 'style="stroke-linecap:butt"') + ln(d, '#f2f6f8', 11, 'style="stroke-linecap:butt"');
  const kangaroo = (C) => sh('M-46,-92 L46,-92 L58,-22 L-58,-22 Z', C.zombie && !C.keep ? C.top[1] : C.topIn, 4) + ln('M-39,-84 H39 M-46,-80 L-52,-30 M46,-80 L52,-30', C.seam || C.top[0], 2.5, 'stroke-dasharray="6 6"');
  const folds = c => ln('M-76,-34 Q-56,-26 -44,-34 M-80,-58 Q-66,-50 -58,-56 M76,-34 Q58,-24 46,-32 M80,-60 Q68,-52 60,-58 M-86,-226 Q-72,-206 -74,-184 M86,-226 Q74,-206 76,-184', c, 4.5);
  const flaps = (c, c2) => sh('M-24,-302 L-52,-296 L-46,-250 L-8,-272 Z', c) + sh('M24,-302 L52,-296 L46,-250 L8,-272 Z', c2 || c);
  const JK = 'M-98,-262 C-104,-200 -84,-90 -78,6 L-34,10 L-30,-280 Z M98,-262 C104,-200 84,-90 78,6 L34,10 L30,-280 Z';
  const OUTFITS = {
    motorista: (C, A, fl) => ({
      t: ln('M0,-280 V8', C.top[1], 4) + btn(0, [-236, -190, -144, -98, -52]) + ln('M-16,-170 q8,8 14,4 M14,-110 q-6,8 -12,4', C.top[1], 4)
        + sh(JK, C.jacket[0], 5) + refl('M-110,-104 H-33 M33,-104 H110')
        + ln('M-37,-262 L-40,6 M37,-262 L40,6', '#c9d2da', 5, 'stroke-dasharray="4 5" style="stroke-linecap:butt"') + `<rect x="35" y="-90" width="9" height="16" rx="3" fill="#e8edf0" stroke="${INK}" stroke-width="2.5"/>`
        + sh('M-74,-66 H-46 V-52 L-60,-46 L-74,-52 Z M74,-66 H48 V-52 L61,-46 L74,-52 Z', C.jacket[1], 3) + ln('M-74,-46 V-14 H-46 V-46 M74,-46 V-14 H48 V-46', C.jacket[1], 4)
        + ln('M-92,-236 L-44,-226 M92,-236 L44,-226', C.jacket[1], 3, 'stroke-dasharray="6 5"')
        + (A.nameTag ? `<rect x="-94" y="-216" width="54" height="24" rx="3" fill="#1d3557" stroke="${INK}" stroke-width="2.5"/>` + txt(A.nameTag, -67, -199, 14, '#ffd36b', fl) : '')
        + (A.badge ? badge(-86, -178) : ''),
      over: flaps(C.jacket[0], C.jacket[0]) + ln('M-46,-292 L-41,-260 L-16,-273 M46,-292 L41,-260 L16,-273', C.jacket[1], 3),
      back: `<path d="M-130,-320 H130 V30 H-130 Z" fill="${C.jacket[0]}"/>` + ln('M-92,-226 Q0,-206 92,-226', C.jacket[1], 4) + refl('M-110,-104 H110') + (A.nameTag ? txt('1040', 0, -150, 44, '#dfe7ee', fl) : '') + ln('M-60,-20 Q0,-10 60,-20 M0,-206 V-170', C.jacket[1], 4),
    }),
    xale: (C) => { const S = C.shawl; let st = '';
      for (let r = 0; r < 5; r++) for (let i = -5; i <= 5; i++) { const x = i * 21 + (r % 2 ? 10 : 0), y = -268 + r * 25 + 22 * (1 - (x / 105) ** 2) * (1 - r * .02); st += `M${x - 7},${y - 5} L${x},${y + 4} L${x + 7},${y - 5} `; }
      const body = `<path d="M-120,-300 C-60,-262 60,-262 120,-300 L122,-158 C60,-122 -60,-122 -122,-158 Z" fill="${S[0]}" stroke="${INK}" stroke-width="5"/>` + ln(st, S[1], 4) + ln('M-116,-166 C-60,-134 60,-134 116,-166', '#e8707a', 4, 'stroke-dasharray="3 9"');
      let fr = ''; for (let i = -9; i <= 9; i++) { const x = i * 10.5, y = -131 - 24 * (x / 105) ** 2; fr += `M${x},${y} q${i % 2 ? 3 : -3},14 0,27 `; }
      const fringe = ln(fr, INK, 8) + ln(fr, S[0], 4.5);
      return { t: ln('M0,-140 V8', C.top[1], 4) + btn(0, [-82, -46, -10], '#e8d8b0') + folds(C.top[1]) + ln('M-60,-70 h0 M-46,-44 h0 M52,-66 h0 M40,-30 h0 M-58,-14 h0 M62,-10 h0', '#c79ad8', 9) + fringe + body,
        over: `<g transform="translate(0,-250)">${ellipse && sh(ellipse(0, 0, 15, 12), '#e8c25a', 4)}<circle r="5" fill="#4aa07a"/></g>`, back: fringe + body + ln('M-40,-60 Q0,-50 40,-60', C.top[1], 4) }; },
    entregador: (C, A, fl) => ({
      t: folds(C.top[1]) + kangaroo(C) + ln('M-78,-8 H78', C.top[1], 4) + ln('M-60,-6 v14 M-40,-6 v14 M-20,-6 v14 M0,-6 v14 M20,-6 v14 M40,-6 v14 M60,-6 v14', C.top[1], 3)
        + (A.bag ? ln('M-96,-296 L88,-30', INK, 24) + ln('M-96,-296 L88,-30', '#1f2026', 16) + ln('M-72,-261 L-30,-201 M10,-143 L52,-82', '#eef4f6', 7, 'style="stroke-linecap:butt"') + `<g transform="translate(-10,-172) rotate(55)">${sh('M-15,-13 H15 V13 H-15 Z', '#8f98a0', 3.5)}<rect x="-6" y="-13" width="12" height="26" fill="#1f2026"/></g>` : '')
        + ln('M-18,-286 V-206 M18,-286 V-214', '#f3e3c3', 5) + `<rect x="-21" y="-208" width="6" height="13" fill="#d8d8d8"/><rect x="15" y="-216" width="6" height="13" fill="#d8d8d8"/>`,
      hip: A.bag ? `<g transform="translate(66,-4) rotate(-4)">${sh('M-40,-40 H36 Q42,-40 42,-34 V44 Q42,50 36,50 H-40 Q-46,50 -46,44 V-34 Q-46,-40 -40,-40 Z', C.pack[0], 6)}${sh('M-46,-40 H42 V-10 H-46 Z', C.pack[1], 4)}<rect x="-46" y="14" width="88" height="11" fill="#eef4f6"/>${ln('M-34,38 h64', C.pack[1], 3, 'stroke-dasharray="5 5"')}</div>`.replace('</div>', '') + '</g>' : '',
      back: folds(C.top[1]) + ln('M-60,-250 Q0,-180 60,-250', C.top[1], 6) + (A.bag ? ln('M96,-296 L-88,-30', INK, 24) + ln('M96,-296 L-88,-30', '#1f2026', 16) + ln('M60,-244 L0,-157', '#eef4f6', 7) : ''),
    }),
    jaleco: (C, A) => ({
      t: `<path d="M-30,-300 L-14,10 H14 L30,-300 Z" fill="#5f9aa8"/>` + ln('M-12,-262 L0,-240 L12,-262', '#3c6f7c', 5) + ln('M0,-150 Q6,-120 -2,-90 M4,-60 Q-6,-40 2,-20', '#3c6f7c', 4) + ln('M-31,-300 L-14,10 M31,-300 L14,10', INK, 5)
        + ln('M-82,-120 Q-68,-112 -60,-118 M82,-120 Q70,-112 62,-118 M-84,-226 Q-74,-206 -76,-184 M84,-226 Q74,-206 76,-184', C.top[1], 4.5) + btn(-26, [-110, -66, -22], '#d5dde2')
        + ln('M-74,-72 H-38 V-26 Q-56,-18 -72,-26 Z M40,-72 H74 L72,-26 Q56,-18 40,-26 Z', C.topIn, 4) + ln('M-74,-63 H-38 M40,-63 H74', C.topIn, 3, 'stroke-dasharray="5 5"')
        + ln('M38,-190 H76 V-148 Q57,-140 38,-148 Z', C.topIn, 4) + (A.steth !== 0 && !C.zombie ? sh('M40,-212 h7 v28 h-7 Z', '#2f6fd0', 2.5) + sh('M52,-206 h7 v22 h-7 Z', '#d8433a', 2.5) : '') + ln('M38,-184 H76', C.topIn, 4)
        + (A.badge ? badge(-80, -190, '#3aa07a') : ''),
      over: sh('M-30,-300 L-58,-290 L-52,-214 L-22,-170 Z', C.top[0], 5) + sh('M30,-300 L58,-290 L52,-214 L22,-170 Z', C.top[0], 5)
        + (C.zombie ? '' : (d => ln(d, INK, 13) + ln(d, '#3a4a5e', 7) + ln(d, '#7d92a8', 2))('M-34,-296 C-56,-230 -34,-186 -4,-176 M34,-296 C58,-226 34,-186 -4,-176 L-2,-132') + sh(ellipse(-2, -122, 15, 15), '#cfd6dc', 5) + `<circle cx="-2" cy="-122" r="7" fill="#8c98a2"/>`),
      back: ln('M0,-280 V-60', C.top[1], 5) + ln('M-50,-96 H50 M-50,-80 H50', C.topIn, 4) + btn(-44, [-88]) + btn(44, [-88]) + ln('M0,-60 L-6,8 M0,-60 L8,8', C.topIn, 4),
    }),
    moletom: (C, A, fl) => ({
      t: folds(C.seam) + kangaroo(C) + ln('M-78,-8 H78', C.seam, 3)
        + (C.zombie && !C.keep ? '' : [14, 26, 40, 30, 46, 24, 36, 18].map((h, i) => `<rect x="${-46 + i * 12}" y="${-150 - h}" width="8" height="${h}" fill="${i % 2 ? '#39ff9c' : '#ff5fb4'}"/>`).join('') + txt('GRAVE', 0, -124, 25, '#f2ecff', fl) + ln('M-46,-114 H46', '#39ff9c', 4))
        + ln('M-20,-290 L-26,-212 M20,-290 L26,-204', '#f3e3c3', 5) + `<rect x="-30" y="-214" width="7" height="13" fill="#39ff9c"/><rect x="23" y="-206" width="7" height="13" fill="#39ff9c"/>`,
      back: folds(C.seam) + sh('M-62,-300 C-60,-220 -20,-196 0,-196 C20,-196 60,-220 62,-300 Z', C.topIn, 5) + `<circle cy="-130" r="34" fill="none" stroke="#ff5fb4" stroke-width="7"/><circle cy="-130" r="20" fill="none" stroke="#39ff9c" stroke-width="5"/><circle cy="-130" r="6" fill="#39ff9c"/>`,
    }),
    seguranca: (C, A, fl) => ({
      t: ln('M0,-280 V-14', C.seam, 3) + btn(0, [-232, -190, -148, -106, -64], '#6a6a74') + ln('M-80,-110 Q-60,-100 -48,-108 M80,-90 Q64,-80 50,-88 M-60,-44 Q-40,-36 -28,-42 M60,-44 Q44,-34 28,-42', C.seam, 4)
        + ln('M-78,-206 H-24 M24,-206 H78', C.seam, 4) + (A.badge ? badge(-72, -190) : '')
        + (C.zombie && !C.keep ? '' : `<g transform="translate(40,-172)">${sh('M0,-26 L7,-19 L22,-20 L21,2 C18,18 8,24 0,28 C-8,24 -18,18 -21,2 L-22,-20 L-7,-19 Z', '#e8b93a', 4)}<path d="M0,-12 L4,-3 L13,-3 L6,3 L9,12 L0,7 L-9,12 L-6,3 L-13,-3 L-4,-3 Z" fill="#8a5f10"/></g>`)
        + sh('M-90,-24 H90 V8 H-90 Z', '#15151a', 5) + ln('M-90,-17 H-24 M24,-17 H90', '#4c4c58', 2.5, 'stroke-dasharray="6 5"') + sh('M-20,-27 H20 V10 H-20 Z', '#c9ced4', 4) + `<rect x="-10" y="-17" width="20" height="17" fill="#15151a"/>` + sh('M-70,-30 H-44 V14 H-70 Z', '#26262e', 4),
      over: flaps(C.top[0]) + ln('M-46,-292 L-41,-258 M46,-292 L41,-258', C.seam, 3)
        + (C.zombie && !C.keep ? '' : `<g transform="translate(-74,-252) rotate(-6)">${ln('M8,-26 V-52', INK, 8)}${sh('M-15,-30 H15 V24 H-15 Z', '#33363e', 4)}<circle cy="-10" r="8" fill="#15151a"/><circle cx="9" cy="-24" r="3.5" fill="#ff4a3a"/>${ln('M-8,8 h16 M-8,14 h16', '#15151a', 3)}</g>` + ln('M-84,-226 q8,7 0,13 q-8,7 0,13 q8,7 0,13 q-8,7 0,13 q6,8 1,20 V-30', '#15151a', 5)),
      back: ln('M-94,-226 H94 M0,-226 V-20', C.seam, 4) + txt('SEGURANÇA', 0, -176, 20, '#e8e4dc', fl) + sh('M-90,-24 H90 V8 H-90 Z', '#15151a', 5) + sh('M34,-34 H60 V20 H34 Z', '#26262e', 4),
    }),
    frentista: (C, A, fl) => ({
      t: `<path d="M-120,-300 H-44 L-30,20 H-120 Z M120,-300 H44 L30,20 H120 Z" fill="#f2c230"/>` + ln('M-44,-300 L-30,20 M44,-300 L30,20', INK, 5) + ln('M0,-280 V6', C.top[1], 4) + btn(0, [-224, -176, -128, -80, -32], '#f2c230')
        + ln('M-84,-226 Q-72,-206 -74,-184 M80,-60 Q68,-52 58,-58 M-80,-50 Q-60,-42 -48,-48', '#b3861a', 4.5) + badge(-90, -196, '#c8322a')
        + `<g transform="translate(50,-174) scale(.82)">${sh('M0,-24 C12,-8 18,0 18,9 A18,18 0 0 1 -18,9 C-18,0 -12,-8 0,-24 Z', '#c8322a', 3.5)}<path d="M-8,8 q8,8 16,0" stroke="#fff" stroke-width="4" fill="none"/></g>`
        + `<path d="M40,-70 q18,10 12,40 q-14,-2 -22,8 q-14,-24 10,-48 Z" fill="#3a2a10" opacity=".35"/><path d="M-22,-116 q20,-6 26,12 q-10,18 -26,8 Z" fill="#30201a" opacity=".35"/>`,
      over: flaps('#f2c230'), back: ln('M-94,-226 H94', C.top[1], 4) + `<path d="M-120,-200 H120 V-150 H-120 Z" fill="#f2c230"/>` + ln('M-120,-200 H120 M-120,-150 H120', INK, 4) + `<path d="M0,-216 C22,-186 30,-172 30,-158 A30,30 0 0 1 -30,-158 C-30,-172 -22,-186 0,-216 Z" fill="#c8322a" stroke="${INK}" stroke-width="5"/>` + ln('M-40,-60 Q0,-50 40,-60', C.top[1], 4),
    }),
    pijama: (C) => { const star = (x, y, s) => `<path transform="translate(${x},${y}) scale(${s})" d="M0,-12 L3.5,-4 L12,-3 L6,3 L7.500,12 L0,7.500 L-7.500,12 L-6,3 L-12,-3 L-3.500,-4 Z" fill="#ffe58a"/>`, moon = (x, y) => `<path transform="translate(${x},${y})" d="M6,-13 A13,13 0 1 0 8,11 A10,10 0 1 1 6,-13 Z" fill="#fff"/>`;
      const p = star(-56, -200, 1) + moon(50, -170) + star(-42, -92, 1.1) + star(60, -80, .9) + moon(-62, -140) + star(34, -226, .8) + moon(40, -30) + star(-56, -22, .9);
      return { t: p + ln('M0,-280 V8', C.top[1], 4) + btn(0, [-216, -160, -104, -48], '#fff') + ln('M-80,-2 H80', '#fff', 5), over: flaps('#cfe3f7'), back: p + star(4, -130, 1.3) }; },
    colete: (C) => { const V = 'M-120,-310 H-34 L-22,-150 L-24,20 H-120 Z M120,-310 H34 L22,-150 L24,20 H120 Z';
      return { t: ln('M-12,-200 Q0,-190 12,-200 M-10,-90 Q0,-80 12,-92', C.top[1], 4) + sh(V, '#ff7a1f', 5) + refl('M-110,-112 H-22 M22,-112 H110') + ln('M-66,-300 V-124 M66,-300 V-124', '#e8c93a', 18) + ln('M-66,-300 V-124 M66,-300 V-124', '#f2f6f8', 8) + `<path d="M-14,-70 q18,-10 24,10 q-4,20 -20,12 Z" fill="#c9c4b8" opacity=".7"/>` + ln('M40,-40 h0 M56,-54 h0 M48,-26 h0 M-50,-60 h0', '#d8d3c6', 8),
        back: `<path d="M-120,-310 H120 V20 H-120 Z" fill="#ff7a1f"/>` + refl('M-110,-112 H110') + ln('M-60,-300 L60,-124 M60,-300 L-60,-124', '#f2f6f8', 14) }; },
    blazer: (C) => ({
      t: `<path d="M-34,-300 L0,-120 L34,-300 Z" fill="${C.topIn}"/>` + ln('M-10,-250 Q0,-240 10,-250 M0,-236 V-140', '#b9b4a8', 3.5) + ln('M0,-120 V8', C.seam, 4) + btn(0, [-98, -58], '#c9a84a') + ln('M-72,-66 L-36,-60 M72,-66 L36,-60', C.seam, 5) + ln('M-78,-100 Q-62,-92 -50,-98 M78,-100 Q64,-92 52,-98', C.seam, 4),
      over: sh('M-34,-302 L-62,-292 L-54,-234 L-66,-222 L0,-118 Z', C.top[0], 5) + sh('M34,-302 L62,-292 L54,-234 L66,-222 L0,-118 Z', C.top[1], 5) + ln('M-22,-280 Q0,-256 22,-280', '#f4f0e6', 7, 'stroke-dasharray="0 9"') + sh('M40,-214 l12,-3 l3,12 l-12,3 Z', '#c9a84a', 3),
      back: ln('M0,-280 V8 M-60,-60 Q0,-46 60,-60', C.seam, 4),
    }),
    escola: (C, A, fl) => ({
      t: `<path d="M-120,-176 H120 V-150 H-120 Z" fill="${C.topIn}"/>` + ln('M-120,-140 H120', C.topIn, 5) + folds(C.top[1]) + `<g transform="translate(52,-214)">${sh('M-15,-16 H15 V4 L0,17 L-15,4 Z', C.topIn, 3)}<path d="M-7,-6 H7 M-7,1 H7" stroke="#fff" stroke-width="3"/></g>` + ln('M-10,-60 q14,6 20,-4', C.top[1], 4),
      over: sh('M-34,-300 Q0,-250 34,-300 L24,-304 Q0,-268 -24,-304 Z', C.topIn, 4), back: `<path d="M-120,-176 H120 V-150 H-120 Z" fill="${C.topIn}"/>` + folds(C.top[1]) }),
    suspensorio: (C) => { const g = ln('M-70,-300 V10 M-35,-300 V10 M35,-300 V10 M70,-300 V10 M-110,-230 H110 M-110,-180 H110 M-110,-130 H110 M-110,-80 H110 M-110,-30 H110', C.top[1], 7, 'opacity=".55"') + ln('M-52,-300 V10 M52,-300 V10 M-110,-205 H110 M-110,-155 H110 M-110,-105 H110 M-110,-55 H110', '#e8cf9a', 3, 'opacity=".6"');
      return { t: g + ln('M0,-280 V8', C.top[1], 4) + btn(0, [-224, -176, -128, -80, -40]) + ln('M-62,-300 L-52,-8 M62,-300 L52,-8', INK, 24) + ln('M-62,-300 L-52,-8 M62,-300 L52,-8', '#6a2a2a', 16) + sh('M-62,-60 h20 v16 h-20 Z M42,-60 h20 v16 h-20 Z', '#d8b04a', 3) + sh('M-90,-14 H90 V10 H-90 Z', '#3a2a1c', 4) + sh('M-14,-17 H14 V12 H-14 Z', '#d8b04a', 3),
        over: flaps(C.top[0]), back: g + ln('M-60,-300 L0,-120 L60,-300 M0,-120 V-10', INK, 24) + ln('M-60,-300 L0,-120 L60,-300 M0,-120 V-10', '#6a2a2a', 16) }; },
    // Válter: camisa social da empresa, gravata frouxa, colete refletivo laranja com TRÁFEGO nas costas
    chefe: (C, A, fl) => { const V = 'M-120,-310 H-40 L-30,-150 L-34,20 H-120 Z M120,-310 H40 L30,-150 L34,20 H120 Z';
      return { t: ln('M0,-280 V6', C.top[1], 4) + btn(-1, [-70, -34], '#fff') + ln('M-22,-110 q8,8 16,2 M22,-60 q-8,8 -16,2', C.top[1], 4)
          + sh('M-11,-268 H11 L20,-116 L0,-88 L-20,-116 Z', '#23405e', 4.5) + ln('M-12,-226 L14,-246 M-15,-184 L17,-208 M-18,-142 L19,-168', '#c9a84a', 5)
          + sh('M-90,-14 H90 V12 H-90 Z', '#2a1d14', 4) + sh('M-15,-17 H15 V12 H-15 Z', '#d8b04a', 3.5)
          + sh(V, '#ff7a1f', 5) + refl('M-110,-96 H-32 M32,-96 H110') + ln('M-70,-304 V-108 M70,-304 V-108', '#e8c93a', 20) + ln('M-70,-304 V-108 M70,-304 V-108', '#f2f6f8', 9)
          + sh('M40,-72 H80 V-24 Q60,-18 40,-24 Z', '#e8641a', 4) + ln('M50,-72 v-14 M60,-72 v-17', '#2f6fd0', 6) + ln('M50,-72 v-9', '#c8322a', 6)
          + (A.nameTag ? sh('M29,-216 H71 V-196 H29 Z', '#fff', 3) + txt(A.nameTag, 50, -202.500, 9.500, '#1d2a3a', fl) : '') + (A.badge ? badge(-84, -190, '#ff7a1f') : ''),
        over: sh('M0,-272 L-26,-304 L-58,-294 L-34,-246 Z', C.top[0], 5) + sh('M0,-272 L26,-304 L58,-294 L34,-246 Z', C.top[0], 5) + sh('M-13,-276 H13 L9,-250 H-9 Z', '#23405e', 4),
        back: `<path d="M-120,-310 H120 V20 H-120 Z" fill="#ff7a1f"/>` + refl('M-110,-96 H110') + ln('M-70,-304 V-108 M70,-304 V-108', '#e8c93a', 20) + ln('M-70,-304 V-108 M70,-304 V-108', '#f2f6f8', 9) + txt('TRÁFEGO', 0, -168, 24, '#fff', fl) }; },
    macacao: (C, A, fl) => ({
      t: folds(C.top[1]) + ln('M0,-280 V12', INK, 9) + ln('M0,-280 V12', '#d8dde0', 4, 'stroke-dasharray="4 4" style="stroke-linecap:butt"') + sh('M-6,-214 h12 v20 h-12 Z', '#d8b04a', 3)
        + ln('M-76,-206 H-28 V-150 H-76 Z M28,-206 H76 V-150 H28 Z', C.top[1], 4) + ln('M-76,-194 H-28 M28,-194 H76', C.seam, 3, 'stroke-dasharray="6 5"') + ln('M42,-206 v-16', '#e8a52e', 7) + ln('M54,-206 v-12', '#c9ced4', 6)
        + `<rect x="-78" y="-236" width="52" height="22" rx="3" fill="#f5f2ea" stroke="${INK}" stroke-width="3"/>` + txt('OFICINA', -52, -220, 11, '#1d4c56', fl)
        + `<path d="M34,-116 q22,-8 26,12 q-6,20 -26,12 q-12,-10 0,-24 Z M-66,-96 q16,-4 16,12 q-10,12 -20,2 Z" fill="#10242a" opacity=".5"/>`
        + sh('M-90,-34 H90 V-4 H-90 Z', '#7a5230', 4.5) + ln('M-86,-28 H86', '#c08a55', 2.5, 'stroke-dasharray="6 5"') + sh('M-17,-38 H17 V0 H-17 Z', '#d8b04a', 3.5),
      hip: sh('M-92,-20 H-48 L-52,44 Q-70,54 -88,44 Z', '#7a5230', 5) + ln('M-80,-20 V-44 M-62,-20 V-38', INK, 11) + ln('M-80,-20 V-44', '#c8322a', 6) + ln('M-62,-20 V-38', '#c9ced4', 6),
      over: sh('M-26,-302 L-56,-294 L-50,-246 L-10,-276 Z', C.top[0], 5) + sh('M26,-302 L56,-294 L50,-246 L10,-276 Z', C.top[0], 5),
      back: folds(C.top[1]) + ln('M-94,-222 H94 M-60,-222 V-40 M60,-222 V-40', C.top[1], 4) + txt('OFICINA', 0, -160, 25, '#f5f2ea', fl) + sh('M-90,-34 H90 V-4 H-90 Z', '#7a5230', 4.5) }),
    jaqueta: (C) => ({
      t: `<path d="M-28,-300 L-20,20 H20 L28,-300 Z" fill="#3c3f4a"/>` + ln('M-10,-262 V-196 M10,-262 V-204', '#e9e4dc', 4) + sh('M-120,-310 H-30 L-20,20 H-120 Z M120,-310 H30 L20,20 H120 Z', C.top[0], 5)
        + ln('M-110,-236 Q-60,-222 -26,-234 M-110,-180 Q-60,-166 -24,-178 M-110,-124 Q-60,-110 -22,-122 M-110,-68 Q-60,-54 -20,-66 M110,-236 Q60,-222 26,-234 M110,-180 Q60,-166 24,-178 M110,-124 Q60,-110 22,-122 M110,-68 Q60,-54 20,-66', C.top[1], 6)
        + ln('M-104,-226 Q-64,-214 -34,-222 M-104,-170 Q-64,-158 -34,-166 M34,-222 Q64,-214 104,-226 M34,-166 Q64,-158 104,-170', C.seam, 3, 'opacity=".8"') + ln('M-72,-44 L-44,-90 M72,-44 L44,-90', INK, 5) + sh('M-90,-16 H-20 V10 H-90 Z M90,-16 H20 V10 H90 Z', C.top[1], 4) + sh('M44,-212 h26 v20 l-13,10 l-13,-10 Z', '#e8a52e', 3),
      over: sh('M-24,-306 C-70,-306 -84,-280 -66,-244 Q-54,-224 -30,-226 Q-16,-262 -24,-306 Z', C.topIn, 5) + sh('M24,-306 C70,-306 84,-280 66,-244 Q54,-224 30,-226 Q16,-262 24,-306 Z', C.topIn, 5) + ln('M-52,-286 q6,6 0,10 M-40,-262 q6,6 0,10 M-60,-262 q6,6 0,8 M52,-286 q-6,6 0,10 M40,-262 q-6,6 0,10 M60,-262 q-6,6 0,8', '#a8946c', 3.5),
      back: ln('M-110,-236 Q0,-216 110,-236 M-110,-180 Q0,-160 110,-180 M-110,-124 Q0,-104 110,-124 M-110,-68 Q0,-48 110,-68', C.top[1], 6) + sh('M-70,-310 H70 Q80,-262 0,-256 Q-80,-262 -70,-310 Z', C.topIn, 5) }),
    corrida: (C, A, fl) => ({
      t: `<path d="M-120,-310 H-46 C-40,-240 -60,-220 -110,-206 Z M120,-310 H46 C40,-240 60,-220 110,-206 Z" fill="${C.skin[0]}"/>` + ln('M-46,-310 C-40,-240 -60,-220 -110,-206 M46,-310 C40,-240 60,-220 110,-206', INK, 5) + ln('M-90,-60 Q0,-90 90,-150', '#5affc0', 12) + ln('M-90,-40 Q0,-70 90,-130', '#fff', 5) + folds(C.top[1])
        + (C.zombie && !C.keep ? '' : `<g transform="translate(0,-128) rotate(-3)">${sh('M-36,-24 H36 V24 H-36 Z', '#f5f2ea', 3.5)}${txt('217', 0, 12, 32, '#1a1a22', fl)}</g>`),
      over: '', noHood: true, back: `<path d="M-120,-310 H-46 C-40,-200 -60,-190 -110,-186 Z M120,-310 H46 C40,-200 60,-190 110,-186 Z" fill="${C.skin[0]}"/>` + ln('M-90,-90 Q0,-70 90,-90', '#5affc0', 12) }),
    cozinha: (C) => ({
      t: ln('M-30,-290 L-24,-110 M30,-290 L24,-110', C.seam, 4) + btn(-26, [-240, -200, -160], '#2a2a30') + btn(26, [-240, -200, -160], '#2a2a30') + sh('M-120,-112 H120 V20 H-120 Z', '#3f4652', 5) + sh('M-34,-84 H34 V-34 Q0,-24 -34,-34 Z', '#343a45', 3.5) + ln('M-120,-104 H120', '#6b7482', 3, 'stroke-dasharray="6 5"')
        + `<path d="M-62,-86 q18,-8 20,8 q-6,14 -20,6 Z M52,-60 q14,0 12,14 q-12,8 -16,-4 Z" fill="#c98a3a" opacity=".55"/>` + sh('M46,-112 L74,-112 L70,-40 L52,-46 Z', '#d8dcd6', 3.5) + ln('M52,-100 h17 M53,-90 h16', '#c8322a', 3),
      over: sh('M-44,-300 Q0,-262 44,-300 L38,-274 Q0,-236 -38,-274 Z', '#c8322a', 4), back: sh('M-120,-100 H120 V-80 H-120 Z', '#3f4652', 4) + sh('M-22,-104 L-34,-40 L-14,-50 L0,-96 L14,-50 L34,-40 L22,-104 Z', '#3f4652', 4) }),
  };
  OUTFITS.none = C => ({ t: '', back: folds(C.top[1]) });

  // mechas por penteado (dentro do cabelo)
  const STRANDS = {
    short: 'M-84,-176 C-70,-214 -40,-232 -14,-236 M-60,-188 C-44,-214 -16,-222 12,-224 M-18,-200 C4,-216 34,-218 56,-208 M52,-198 C70,-190 82,-172 88,-152 M30,-238 C58,-234 78,-216 88,-194',
    messy: 'M-84,-160 C-80,-200 -56,-230 -30,-238 M-40,-196 C-30,-222 -6,-238 20,-240 M20,-190 C40,-206 50,-226 48,-244 M66,-190 C82,-196 90,-210 88,-222',
    bun: 'M-88,-160 C-76,-206 -40,-230 -8,-242 M-56,-190 C-40,-214 -14,-230 4,-242 M88,-160 C78,-206 44,-230 12,-242 M56,-190 C42,-214 20,-228 8,-240 M-28,-268 C-12,-282 14,-282 30,-266 M-32,-256 C-10,-268 12,-268 34,-254',
    long: 'M-88,-150 C-82,-200 -40,-232 -6,-242 M-62,-178 C-44,-208 -16,-226 10,-236 M-16,-204 C10,-222 44,-222 68,-196 M20,-240 C58,-232 86,-200 92,-158 M44,-200 C66,-190 80,-172 88,-150',
  };
  STRANDS.bob = STRANDS.pony = STRANDS.long; STRANDS.braid = 'M-84,-164 C-74,-206 -40,-230 0,-242 M-48,-186 C-34,-212 -14,-228 0,-242 M84,-164 C76,-206 42,-230 2,-242 M50,-186 C36,-212 16,-228 2,-242';

  // ---------- montagem ----------
  // opts: { who, pose, face, light:{dir:[x,y] (aponta PARA a luz), rim:'#cor', rimW}, x, y, scale, flip, hold:'flashlight'|'radio'|null, legs:true, t,
  //   prop: svg na mão direita, propL: svg na mão esquerda (ficam na vertical da tela), propRot/propLRot: giro extra em graus, propS/propLS: escala, propXY/propLXY:[dx,dy],
  //   handR/handL: 'open'|'grip'|'point'|'flat', held: svg no peito, entre o corpo e os braços (pose hug), mochila:true, back:true, detail:false (multidão distante), frio 0..1 (vapor frio em volta do corpo) }
  function draw(o) {
    const C = CAST[o.who || 'caio'], P = o.pose, L = o.light, t = o.t || 0;
    const sc = o.scale || 1, fl = o.flip ? -1 : 1, f = o.face || {};
    const det = o.detail != null ? o.detail : sc >= 0.17;
    const A = C.zombie && !C.keep ? { badge: C.badge, bag: C.bag } : C; // figurantes z1..z6 não herdam nome, estetoscópio, distintivo
    const Lc = o.flip ? { ...L, dir: [-L.dir[0], L.dir[1]] } : L;
    const back = o.back || P.back > .5, headBack = back && !(P.headFront > .5) && !o.headFront, front = P.front > .5;
    const T = P.torso, H = T + P.head, B = C.build || 1, thK = P.thK == null ? 1 : P.thK, kid = C.childScale || 1, headY = P.headY || 0;
    const legs = o.legs !== false, dy = (P.drop || 0) + (kid !== 1 && legs ? 445 * (1 / kid - 1) : 0);
    const of = det && (OUTFITS[C.outfit] || (back ? OUTFITS.none : null)), W = of ? of(C, A, fl) : null;
    const seam = C.seam || C.top[1], pseam = C.pants[1];
    let s = `<g transform="translate(${o.x || 0},${o.y || 0}) scale(${sc * fl * kid},${sc * kid}) translate(0,${dy})">`;
    // sombra no chão
    if (legs) s += `<ellipse cx="0" cy="${215 + 205 * thK - (P.sombra || 0)}" rx="150" ry="22" fill="#000" opacity=".35"/>`;

    const leg = side => {
      const sx = side === 'L' ? -1 : 1, th = P['th' + side], sa = P['sh' + side], LT = 205 * thK * (P['tk' + side] ?? 1), LS = 200 * (P['sk' + side] ?? 1), lado = P.lado > .5;
      const e1 = det ? ln(`M${sx * 26},14 Q${sx * 12},34 ${sx * 30},46`, pseam, 4) + ln(`M${sx * 30},50 V${LT}`, pseam, 3, 'stroke-dasharray="7 6"') + ln(`M-24,${LT - 26} Q-6,${LT - 16} 6,${LT - 24}`, pseam, 4)
        + (C.torn && sx > 0 === (+C.torn % 2 === 1) ? sh(`M-22,${LT * [.3, .55, .8, 1.05][+C.torn % 4]} l12,-8 l10,6 l14,-6 l4,16 l-14,4 l-10,-4 l-12,6 Z`, C.skin[1], 3) : '') + (C.outfit === 'corrida' ? ln(`M${sx * 22},0 V${LT}`, '#5affc0', 7) : '') : '';
      const e2 = det ? ln('M-20,18 Q-4,28 14,20 M22,36 Q8,44 0,40', pseam, 4) + ln('M-22,168 Q-4,178 12,170 M24,182 Q8,190 -6,186', pseam, 4) + (C.outfit === 'corrida' ? ln(`M${sx * 20},0 V200`, '#5affc0', 7) : '') + (C.outfit === 'pijama' ? ln('M-34,186 H34', '#fff', 6) : '') : '';
      const r = 32;
      const foot = sx < 0 && !lado ? 'M30,-10 C34,20 30,38 10,40 L-52,40 C-66,40 -70,26 -60,16 C-46,4 -24,-6 -18,-14 Z' : FOOT;
      const e3 = det ? `<g transform="scale(${lado ? 1 : sx},1)">${back && !lado ? ln('M-6,-8 V28', C.shoe[1], 5) : ln('M8,-6 L20,-12 M16,2 L30,-6 M26,9 L40,1', C.shoe[1], 5)}</g>` + `<path d="M-80,30 H80 V44 H-80 Z" fill="${C.shoe[1]}"/>` + ln('M-70,29 H70', INK, 3) : '';
      return `<g transform="translate(${sx * 42 * B},0) rotate(${T + th})">${part(capsule(74 * B, LT + 5), C.pants, Lc, T + th, 16, e1)}
<g transform="translate(0,${LT}) rotate(${sa})">${part(capsule(64, LS), C.pants, Lc, T + th + sa, 14, e2, { line: det ? `M${-r + .4},24 L${-r * .92},${LS} A${r * .92},${r * .92} 0 0 0 ${r * .92},${LS} L${r - .4},24` : null, joint: det ? 23 : 0 })}
<g transform="translate(0,${LS}) rotate(${-th - sa - T + (P['ft' + side] || 0)})">${part(foot, C.shoe, Lc, 0, 8, e3)}</g></g></g>`;
    };

    const SY = -270; // ombro
    const handPos = side => { const u = P['ua' + side] * Math.PI / 180, v = u + P['fa' + side] * Math.PI / 180, sx = side === 'L' ? -1 : 1; return [sx * 92 * B - Math.sin(u) * 146 - Math.sin(v) * FA, SY + Math.cos(u) * 146 + Math.cos(v) * FA]; };
    const armOf = side => {
      const sx = side === 'L' ? -1 : 1, R = side === 'R', ua = P['ua' + side], fa = P['fa' + side], ang = T + ua + fa + (P['ha' + side] || 0);
      const hold = R && o.hold, prop = R ? o.prop : o.propL;
      const upC = C.sleeve === 'none' ? C.skin : C.arm || C.top, foC = C.sleeve ? C.skin : C.fore || C.top;
      // adereço: posição de pega embutida em data-h="dx,dy,giro,dedosPorCima"
      let held = '', over = true;
      if (hold === 'flashlight') held = `<g transform="translate(0,34) rotate(90)">${part('M-24,-17 L60,-17 L60,17 L-24,17 Z', ['#3b3f47', '#22252b'], Lc, T + ua + fa + 90, 6, det ? ln('M-12,-17 V17 M34,-17 V17 M44,-17 V17', '#15171c', 4) + '<circle cx="24" cy="-9" r="5" fill="#d8433a"/>' : '')}${part('M60,-26 L92,-30 L92,30 L60,26 Z', ['#5a606a', '#363a42'], Lc, T + ua + fa + 90, 6)}<rect x="92" y="-26" width="8" height="52" fill="#fff6c8"/></g>`;
      if (hold === 'radio') { over = false; held = `<g transform="rotate(${-(T + ua + fa)}) translate(18,-40) scale(.8)">${part('M-46,-70 L46,-70 L46,70 L-46,70 Z', ['#2d3236', '#191c1f'], Lc, 0, 8)}<rect x="-32" y="-52" width="64" height="40" rx="5" fill="#5dff9a" opacity=".9"/><path d="M${-26},-32 ${[...Array(12)].map((_, i) => `L${-26 + i * 4.7},${-32 + Math.sin(t * 30 + i * 1.7) * (o.radioAmp || 0) * 12}`).join(' ')}" stroke="#0b3a1f" stroke-width="3" fill="none"/><circle cx="-18" cy="30" r="12" fill="#111" stroke="${INK}" stroke-width="4"/><circle cx="18" cy="30" r="12" fill="#111" stroke="${INK}" stroke-width="4"/><line x1="30" y1="-70" x2="40" y2="-150" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></g>`; }
      if (prop) { const m = /^<g data-h="([^"]+)"/.exec(prop), h = m ? m[1].split(',').map(Number) : [0, 0, 0, 1];
        const xy = (R ? o.propXY : o.propLXY) || [0, 0]; let rot = h[2] + ((R ? o.propRot : o.propLRot) || 0);
        if (R && P.stick > .5) { const a = handPos('R'), b = handPos('L'); rot += T + Math.atan2(-(b[0] - a[0]), b[1] - a[1]) * 180 / Math.PI; }
        over = !!h[3]; const mir = R ? 1 : -1;
        held += `<g transform="translate(0,16) rotate(${-ang}) translate(${xy[0]},${xy[1]}) rotate(${rot}) scale(${(R ? o.propS : o.propLS) || 1}) translate(${h[0] * mir},${h[1]})">${prop.replace('data-nivel=""', `transform="rotate(${-rot * .9} 0 262)"`)}</g>`; }
      const kind = (R ? o.handR : o.handL) || (held ? 'grip' : 'open'), hd = HANDS[kind] || HANDS.open;
      const lines = ln(hd[1], C.skin[1], 3.5) + (C.wrinkles > 1 ? ln('M-10,2 q8,5 16,0', C.skin[1], 3) : '');
      const m1 = x => sx > 0 ? x : mirrorX(x), Lh = sx > 0 ? Lc : { ...Lc, dir: [-Lc.dir[0], Lc.dir[1]] };
      let hand = m1(part(hd[0], C.skin, Lh, sx * ang, 8, det ? lines : ''));
      if (held) hand = over ? hand + held + m1(part('M-27,8 C-28,1 -16,1 -14,5 C-11,0 -1,0 1,5 C3,0 13,0 15,5 C18,1 27,3 27,10 L25,30 C20,42 -20,42 -26,29 Z', C.skin, Lh, sx * ang, 6, ln('M-13,7 V38 M1,7 V40 M14,7 V38', C.skin[1], 4)))
        : hand + held + m1(part('M-24,-8 C-32,2 -30,20 -16,25 C-5,27 -2,17 -9,11 C-14,6 -10,0 -8,-6 Z', C.skin, Lh, sx * ang, 5));
      // manga: dobras, costura, punho
      const eU = det ? (C.sleeve === 'none' ? '' : ln(`M${-sx * 26},104 Q${-sx * 8},114 ${sx * 4},106 M${-sx * 27},124 Q${-sx * 12},134 0,128`, seam, 4.5) + ln(`M${sx * 16},4 V128`, seam, 2.5, 'stroke-dasharray="6 6"')) : '';
      const patch = det && A.patch ? sh(`M${sx * 2 - 15},38 h30 v22 l-15,12 l-15,-12 Z`, '#e8b93a', 3) + `<rect x="${sx * 2 - 9}" y="46" width="18" height="5" fill="#15151a"/>` : '';
      const shawl = det && C.shawl ? `<path d="M-40,-40 H40 V62 Q0,84 -40,62 Z" fill="${C.shawl[0]}" stroke="${INK}" stroke-width="5"/>` + ln('M-20,-10 l6,8 l6,-8 M4,-10 l6,8 l6,-8 M-24,12 l6,8 l6,-8 M-4,14 l6,8 l6,-8 M14,12 l6,8 l6,-8 M-18,36 l6,8 l6,-8 M4,38 l6,8 l6,-8', C.shawl[1], 4) + ln('M-20,72 v20 M-8,76 v20 M4,77 v20 M16,75 v20', C.shawl[0], 5) : '';
      const slv = det && C.sleeve === 'short' ? '' : '';
      const eF = !det ? '' : C.sleeve ? ln(`M${sx * 8},40 q${sx * 5},20 ${sx * 2},36`, C.skin[1], 4, 'opacity=".6"') + (C.outfit === 'corrida' && R ? `<rect x="-30" y="112" width="60" height="18" fill="#22222c" stroke="${INK}" stroke-width="3"/><rect x="-10" y="110" width="20" height="22" rx="4" fill="#5affc0" stroke="${INK}" stroke-width="3"/>` : '')
        : ln(`M${-sx * 24},14 Q${-sx * 6},22 ${sx * 6},14 M${-sx * 24},30 Q${-sx * 10},38 0,33 M${sx * 22},92 Q${sx * 6},100 ${-sx * 4},94`, seam, 4.5)
          + (C.cuff === 'reflect' ? ln('M-34,84 H34', '#e8c93a', 20, 'style="stroke-linecap:butt"') + ln('M-34,84 H34', '#f2f6f8', 9, 'style="stroke-linecap:butt"') : '')
          + (C.cuff === 'rib' ? `<rect x="-34" y="124" width="68" height="50" fill="${C.top[1]}"/>` + ln('M-34,124 H34', INK, 3.5) + ln('M-14,130 V164 M0,130 V164 M14,130 V164', seam === C.top[1] ? C.topIn : seam, 3) : ln('M-34,132 H34', seam, 4) + `<circle cx="${sx * 12}" cy="146" r="4" fill="${C.jacket || C.shawl ? '#f2ede2' : seam}"/>`)
          + (C.torn && !R ? sh('M-12,54 l10,-6 l12,8 l-4,16 l-12,4 l-8,-8 Z', C.skin[1], 3) : '');
      // manga curta: barra do tecido cobrindo o cotovelo
      const shortHem = C.sleeve === 'short' ? part(C.torn && det ? 'M-31,60 L31,60 L31,112 L20,104 L10,116 L-2,106 L-14,117 L-24,106 L-31,112 Z' : 'M-31,60 L31,60 L31,110 L-31,110 Z', upC, Lc, T + ua, 12, det && C.band ? `<rect x="-40" y="84" width="80" height="13" fill="${C.band}"/>` : '', { line: C.torn && det ? 'M-31,64 V112 L-24,106 L-14,117 L-2,106 L10,116 L20,104 L31,112 V64' : 'M-31,64 V110 H31 V64' }) : '';
      const r1 = 29, r2 = 26, q = r2 * .92, inn = -sx;
      const upLine = det ? `M${inn * r1},44 L${inn * r1 * .92},150 A${r1 * .92},${r1 * .92} 0 0 ${sx > 0 ? 0 : 1} ${sx * r1 * .92},150 L${sx * r1},0 A${r1},${r1} 0 0 ${sx > 0 ? 0 : 1} ${inn * r1 * .5},${-r1 * .87}` : null;
      const foLine = det ? `M${-r2 + .3},22 L${-q},140 A${q},${q} 0 0 0 ${q},140 L${r2 - .3},22` : null;
      return `<g transform="translate(${sx * 92 * B},${SY}) rotate(${ua})">${part(capsule(58, 150), C.sleeve === 'short' ? C.skin : upC, Lc, T + ua, 14, C.sleeve === 'short' ? `<rect x="-40" y="-40" width="80" height="120" fill="${upC[0]}"/>` : eU + patch + shawl, { line: upLine, shade: !!(shawl || C.sleeve === 'short') })}${shortHem}
<g transform="translate(0,146) rotate(${fa})"><g transform="translate(0,136) rotate(${P['ha' + side] || 0})">${held ? '' : hand}</g>${part(capsule(52, 140), foC, Lc, T + ua + fa, 12, eF, { line: foLine, joint: det ? 18 : 0 })}${held ? `<g transform="translate(0,136) rotate(${P['ha' + side] || 0})">${hand}</g>` : ''}</g></g>`;
    };

    if (legs) s += leg('L') + leg('R');
    if (legs && det && C.skirt && !C.zombie) s += saia(C, P, T, B, thK, Lc);
    s += `<g transform="rotate(${T})">`;
    const pack = (o.mochila || C.packOn) && C.pack;
    if (pack && !back) { const pk = C.who === 'x' ? 0 : C.outfit === 'entregador';
      s += pk ? part('M-150,-330 H150 Q160,-330 160,-320 V-40 Q160,-30 150,-30 H-150 Q-160,-30 -160,-40 V-320 Q-160,-330 -150,-330 Z', C.pack, Lc, T, 16, ln('M-160,-270 H160', INK, 5) + refl('M-160,-90 H160') + ln('M-150,-318 H150', C.pack[1], 3, 'stroke-dasharray="8 6"'))
        : part('M-104,-300 C-104,-336 104,-336 104,-300 L130,-60 Q128,-24 90,-24 H-90 Q-128,-24 -130,-60 Z', C.pack, Lc, T, 14); }
    if (back && (front || pack)) s += armOf('R') + armOf('L');
    else if (!front) s += armOf('L');
    // tronco
    const oldExtra = `<path d="M-30,-140 L30,-140 L36,-70 L-36,-70 Z" fill="${C.topIn}" opacity=".55"/>${C.hairStyle === 'bald' || C.badge || C.shawl || C.bag ? '' : '<line x1="-20" y1="-290" x2="-24" y2="-200" stroke="#f3e3c3" stroke-width="5"/><line x1="20" y1="-290" x2="24" y2="-200" stroke="#f3e3c3" stroke-width="5"/>'}${C.jacket ? `<path d="${JK}" fill="${C.jacket[0]}" stroke="${INK}" stroke-width="5"/>` : ''}${C.shawl ? `<path d="M-100,-290 C-60,-250 60,-250 100,-290 L110,-150 C60,-120 -60,-120 -110,-150 Z" fill="${C.shawl[0]}" stroke="${INK}" stroke-width="5"/>` : ''}${C.bag ? `<path d="M-90,-290 L80,-40" stroke="#1a1a1a" stroke-width="16"/>` : ''}${C.badge ? `<rect x="-62" y="-200" width="44" height="58" rx="6" fill="#f5f2ea" stroke="${INK}" stroke-width="4"/><rect x="-56" y="-192" width="32" height="14" fill="#3f6fa8"/>` : ''}`;
    const tear = det && C.torn && !back ? (n => `<g transform="translate(${[0, -96, 0, -88][n]},0)">${sh('M40,2 l8,-28 l8,14 l8,-12 l10,38 h-40 Z', C.skin[1], 3.5)}</g><g transform="translate(${[0, 78, 4, 92][n]},${[0, 26, 46, -84][n]}) rotate(${n * 3})">${sh('M-62,-120 l12,-10 l6,14 l12,2 l-10,14 l-14,2 Z', C.skin[1], 3.5)}</g>`)((+C.torn) % 4) : '';
    const straps = pack && !back ? (d => ln(d, INK, 26) + ln(d, C.pack[0], 18) + ln(d, C.pack[1], 3, 'stroke-dasharray="6 6"'))('M-60,-302 C-72,-230 -74,-160 -92,-96 M60,-302 C72,-230 74,-160 92,-96') : '';
    s += `<g transform="scale(${B},1)">${part(TORSO, C.top, Lc, T, 20, (W ? (back ? W.back : W.t) || '' : oldExtra) + tear + straps, { shade: !!W })}${W && W.noHood ? '' : part(HOOD, [C.jacket && det ? C.jacket[1] : C.top[1], C.topIn], Lc, T, 8, det ? ln('M-58,-306 Q0,-292 58,-306', seam, 4) : '')}${W && !back && W.over ? W.over : ''}</g>`;
    if (W && W.hip && !back) s += W.hip;
    // cabeça
    s += `<g transform="translate(0,${-296 + headY}) rotate(${P.head})${kid !== 1 ? ' scale(1.42)' : ''}">`;
    const cachos = ln('M-104,-190 q10,-14 20,0 q-6,12 -14,4 M-112,-130 q12,-10 18,4 q-8,10 -14,2 M-98,-80 q12,-8 16,6 M100,-190 q-10,-14 -20,0 q6,12 14,4 M112,-130 q-12,-10 -18,4 q8,10 14,2 M98,-80 q-12,-8 -16,6 M-50,-240 q12,-12 20,2 q-8,10 -14,2 M6,-250 q12,-12 20,2 q-8,10 -14,2 M52,-232 q12,-10 18,4', C.hairHi, 4, 'opacity=".8"');
    const HB = C.hairStyle, hl = d => det && C.hairHi ? ln(d, C.hairHi, 4, 'opacity=".75"') + ln(d, C.hair[1], 3, 'opacity=".6" transform="translate(5,7)"') : '';
    if (HB === 'pony' && !headBack) s += `<g transform="translate(0,-14)">${part('M40,-240 C130,-270 170,-190 140,-110 C130,-70 146,-40 128,-14 C104,-40 96,-90 104,-130 C108,-170 80,-200 40,-200 Z', C.hair, Lc, H, 12, hl('M80,-232 C130,-220 136,-160 122,-110 C116,-80 122,-50 124,-36'))}</g>`;
    if (HB === 'long' && !headBack) s += `<g transform="translate(0,-14)">${part(HAIR_LONG_BACK, C.hair, Lc, H, 14, hl('M-104,-130 C-108,-70 -104,-20 -112,24 M-92,-90 C-94,-50 -88,-10 -92,26 M104,-130 C108,-70 104,-20 112,24 M92,-90 C94,-50 88,-10 92,26'))}</g>`;
    if (HB === 'bob' && !headBack) s += `<g transform="translate(0,-14)">${part(HAIR_BOB, C.hair, Lc, H, 14)}</g>`;
    if (HB === 'crespo') s += `<g transform="translate(0,-14)">${part(CRESPO, C.hair, Lc, H, 14, det ? cachos : '')}</g>`;
    s += part(NECK, C.skin, Lc, H, 8, det ? `<path d="M-40,-40 H40 V-10 Q0,12 -40,-10 Z" fill="${C.skin[1]}"/><path d="M-40,-40 H40 V-18 Q0,-4 -40,-18 Z" fill="${INK}" opacity=".28"/>` : '');
    s += `<g transform="translate(0,-14)">`;
    const ear = sx => part(ellipse(sx * 92, -110, 16, 24), C.skin, Lc, H, 6, det ? ln(`M${sx * 98},-124 Q${sx * 86},-116 ${sx * 96},-98`, C.skin[1], 4) : '');
    s += ear(-1) + ear(1);
    if (C.earring && det) s += `<circle cx="-96" cy="-84" r="7" fill="none" stroke="${INK}" stroke-width="7"/><circle cx="-96" cy="-84" r="7" fill="none" stroke="${C.earring}" stroke-width="4"/>`;
    const capC = C.capColor || C.hair, frisos = ln('M-60,-262 C-72,-236 -76,-210 -74,-190 M-24,-280 C-30,-250 -32,-220 -30,-196 M20,-282 C24,-250 26,-220 24,-196 M60,-264 C72,-236 74,-210 72,-190', capC[1], 5), frisosB = ln([-84, -64, -44, -24, -4, 16, 36, 56, 76].map(x => `M${x + 4},-206 V-148`).join(' '), capC[0], 5);
    if (headBack) {
      s += part(HEAD, C.skin, Lc, H, 26, det ? ln('M-34,-22 Q0,-14 34,-22 M-28,-36 Q0,-28 28,-36', C.skin[1], 5) : '');
      if (HB === 'bald') s += `<path d="M-90,-110 C-84,-70 -60,-50 -40,-52 C-20,-60 20,-60 42,-52 C62,-50 86,-70 92,-110 C70,-84 -70,-84 -90,-110 Z" fill="${C.hair[0]}" opacity=".4"/>`;
      else if (HB === 'ralo') s += part('M-98,-96 C-104,-150 -92,-176 -70,-168 C-40,-150 40,-150 70,-168 C92,-176 104,-150 98,-96 C90,-54 60,-36 40,-38 C20,-30 -20,-30 -40,-38 C-60,-36 -90,-54 -98,-96 Z', C.hair, Lc, H, 12, ln('M-70,-140 C-66,-110 -60,-80 -50,-60 M-30,-134 V-54 M10,-134 V-52 M48,-138 C48,-100 44,-76 36,-58', C.hair[1], 4));
      else if (HB === 'crespo') s += part(CRESPO, C.hair, Lc, H, 14, det ? cachos + ln('M-40,-170 q12,-10 18,4 q-8,10 -14,2 M20,-150 q12,-10 18,4 M-20,-100 q12,-10 18,4 M40,-96 q12,-10 18,4', C.hairHi, 4, 'opacity=".8"') : '') + ln('M-118,-176 Q0,-140 118,-176', INK, 26) + ln('M-118,-176 Q0,-140 118,-176', C.band, 17);
      else {
        const nape = 'M-60,-60 V-30 M-36,-54 V-24 M-12,-52 V-22 M12,-52 V-22 M36,-54 V-24 M60,-60 V-30 M-50,-220 C-70,-180 -72,-130 -66,-90 M0,-236 C-6,-180 -4,-130 0,-80 M50,-220 C70,-180 72,-130 66,-90';
        s += part(HB === 'long' ? HAIR_LONG_BACK : HB === 'bob' ? HAIR_BOB : HAIR_BACKHEAD, C.hair, Lc, H, 14, det ? ln(nape, C.hairHi || C.hair[1], 4, 'opacity=".7"') : '');
        if (HB === 'bun') s += part(ellipse(0, -236, 50, 44), C.hair, Lc, H, 12, det ? ln('M-30,-250 C-10,-270 24,-262 30,-240 C30,-216 -10,-214 -14,-236', C.hairHi, 4) : '');
        if (HB === 'pony') s += part('M-26,-170 C-50,-110 -46,-40 -10,24 C30,-30 50,-110 26,-170 Z', C.hair, Lc, H, 12, det ? ln('M-10,-150 C-20,-100 -16,-40 -8,0 M12,-150 C18,-100 14,-50 2,-6', C.hairHi, 4) : '') + sh(ellipse(0, -172, 26, 12), C.band, 5);
        if (HB === 'braid') s += braid(C, Lc, H, 0, -60, 0);
        if (HB === 'cap') s += part(CAPBACK, capC, Lc, H, 14, det ? ln('M2,-250 V-160 M-60,-228 C-76,-196 -80,-160 -78,-134 M64,-228 C78,-196 84,-160 82,-134', capC[1], 4) : '') + `<path d="M-34,-128 A34,30 0 0 1 38,-128 Z" fill="${C.hair[0]}" stroke="${INK}" stroke-width="5"/>`;
        if (HB === 'touca') s += part(TOUCA, capC, Lc, H, 14, frisos) + part(TOUCA_BARRA, [capC[1], capC[1]], Lc, H, 4, frisosB);
        if (HB === 'hardhat' || HB === 'fedora' || HB === 'chef' || HB === 'helmet') s += part({ hardhat: HARDHAT, fedora: FEDORA, chef: CHEF, helmet: HELMET }[HB], capC, Lc, H, 14, HB === 'fedora' ? ln('M-90,-190 H94', INK, 20) : '');
      }
      if (C.headphones) s += `<path d="M-104,-110 C-110,-250 110,-250 104,-110" stroke="${INK}" stroke-width="22" fill="none"/><path d="M-104,-110 C-110,-250 110,-250 104,-110" stroke="#24242e" stroke-width="13" fill="none"/><rect x="-124" y="-150" width="28" height="70" rx="12" fill="#39ff9c" stroke="${INK}" stroke-width="6"/><rect x="96" y="-150" width="28" height="70" rx="12" fill="#39ff9c" stroke="${INK}" stroke-width="6"/>`;
    } else {
      let hx = '';
      if (det) {
        if (HB === 'ralo') hx += ln('M-50,-206 Q-34,-222 -12,-226', '#fff', 7, 'opacity=".28"') + ln('M-70,-196 C-50,-226 -6,-238 40,-222 M-74,-184 C-50,-212 0,-226 56,-206 M-70,-204 C-40,-236 10,-240 30,-232', C.hair[0], 5) + ln('M-66,-190 C-46,-216 -4,-230 44,-214', C.hair[1], 3);
        else if (HB === 'bald') hx += `<path d="M-100,-150 C-90,-170 -84,-160 -80,-130 C-80,-116 -90,-108 -100,-110 Z M102,-150 C92,-170 86,-160 82,-130 C82,-116 92,-108 102,-110 Z" fill="${C.hair[0]}" opacity=".45"/>` + ln('M-50,-206 Q-34,-222 -12,-226', '#fff', 7, 'opacity=".28"');
        else if (HB !== 'cap') hx += `<path d="M-110,-250 H110 V-150 C88,-172 60,-190 20,-192 C-30,-190 -80,-170 -110,-132 Z" fill="${C.skin[1]}" opacity=".55"/>`; // sombra da franja na testa
        else hx += `<path d="M-110,-250 H110 V${-128 - (C.capUp || 0)} C40,${-142 - (C.capUp || 0)} -40,${-142 - (C.capUp || 0)} -110,${-130 - (C.capUp || 0)} Z" fill="${C.skin[1]}" opacity=".8"/>`;
      }
      if (C.stubble) hx += `<path d="M-88,-96 C-86,-30 -50,0 2,0 C54,0 90,-30 92,-96 C80,-70 60,-66 44,-70 C24,-78 -20,-78 -40,-70 C-58,-66 -76,-70 -88,-96 Z" fill="${C.hair[0]}" opacity="${C.zombie ? .22 : .26}"/>` + (det ? ln([...Array(90)].map((_, i) => { const a = i * 2.399, r = Math.sqrt((i + .5) / 90), x = Math.cos(a) * r * 74, y = -41 + Math.sin(a) * r * 33; return Math.abs(x) < 32 && y > -60 && y < -34 ? '' : `M${x.toFixed(1)},${y.toFixed(1)} l${(x * .02).toFixed(1)},2.5`; }).join(' '), C.hair[1], 2.4, 'opacity=".5"') : '');
      s += part(HEAD, C.skin, Lc, H, 26, hx);
      s += face(C, f, Lc, t, det);
      const cu = C.capUp || 0;
      if (HB === 'cap') s += `<g transform="translate(0,${-cu})">${part(CAP, capC, Lc, H, 14, det ? ln('M2,-250 V-166 M-58,-228 C-72,-206 -76,-184 -74,-160 M62,-228 C76,-206 80,-184 78,-160', capC[1], 3.5) + ln('M-84,-164 C-40,-178 40,-178 88,-164', capC[1], 3, 'stroke-dasharray="7 5"') + ln('M-88,-139 C-40,-154 40,-154 122,-138', capC[1], 3, 'stroke-dasharray="7 5"') : '')}${det ? `<ellipse cx="2" cy="-251" rx="9" ry="5" fill="${capC[1]}" stroke="${INK}" stroke-width="4"/>` : ''}${det && C.capLogo && (!C.zombie || C.keep) ? (C.capLogo === 'gota' ? sh('M2,-226 C12,-212 17,-206 17,-198 A15,15 0 0 1 -13,-198 C-13,-206 -8,-212 2,-226 Z', '#c8322a', 4) : sh(ellipse(2, -204, 22, 17), '#fff3e0', 4) + `<path d="M-8,-200 L6,-216 L3,-206 L12,-206 L-2,-192 L1,-201 Z" fill="${capC[1]}"/>`) : ''}</g>`;
      else if (HB === 'hardhat') s += part(HARDHAT, capC, Lc, H, 14, ln('M-22,-272 C-30,-236 -30,-200 -28,-178 M26,-272 C34,-236 34,-200 32,-178', capC[1], 5) + ln('M-60,-210 l16,-8 M56,-226 l10,12', capC[1], 3));
      else if (HB === 'fedora') s += `<path d="M-96,-130 C-98,-160 -90,-170 -80,-168 L-78,-130 Z M98,-130 C100,-160 92,-170 82,-168 L80,-130 Z" fill="${C.hair[0]}" stroke="${INK}" stroke-width="4"/>` + part(FEDORA, capC, Lc, H, 14, ln('M-96,-190 C-40,-204 40,-204 100,-190', '#2a1c12', 22) + ln('M0,-268 Q2,-240 0,-222', capC[1], 5));
      else if (HB === 'chef') s += part(CHEF, capC, Lc, H, 14, ln('M-50,-300 C-54,-270 -50,-250 -46,-236 M0,-316 V-240 M54,-300 C58,-270 52,-250 48,-236', capC[1], 5) + ln('M-92,-222 C-40,-238 40,-238 96,-222', capC[1], 5));
      else if (HB === 'ralo') s += part(RALO, C.hair, Lc, H, 8, det ? ln('M-99,-120 C-104,-150 -98,-178 -84,-194 M-91,-116 C-93,-144 -90,-166 -81,-182 M99,-120 C104,-150 98,-178 84,-194 M91,-116 C93,-144 90,-166 81,-182', C.hairHi, 3) : '');
      else if (HB === 'crespo') s += part(CRESPO_TOPO, C.hair, Lc, H, 12, det ? cachos + ln('M-66,-218 q12,-12 20,2 M-20,-224 q12,-12 20,2 M28,-222 q12,-12 20,2', C.hairHi, 4, 'opacity=".8"') : '') + part('M-104,-172 C-70,-222 70,-222 106,-172 L102,-146 C66,-190 -66,-190 -100,-146 Z', [C.band, '#b0761a'], Lc, H, 8, det ? ln('M-70,-184 h0 M-36,-196 h0 M0,-200 h0 M36,-196 h0 M70,-184 h0', '#fff3d0', 8) : '') + sh('M88,-176 l34,-20 l4,22 Z M90,-168 l26,14 l-14,16 Z', C.band, 4.5);
      else if (HB === 'touca') s += part('M-94,-152 C-94,-128 -88,-116 -82,-128 L-74,-146 L-56,-142 L-34,-152 L40,-152 L94,-152 Q98,-128 90,-116 L80,-150 Z', C.hair, Lc, H, 4) + part(TOUCA, capC, Lc, H, 14, det ? frisos : '') + part(TOUCA_BARRA, [capC[1], capC[1]], Lc, H, 4, det ? frisosB : '');
      else if (HB !== 'bald') s += part(HB === 'helmet' ? HELMET : HB === 'short' ? HAIR_SHORT : HB === 'bun' ? HAIR_BUN : HB === 'long' || HB === 'bob' || HB === 'pony' || HB === 'braid' ? HAIR_LONG_FRONT : HAIR_MESSY, C.hair, Lc, H, 14, hl(STRANDS[HB] || ''));
      if (HB === 'pony') s += sh('M-100,-158 C-70,-222 70,-222 102,-158 L98,-140 C66,-200 -66,-200 -96,-140 Z', C.band, 5);
      if (det && HB === 'short') s += ln('M-92,-128 L-88,-98 M94,-128 L90,-98', C.hair[0], 10);
      if (det && HB === 'bun') s += ln('M-94,-130 C-102,-112 -92,-96 -98,-80 M96,-132 C102,-116 96,-104 100,-92', C.hair[0], 5) + ln('M-46,-246 C-20,-238 20,-238 46,-246', '#7d1a22', 7) + ln('M26,-268 L72,-288', INK, 11) + ln('M26,-268 L72,-288', '#c9a84a', 5) + `<circle cx="74" cy="-289" r="8" fill="#c0303a" stroke="${INK}" stroke-width="4"/>`;
      if (HB === 'braid') s += braid(C, Lc, H, 88, -84, -8);
      if (C.glasses) s += `<g fill="none" stroke="${INK}" stroke-width="7"><circle cx="-38" cy="-122" r="31"/><circle cx="38" cy="-122" r="31"/><path d="M-8,-124 Q0,-130 8,-124 M-68,-126 L-96,-132 M68,-126 L96,-132"/></g><circle cx="-38" cy="-122" r="29" fill="#cfe6ff" opacity=".12"/><circle cx="38" cy="-122" r="29" fill="#cfe6ff" opacity=".12"/>` + (det ? `<g fill="none" stroke="#b98a3a" stroke-width="2.5"><circle cx="-38" cy="-122" r="31"/><circle cx="38" cy="-122" r="31"/></g>` + ln('M-56,-134 L-44,-146 M20,-134 L32,-146', '#fff', 5, 'opacity=".6"') + ln('M-96,-130 C-116,-80 -104,-14 -36,8 M96,-130 C116,-80 104,-14 36,8', '#c9a84a', 4, 'stroke-dasharray="1 7"') : '');
      if (C.headphones) s += `<path d="M-104,-110 C-110,-250 110,-250 104,-110" stroke="${INK}" stroke-width="22" fill="none"/><path d="M-104,-110 C-110,-250 110,-250 104,-110" stroke="#24242e" stroke-width="13" fill="none"/>` + (det ? ln('M-84,-186 C-50,-226 50,-226 84,-186', '#4a4a5a', 3) : '') + `<rect x="-124" y="-150" width="34" height="70" rx="14" fill="#39ff9c" stroke="${INK}" stroke-width="6"/><rect x="90" y="-150" width="34" height="70" rx="14" fill="#39ff9c" stroke="${INK}" stroke-width="6"/>` + (det ? `<path d="M-114,-92 V-138 M106,-92 V-138" stroke="#0e8a50" stroke-width="5" stroke-linecap="round"/><path d="M112,-140 V-100" stroke="#c8ffe4" stroke-width="4" stroke-linecap="round"/>` : '');
      s += fluids(C, f, t);
    }
    s += `</g></g>`;
    if (back && pack) s += C.outfit === 'entregador' ? part('M-130,-320 H130 Q140,-320 140,-310 V-30 Q140,-20 130,-20 H-130 Q-140,-20 -140,-30 V-310 Q-140,-320 -130,-320 Z', C.pack, Lc, T, 16, ln('M-140,-250 H140', INK, 5) + refl('M-140,-80 H140') + ln('M-128,-308 H128', C.pack[1], 3, 'stroke-dasharray="8 6"'))
      : part('M-84,-270 C-84,-310 84,-310 84,-270 L92,-50 Q90,-20 60,-20 H-60 Q-90,-20 -92,-50 Z', C.pack, Lc, T, 16, ln('M-80,-200 Q0,-180 80,-200', C.pack[1], 5) + sh('M-54,-130 H54 V-46 Q0,-34 -54,-46 Z', C.pack[1], 5));
    if (o.held && !back) s += `<g transform="translate(0,-158)">${o.held}</g>`;
    if (!(back && (front || pack))) s += armOf('R') + (front ? armOf('L') : '');
    s += `</g>${o.frio > 0 ? vapor(t, o.frio, 'p' + (UID++)) : ''}</g>`;
    return s;
  }
  // saia comprida: cintura presa no tronco, barra na canela seguindo as duas pernas
  function saia(C, P, T, B, thK, Lc) {
    const rad = Math.PI / 180, q = ['L', 'R'].map(k => { const sx = k === 'L' ? -1 : 1, a = (T + P['th' + k]) * rad, b = a + P['sh' + k] * rad, LT = 205 * thK * (P['tk' + k] ?? 1); return [sx * 42 * B - Math.sin(a) * LT - Math.sin(b) * 84, Math.cos(a) * LT + Math.cos(b) * 84]; });
    const xa = Math.min(q[0][0], q[1][0]) - 58, xb = Math.max(q[0][0], q[1][0]) + 58, ya = q[0][0] < q[1][0] ? q[0][1] : q[1][1], yb = q[0][0] < q[1][0] ? q[1][1] : q[0][1], xm = (xa + xb) / 2, ym = Math.max(ya, yb) + 20, w = 80 * B, at = k => xa + (xb - xa) * k;
    return part(`M${-w},-30 H${w} C${w + 16},${yb * .35} ${xb - 8},${yb * .7} ${xb},${yb} Q${xm},${ym + 12} ${xa},${ya} C${xa + 8},${ya * .7} ${-w - 16},${ya * .35} ${-w},-30 Z`, C.skirt, Lc, 0, 14,
      ln(`M${-w * .5},10 Q${-w * .62},${ya * .5} ${at(.2)},${ya + 6} M${-w * .1},20 Q${(xm - w * .1) / 2 - 6},${ym * .5} ${at(.43)},${ym + 4} M${w * .35},14 Q${w * .5},${yb * .5} ${at(.68)},${ym} M${w * .72},30 Q${w * .9},${yb * .6} ${at(.87)},${yb + 4}`, C.skirt[1], 5)
      + ln(`M${xa - 4},${ya - 20} Q${xm},${ym - 8} ${xb + 4},${yb - 20}`, C.skirt[2], 5, 'stroke-dasharray="4 12"') + ln(`M${xa - 4},${ya - 34} Q${xm},${ym - 22} ${xb + 4},${yb - 34}`, C.skirt[2], 2.5, 'opacity=".5"'));
  }
  // vapor frio saindo dos ombros e das pernas (o.frio 0..1), sem blur
  function vapor(t, k, id) {
    let s = `<radialGradient id="${id}"><stop offset="0" stop-color="#dcefff" stop-opacity=".7"/><stop offset=".5" stop-color="#cfe6ff" stop-opacity=".3"/><stop offset="1" stop-color="#cfe6ff" stop-opacity="0"/></radialGradient>`;
    for (let i = 0; i < 9; i++) { const q = (t * .17 + i * .381) % 1, low = i % 3 === 0, x = Math.sin(i * 2.4) * (low ? 130 : 105) + Math.sin(t * .7 + i * 1.7) * 14, y = (low ? 400 : -230 + (i % 2) * 150) - q * (low ? 70 : 170);
      s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(low ? 90 : 40) + q * 50}" ry="${(low ? 26 : 34) + q * 22}" fill="url(#${id})" opacity="${(k * Math.sin(q * Math.PI) * .8).toFixed(3)}"/>`; }
    return s;
  }
  function braid(C, Lc, H, x, y, rot) {
    let s = `<g transform="translate(${x},${y}) rotate(${rot})">`;
    for (let i = 0; i < 5; i++) s += part(ellipse(i % 2 ? 5 : -5, i * 24, 20 - i * 1.5, 17), C.hair, Lc, H, 6, ln(`M-10,${i * 24 - 4} Q0,${i * 24 + 6} 10,${i * 24 - 4}`, C.hairHi, 3));
    return s + part('M-8,116 C-16,140 -8,154 0,160 C8,154 16,140 8,116 Z', C.hair, Lc, H, 4) + sh('M-12,108 H12 V122 H-12 Z', C.tie || '#ff5a7a', 4) + '</g>';
  }

  window.RIG = { draw, POSES, mix, ease, CAST, INK, part, arm };
})();
