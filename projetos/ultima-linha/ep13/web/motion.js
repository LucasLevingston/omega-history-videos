// EP. 13 — o portão corre (chave, termômetro, frigorífico), a folha do caderno vira, a geada fecha no frio e o mapa dobra para o plano.
// Cortes simples: repetidores, 15°, estátuas, Kauã, pergunta. Nada no silêncio antes de "o Bento ia junto".
function motion() { return {
  trans: {
    chama: { tipo: 'portao', d: 0.6 },
    caderno: { tipo: 'folha', d: 0.55 },
    fora: { tipo: 'dissolve', d: 0.45 },
    termo: { tipo: 'portao', d: 0.6 },
    quinze: { tipo: 'dissolve', d: 0.5 },
    dez: { tipo: 'geada', d: 0.55 },
    oito: { tipo: 'dissolve', d: 0.45 },
    kaua: { tipo: 'dissolve', d: 0.6 },
    frigo: { tipo: 'portao', d: 0.6 },
    camara: { tipo: 'geada', d: 0.55 },
    plano: { tipo: 'dobra_mapa', d: 0.6 },
    valter: { tipo: 'folha', d: 0.45 },
    pergunta: { tipo: 'dissolve', d: 0.5 },
  },
  rotulos: {
    dez: [{ t: A.dez + 0.3, conta: { de: 15, d: 0.45 } }],
    oito: [{ conta: { de: 10, d: 0.45 } }],
    kaua: [{ som: '@pop' }],
  },
  cues: [
    { t: 0, tipo: 'abre' },
    { t: A.mil, tipo: 'chave' },
    { t: A.temperatura, tipo: 'chave', tom: -2 },
    { t: A.velocidade, tipo: 'chave', tom: 2, som: '@caneta' },
    { t: A.geladeira + 0.35, tipo: 'anel', w: [540, 660], rx: 140, ry: 95, d: 1.0 },
    { t: A.pe, tipo: 'poeira', w: [482, 1500], r: 210, n: 12, som: '@pe_sombra' },
    { t: A.estatuas, tipo: 'chave', som: '@gelo' },
    { t: A.comida, tipo: 'chave' },
    { t: A.junto, tipo: 'chave', tom: -3 },
  ],
}; }
