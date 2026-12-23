// EP. 07 — o lava-jato puxa a troca: espuma, escova azul, luz e sombra da fresta, facho da lanterna. Do arranhão até a lanterna, nada: só a cena.
function motion() { return {
  trans: {
    escovas: { tipo: 'bolhas', d: 0.6 },
    porta: { tipo: 'escova', d: 0.55 },
    marta: { tipo: 'dissolve', d: 0.2 },
    itens: { tipo: 'escova', d: 0.5, dir: 'd' },
    sol: { tipo: 'fresta', d: 0.55, y: 740 },
    passos: { tipo: 'dissolve', d: 0.2, ganho: 0.6 },                          // mesmo enquadramento: só os pés aparecem
    rostos: { tipo: 'fresta', modo: 'pe', d: 0.42, som: 'pe_sombra' },
    viram: { tipo: 'corte', d: 0 }, olhos: { tipo: 'corte', d: 0 }, lanterna: { tipo: 'corte', d: 0 },
    pastel: { tipo: 'facho', modo: 'cheio', w: [735, 1005], d: 0.45, som: '@varrida' },                         // único som do mix.py entre o clique e o cachorro
    pergunta: { tipo: 'dissolve', d: 0.12 },
  },
  rotulos: { porta: [{ t: A.deles - 0.37, sai: A.marta - 0.54 }], itens: [{ conta: { de: 0, d: 0.4 }, som: 'letras' }, { t: A.nove, conta: { de: 0, d: 1.3 }, som: 'letras' }] },
  cues: [
    { t: 0, tipo: 'abre' },
    { t: A.gigantesEnd - 0.55, tipo: 'chave' },
    { t: A.aco + 0.25, tipo: 'poeira', w: [540, 1455], r: 420, n: 12, d: 0.7, som: '@porta_aco' },
    { t: A.faca + 0.3, tipo: 'cintilo', w: [212, 885], r: 60 },
    { t: A.caixa + 0.45, tipo: 'ondas', w: [375, 1070], r0: 150, r1: 260, n: 2, som: 'cintilar', tom: -5, ganho: 0.7 },
    { t: A.rapidoEnd - 0.44, tipo: 'chave' },
    { t: A.caramelo, tipo: 'chave' },
    { t: A.cachorro + 0.3, tipo: 'coracao', w: [745, 985] },
  ],
}; }
