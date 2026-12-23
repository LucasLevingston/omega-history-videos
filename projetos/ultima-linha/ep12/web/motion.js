// EP. 12 — a garagem faz as trocas: a espuma da lavagem cobre a tela, o diesel sobe do tanque, a máscara de solda desce e clareia na faísca,
// o trilho vira estrada, o cadeado abre a noite e a porta da oficina engole o quadro. A conversa no pátio e a pergunta respiram no dissolve.
function motion() { return {
  trans: {
    frota: { tipo: 'bolhas', d: 0.6 },
    tiao: { tipo: 'bolhas', modo: 'diesel', d: 0.5, som: 'diesel' },
    solda: { tipo: 'mascara_solda', d: 0.55 },
    trilho: { tipo: 'dissolve', d: 0.3, som: null },
    caminho: { tipo: 'estrada', d: 0.55 },
    pede: { tipo: 'dissolve', d: 0.4, som: null },
    valter: { tipo: 'dissolve', d: 0.4, som: null },
    nenhum: { tipo: 'dissolve', d: 0.4, som: null },
    chamou: { tipo: 'atraves', d: 0.55, w: [600, 1012] },        // entra pelo cadeado e sai na noite
    revela: { tipo: 'atraves', d: 0.34, w: [-20, 940] },         // porta do galpão; acaba antes do silêncio
    pergunta: { tipo: 'dissolve', d: 0.45, som: null },
  },
  rotulos: {
    frota: [{ conta: { de: 0, d: 0.7 }, som: '@contagem' }],
    caminho: [{ conta: { de: 0, d: 0.5 }, som: 'letras_contagem' }],
    pede: [{}, { conta: { de: 0, d: 0.5 }, som: 'letras_contagem' }],
  },
  cues: [
    { t: 0, tipo: 'abre' },
    { t: A.fila, tipo: 'chave' },
    { t: A.garagem, tipo: 'chave', tom: -2 },
    { t: A.doze, tipo: 'chave', som: '@sub_impacto' },
    { t: A.diesel, tipo: 'chave', tom: 2 },
    { t: A.mecanico, tipo: 'chave' },
    { t: A.janelas, tipo: 'chave', tom: -2 },
    { t: A.trem + 0.05, tipo: 'tremor', f: 10, som: '@batida_aco' },          // o trilho assenta no para-choque
    { t: A.caminho, tipo: 'chave', som: '@caneta' },
    { t: A.pediu, tipo: 'chave' },
    { t: A.filha, tipo: 'cintilo', w: [622, 896], r: 56, som: '@cintilar' },   // canto da foto, fora do rosto
    { t: A.respondeu, tipo: 'chave', tom: -3 },
    { t: A.patrimonio, tipo: 'soco', f: 0.035, som: '@sub_impacto' },
    { t: A.vivo, tipo: 'chave' },
    { t: A.nenhum + 0.34, tipo: 'anel', w: [600, 1018], rx: 66, ry: 74, d: 0.7, som: '@chaveiro' },   // cadeado fecha
    { t: A.patio + 0.1, tipo: 'tremor', f: 8, som: '@batida_aco' },
    { t: A.janelas2, tipo: 'chave' },
    { t: A.escondido, tipo: 'chave', tom: -3 },
  ],
}; }
