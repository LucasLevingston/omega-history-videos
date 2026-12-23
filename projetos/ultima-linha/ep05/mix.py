"""Som do EP. 05 "O frentista": o pano no chão é o metrônomo; quando o celular toca, a trilha para e só o forró do neto fica; a virada dos vinte é o golpe grave.
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A; C = A['cic']
t0 = {s['id']: s['t0'] for s in M.shots}

def pano(a, b, ganho, **k):
    """vai e vem preso à fase da imagem (múltiplos de C), uma ida e volta por vez, só ciclos que começam antes de b."""
    n = int(np.ceil(a / C - 1e-6))
    while n * C < b - .15: M.sfx('pano_molhado', n * C, ganho, d=min(C, b - n * C), ciclo=C, **k); n += 1

M.musica(clima=[(0, 'misterio'), (A['uniforme'], 'tenso'), (A['contando'], 'misterio'), (A['faltavam'], 'tenso'), (A['pergunta'], 'urgente')])
M.amb('onibus_andando', 0, t0['chegada'])
M.amb('posto', t0['chegada'], t0['bolsa'])
M.amb('onibus_parado', t0['bolsa'], t0['virou'])
M.amb('posto', t0['virou'], t0['pergunta'])
M.amb('onibus_parado', t0['pergunta'])

M.sfx('alerta_combustivel', A['combustivel'] - .1, .8, n=2)
M.sfx('freio_ar', A['parouBus'] + .3, .8)
M.sfx('motor_desliga', A['oposto'], .7)
# metrônomo: longe na chegada, perto no close, atrás do vidro com a Marta
pano(t0['chegada'], t0['frentista'], .5, longe=.4)
pano(t0['frentista'], t0['pano'], .9)
pano(t0['pano'], t0['oposto'], 1.2)
pano(t0['oposto'], t0['kaua'], .7, longe=.2)
pano(t0['kaua'], t0['visor'], .5, longe=.45)
pano(t0['visor'], t0['marta'], .4, longe=.5)
pano(t0['marta'], t0['faltam'], .85, longe=.25)
pano(t0['faltam'], t0['bolsa'], .5, longe=.45)
# bomba enche de encheu até travar em 20,00
M.sfx('bomba_combustivel', A['encheu'], .55, d=A['litrosEnd'] - A['encheu'])
M.sfx('contador', A['contando'], .6, d=A['marta'] - A['contando'], para=False)
M.sfx('contador', A['faltavam'] - .1, .75, d=A['litrosEnd'] - A['faltavam'] + .1)
M.sfx('coracao', A['zelia'], .5, n=3, bpm=66)
# o toque: silêncio um instante antes, e nada além dele até a virada
M.silencio(A['tocou'] - .55, A['viraram'], volta=1.2)
M.sfx('vibracao_celular', A['tocou'], .5, n=2)
M.sfx('toque_celular', A['tocou'], 1.0, d=t0['virou'] - A['tocou'])
M.sfx('toque_celular', t0['virou'], .55, longe=.35, d=A['deles'] - t0['virou'])   # do lado de fora, abafado pela lataria
M.sfx('respiracao', A['musica'] + .5, .5, n=1)
pano(t0['virou'], A['parouPano'], 1.0)
M.sfx('coracao', A['atras'], .55, n=3, bpm=60)
M.sfx('virada', A['viraram'], 1.0)
M.sfx('gemido_grupo', A['viraram'] + .5, .7, d=2.2, vozes=9)
M.sfx('coracao', A['pergunta'] + .1, .6, n=3, bpm=92)
M.motion()   # sons dos efeitos visuais (motion.json)
M.final()
