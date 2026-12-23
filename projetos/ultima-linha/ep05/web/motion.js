// EP. 05 — o pano do frentista limpa a tela, o neon falha, a bomba conta. Do silêncio antes do toque até a virada dos vinte, só o celular se mexe (as ondas são da própria cena); depois, o impacto.
function motion() { return {
  trans: {
    chegada: { tipo: 'luz_falha', d: 0.45 },
    frentista: { tipo: 'pano', d: 0.6 },
    pano: { tipo: 'chicote', d: 0.36, dir: 'e' },
    oposto: { tipo: 'pano', d: 0.6 },
    kaua: { tipo: 'dissolve', d: 0.45 },
    visor: { tipo: 'atraves', d: 0.5, w: [650, 1100] },         // entra pelo visor da bomba
    marta: { tipo: 'dissolve', d: 0.5 },
    faltam: { tipo: 'pano', d: 0.6 },
    bolsa: { tipo: 'chicote', d: 0.36, dir: 'd' },
    susto: { tipo: 'dissolve', d: 0.4 },
    virou: { tipo: 'dissolve', d: 0.45 },
    vinte: { tipo: 'dissolve', d: 0.5 },
    pergunta: { tipo: 'luz_falha', d: 0.36 },
  },
  rotulos: { visor: [{ conta: { de: 0, d: 0.5 }, som: 'letras' }], faltam: [{ conta: { de: 40, d: 0.6 }, som: 'letras' }], vinte: [{ t: A.viraram + 0.15, sai: A.viraram + 0.7 }] },
  cues: [
    { t: 0, tipo: 'abre' },
    { t: A.combustivel - 0.1, tipo: 'pulso', w: [826, 830], r: 88, d: 0.8, som: '@alerta_combustivel' },
    { t: A.entrou + 0.42, tipo: 'faiscas', w: [300, 745], n: 16, esc: 2.4 },
    { t: A.trabalhando, tipo: 'chave' },
    { t: A.uniforme, tipo: 'chave', tom: -2 },
    { t: A.vigiava, tipo: 'chave', tom: 2 },
    { t: A.viraram + 0.15, tipo: 'impacto', f: 0.05, som: '@virada' },
  ],
}; }
