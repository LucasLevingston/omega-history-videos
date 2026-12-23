// EP. 14 — a porta de aço enrola, o papel vermelho passa na frente, a fresta abre a câmara e o facho revela.
// Cortes simples: porta subindo (a cena já mexe), relógio, corredor, última viagem, piscada (seco) e pergunta. Nada no silêncio.
function motion() { return {
  trans: {
    porta: { tipo: 'dissolve', d: 0.45 },
    papel: { tipo: 'enrolar', d: 0.6, op: { d: 0.27 } },
    fresta: { tipo: 'papel_vermelho', d: 0.55 },
    camara: { tipo: 'fresta', d: 0.55, y: 800 },
    gelo: { tipo: 'facho', d: 0.5, lado: 1 },
    turno: { tipo: 'dissolve', d: 0.45 },
    caixas: { tipo: 'enrolar', d: 0.6, op: { d: 0.27 } },
    corredor: { tipo: 'dissolve', d: 0.45 },
    viagem: { tipo: 'dissolve', d: 0.55 },
    rosto: { tipo: 'facho', d: 0.5, modo: 'cheio', w: [514, 859] },   // o cone sai da lanterna da Nina
    piscou: { tipo: 'corte', d: 0 },
    pergunta: { tipo: 'dissolve', d: 0.5 },
  },
  rotulos: { porta: [{ fora: true }] },   // a placa FRIGORÍFICO já está na cena
  cues: [
    { t: 0, tipo: 'abre' },
    { t: A.porta, tipo: 'poeira', w: [540, 1392], r: 330, n: 14, som: '@porta_aco' },
    { t: A.lanternas, tipo: 'chave' },
    { t: A.gelo, tipo: 'chave', tom: -2 },
    { t: A.turno, tipo: 'anel', w: [540, 506], rx: 180, ry: 100, d: 1.0, som: '@tique' },
    { t: A.corpos, tipo: 'chave' },
    { t: A.respirar, tipo: 'chave', tom: -3, som: '@respiracao' },
    { t: A.caixa, tipo: 'chave', tom: 2 },
  ],
}; }
