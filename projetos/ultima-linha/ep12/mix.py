"""Som do EP. 12: esponja e água → frota e diesel → solda e trilho → mapa → o pedido → o Válter e a corrente → silêncio no galpão → o 1040 com grade.
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A
t0 = {s['id']: s['t0'] for s in M.shots}

M.musica(clima=[(0, 'quente'), (A['quarenta'], 'misterio'), (A['viu'], 'esperanca'), (A['valter'], 'tenso'), (A['naquela'], 'misterio'), (A['mostrou'], 'vazio'), (A['mil'], 'esperanca'), (A['pergunta'], 'tenso')])
M.amb('garagem', 0, t0['tiao'], .8)
M.amb('garagem', t0['tiao'], t0['caminho'])
M.amb('garagem', t0['pede'], t0['chamou'], .8)
M.amb('garagem', t0['chamou'], t0['pergunta'])
M.amb('onibus_parado', t0['pergunta'])

M.sfx('pano_umido', .15, .8)
M.sfx('pano_umido', A['fila'] - .5, .6)
M.sfx('contagem', A['quarenta'], .8)
M.sfx('sub_impacto', A['doze'] + .15, .5)
M.sfx('faisca', A['soldava'] - .1, .8)
M.sfx('faisca', A['grade'] + .1, .6)
M.sfx('faisca', A['janelas'] - .3, .5)
M.sfx('batida_aco', A['trem'] + .05, .75, n=1)
M.sfx('caneta', A['caminho'], .6)
M.sfx('cintilar', A['filha'], .5)
M.sfx('sub_impacto', A['patrimonio'], .45)
M.sfx('chaveiro', A['nenhum'], .9)
M.sfx('batida_aco', A['patio'] + .1, .6, n=1)
M.sfx('faisca', t0['chamou'] + .1, 1.0)
# silêncio total antes do gancho; grave quando a luz mostra o 1040
M.silencio(A['mostrou'] + .2, A['mil'] - .18, volta=.4)
M.sfx('lampada', A['mil'] - .18, .8)
M.sfx('grave', A['mil'] - .02, .7, atravessa=True)
M.sfx('cintilar', A['grade2'], .6)
M.sfx('coracao', A['pergunta'] + .1, .5, n=3, bpm=88)
M.motion()   # sons dos efeitos visuais (sem motion.json, não faz nada)
M.final()
