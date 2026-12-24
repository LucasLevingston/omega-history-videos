// EP. 17 — o farol lava a tela, os para-choques batem (e depois a câmera passa por baixo), a caixa de som e o latido abrem ondas, o xale vermelho atravessa.
// Cortes simples: volume (seco), silêncio, Pastel (seco), a volta e a pergunta. Nada no silêncio antes do gancho.
function motion() { return {
  trans: {
    muro: { tipo: 'facho', modo: 'cheio', d: 0.55, w: [352, 1340] },     // farol do 1040
    telhado: { tipo: 'parachoque', d: 0.55 },
    musica: { tipo: 'corte', d: 0 },
    horda: { tipo: 'onda_som', d: 0.55, w: [686, 394] },                  // sai da caixa de som
    silencio: { tipo: 'dissolve', d: 0.6 },
    pastel: { tipo: 'corte', d: 0 },
    zelia: { tipo: 'onda_som', d: 0.5, w: [665, 765], late: true, cor: '#ffb02e' },   // o latido
    baixo: { tipo: 'parachoque', modo: 'baixo', d: 0.5 },
    voltou: { tipo: 'dissolve', d: 0.45 },
    xale: { tipo: 'xale', d: 0.6 },
    pergunta: { tipo: 'dissolve', d: 0.5, som: '@grave' },
  },
  cues: [
    { t: 0, tipo: 'abre' },
    { t: A.seis, tipo: 'chave', som: '@motor_acelera' },
    { t: A.blindados, tipo: 'chave', tom: -2 },
    { t: A.buraco, tipo: 'chave', tom: 2 },
    { t: A.parachoque + 0.15, tipo: 'soco', f: 0.035, som: '@batida_aco' },
    { t: A.parachoque2 + 0.1, tipo: 'soco', f: 0.045, som: '@batida_aco' },
    { t: A.caixa, tipo: 'chave' },
    { t: A.atras, tipo: 'chave', tom: -2 },
    { t: A.pastel, tipo: 'ondas', w: [665, 760], r0: 90, r1: 230, d: 0.7, som: '@latido' },
    { t: A.latindo, tipo: 'ondas', w: [665, 760], r0: 100, r1: 280, d: 0.9, som: '@latido' },
    { t: A.latindo + 0.02, tipo: 'tremor', f: 0.025, som: '@latido' },
    { t: A.zelia, tipo: 'chave', tom: 2 },
    { t: A.cachorro, tipo: 'coracao', w: [250, 930], n: 3, d: 1.1, som: 'cintilar', ganho: 0.6 },
    { t: A.xale, tipo: 'chave' },
    { t: A.rasgado, tipo: 'cintilo', w: [668, 935], r: 70, som: '@sub_impacto' },
  ],
}; }
