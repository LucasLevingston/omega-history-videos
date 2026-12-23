// EP. 09 "A garagem" — chicote leva de um lugar ao outro, o giz desenha a planta, o holofote varre até a guarita e a geada chega com a noite.
// Do sinalizador em diante é corte seco: o homem, o susto, a pergunta dele e o banco vazio respiram sem efeito de troca.
function motion() { return {
  trans: {
    porta: { tipo: 'corte', d: 0 },
    cerdas: { tipo: 'chicote', d: 0.34, dir: 'e' },
    anoitece: { tipo: 'dissolve', d: 0.45 },
    saida: { tipo: 'dissolve', d: 0.3, som: null },
    ideia: { tipo: 'dissolve', d: 0.2, som: null },
    todos: { tipo: 'chicote', d: 0.32, dir: 'd' },
    planta: { tipo: 'giz', d: 0.55 },
    placa: { tipo: 'chicote', d: 0.36, dir: 'e' },
    portao: { tipo: 'dissolve', d: 0.45, som: null },          // simples: "fechado" é da voz, a troca não mostra antes
    luzes: { tipo: 'dissolve', d: 0.3, som: null },
    guarita: { tipo: 'facho', d: 0.5, lado: 1, som: 'holofote' },
    colete: { tipo: 'dissolve', d: 0.2, som: null },
    sinalizador: { tipo: 'corte', d: 0 },
    reconhece: { tipo: 'corte', d: 0 },
    quantos: { tipo: 'corte', d: 0 },
    banco: { tipo: 'corte', d: 0 },
    pergunta: { tipo: 'dissolve', d: 0.2, som: null },
  },
  cues: [
    { t: 0, tipo: 'abre' },
    { t: A.barulhenta, tipo: 'chave' },
    { t: A.esfriou, tipo: 'geada', d: 1.05, s: 0.98, cresce: 0.65, some: 0.35, som: '@gelo' },
    { t: A.lentos, tipo: 'chave', tom: -3 },
    { t: A.ideia, tipo: 'cintilo', p: [300, 610], r: 75, som: '@cintilar' },
    { t: A.doze, tipo: 'anel', w: [720, 698], rx: 185, ry: 180, d: 0.8, som: '@contagem' },
    { t: A.fechado, tipo: 'chave', som: '@freio_ar' },
    { t: A.luzes, tipo: 'chave', som: '@lampada' },
    { t: A.sinalizador + 0.05, tipo: 'impacto', f: 0.05, som: '@grave' },
  ],
}; }
