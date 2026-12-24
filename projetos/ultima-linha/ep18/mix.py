"""Som do EP. 18: relógio → linha e faca → rádio → porta trancada → o 1040 liga → grupo → portão → o Válter → retrovisor → silêncio → o xale → pergunta.
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A
t0 = {s['id']: s['t0'] for s in M.shots}

M.musica(clima=[(0, 'vazio'), (A['ela'], 'vazio'), (A['ainda'], 'tenso'), (A['atravessou'], 'urgente'), (t0['retrovisor'], 'vazio')])
M.amb('garagem', 0, t0['radio'], .75)
M.amb('onibus_parado', t0['radio'], t0['sobe'], .8)
M.amb('garagem', t0['sobe'], t0['quem'], .7)
M.amb('onibus_parado', t0['quem'], t0['portao'], .8)
M.amb('garagem', t0['portao'], t0['retrovisor'], .7)
M.amb('estrada', t0['retrovisor'], t0['pergunta'], .55)
M.amb('onibus_parado', t0['pergunta'])

M.sfx('relogio', .1, .6)
M.sfx('tique', A['quarenta'], .7)
M.sfx('papel', A['costurou'], .8)
M.sfx('chaveiro', A['faca'], .35)
M.sfx('sintonia', A['radio'] - .1, .55)
M.sfx('radio_voz', A['novela'] - .1, .3)
M.sfx('passo_onibus', A['entrou'], .5)
M.sfx('passo_onibus', A['sozinha'] + .1, .4)
M.sfx('porta_pneumatica', A['trancassem'] - .7, .4)
M.sfx('chicote', A['porta'] - .3, .25)
M.sfx('clique_lanterna', A['porta'], .7)
M.sfx('motor_acelera', A['ligou'], .45)
M.sfx('latido', A['pastel'] + .2, .35)
M.sfx('portao_corre', A['atravessou'], .5)
M.sfx('motor_acelera', A['atravessou'] + .2, .35)
# silêncio total antes do gancho; grave no xale
M.silencio(t0['xale'] - .1, A['xale'] - .03, volta=.5)
M.sfx('grave', A['xale'], .6, atravessa=True)
M.sfx('coracao', A['end'] + .1, .4, n=2, bpm=72)
M.motion()   # sons dos efeitos visuais (sem motion.json, não faz nada)
M.final()
