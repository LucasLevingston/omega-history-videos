// EP. 04 — afeto: celular, mapa e giz. As lágrimas do Kauã e o quarto da Júlia só respiram (dissolve, nada por cima). Silêncio antes da luz da reserva.
function motion() { return {
  trans: {
    celular: { tipo: 'tela_celular', modo: 'entra', d: 0.6, tela: [268, 300, 544, 960], giro: -3, eixo: [540, 1100] },
    kaua: { tipo: 'dissolve', d: 0.5 },
    apagao: { tipo: 'luz_falha', d: 0.45 },
    bento: { tipo: 'dobra_mapa', d: 0.6 },
    foto: { tipo: 'dissolve', d: 0.5 },
    mapa: { tipo: 'dobra_mapa', d: 0.6 },
    quarto: { tipo: 'dissolve', d: 0.6 },
    nina: { tipo: 'dissolve', d: 0.55 },
    plano: { tipo: 'giz', d: 0.55 },
    grupo: { tipo: 'giz', apaga: true, d: 0.55 },
    painel: { tipo: 'dissolve', d: 0.45 },
    pergunta: { tipo: 'luz_falha', d: 0.36 },
  },
  rotulos: { retro: [{ t: 0.5 }], bento: [{ t: A.abriu + 0.12 }], mapa: [{ conta: { de: 0, d: 0.75 } }] },
  cues: [
    { t: 0, tipo: 'abre' },
    { t: A.vibrou - 0.1, tipo: 'ondas', w: [512, 760], r0: 330, r1: 430, abre: 20, d: 0.75, som: '@vibracao_celular' },
    { t: A.cento, tipo: 'anel', w: [672, 333], rx: 92, ry: 44, giro: -3, d: 1.1 },
    { t: A.importava, tipo: 'traco', w: [120, 938], w2: [240, 926], d: 0.95 },
    { t: A.caixa, tipo: 'chave' },
    { t: Wt('longe'), tipo: 'chave', tom: -2 },
    { t: A.primeira, tipo: 'chave', tom: 3 },
    { t: A.acendeu, tipo: 'tremor', f: 9, som: '@grave' },
    { t: A.acendeu, tipo: 'pulso', w: [826, 830], r: 88, n: 3, d: 1.0, som: '@alerta_combustivel' },
  ],
}; }
