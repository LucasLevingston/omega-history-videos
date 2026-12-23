"""Som do EP. 15: gelo e piscada → caixas na porta de carga → escritório e celular → gaveta e rádio PX → a voz → a lista → silêncio nos três nomes → caminhão → silêncio total → o Válter na porta.
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A
t0 = {s['id']: s['t0'] for s in M.shots}

M.musica(clima=[(0, 'tenso'), (A['volta'], 'misterio'), (A['quem'], 'tenso'), (A['nome'], 'vazio'), (A['caminhao'], 'urgente'), (t0['porta'], 'tenso')])
M.amb('tunel_molhado', 0, t0['carga'], .7)
M.amb('rua_madrugada', t0['carga'], t0['escritorio'], .8)
M.amb('quarto', t0['escritorio'], t0['fora'], .8)
M.amb('garagem', t0['fora'], t0['caminhao'], .8)
M.amb('estrada', t0['caminhao'], t0['porta'], .7)
M.amb('quarto', t0['porta'], t0['pergunta'], .8)
M.amb('onibus_parado', t0['pergunta'])

M.sfx('gelo', .1, .7)
M.sfx('sub_impacto', A['piscou'] + .1, .55)
M.sfx('passo_onibus', A['sairam'], .5)
M.sfx('passo_onibus', A['sairam'] + .45, .45)
M.sfx('passo_onibus', A['caixas'] + .2, .45)
M.sfx('clique_lanterna', A['celular'] + .1, .7)
M.sfx('papel', A['encontrou'], .7)
M.sfx('papel', A['radio'] + .1, .6)
# o chiado do rádio é o par da transição 'sintonia' (motion.json)
M.sfx('radio_voz', A['voz'] - .1, .5)
M.sfx('papel', A['lista'] - .1, .7)
M.sfx('caneta', A['escrita'], .6)
M.sfx('riscos', A['util'] - .1, .6)
M.sfx('tique', A['mecanico'], .8)
M.sfx('tique', A['medica'], .8)
M.sfx('tique', A['eletricistas'], .8)
M.sfx('sub_impacto', A['valter2'], .5)
M.sfx('motor_acelera', A['caminhao'], .3)
for k in (0, .33, .66):
    M.sfx('tique', A['tres'] + k, .9)
# silêncio total antes do gancho; grave no corte pro Válter na porta
M.silencio(t0['porta'] - .45, t0['porta'] - .02, volta=.4)
M.sfx('grave', t0['porta'], .75, atravessa=True)
M.sfx('coracao', A['olhando'] - .1, .55, n=3, bpm=96)
M.sfx('coracao', A['end'] + .1, .4, n=2, bpm=80)
M.motion()   # sons dos efeitos visuais (sem motion.json, não faz nada)
M.final()
