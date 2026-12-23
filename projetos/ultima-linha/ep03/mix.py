# ÚLTIMA LINHA — EP. 03 "A ronda": som do episódio (biblioteca em engine/cine/ultima-linha/som.py)
import sys, os
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1] if len(sys.argv) > 1 else AQUI); A = M.A
S = {s['id']: s['t0'] for s in M.shots}

M.musica(seed=33, clima=[(0, 'misterio'), (A['ele'], 'vazio'), (A['levantou'], 'tenso'), (A['exatamente'] - .2, 'quente'), (A['zelia'] - .3, 'tenso'), (A['desceu'], 'vazio')])
# ambiente: ladeira de madrugada, salão parado, ônibus andando, neblina lá fora
M.amb('rua_madrugada', 0, S['braco'])
M.amb('onibus_parado', S['braco'], S['bento'])
M.amb('onibus_andando', S['bento'], S['curva'])
M.amb('rua_madrugada', S['curva'], S['pergunta'])
M.amb('onibus_andando', S['pergunta'], None, .8)

M.sfx('clique_lanterna', S['braco'] + .35, .6)
M.sfx('grave', A['dentes'] - .05, .55)
# ele atravessa a catraca e vai pro fundo
M.rep('passo_onibus', A['ele'], A['atras'], .6, .5)
M.sfx('catraca', A['trancado'] - .1, .7)
# dez minutos: respiração e tosse até parar
M.sfx('respiracao', A['falou'] - 2.0, .5, sala='onibus')
M.sfx('tosse_abafada', A['atras'] + .1, .45, sala='onibus')
M.sfx('tosse', A['ate'] - .5, .7, sala='onibus')
# silêncio total, depois ele se levanta
M.silencio(A['tossir'], A['levantou'] - .05)
M.sfx('grave', A['levantou'] - .05, .8)
M.sfx('clique_lanterna', A['lanterna'] - .05)
M.rep('passo_onibus', A['andar'] - .3, A['exatamente'] - .2, .6, .75, sala='onibus')
M.rep('passo_onibus', A['exatamente'] - .1, S['bolsa'], .6, .35)       # mesma passada, na lembrança
# a faca e a ideia
M.sfx('coracao', A['apertou'], .6)
M.sfx('botao', A['porta'] - .03)
M.sfx('porta_pneumatica', A['porta'] + .12, .8)
M.rep('passo_onibus', A['desceu'], A['desceu'] + .9, .45, .6)
M.rep('passo_onibus', A['seguindo'], A['tras'], .6, .4, longe=.5)       # a ronda some na neblina
M.silencio(A['tras'] + .1, A['pergunta'] - .05)
M.sfx('grave', A['pergunta'] - .05, .5)
M.motion()                                                            # sons dos efeitos visuais (motion.json)
M.final()
