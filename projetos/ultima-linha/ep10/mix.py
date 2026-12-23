"""Som do EP. 10 "Quarentena": portão de aço → carimbo do salário → pátio cheio → corrente e cadeado → silêncio → três riscos.
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A
t0 = {s['id']: s['t0'] for s in M.shots}

M.musica(clima=[(0, 'tenso'), (A['porque'], 'misterio'), (A['era'], 'tenso'), (A['regra'], 'misterio'), (A['aceitou'], 'vazio'), (A['faltando'], 'tenso'), (A['pergunta'], 'tenso')])
M.amb('onibus_parado', 0, t0['ficou'])
M.amb('rua_madrugada', t0['ficou'], t0['portao'])
M.amb('garagem', t0['portao'], t0['contracheque'])
M.amb('garagem', t0['manda'], t0['aceitou'])
M.amb('onibus_parado', t0['aceitou'])

M.sfx('portao_aco', A['abriu'] - .1, .7, d=max(1.6, A['era'] - A['abriu']))
M.sfx('sub_impacto', A['valter'], .7)
M.sfx('batida_aco', A['salario'], .85, n=1, longe=.2)
M.sfx('papel', t0['contracheque'] + .1, .9)
M.sfx('contagem', A['minuto'], .8)
M.sfx('contagem', A['anos'] - .3, .6)
M.sfx('relogio', t0['contracheque'], .65, d=max(1.5, t0['manda'] - t0['contracheque']))
M.sfx('sub_impacto', A['sobreviventes'], .5)
M.sfx('chaveiro', A['portas'], .9)
M.sfx('batida_aco', A['lacradas'], .6, n=2, intervalo=.3)
M.sfx('chaveiro', A['fora'], .7)
M.sfx('cintilar', A['copo'], .5)
M.sfx('relogio', t0['relogio'], .9, d=max(1.5, t0['pulso'] - t0['relogio']))
M.sfx('coracao', A['segurou'], .6, n=2, bpm=72)
# silêncio total antes do gancho; grave no impacto dos riscos
M.silencio(A['encontrou'] + .1, A['tresR'] - .02, volta=.5)
M.sfx('grave', A['tresR'], .75, atravessa=True)
M.sfx('coracao', A['vermelhos'], .65, n=3, bpm=92)
M.sfx('coracao', A['pergunta'] + .1, .5, n=3, bpm=88)
M.motion()   # sons dos efeitos visuais (sem motion.json, não faz nada)
M.final()
