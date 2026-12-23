"""Som do EP. 08 "A voz no rádio": calor e cigarras lá fora, goteira dentro; o rádio é o centro (sintonia, chiado, murmúrio sem palavras); a escova quebra o silêncio da discussão.
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A
t0 = {s['id']: s['t0'] for s in M.shots}

M.musica(clima=[(0, 'quente'), (A['dia'], 'misterio'), (A['trinta'], 'tenso'), (A['radio'], 'vazio'), (A['chamando'], 'esperanca'), (A['dividiu'], 'tenso'), (A['mas'], 'quente'), (A['discussao'], 'tenso'), (A['porque'], 'urgente')])
M.amb('tunel_molhado', 0, t0['rua'])
M.amb('rua_dia', t0['rua'], t0['radio'])
M.amb('onibus_parado', t0['radio'], t0['divide'])
M.amb('tunel_molhado', t0['divide'], t0['mapa'])
M.amb('onibus_parado', t0['mapa'], t0['discussao'])
M.amb('tunel_molhado', t0['discussao'], t0['fora'])
M.amb('rua_dia', t0['fora'], t0['pergunta'])
M.amb('onibus_parado', t0['pergunta'])

# abertura: passos correndo atrás da porta, rabo batendo, laço do lenço
M.sfx('corrida_grupo', 0, .45, longe=.55, d=t0['horas'] + .4)
M.sfx('rabo_batendo', A['pastel'], .7, d=1.5)
M.sfx('folhas', A['lenco'], .6, d=.6)
M.sfx('ofegar_cao', A['azul'], .55, d=1.6)
M.sfx('relogio', A['dia'], .5, d=max(1.0, t0['rua'] - A['dia']))
M.sfx('calor', t0['horas'], .6, d=t0['radio'] - t0['horas'])
M.sfx('corrida_grupo', t0['rua'], .75, d=t0['radio'] - t0['rua'] + .3)
# rádio: procura, acha, murmura; na represa a voz vai sumindo
M.sfx('botao', t0['radio'] + .1, .6)
M.sfx('sintonia', A['radio'], .8, d=max(1.2, A['voz'] - A['radio']))
M.sfx('radio_voz', A['voz'], .5, d=A['chamando'] - A['voz'])
M.sfx('radio_voz', A['chamando'], .3, longe=.4, d=A['mansoEnd'] - A['chamando'])
M.sfx('caneta', A['coord'], .6, d=A['minutosEnd'] - A['coord'])
# divisão, mapa e foto
M.sfx('sub_impacto', A['dividiu'], .6)
M.sfx('papel', t0['mapa'], .7)
M.sfx('caneta', A['represa2'], .85, d=max(.5, A['perto'] - A['represa2']))
M.sfx('pop', A['perto'], .8)
M.sfx('caneta', A['ouro'], .85, d=max(.6, A['longe'] - A['ouro']))
M.sfx('pop', A['longe'], 1.0)
M.sfx('coracao', A['filha'], .5, n=2, bpm=60)
# a discussão morre, silêncio total, e a escova pega
M.silencio(A['parou'] + .3, A['comecou'], volta=1.4)
M.sfx('grave', A['comecou'], .65)
M.sfx('escova', A['comecou'], .9, d=t0['fora'] - A['comecou'])
M.sfx('agua_jato', A['comecou'] + .3, .5, d=t0['fora'] - A['comecou'] - .3)
M.sfx('escova', t0['fora'], .4, longe=.6, arranque=.02, d=t0['pergunta'] - t0['fora'])
M.sfx('botao', A['encostado'], .82)
M.sfx('sub_impacto', A['encostado'], .8)
M.sfx('escova', t0['pergunta'], .3, longe=.75, arranque=.02, d=A['end'] - t0['pergunta'] + .8)
M.sfx('coracao', A['pergunta'] + .1, .55, n=3, bpm=84)
M.motion()   # sons dos efeitos visuais (sem motion.json, não faz nada)
M.final()
