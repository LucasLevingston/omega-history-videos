// EP. 18 — despedida contida: rádio sintoniza, porta do 1988 fecha, farol lava a tela, portão corre; o resto é dissolve. Tudo preso a palavras.
function motion() { return {
  trans: {
    costura: { tipo: 'dissolve', d: 0.45 },
    faca: { tipo: 'dissolve', d: 0.45 },
    radio: { tipo: 'sintonia', d: 0.5 },
    sobe: { tipo: 'porta', d: 0.6 },
    tranca: { tipo: 'corte', d: 0 },
    liga: { tipo: 'dissolve', d: 0.6 },
    quem: { tipo: 'facho', modo: 'cheio', d: 0.55, w: [330, 1225] },   // o farol do 1040
    portao: { tipo: 'portao', d: 0.55, som: '@portao_corre' },
    valter: { tipo: 'dissolve', d: 0.45 },
    retrovisor: { tipo: 'dissolve', d: 0.55 },
    xale: { tipo: 'dissolve', d: 0.5 },
    pergunta: { tipo: 'dissolve', d: 0.6 },
  },
  cues: [
    { t: 0, tipo: 'abre' },
    { t: A.quarenta - 0.1, tipo: 'anel', w: [810, 640], rx: 172, ry: 172, d: 0.9, som: '@tique' },          // relógio
    { t: A.costurou, tipo: 'chave', som: '@papel' },                                                        // linha
    { t: A.faca, tipo: 'chave', som: '@chaveiro' },                                                          // faca
    { t: A.radio, tipo: 'chave', som: '@sintonia' },
    { t: A.porta - 0.08, tipo: 'anel', w: [830, 1098], rx: 46, ry: 46, d: 0.8, som: '@clique_lanterna' },    // cadeado
    { t: A.ligou, tipo: 'flash', op: 0.14, d: 0.22, som: '@motor_acelera' },                                  // faróis
    { t: A.retrovisor, tipo: 'chave', ganho: 0.6 },
    { t: A.vermelho, tipo: 'chave', ganho: 0.6, tom: -3 },                                                   // xale
  ],
}; }
