"""Som do EP. 09 "A garagem": barulho e aço batendo → noite, passos quase parados → estrada → portão, gerador → sinalizador → silêncio.
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A
t0 = {s['id']: s['t0'] for s in M.shots}

M.musica(clima=[(0, 'urgente'), (A['noite'], 'tenso'), (A['ideia'], 'esperanca'), (A['portao2'], 'misterio'), (A['homem'], 'tenso'), (A['voz'], 'vazio'), (A['pergunta'], 'tenso')])
M.amb('tunel_molhado', 0, t0['anoitece'])
M.amb('rua_dia', t0['anoitece'], A['noite'])
M.amb('rua_madrugada', A['noite'], t0['ideia'])
M.amb('onibus_parado', t0['saida'], t0['ideia'], motor=True, ganho=.8)
M.amb('onibus_andando', t0['ideia'], t0['planta'])
M.amb('estrada', t0['placa'], t0['portao'])
M.amb('garagem', t0['portao'], t0['banco'])
M.amb('onibus_parado', t0['banco'])

# a escova chama a rua inteira
M.sfx('escova', 0, .7, arranque=.02, d=t0['cerdas'])
M.sfx('agua_jato', 0, .4, d=t0['porta'])
M.sfx('batida_aco', A['atraiu'], .85, n=4, intervalo=.3)
M.sfx('batida_aco', t0['cerdas'], .4, longe=.6, n=3, intervalo=.4)
M.sfx('corrida_grupo', t0['anoitece'], .6, d=max(1.2, A['esfriou'] - t0['anoitece']))
M.sfx('gelo', A['esfriou'], .8)
# saída: a porta já está aberta; motor baixo, gemidos perto
M.sfx('gemido_grupo', A['lentos'], .5, d=2.4)
# a ideia e a planta
M.sfx('cintilar', A['ideia'], .7)
M.sfx('giz', A['muro'], .8)
M.sfx('giz_curto', A['portao'], .8)
M.sfx('contagem', A['doze'], .8)
M.sfx('sub_impacto', A['litros'], .5)
# chegada
M.sfx('freio_ar', A['fechado'], .7)
M.sfx('gerador', A['mas'], 1.35, longe=.4, d=max(2.0, t0['guarita'] - A['mas']))
M.sfx('lampada', A['luzes'], .7)
# o homem do sinalizador
M.sfx('sub_impacto', A['colete'], .6)
M.sfx('grave', A['sinalizador'] + .05, .72)
M.sfx('sinalizador', A['sinalizador'] + .05, .8, d=t0['reconhece'] - A['sinalizador'])
M.sfx('sinalizador', t0['reconhece'], .3, longe=.6, d=t0['quantos'] - t0['reconhece'] - .1)
M.sfx('coracao', A['conhecia'], .6, n=2, bpm=70)
# a frase dele quase sem nada embaixo; depois, silêncio total e o banco vazio
M.silencio(A['bemEnd'] + .05, A['pergunta'], volta=1.2)
M.sfx('grave', A['mordidosEnd'] + .06, .6, atravessa=True)
M.sfx('coracao', A['pergunta'] + .1, .55, n=3, bpm=88)
M.motion()   # sons dos efeitos visuais (sem motion.json, não faz nada)
M.final()
