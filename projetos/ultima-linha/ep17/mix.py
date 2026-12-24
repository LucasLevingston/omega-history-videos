"""Som do EP. 17: motores → para-choques → escada no telhado → a música da Nina → a horda vai atrás → quase silêncio → latido → passos da Zélia → silêncio → o xale → silêncio total → grave na pergunta. Chuva por baixo de tudo que é ao ar livre.
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
from som import F, SR, AMBIENTES, lento, estalo, ruido, soma, sen, tt, env, lp, hp, bp, nota

def chuva(r, d):
    x = bp(ruido(r, d), 900, 7000) * lento(r, d, .7, .7, 1) * .5 + lp(ruido(r, d), 500) * .5
    for k in range(int(d * 14)): soma(x, estalo(r, .03, 1800, 6000, 200) * r.uniform(.3, 1.2), r.uniform(0, max(.01, d - .04)))
    return x.astype(F)
AMBIENTES['chuva'] = (chuva, AMBIENTES['rua_madrugada'][1])

# a música da caixa: batida e linha de baixo curtas, geradas aqui
def batida(d, abafo=False):
    r = np.random.default_rng(17); x = np.zeros(int(SR * d), F); p = 60 / 118
    for i in range(int(d / p * 2) + 1):
        t = i * p / 2
        if i % 2 == 0: y = tt(.16); soma(x, (sen(55 + 90 * np.exp(-y * 30), .16) * np.exp(-y * 18)).astype(F), t)
        else: soma(x, (hp(ruido(r, .05), 5000) * env(int(SR * .05), .002, .045) * .35).astype(F), t)
        f = nota([45, 45, 52, 48, 45, 45, 55, 52][i % 8]); y = tt(.2); soma(x, (lp(np.sign(sen(f, .2)), 900) * np.exp(-y * 9) * .3).astype(F), t)
    if abafo: x = lp(x, 600)
    return (x * env(len(x), .05, .3)).astype(F)

M = Mix(sys.argv[1]); A = M.A
t0 = {s['id']: s['t0'] for s in M.shots}

M.musica(clima=[(0, 'urgente'), (t0['silencio'], 'vazio'), (t0['pastel'], 'tenso'), (t0['voltou'], 'misterio'), (t0['pergunta'], 'tenso')])
M.amb('chuva', 0, t0['pergunta'], .8)
M.amb('onibus_parado', t0['pergunta'])

M.sfx('motor_acelera', A['ligou'] - .05, .4)
M.sfx('batida_aco', A['parachoque'] + .15, .55)
M.sfx('batida_aco', A['parachoque2'] + .1, .5)
M.sfx('passo_onibus', A['subia'], .5)
M.sfx('passo_onibus', A['subia'] + .4, .45)
M.sfx('clique_lanterna', A['tocava'] - .05, .7)
# a música: cheia no telhado, abafada lá longe depois
M.sfx(batida(t0['horda'] - A['tocava']), A['tocava'], .4)
M.sfx(batida(t0['silencio'] - t0['horda'], True), t0['horda'], .25)
M.sfx(batida(t0['pastel'] - t0['silencio'], True), t0['silencio'], .1)
M.sfx('gemido_grupo', A['mudou'] - .2, .4)
M.sfx('respiracao', A['quase'], .4)
M.sfx('latido', A['pastel'], .8)
M.sfx('latido', A['latindo'], .9 * 10 ** (-3 / 20))
M.sfx('latido', A['latindo'] + .35, .75 * 10 ** (-3 / 20))
M.sfx('coracao', A['dona'], .5, n=3, bpm=90)
M.sfx('passo_onibus', A['passou'], .45)
M.sfx('pano_umido', A['baixo'], .6)
M.sfx('ofegar_cao', A['cachorro'], .45, d=1.6)
M.sfx('sub_impacto', A['rasgado'], .5)
# silêncio total antes do gancho; grave no corte pra pergunta
M.silencio(t0['pergunta'] - .45, t0['pergunta'] - .02, volta=.4)
M.sfx('grave', t0['pergunta'], .7, atravessa=True)
M.sfx('coracao', A['end'] + .1, .4, n=2, bpm=80)
M.motion()   # sons dos efeitos visuais (sem motion.json, não faz nada)
M.final()
