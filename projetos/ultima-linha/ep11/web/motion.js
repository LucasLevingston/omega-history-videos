// EP. 11 "Três riscos" — a escova gira e lava (lembrança e crachá), os três riscos retos rasgam o quadro, o visor do relógio engole a tela e a porta do ônibus abre e fecha.
// Tudo preso a palavras (A.*). Consulta, explicação, alívio e o silêncio respiram.
function motion() {
  // ponto da tela no instante t → mundo do plano (para o efeito seguir a câmera)
  const W2 = (id, t, x, y) => { const c = SHOTS.find(s => s.id === id).cam(t); return [c.x + (x - 540) / c.z, c.y + (y - 960) / c.z]; };
  const visor = W2('relogio', A.hora, 300, 880);
  return {
    trans: {
      escova: { tipo: 'escova', d: 0.55, dir: 'e' },               // cerdas girando
      vigia: { tipo: 'riscos', d: 0.5 },
      olhos: { tipo: 'dissolve', d: 0.25, som: 'letras' },          // as quatro faixas de olhos entram em cascata
      consulta: { tipo: 'dissolve', d: 0.5 },
      explica: { tipo: 'dissolve', d: 0.45 },
      reto: { tipo: 'riscos', d: 0.5 },
      relogio: { tipo: 'dissolve', d: 0.45 },
      fome: { tipo: 'atraves', d: 0.5, w: visor },                  // entra pelo visor do relógio
      alivio: { tipo: 'dissolve', d: 0.45 },
      portas: { tipo: 'porta', d: 0.55 },
      crachas: { tipo: 'dissolve', d: 0.45 },
      bento: { tipo: 'escova', d: 0.55, dir: 'd' },                 // a escova volta: a função dele é lavar
      pergunta: { tipo: 'porta', d: 0.55 },
    },
    rotulos: { vigia: [{ conta: { de: 0, d: 0.55 }, som: 'letras_contagem' }], reto: [{ t: A.corte + 0.45 }] },
    cues: [
      { t: 0, tipo: 'abre' },
      { t: A.jurou + 0.12, tipo: 'anel', w: W2('jurou', A.jurou + 0.4, 748, 722), rx: 36, ry: 40, d: 0.9 },   // mão levantada
      { t: A.arranhado, tipo: 'chave' },
      { t: A.ninguem, tipo: 'chave', tom: -2 },
      { t: A.temperatura, tipo: 'chave', som: '@bipe' },
      { t: A.batimentos, tipo: 'pulso', w: W2('consulta', A.batimentos + 0.3, 790, 372), r: 55, d: 0.8, som: '@coracao' },
      { t: A.batimentos, tipo: 'chave', tom: 2 },
      { t: A.mordida, tipo: 'chave', som: '@papel' },
      { t: A.dente, tipo: 'traco', w: W2('explica', A.dente + 0.4, 690, 1140), w2: W2('explica', A.dente + 0.4, 870, 1148), d: 0.75 },   // "em arco"
      { t: A.corte, tipo: 'soco', f: 0.035, som: '@tique' },
      { t: A.plastico, tipo: 'chave' },
      { t: A.passou, tipo: 'pulso', w: visor, r: 62, d: 0.8, som: '@relogio' },
      { t: A.hora, tipo: 'anel', w: visor, rx: 70, ry: 32, d: 0.9 },
      { t: A.fome, tipo: 'chave', tom: -2 },
      { t: A.bateria, tipo: 'chave', som: '@bipe' },
      { t: A.soltou, tipo: 'chave', tom: -3, som: '@sopro' },
      { t: A.abriu, tipo: 'lacre', w: W2('portas', A.abriu + 0.15, 135, 862) },
      { t: A.abriu + 0.42, tipo: 'lacre', w: W2('portas', A.abriu + 0.55, 735, 862), seed: 7, som: '@chaveiro' },
      // cada crachá pousa na mesa
      ...[[A.cracha + 0.1, 305, 545], [A.cracha + 0.65, 295, 825], [A.cracha + 1.2, 780, 840], [A.funcao + 1.15, 540, 1100]].map(([t, x, y], i) => ({ t, tipo: 'poeira', w: [x, y], r: 190, n: 10, d: 0.55, cor: '#e8d2b0', seed: 40 + i, som: 'inventario', ganho: 0.5, tom: (i % 3) - 1 })),
      { t: A.lavar, tipo: 'impacto', f: 0.05, som: '@grave' },        // o crachá virado: "lavar ônibus"
    ],
  };
}
