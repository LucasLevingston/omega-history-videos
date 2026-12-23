"""Som do EP. 04 de ÚLTIMA LINHA. uso: python3 mix.py PROJ"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A; S = {s['id']: s['t0'] for s in M.shots}
M.musica(seed=4, clima=[(0, 'misterio'), (A['ultima'], 'quente'), (A['rede'], 'vazio'), (A['bento'], 'misterio'), (A['unico'], 'quente'), (A['nina'], 'esperanca'), (A['pergunta'], 'tenso')])
# ambientes
M.amb('onibus_andando', 0, S['apagao']); M.amb('cidade_alta', S['apagao'], S['bento']); M.amb('onibus_parado', S['bento'], S['quarto'])
M.amb('quarto', S['quarto'], S['nina']); M.amb('onibus_parado', S['nina'])
# o celular e a mensagem da mãe
M.sfx('vibracao_celular', A['vibrou'] - 0.1, 0.7, n=1); M.sfx('msg', A['ultima'] - 0.45, 0.7)
M.sfx('respiracao', S['kaua'] + 0.3, 0.7, n=1, tremor=.5)
# a rede cai, a cidade apaga
M.sfx('sinal_caiu', A['rede'] - 0.05, 0.7); M.sfx('luzes_apagando', A['caiu'], 0.55, n=5, d=max(1.2, A['inteira'] - A['caiu']), longe=.3)
# encosta e abre o mapa
M.sfx('freio_ar', S['bento'] - 0.15, 0.7); M.sfx('papel', A['abriu'], 0.6); M.sfx('papel', A['mostrou'] - 0.1, 0.6, d=.5)
M.sfx('caneta', S['mapa'] + 0.65, 0.8, d=.5); M.sfx('caneta', A['noventa'] + 0.9, 0.7, d=.7)
# a caixa da Nina e o plano em giz
M.sfx('botao', A['seis'] - 0.25, 0.6); M.sfx('bipe', A['seis'] - 0.1, 0.5, n=1)
M.sfx('caneta', S['plano'] + 0.65, 0.7, d=.7); M.sfx('caneta', A['coisas'] + 0.3, 0.7, d=.8)
# silêncio total, depois a luz da reserva
M.silencio(S['painel'] + 0.1, A['acendeu'] - 0.03, volta=1.6)
M.sfx('grave', A['acendeu'], 0.8); M.sfx('alerta_combustivel', A['acendeu'], 0.75, n=2)
M.sfx('coracao', A['painel'] + 0.1, 0.6, n=2)
M.motion()   # sons dos efeitos visuais (motion.json)
M.final()
