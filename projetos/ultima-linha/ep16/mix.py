"""Som do EP. 16: escritório → gritaria no pátio → a chuva abafa tudo → alarme no barranco → a horda desce e empurra o muro → rachaduras → silêncio total → o muro cede → pergunta.
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A
t0 = {s['id']: s['t0'] for s in M.shots}
fim = A['end'] + 1.2

def chuva(d, rms, corte=7000, entra=.6, sai=.5, seed=16):
    """chuva sintetizada (o som.py não tem): chiado em banda + gotas soltas"""
    r = np.random.default_rng(seed); n = int(d * SR)
    s = lp(hp(r.standard_normal(n).astype(np.float32), 500), corte)
    s /= np.sqrt(np.mean(s ** 2))
    g = np.zeros(n, np.float32)
    idx = r.integers(0, n, int(d * 90)); g[idx] = r.uniform(-1, 1, len(idx)) * 14
    s = s + lp(g, 3500) * 1.5
    s *= rms / np.sqrt(np.mean(s ** 2))
    e = np.minimum(1, np.minimum(np.arange(n) / (entra * SR), (n - np.arange(n)) / (sai * SR)))
    return (s * e).astype(np.float32)

M.musica(clima=[(0, 'tenso'), (t0['bh'], 'misterio'), (t0['carro'], 'tenso'), (t0['descem'], 'urgente'), (t0['tras'], 'misterio'), (t0['hora'], 'tenso'), (t0['pergunta'], 'vazio')])
M.amb('quarto', 0, t0['patio'], .8)
M.amb('garagem', t0['patio'], t0['bh'], .8)
M.amb('cidade_alta', t0['bh'], t0['carro'], .6)
M.amb('rua_madrugada', t0['carro'], t0['tras'], .7)
M.amb('garagem', t0['tras'], t0['pergunta'], .6)
M.amb('onibus_parado', t0['pergunta'])

# chuva por trecho: primeiras gotas → forte → constante → abafada dentro do ônibus
M.sfx(chuva(t0['bh'] - A['chuva'] + .4, .018, entra=1.2), A['chuva'] - .1)
M.sfx(chuva(t0['carro'] - t0['bh'] + .5, .06, 9000, .4), t0['bh'])
M.sfx(chuva(t0['cede'] - t0['carro'] + .2, .032, seed=17), t0['carro'])
M.sfx(chuva(t0['pergunta'] - t0['cede'] + .2, .04, seed=18, entra=.05), t0['cede'])
M.sfx(chuva(fim - t0['pergunta'], .016, 1800, seed=19), t0['pergunta'])

M.rep('passo_onibus', A['saiu'], t0['patio'] + .3, .24, .6)
M.sfx('papel', A['lista'] - .05, .7)
M.sfx('gemido_grupo', A['discussao'], .48, d=2.4, vozes=3)   # burburinho da discussão, bem baixo
M.sfx('virada', A['forte'] - .25, .4)
M.sfx('grave', A['belo'] + .15, .5)                          # trovão no relâmpago
alarme = A['disparar'] - .1
M.sfx('alarme_carro', alarme, 1.3, d=t0['descem'] - alarme + .3)
M.sfx('alarme_carro', t0['descem'] + .1, .7, longe=.7, d=t0['tras'] - t0['descem'])
M.sfx('gemido_grupo', A['centenas'], .7)
M.sfx('corrida_grupo', A['desceram'] - .1, .4, longe=.3, d=t0['muro'] - A['desceram'] + .3)
M.sfx('batida_aco', A['contra'], .45, longe=.3, n=4, intervalo=.42)
M.sfx('batida_aco', A['lavador'] + .3, .3, longe=.6, n=3, intervalo=.7)
M.sfx('racha', A['setenta'] - .1, .6)
M.sfx('tique', A['duas'] - .1, .9)
M.sfx('tique', A['dez'], .9)
M.tensao(t0['hora'], t0['cede'] - .35)
M.sfx('racha', A['dez'] + .2, .8)
# silêncio total antes do gancho; grave no impacto
M.silencio(t0['cede'] - .35, t0['cede'] - .02, volta=.35)
M.sfx('grave', A['cedeu'] - .05, .9, atravessa=True)
M.sfx('sub_impacto', A['cedeu'], .7)
M.sfx('batida_aco', A['cedeu'] + .05, .6, n=2, intervalo=.18)
M.sfx('gemido_grupo', A['inteiro'] - .1, .5, d=1.6)
M.sfx('coracao', A['end'] + .1, .4, n=2, bpm=80)
M.motion()   # sons dos efeitos visuais (sem motion.json, não faz nada)
M.final()
