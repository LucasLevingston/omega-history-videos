// EP. 10 "Quarentena" — chicote leva de um tempo ao outro, o facho do holofote abre o pátio, a porta do ônibus fecha a regra
// e a fita de quarentena lacra. Entre closes o corte é curto; do pulso em diante a cena respira.
function motion() { return {
  trans: {
    ficou: { tipo: 'chicote', d: 0.34, dir: 'd' },
    portao: { tipo: 'facho', d: 0.5, lado: 1, som: 'holofote' },
    valter: { tipo: 'corte', d: 0 },
    contracheque: { tipo: 'dissolve', d: 0.2, som: null },
    manda: { tipo: 'facho', d: 0.5, lado: -1, som: 'holofote' },
    regra: { tipo: 'chicote', d: 0.32, dir: 'e' },
    trancado: { tipo: 'porta', d: 0.55 },
    lacre: { tipo: 'fita', d: 0.5 },
    aceitou: { tipo: 'porta', d: 0.55 },
    agua: { tipo: 'dissolve', d: 0.2, som: null },
    relogio: { tipo: 'fita', d: 0.46 },
    pulso: { tipo: 'dissolve', d: 0.2, som: null },
    pergunta: { tipo: 'dissolve', d: 0.2, som: null },
  },
  rotulos: { manda: [{ conta: { de: 0, d: 0.5 }, som: 'letras_contagem' }] },
  cues: [
    { t: 0, tipo: 'abre' },
    { t: A.ninguem, tipo: 'chave' },                                            // a cabeça nega
    { t: A.colete, tipo: 'chave' },
    { t: A.abriu, tipo: 'poeira', w: [640, 1580], r: 170, n: 12, som: '@portao_aco' },
    { t: A.colete + 0.05, tipo: 'anel', w: [812, 1060], rx: 46, ry: 56, d: 0.7 },   // colete laranja na abertura
    { t: A.valter, tipo: 'soco', f: 0.04, som: '@sub_impacto' },
    { t: A.gerente, tipo: 'cintilo', w: [560, 978], r: 48 },                    // prancheta
    { t: A.salario, tipo: 'tremor', f: 12, som: '@batida_aco' },                 // carimbo
    { t: A.atraso, tipo: 'chave', tom: -2 },
    { t: A.anos, tipo: 'chave', som: '@contagem' },
    { t: A.mandava, tipo: 'chave' },
    { t: A.garagem, tipo: 'chave', tom: -3 },
    { t: A.simples, tipo: 'cintilo', w: [640, 1015], r: 55 },                     // dedo em riste
    { t: A.todo + 0.5, tipo: 'chave', tom: 2 },
    { t: A.onibus, tipo: 'chave' },
    { t: A.lacradas, tipo: 'tremor', f: 9, som: '@batida_aco' },
    { t: A.fora, tipo: 'chave', som: '@chaveiro' },
    { t: A.patio, tipo: 'traco', w: [110, 1398], w2: [970, 1398], d: 1.2 },      // linha amarela
    { t: A.aceitou, tipo: 'chave' },
    { t: A.reclamou, tipo: 'chave', tom: 3 },                                    // braços da Nina
    { t: A.copo + 0.15, tipo: 'cintilo', w: [322, 1290], r: 70, som: '@cintilar' },
    { t: A.minutos, tipo: 'anel', w: [136, 1050], rx: 64, ry: 40, d: 1.1 },     // visor 22:15
    { t: A.quarentena, tipo: 'chave' },
    { t: A.tresR, tipo: 'impacto', f: 0.05, som: '@grave' },                     // três riscos
    { t: A.dele, tipo: 'chave', som: null },
    { t: A.contaria, tipo: 'chave' },
    { t: A.viu, tipo: 'chave', tom: -3 },
  ],
}; }
