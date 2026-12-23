// EP. 03 — triste e tenso: a lanterna do Osvaldo revela, a porta do ônibus corta, a luz falha. Silêncios (tosse → levanta; antes da pergunta): nada se mexe.
function motion() { return {
  trans: {
    braco: { tipo: 'facho', d: 0.55 },
    marta: { tipo: 'dissolve', d: 0.45 },
    marca: { tipo: 'facho', d: 0.45, lado: -1 },
    catraca: { tipo: 'porta', d: 0.6 },
    fundo: { tipo: 'dissolve', d: 0.5 },
    tosse: { tipo: 'dissolve', d: 0.5 },
    shopping: { tipo: 'facho', d: 0.6 },                        // a lanterna abre a lembrança
    bolsa: { tipo: 'luz_falha', d: 0.45 },                       // e a lembrança apaga
    bento: { tipo: 'chicote', d: 0.36, dir: 'd' },
    painel: { tipo: 'chicote', d: 0.34, dir: 'c' },              // dos olhos dele pro botão
    curva: { tipo: 'porta', d: 0.6 },
    pergunta: { tipo: 'dissolve', d: 0.45 },
  },
  rotulos: { fundo: [{ conta: { de: 1, d: 0.6 } }] },
  cues: [
    { t: 0, tipo: 'abre', facho: true },
    { t: A.marca + 0.4, tipo: 'anel', w: [602, 800], rx: 136, ry: 106, giro: -18, d: 1.5 },
    { t: A.trancado, tipo: 'chave' },
    { t: A.levantou - 0.05, tipo: 'tremor', f: 13, som: '@grave' },
    { t: A.lanterna - 0.05, tipo: 'flash', op: 0.4, d: 0.22, som: '@clique_lanterna' },
    { t: A.ida, tipo: 'chave', som: 'tique', pan: 0.6 },
    { t: A.volta, tipo: 'chave', som: 'tique', pan: -0.6, tom: -3 },
    { t: A.faca + 0.05, tipo: 'cintilo', w: [735, 762], r: 80 },
    { t: A.porta, tipo: 'pulso', w: [872, 1158], r: 105, som: '@botao' },
  ],
}; }
