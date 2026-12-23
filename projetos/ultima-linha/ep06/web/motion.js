// EP. 06 — frio × calor: a faísca queima a tela, a palma limpa o vidro, a geada fecha o quadro, a tela racha em dois lados. Medo e pergunta ficam limpos.
function motion() { const T = id => SHOTS.find(s => s.id === id).t0; return {
  trans: {
    braco: { tipo: 'brasas', d: 0.5, p: [130, 720] },            // nasce na ponta faiscante do braço
    marta: { tipo: 'dissolve', d: 0.5 },
    pista: { tipo: 'dissolve', d: 0.12 },
    marta2: { tipo: 'dissolve', d: 0.12 },
    perseguicao: { tipo: 'palma', d: 0.6, w: [800, 880] },
    painel: { tipo: 'geada', d: 0.6, s0: 0.93 },
    kaua: { tipo: 'dissolve', d: 0.15 },
    centro: { tipo: 'brasas', d: 0.55 },
    medo: { tipo: 'dissolve', d: 0.4 },
    friocalor: { tipo: 'racha', d: 0.45 },
    nascente: { tipo: 'racha', modo: 'luz', d: 0.6, som: 'varrida' },
    hora: { tipo: 'dissolve', d: 0.45 },
    pergunta: { tipo: 'dissolve', d: 0.15 },
    ameaca: { tipo: 'dissolve', d: 0.2 },
  },
  rotulos: { centro: [{ t: A.centro + 0.3 }] },
  cues: [
    { t: 0, tipo: 'abre' },
    { t: A.tanque - 0.1, tipo: 'pulso', p: [800, 385], r: 165, d: 0.7 },
    { t: A.arrancado, tipo: 'faiscas', w: [728, 872], n: 16, esc: 1.4, som: '@faisca' },
    { t: A.metros, tipo: 'anel', p: [212, 322], rx: 165, ry: 82, giro: -3, cor: '#7fd0ff', d: 0.7, som: 'contagem' },
    { t: A.quase, tipo: 'geada', s: 0.93, cresce: 1.2, d: T('painel') - A.quase, som: '@gelo' },     // cresce das bordas e emenda na transição
    { t: A.parandoEnd - 0.12, tipo: 'anel', p: [212, 322], rx: 165, ry: 82, giro: -3, cor: '#7fd0ff', d: T('painel') - A.parandoEnd + 0.12 },
    { t: A.catorze, tipo: 'chave', som: '@bipe' },             // a moldura azul do 14°C já é da cena
    { t: A.rapido, tipo: 'brasa', d: T('medo') - A.rapido, some: 0.18, som: '@fogo' },                  // o fogo sobe e some no corte para o silêncio
    { t: A.assustou, tipo: 'impacto', f: 0.05, tr: 14, som: '@grave' },
    { t: A.frio, tipo: 'chave' },
    { t: A.frio, tipo: 'geada', lado: 'e', s: 0.98, cresce: 0.6, d: T('nascente') - A.frio, some: 0.2, som: '@gelo' },
    { t: A.calor, tipo: 'chave' },
    { t: A.calor, tipo: 'brasa', lado: 'd', d: T('nascente') - A.calor, some: 0.2, som: '@fogo' },
  ],
}; }
