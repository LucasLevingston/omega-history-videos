"""Som do EP. 14: madrugada e passos → porta de aço → papel e clique da lanterna → fresta → câmara fria (gelo, gotas) → caixas → silêncio no rosto → a piscada → ônibus parado.
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A
t0 = {s['id']: s['t0'] for s in M.shots}

M.musica(clima=[(0, 'misterio'), (A['dentro'], 'tenso'), (A['eles'], 'misterio'), (A['passando'], 'tenso'), (A['viagem'], 'vazio'), (A['pergunta'], 'tenso')])
M.amb('rua_madrugada', 0, t0['papel'])
M.amb('tunel_molhado', t0['papel'], t0['pergunta'], .7)
M.amb('onibus_parado', t0['pergunta'])

M.rep('passo_onibus', 1.1, 7.2, .42, .45)
M.sfx('porta_aco', t0['porta'] + .1, .55, d=2.2, abre=True)
M.sfx('papel', A['papel'] - .25, .8)
M.sfx('clique_lanterna', A['vermelho'], .8)
M.sfx('geada', A['dentro'], .8)
M.sfx('sub_impacto', A['quarenta'], .7)
M.sfx('gelo', A['cobertos'], .8)
M.sfx('tique', A['turno'], .8)
for i in range(6):
    M.sfx('pratinho', A['seis'] - .1 + i * .16, .35, obj='caixa')
for i in range(2):
    M.sfx('pratinho', A['duas'] - .08 + i * .28, .45, obj='caixa')
M.sfx('respiracao', A['passando'], .5)
M.sfx('clique_lanterna', A['iluminou'] - .15, .7)
M.sfx('gelo', A['rosto'], .6)
# silêncio total antes do gancho; grave na piscada
M.silencio(A['viu'] - .1, A['piscar'], volta=.45)
M.sfx('grave', A['piscar'] + .02, .7, atravessa=True)
M.sfx('coracao', A['pergunta'] + .1, .5, n=3, bpm=88)
M.motion()   # sons dos efeitos visuais (sem motion.json, não faz nada)
M.final()
