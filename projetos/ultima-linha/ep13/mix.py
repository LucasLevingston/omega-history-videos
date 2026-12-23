"""Som do EP. 13: chave → portão → caneta → passos arrastados que param (geada) → Kauã → câmara fria → o plano → silêncio antes da condição → 1040.
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A
t0 = {s['id']: s['t0'] for s in M.shots}

M.musica(clima=[(0, 'misterio'), (A['repetidores'], 'tenso'), (A['oito'], 'vazio'), (A['kaua'], 'esperanca'), (A['menos'], 'misterio'), (A['plano'], 'urgente'), (A['valter'], 'tenso')])
M.amb('garagem', 0, t0['fora'])
M.amb('garagem', t0['fora'], t0['frigo'], .7)
M.amb('garagem', t0['plano'], t0['pergunta'])
M.amb('onibus_parado', t0['pergunta'])

M.sfx('chaveiro', .2, .9)
M.sfx('chaveiro', A['mil'], .5)
M.sfx('passo_onibus', t0['chama'] + .5, .5)
M.sfx('caneta', A['anotando'] - .1, .8)
M.sfx('caneta', A['velocidade'], .6)
M.sfx('gemido_grupo', A['repetidores'], .45, longe=.5, d=3.0)
M.sfx('tique', A['termometro'], .9)
M.sfx('pe_sombra', A['lentos'] - .4, .7)
M.sfx('pe_sombra', A['lentos'] + .3, .6)
M.sfx('pe_sombra', A['pe'], .6)
M.sfx('geada', A['vez'], .9)
M.sfx('gelo', A['estatuas'], .8)
M.sfx('sub_impacto', A['estatuas'] + .1, .4)
M.sfx('pop', A['quilometros'], .5)
M.sfx('gelo', A['camaras'], .5)
M.sfx('caneta', A['plano'], .7)
M.sfx('batida_aco', A['valter'], .72, n=1, longe=.5)
# silêncio total antes do gancho; grave no nome do Bento
M.silencio(A['condicao'] + .55, A['bento2'] - .04, volta=.4)
M.sfx('grave', A['bento2'], .7, atravessa=True)
M.sfx('coracao', A['pergunta'] + .1, .5, n=3, bpm=88)
M.motion()   # sem motion.json, não faz nada
M.final()
