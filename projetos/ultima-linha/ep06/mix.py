"""Som do EP. 06 "Catorze graus": os passos correm e se arrastam junto com a imagem; frio = gelo e respiração, calor = fogo; silêncio antes de a conclusão assustar.
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A
t0 = {s['id']: s['t0'] for s in M.shots}

M.musica(clima=[(0, 'urgente'), (A['marta'], 'misterio'), (A['corriam'], 'tenso'), (A['quase'], 'misterio'), (A['centro'], 'urgente'), (A['assustou'], 'tenso'), (A['faltavam'], 'urgente')])
M.amb('estrada', 0, t0['marta'])
M.amb('onibus_andando', t0['marta'], t0['perseguicao'])
M.amb('estrada', t0['perseguicao'], t0['painel'])
M.amb('onibus_andando', t0['painel'], t0['centro'])
M.amb('onibus_andando', t0['medo'], t0['friocalor'])
M.amb('cidade_alta', t0['nascente'], t0['hora'])
M.amb('onibus_andando', t0['hora'])

# fuga
M.sfx('motor_acelera', 0, .55, d=max(2.5, t0['marta']))
M.sfx('corrida_grupo', 0, .5, d=t0['braco'], vel=1.0)
for t in (.12, .9, t0['braco'] + .1, A['arrancado']): M.sfx('faisca', t, .8)
M.sfx('vento_janela', t0['braco'], .8, d=t0['marta'] - t0['braco'] + .4)
M.sfx('respiracao', A['estranha'], .6, n=1)
M.sfx('corrida_grupo', t0['pista'], .75, d=t0['marta2'] - t0['pista'], vel=1.0)
# coração do episódio: passos ficando lentos, gelo se formando
M.sfx('corrida_grupo', t0['perseguicao'], 1.0, d=A['comecoEnd'] - t0['perseguicao'], vel=1.0)
M.sfx('corrida_grupo', A['comecoEnd'], .85, d=A['parandoEnd'] - A['comecoEnd'], vel=(1.0, .1), longe=.25)
M.sfx('gelo', A['ficavam'], .8, d=A['parandoEnd'] - A['ficavam'])
M.sfx('gemido_grupo', A['quase'], .45, d=1.6, longe=.5)
M.sfx('bipe', A['catorze'], .6, n=1)
M.sfx('respiracao', A['lembrou'], .5, n=1, tremor=.6) if A['centro'] - A['lembrou'] > .8 else None
# lembrança do centro
D = t0['medo'] - t0['centro']
M.sfx('fogo', t0['centro'], 1.0, d=D)
M.sfx('corrida_grupo', t0['centro'], .8, d=D, vel=1.0)
# a conclusão: um vazio, depois o golpe
M.silencio(t0['medo'], A['assustou'], volta=.8)
M.sfx('grave', A['assustou'], 1.0)
M.sfx('coracao', A['assustou'] + .5, .5, n=2, bpm=84)
# cada lado tem a sua matéria
M.sfx('gelo', A['frio'], 1.0, d=A['calor'] - A['frio'])
M.sfx('corrida_grupo', A['frio'], .5, d=A['calor'] - A['frio'], vel=.12, n=1)
M.sfx('fogo', A['calor'], 1.0, d=t0['nascente'] - A['calor'] + .3)
M.sfx('corrida_grupo', A['calor'], .7, d=t0['nascente'] - A['calor'], vel=1.0, n=1)
M.sfx('calor', t0['nascente'], .8, d=t0['hora'] - t0['nascente'])
# a hora corre
M.sfx('relogio', A['faltavam'], .9, d=t0['pergunta'] - A['faltavam'], ritmo=2)
M.sfx('coracao', A['pergunta'] + .1, .6, n=3, bpm=92)
M.sfx('gemido_grupo', t0['ameaca'], .55, d=2.4, longe=.35)
M.sfx('grave', A['end'] + .1, .6)
M.motion()   # sons dos efeitos visuais (motion.json); sem o arquivo não faz nada
M.final()
