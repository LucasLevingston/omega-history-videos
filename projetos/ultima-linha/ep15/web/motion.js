// EP. 15 — a piscada abre e fecha o episódio, a gaveta vira transição, o rádio troca de sintonia, o farol do caminhão lava a tela. Nada no silêncio antes do Válter na porta.
function motion() { return {
  trans: {
    carga: { tipo: 'piscada', d: 0.45 },
    escritorio: { tipo: 'dissolve', d: 0.5 },
    gaveta: { tipo: 'gaveta', d: 0.55 },
    frequencia: { tipo: 'sintonia', d: 0.45 },
    lado: { tipo: 'sintonia', d: 0.4 },
    util: { tipo: 'dissolve', d: 0.45 },
    nomes: { tipo: 'dissolve', d: 0.4 },
    fora: { tipo: 'dissolve', d: 0.55 },
    caminhao: { tipo: 'facho', modo: 'cheio', d: 0.55, w: [850, 1215] },   // farol
    porta: { tipo: 'corte', d: 0 },
    pergunta: { tipo: 'piscada', d: 0.5 },
  },
  cues: [
    { t: 0, tipo: 'abre' },
    { t: A.piscou, tipo: 'chave' },
    { t: A.caixas, tipo: 'chave', tom: -2 },
    { t: A.celular + 0.1, tipo: 'pulso', w: [570, 1010], r: 90, d: 0.8, som: '@clique_lanterna' },
    { t: A.valter - 0.15, tipo: 'cintilo', w: [662, 590], r: 70, som: 'mola' },
    { t: A.voz, tipo: 'chave', tom: 2 },
    { t: A.represa, tipo: 'chave' },
    { t: A.lista, tipo: 'chave', som: '@papel' },
    { t: A.util, tipo: 'chave', tom: -2 },
    { t: A.valter2, tipo: 'soco', f: 0.04, som: '@sub_impacto' },
    { t: A.zelia, tipo: 'chave', ganho: 0.5 },
    { t: A.bento, tipo: 'chave', ganho: 0.5, tom: -2 },
    { t: A.nina, tipo: 'chave', ganho: 0.5, tom: -4 },
    { t: Wt('lista', 1, A.mostraria), tipo: 'chave' },
  ],
}; }
