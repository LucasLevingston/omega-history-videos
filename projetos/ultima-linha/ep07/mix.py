"""Som do EP. 07 "O lava-jato": túnel molhado e passos lá fora que aceleram; tudo some antes do arranhão; no escuro só a respiração; o Pastel traz a trilha quente.
uso: python3 mix.py PROJ  (lê audio/short.wav e timeline.json)"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
from som import *
M = Mix(sys.argv[1]); A = M.A
t0 = {s['id']: s['t0'] for s in M.shots}

M.musica(clima=[(0, 'misterio'), (A['marta'], 'vazio'), (A['barulho'], 'tenso'), (A['caramelo'], 'quente')])
M.amb('onibus_andando', 0, t0['escovas'] + .6, .8)
M.amb('tunel_molhado', t0['escovas'])

# entrada e porta (bate junto com a imagem: aço + 0,25)
M.sfx('freio_ar', A['gigantesEnd'] - .1, .6, sala='tunel')
M.sfx('motor_desliga', A['gigantesEnd'] + .15, .5, sala='tunel')
bate = A['aco'] + .25
M.sfx('porta_aco', A['baixou'], .75, d=bate - A['baixou'], sala='tunel')
# inventário: um toque por item, na palavra
for k in ('dois', 'litros'): M.sfx('inventario', A[k], .7, obj='plastico')
passo = (A['biscoitoEnd'] - .1 - A['nove']) / 9
for i in range(9): M.sfx('inventario', A['nove'] + i * passo, .45, obj='papel')
M.sfx('inventario', A['faca'], .7, obj='metal')
M.sfx('inventario', A['caixa'], .7, obj='caixa')
M.sfx('inventario', A['kit'], .7, obj='caixa')
# passos na rua, cada vez mais rápidos, atrás da porta
M.sfx('corrida_grupo', t0['passos'], 1.0, longe=.35, d=A['cada'] - t0['passos'], vel=.9)
M.sfx('corrida_grupo', A['cada'] - .2, 1.1, longe=.35, d=A['entao'] - A['cada'] + .1, vel=(.9, 1.4))
# o susto: silêncio total, arranhão seco com grave, escuro
M.silencio(A['entao'] - .05, A['cara'], volta=1.6)
M.sfx('arranhar', A['arranhou'], 1.0, sala='tunel', atravessa=True)
M.sfx('sub_impacto', A['arranhou'], .8)
M.sfx('coracao', t0['olhos'], .55, n=2, bpm=64)
M.sfx('respiracao', t0['olhos'] + .3, .5, n=1, sala='tunel')
M.sfx('clique_lanterna', A['acendeu'], 1.0, sala='tunel')
M.sfx('varrida', t0['pastel'], .7, d=.45)   # o facho enche a tela (par do motion)
# alívio
M.sfx('ofegar_cao', A['viralata'], .6, d=A['pergunta'] - A['viralata'])
M.sfx('rabo_batendo', A['abanando'], .8, d=A['raboEnd'] - A['abanando'] + .3)
M.sfx('latido', A['raboEnd'] + .08, .55, n=1, sala='tunel')
M.sfx('rabo_batendo', A['cachorro'], .4, d=1.4)
M.motion()   # sons dos efeitos visuais (motion.json)
M.final()
