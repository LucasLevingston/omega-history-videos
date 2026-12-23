"""Som do EP. 11 "Três riscos": juramento → escova na lembrança → olhos → monitor da Marta → relógio → o ar solta → portas abrem → crachás → silêncio → "lavar ônibus".
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A
t0 = {s['id']: s['t0'] for s in M.shots}

M.musica(clima=[(0, 'tenso'), (A['marta'], 'misterio'), (A['quando'], 'vazio'), (A['grupo'], 'esperanca'), (A['valter'], 'misterio'), (A['pergunta'], 'tenso')])
M.amb('onibus_parado', 0, t0['escova'])
M.amb('tunel_molhado', t0['escova'], t0['vigia'])
M.amb('onibus_parado', t0['vigia'], t0['portas'])
M.amb('garagem', t0['portas'], t0['pergunta'])
M.amb('onibus_parado', t0['pergunta'])

M.sfx('coracao', .05, .55, n=2, bpm=92)
M.sfx('sub_impacto', A['olhos'], .45)
M.sfx('bipe', A['temperatura'], .45)
M.sfx('coracao', A['contou'], .6, n=3, bpm=90)
M.sfx('papel', A['mordida'] - .25, .7)
M.sfx('tique', A['corte'], .7)
M.sfx('tique', A['reto'], .7)
M.sfx('relogio', t0['relogio'], .9, d=max(1.5, t0['fome'] - t0['relogio']))
M.sfx('bipe', A['bateria'], .5)
M.sfx('sopro', A['soltou'], .9)
M.sfx('chaveiro', A['abriu'] - .2, .8)
M.sfx('porta_pneumatica', A['portas'] - .05, .7)
for k in ('cracha', 'funcao'):
    M.sfx('inventario', A[k] - .1, .6)
M.sfx('caneta', A['escrita'], .8)
# silêncio total antes do gancho (o crachá do Bento virando); grave no impacto
M.silencio(A['escrito'] - .05, A['lavar'] - .02, volta=.5)
M.sfx('grave', A['lavar'], .65, atravessa=True)
M.sfx('coracao', A['pergunta'] + .1, .5, n=3, bpm=88)
M.motion()   # sons dos efeitos visuais (sem motion.json, não faz nada)
M.final()
