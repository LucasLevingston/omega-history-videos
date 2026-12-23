"""SOM da série ÚLTIMA LINHA: música, ambientes e efeitos 100% sintetizados + mix final.

mix.py de um episódio:
    import sys, os
    sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../engine/cine/ultima-linha'))
    from som import *
    M = Mix(sys.argv[1]); A = M.A                      # A = âncoras da timeline.json
    M.musica(seed=3, clima=[(0,'misterio'), (A['x'],'tenso'), (A['y'],'quente')])
    M.amb('onibus_parado', 0, A['curva'])
    M.sfx('catraca', A['catraca'])                     # ganho 1 = nível certo de cada efeito
    M.tensao(A['x'], A['y']); M.silencio(A['y'], A['z'])
    M.final()

TEMPO: sempre o da voz/timeline (segundos). A folga PAD de 0,2 s é somada aqui dentro.
M.sfx(nome|array, t, ganho=1, fim=False, longe=0, sala=None, atravessa=False, **opções do efeito)
    fim=True: o som TERMINA em t (riser). longe=0..1: abafa, afasta. sala='onibus'|'rua'|'quarto': reverberação.
    atravessa=True: a cauda não é cortada quando entra num silencio(). As opções estão na assinatura de cada fx_*.
M.rep(nome, t0, t1, intervalo, ganho, jitter=0.03, **op)   repete (passos, coração...)
M.amb(nome, t0=0, t1=None, ganho=1, fade=0.6, **op)        t1=None vai até o fim
M.silencio(t0, t1, volta=0.7)   música em zero absoluto e ambiente a -18 dB; efeitos iniciados DENTRO dele tocam normal
M.tensao(t0, t1)                cresce até t1 e corta
M.musica(seed, clima)           climas: tenso misterio urgente quente esperanca vazio
M.motion()                      toca os pares sonoros dos efeitos visuais (motion.json) e desliga whoosh/pop automáticos; sem o arquivo, não faz nada.
                                Nada dele soa dentro de silencio(). mix.wav e sfx.wav saem em estéreo por causa do pan (M.estereo = False volta ao mono)
M.auto = False                  desliga whoosh nos dissolves e pop nos rótulos
M.final()                       grava mix/{music,sfx,mix}.wav (sfx inclui ambiente) e imprime as medidas (devolve dict)
`python3 som.py lista` imprime os efeitos com duração, RMS e pico.
"""
import sys, os, json, re, subprocess, inspect, zlib
import numpy as np, scipy.io.wavfile as wf
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
from scipy.ndimage import minimum_filter1d, uniform_filter1d

__all__ = ['Mix', 'np', 'SR', 'PAD', 'EFEITOS', 'AMBIENTES', 'CLIMAS', 'gerar', 'lp', 'hp', 'bp', 'tt', 'env', 'ruido', 'sen', 'nota']
SR, PAD, CAUDA = 48000, 0.2, 1.2
F = np.float32
REF = 0.1          # RMS (ponderado K) da voz dentro do mix, antes do ganho final
TAU = 2 * np.pi

# ================= base =================
_sos = {}
def _flt(x, w, tipo, o=2):
    k = (str(w), tipo, o)
    if k not in _sos: _sos[k] = butter(o, w, tipo, fs=SR, output='sos')
    return sosfilt(_sos[k], x).astype(F)
def lp(x, f, o=2): return _flt(x, f, 'low', o)
def hp(x, f, o=2): return _flt(x, f, 'high', o)
def bp(x, a, b, o=2): return _flt(x, [a, b], 'band', o)
def tt(d): return np.arange(int(SR * d)) / SR
def env(n, a, r):
    e = np.ones(n, F); ia, ir = min(n, int(a * SR)), min(n, int(r * SR))
    if ia: e[:ia] = np.linspace(0, 1, ia)
    if ir: e[-ir:] *= np.linspace(1, 0, ir)
    return e
def ruido(r, d): return r.standard_normal(int(SR * d), dtype=F)
def nota(m): return 440 * 2 ** ((m - 69) / 12)
def sen(f, d, fase=0.0):
    """seno; f pode ser número ou array (glissando com fase contínua)."""
    if np.ndim(f): return np.sin(TAU * np.cumsum(f) / SR + fase).astype(F)
    return np.sin(TAU * f * tt(d) + fase).astype(F)
def serra(f, d, fase=0.0):
    p = np.cumsum(f) / SR if np.ndim(f) else f * tt(d)
    return (2 * ((p + fase) % 1) - 1).astype(F)
def soma(buf, x, t0, g=1.0):
    i = int(round(t0 * SR))
    if i < 0: x = x[-i:]; i = 0
    j = min(len(buf), i + len(x))
    if j > i: buf[i:j] += x[:j - i] * F(g)
def lento(r, d, passo, a=0.0, b=1.0):
    """curva aleatória suave entre a e b, um ponto novo a cada `passo` s."""
    k = int(d / passo) + 3
    return np.interp(tt(d), np.arange(k) * passo, r.uniform(a, b, k)).astype(F)
def sino(freqs, decs, amps, d):
    y = tt(d); return sum(a * np.sin(TAU * f * y) * np.exp(-y * k) for f, k, a in zip(freqs, decs, amps)).astype(F)
def estalo(r, d, a, b, k):
    return bp(ruido(r, d), a, b) * np.exp(-tt(d) * k).astype(F)
def formantes(x, fs, larg=0.18):
    return sum(bp(x, f * (1 - larg), f * (1 + larg)) * g for f, g in fs)
def cola(partes, d):
    b = np.zeros(int(SR * d), F)
    for x, t, g in partes: soma(b, x, t, g)
    return b

# ponderação K (BS.1770, coeficientes para 48 kHz)
_K = np.array([[1.53512485958697, -2.69169618940638, 1.19839281085285, 1, -1.69065929318241, 0.73248077421585],
               [1, -2, 1, 1, -1.99004745483398, 0.99007225036621]])
def kpond(x): return sosfilt(_K, x).astype(F)
def _jan(x, w=0.05):
    n = int(w * SR); m = -(-len(x) // n); y = np.zeros(m * n, F); y[:len(x)] = x
    return np.mean(y.reshape(m, n) ** 2, 1)
def nivel(x):
    """RMS ponderado K das janelas ativas (até 15 dB abaixo da mais forte)."""
    e = _jan(kpond(x)); a = e > e.max() * 10 ** -1.5
    return float(np.sqrt(e[a].mean() + 1e-20)) if a.any() else 1e-10
def lufs(x):
    e = _jan(kpond(x), 0.1); b = np.convolve(e, np.ones(4) / 4, 'valid') + 1e-15
    L = -0.691 + 10 * np.log10(b); b = b[L > -70]
    L = -0.691 + 10 * np.log10(b); g = b[L > -0.691 + 10 * np.log10(b.mean()) - 10]
    return float(-0.691 + 10 * np.log10(g.mean()))
def dB(x): return 20 * np.log10(max(float(x), 1e-9))
def limitar(x, teto, jan=0.012, tp=False):
    """limitador com antecipação, sem distorcer: nunca passa do teto (tp=True mede o pico entre amostras)."""
    a = np.abs(x)
    if tp: a = np.maximum(a, np.abs(resample_poly(x, 4, 1)[:4 * len(x)]).reshape(-1, 4).max(1))
    if a.max() <= teto: return x
    w = int(jan * SR) | 1
    g = np.minimum(1, teto / np.maximum(a, 1e-9))
    g = uniform_filter1d(minimum_filter1d(g, w), w)
    return (x * g).astype(F)

_ir = {}
def sala_(x, tipo, umido=None):
    d, corte, u = {'onibus': (0.35, 3500, .22), 'rua': (1.6, 1800, .30), 'quarto': (0.5, 2600, .2)}[tipo]
    if tipo not in _ir:
        h = lp(ruido(np.random.default_rng(77), d), corte) * np.exp(-tt(d) * 6.9 / d).astype(F)
        h[:int(.006 * SR)] = 0; _ir[tipo] = h / np.sqrt(np.sum(h ** 2))
    h = _ir[tipo]; u = u if umido is None else umido
    y = fftconvolve(x, h).astype(F) * F(u); y[:len(x)] += x * F(1 - u * .5)
    return y

# ================= EFEITOS (fx_nome(r, ...)): r = gerador aleatório do evento =================
def fx_catraca(r, dentes=6):
    ps, t = [], 0.0
    for k in range(dentes):
        m = sino([1850 * r.uniform(.96, 1.04), 2930, 4410], [70, 90, 120], [.5, .4, .25], .09) + estalo(r, .09, 1200, 7000, 130) * .8
        ps.append((m, t, .6 + .08 * k)); t += .075 * r.uniform(.85, 1.15) * (1 + k * .06)
    bat = sino([140, 310, 730, 1240], [18, 22, 26, 30], [.9, .5, .3, .2], .4) + estalo(r, .4, 200, 3000, 40)
    return cola(ps + [(bat, t + .03, 1.1)], t + .45)
def fx_tosse(r, n=2, abafo=1700):
    ps, t = [], 0.0
    for k in range(n):
        d = r.uniform(.24, .32); y = tt(d)
        e = (np.minimum(y / .012, 1) * np.exp(-y * 13) + .25 * np.exp(-((y - d * .62) / .04) ** 2)).astype(F)
        voz = serra(np.linspace(165, 95, len(y)) * (1 + .06 * lento(r, d, .015, -1, 1)), d) * .5 + ruido(r, d) * .9
        ps.append((formantes(voz, [(520, 1), (1150, .7), (2300, .35)], .3) * e, t, 1 - .22 * k)); t += d + r.uniform(.03, .1)
    return lp(cola(ps, t + .1), abafo)
def fx_passo_onibus(r):
    b = sino([82 * r.uniform(.9, 1.1), 164, 247], [26, 30, 40], [1, .5, .25], .3)
    b += estalo(r, .3, 250, 1600, 45) * .8
    ras = estalo(r, .3, 1200, 5000, 14) * env(int(.3 * SR), .05, .1) * .22
    ch = sino([2100, 3170], [40, 55], [.06, .05], .3)
    return cola([(b, 0, 1), (ras, .03, 1), (ch, .015, 1)], .36)
def fx_clique_lanterna(r):
    c = lambda f: sino([f, f * 1.7], [180, 230], [.5, .3], .05) + estalo(r, .05, 2000, 9000, 160)
    return cola([(c(2300), 0, .55), (c(3100), .055, 1)], .12)
def fx_botao(r):
    return cola([(estalo(r, .08, 900, 5000, 90) + sino([420, 1300], [60, 90], [.6, .4], .08), 0, 1),
                 (estalo(r, .06, 1500, 6000, 130), .11, .45)], .19)
def fx_bipe(r, n=2, f=2900, d=.09, gap=.13):
    b = (sen(f, d) + .25 * sen(2 * f, d)) * env(int(d * SR), .004, .02)
    return cola([(b, k * (d + gap), 1) for k in range(n)], n * (d + gap))
def fx_porta_pneumatica(r):
    d = 1.5; y = tt(d)
    ar = bp(ruido(r, d), 1800, 9000) * (np.minimum(y / .02, 1) * np.exp(-y * 3.2)).astype(F)
    ar += bp(ruido(r, d), 500, 1500) * np.exp(-((y - .5) / .3) ** 2).astype(F) * .45
    ch = lambda: estalo(r, .12, 400, 3500, 45) + sino([210, 560, 1430], [30, 40, 60], [.6, .3, .2], .12)
    bat = sino([68, 131, 290], [14, 18, 30], [1, .6, .3], .4) + estalo(r, .4, 150, 1800, 30)
    return cola([(ar, 0, .8), (ch(), .32, .35), (ch(), .52, .4), (ch(), .7, .35), (bat, .98, 1)], 1.6)
def fx_freio_ar(r):
    d = 1.1; y = tt(d); e = (np.minimum(y / .008, 1) * (np.exp(-y * 5) + .25 * np.exp(-y * 1.8))).astype(F)
    x = bp(ruido(r, d), 2500, 11000) + bp(ruido(r, d), 700, 2200) * .5
    return cola([(x * e * env(len(y), 0, .2), 0, 1), (estalo(r, .06, 500, 4000, 90), 0, .8)], d)
def fx_vibracao_celular(r, n=2, d=.45, gap=.25):
    v = np.tanh(3 * sen(172, d)) * .5 + bp(ruido(r, d), 900, 3500) * (sen(172, d) > .4) * .5
    v = v * env(int(d * SR), .03, .06)
    return cola([(v, k * (d + gap), 1) for k in range(n)], n * (d + gap))
def fx_msg(r):
    p = lambda f: sino([f, 2 * f, 3.01 * f], [9, 14, 24], [.6, .2, .08], .5)
    return cola([(p(nota(81)), 0, .8), (p(nota(88)), .11, 1)], .65)
def fx_sinal_caiu(r):
    ps = [((sen(f, .15) + .3 * sen(3 * f, .15)) * env(int(.15 * SR), .005, .04), k * .19, 1 - .12 * k) for k, f in enumerate([880, 659, 440])]
    y = tt(.4); ch = bp(ruido(r, .4), 1200, 7000) * (lento(r, .4, .012) > .45) * np.exp(-y * 8).astype(F)
    return cola(ps + [(ch, .56, .45)], 1.0)
def fx_luzes_apagando(r, n=6, d=2.6):
    """n relés em sequência, do mais perto ao mais longe; d = tempo entre o 1º e o último."""
    ps = []
    for k in range(n):
        t = d * k / max(1, n - 1) + (r.uniform(-.04, .04) if 0 < k < n - 1 else .04)
        q = 1 - .5 * k / n
        c = estalo(r, .7, 700, 5000, 70) * 1.2 + sino([92, 184, 910], [9, 13, 45], [.9, .5, .4], .7)
        y = tt(.7); c += sen(120 * np.exp(-y * 1.5), .7) * np.exp(-y * 6).astype(F) * .3
        ps.append((lp(c, 9000 * q ** 2 + 700), t, q))
    return sala_(cola(ps, d + .8), 'rua', .28)
def fx_papel(r, d=.9):
    e = lento(r, d, .05) ** 2; gr = (r.random(int(d * SR), dtype=F) > .9985) * r.uniform(.3, 1, int(d * SR)).astype(F) * 9
    return hp(bp(ruido(r, d), 1500, 9000) * e * .5 + bp(gr, 1200, 10000), 700) * env(int(d * SR), .04, .15)
def fx_caneta(r, d=1.2):
    y = tt(d); vel = np.abs(np.sin(TAU * np.cumsum(lento(r, d, .18, 2.2, 4.2)) / SR)).astype(F)
    x = bp(ruido(r, d), 1800, 6500) * vel ** 1.5 + bp(ruido(r, d), 350, 900) * vel * .35
    return x * (lento(r, d, .15) > .12) * env(len(y), .02, .08)
def fx_grave(r, d=2.4):
    y = tt(d); x = sen(30 + 32 * np.exp(-y * 5), d) * np.exp(-y * 1.7)
    x = np.tanh(2.2 * x) * .8 + lp(ruido(r, d), 220) * np.exp(-y * 4) * 1.2 + estalo(r, d, 100, 900, 22) * .5
    return (x * env(len(y), .002, .5)).astype(F)
def fx_alerta_combustivel(r, n=3):
    p = lambda f: sino([f, 2 * f, 2.76 * f], [5, 9, 14], [.7, .22, .1], .5)
    ps = []
    for k in range(n): ps += [(p(1175), k * .62, 1), (p(932), k * .62 + .2, .9)]
    return cola(ps, n * .62 + .25)
def fx_pano_molhado(r, d=2.4, ciclo=1.2):
    """vai (agudo) e vem (grave); um ciclo = uma ida e volta."""
    p = tt(d) / ciclo * TAU; v = (np.abs(np.sin(p)) ** 1.4).astype(F); ida = (np.sin(p) > 0).astype(F); ida = lp(ida, 12)
    x = bp(ruido(r, d), 900, 3200) * ida + bp(ruido(r, d), 450, 1700) * (1 - ida) * 1.1
    gu = sen(np.where(np.sin(p) > 0, 760, 610) + 240 * v, d) * v ** 5 * lento(r, d, .11) ** 2 * .22   # guincho no vidro
    pingo = (r.random(int(d * SR), dtype=F) > .99975).astype(F) * 14
    return (x * v * (.7 + .3 * lento(r, d, .02)) + gu + bp(pingo, 700, 2200) * v) * env(int(d * SR), .03, .1)
def fx_bomba_combustivel(r, d=4.0):
    y = tt(d); rpm = 1 - np.exp(-y * 5)
    m = serra(57 * rpm + .5, d) * .35 + sen(171 * rpm, d) * .3 + sen(342 * rpm, d) * .16
    m = lp(m, 900) * (.85 + .15 * sen(11, d))
    liq = bp(ruido(r, d), 500, 2600) * lento(r, d, .04, .5, 1) * (1 - np.exp(-np.maximum(y - .35, 0) * 6)).astype(F) * .33
    x = (m + liq) * env(len(y), .02, .25)
    c = estalo(r, .15, 300, 3500, 45) + sino([190, 640], [30, 45], [.8, .4], .15)
    return cola([(x, .08, 1), (c, 0, 1), (c, d - .05, .9)], d + .15)
def fx_contador(r, d=3.0, taxa=9.0, para=True):
    """visor mecânico/digital girando; para=True desacelera no fim."""
    n = int(d * taxa); u = np.arange(n) / n; ts = d * (u ** 1.0 if not para else 1 - (1 - u) ** .72)
    ts = np.sort(d - ts[::-1]) if para == 'acelera' else ts
    ps = []
    for k, t in enumerate(ts):
        f = 1900 if k % 10 else 1250
        ps.append((sino([f, f * 2.3], [150, 210], [.5, .3], .045) + estalo(r, .045, 2000, 8000, 170) * .7, float(t), .8 if k % 10 else 1.15))
    return cola(ps, d + .06)
def fx_toque_celular(r, d=3.6):
    """toque de forró original da série (lá maior, 132 bpm, 4 compassos de 2/4, repete até d)."""
    s = 60 / 132 / 4
    mel = [(76, 2), (81, 1), (81, 2), (85, 1), (83, 2), (81, 3), (78, 3), (76, 2),
           (78, 2), (81, 1), (83, 2), (86, 1), (85, 2), (83, 1), (85, 1), (83, 1), (81, 5)]
    b = np.zeros(int(SR * d), F); loop = 32 * s
    for volta in range(int(d / loop) + 1):
        t = volta * loop
        for m, q in mel:
            n = q * s * .92
            for mm, g in ((m, 1), (m - (4 if m in (85, 78) else 3 if m in (76, 81, 83) else 5), .38)):   # sanfona em terças
                f = nota(mm); v = np.tanh(2.5 * (sen(f * 1.004, n) + sen(f * .996, n))) * .5
                soma(b, v * env(len(v), .008, .03), t, g * .5)
            t += q * s
        for c in range(4):
            for q, g in ((0, 1), (3, .8), (6, .55)):                                                    # zabumba (baião)
                soma(b, sino([190, 380], [22, 30], [1, .4], .16), volta * loop + (c * 8 + q) * s, .8 * g)
            for q in range(0, 8, 2):                                                                    # triângulo
                soma(b, sino([5200, 7900], [28 if q % 4 else 60] * 2, [.5, .3], .12), volta * loop + (c * 8 + q) * s, .22)
    return np.tanh(1.3 * bp(b, 380, 7500)) * env(len(b), .005, .04)                                      # alto-falante pequeno
def fx_respiracao(r, n=2, ciclo=1.9, tremor=.25):
    ps = []
    for k in range(n):
        for t, d, fs, g in ((0, ciclo * .4, [(900, .6), (1900, 1), (3600, .5)], .7), (ciclo * .47, ciclo * .46, [(600, 1), (1300, .8), (2600, .35)], 1)):
            y = tt(d); e = np.sin(np.pi * (y / d) ** .7) ** 1.5 * (1 - tremor * lento(r, d, .05))
            ps.append((formantes(ruido(r, d), fs, .3) * e.astype(F), k * ciclo + t, g))
    return cola(ps, n * ciclo)
def fx_gemido_grupo(r, d=2.6, vozes=7):
    b = np.zeros(int(SR * (d + .3)), F)
    for k in range(vozes):
        dd = d * r.uniform(.6, .9); y = tt(dd); f0 = r.uniform(68, 128)
        f = f0 * (1 + .18 * np.sin(np.pi * y / dd) - .12 * y / dd) * (1 + .03 * lento(r, dd, .04, -1, 1))
        x = serra(f, dd) * (.7 + .3 * lento(r, dd, .02)) + ruido(r, dd) * .25
        a = r.uniform(.88, 1.12); x = formantes(x, [(430 * a, 1), (820 * a, .7), (2300 * a, .16)], .16)
        soma(b, x * (np.sin(np.pi * y / dd) ** 1.3).astype(F), r.uniform(0, d - dd), r.uniform(.5, 1))
    return sala_(lp(b, 2600), 'rua', .35)
def fx_virada(r, n=20):
    """vinte cabeças viram juntas: tecidos + estalos de pescoço num só golpe, e o grave embaixo."""
    ps = []
    for k in range(n):
        t = float(np.clip(r.normal(.13, .035), .02, .26)); d = r.uniform(.1, .17); y = tt(d)
        ps.append((bp(ruido(r, d), r.uniform(500, 900), r.uniform(2800, 5500)) * (np.sin(np.pi * (y / d) ** .5) ** 2).astype(F), t - .02, r.uniform(.25, .6)))
        if k % 2: ps.append((sino([r.uniform(900, 1700), r.uniform(2100, 3300)], [160, 210], [.6, .4], .05), t + .07, r.uniform(.3, .7)))
    return sala_(cola(ps + [(fx_grave(r, 1.8), .17, .85)], 2.0), 'rua', .2)
def fx_whoosh(r, d=.8):
    y = tt(d) / d; e = np.sin(np.pi * y ** .85) ** 2; n = ruido(r, d); c = y.astype(F)
    return ((bp(n, 250, 1100) * (1 - c) + bp(n, 700, 4200) * c) * e).astype(F)
def fx_pop(r):
    y = tt(.12); return (sen(480 + 520 * np.exp(-y * 45), .12) * np.exp(-y * 38) * np.minimum(y / .002, 1)).astype(F)
def fx_coracao(r, n=2, bpm=66):
    def b(f, g): y = tt(.3); return ((np.tanh(2 * sen(f + 45 * np.exp(-y * 30), .3)) * np.exp(-y * 15)) * g).astype(F) * env(len(y), .003, .05)
    s = 60 / bpm; return cola([p for k in range(n) for p in ((b(50, 1), k * s, 1), (b(44, .65), k * s + .26 * min(1, s), 1))], n * s)
def fx_riser(r, d=2.0):
    u = tt(d) / d; n = ruido(r, d); c = u.astype(F)
    x = bp(n, 300, 1200) * (1 - c) + bp(n, 1200, 6000) * c + (sen(180 * 2 ** (1.6 * u), d) + sen(191 * 2 ** (1.6 * u), d)) * .3
    return (x * u ** 2.4).astype(F) * env(len(u), .01, .025)
def fx_motor_desliga(r):
    d = 1.6; y = tt(d); f = 34 * np.exp(-y * 1.6) + 3
    x = lp(serra(f, d), 260) * np.exp(-y * 1.8) + lp(ruido(r, d), 350) * np.exp(-y * 3) * 1.2
    return cola([(x.astype(F), 0, 1), (estalo(r, .3, 100, 900, 22), 1.05, .5)], d)
def fx_alarme_carro(r, d=6.0):
    y = tt(d); return lp(np.sign(sen(np.where((y * 2.2) % 1 < .5, 760, 980), d)), 2600) * env(len(y), .02, min(d, 2))

# ================= MOTION: pares sonoros de engine/cine/motion.js =================
# zero do som = t do efeito; os acentos caem nas mesmas frações de d que a imagem usa (batida da porta em 0,4·d, pico do chicote em 0,5·d...).
def _sino_g(y, c, l): return np.exp(-((y - c) / l) ** 2).astype(F)
def _varre(r, d, f0, f1, q=.35, n=10):
    """ruído com o filtro andando de f0 a f1 (soma de bandas com janelas que se cruzam)."""
    u = tt(d) / d; b = ruido(r, d); x = np.zeros(len(b), F)
    for k in range(n):
        f = f0 * (f1 / f0) ** (k / (n - 1)); x += bp(b, f * (1 - q), min(f * (1 + q), 20000)) * _sino_g(u, k / (n - 1), .8 / n)
    return x
def fx_varrida(r, d=.55):
    """facho de lanterna: sopro que sobe e desce com um fio de luz por cima."""
    u = tt(d) / d; f = r.uniform(.9, 1.12); e = (np.minimum(u / .05, 1) * (1 - u) ** .8 * (.55 + .45 * np.sin(np.pi * u))).astype(F)
    x = _varre(r, d, 420 * f, 3600 * f) * e; fio = sen(np.linspace(880, 1320, len(u)) * f, d) * np.sin(np.pi * u).astype(F) ** 2 * .035
    return cola([(x, 0, 1), (fio, 0, 1), (estalo(r, .04, 1800, 7000, 170), 0, .22)], d + .05)
def fx_folhas(r, d=.6):
    """porta do ônibus: ar, folhas correndo, batida em 0,4·d, destrava e ar abrindo."""
    a, b = .4 * d, .5 * d; f = r.uniform(.94, 1.07)
    y = tt(a); fe = bp(ruido(r, a), 900, 6500) * (np.minimum(y / .006, 1) * (1 - .6 * y / a)).astype(F) * .55 + lp(ruido(r, a), 260) * .5
    y = tt(d - b); ab = bp(ruido(r, d - b), 1300, 8000) * (np.minimum(y / .012, 1) * np.exp(-y * 9)).astype(F) * .5
    bat = sino([74 * f, 148 * f, 310 * f, 720 * f], [15, 20, 30, 45], [1, .6, .35, .15], .32) + estalo(r, .32, 180, 2400, 38) * .9
    return cola([(fe, 0, 1), (bat, a, 1.25), (estalo(r, .07, 700, 4500, 80), b, .5), (ab, b, 1)], d + .22)
def fx_chicote(r, d=.36):
    """câmera chicoteia: rasgo de ar com o pico no meio e a acomodação grave no fim."""
    u = tt(d) / d; f = r.uniform(.88, 1.14); x = (_varre(r, d, 700 * f, 3800 * f) + bp(ruido(r, d), 250, 900) * .4) * (_sino_g(u, .5, .17) + .10 * np.sin(np.pi * u).astype(F))
    return cola([(x, 0, 1), (sino([95 * f, 190 * f], [24, 34], [.5, .2], .2), .6 * d, .32)], d + .16)
def fx_zoom(r, d=.5, inv=False):
    """atravessar um objeto: tom e ar sobem com o buraco que cresce. inv=True: a cena encolhe para dentro (rápido no começo)."""
    u = tt(d) / d; f = r.uniform(.94, 1.06); e = (np.minimum(u / .04, 1) * (1 - u) ** 1.2).astype(F) if inv else (.16 * np.minimum(u / .04, 1) + _sino_g(u, .78, .22)).astype(F) * np.minimum((1 - u) / .12, 1).astype(F)
    g = 1 - (1 - u) ** 3 if inv else u ** 2; hz = (620 * 2 ** (-1.5 * g) if inv else 150 * 2 ** (1.9 * g)) * f
    x = (_varre(r, d, *((3200, 420) if inv else (320, 3400))) + sen(hz, d) * .22 + sen(hz * 1.5, d) * .08) * e
    fim = sino([1180 * f, 2360 * f], [38, 60], [.35, .12], .12) if inv else sino([88 * f, 176 * f], [16, 26], [.5, .2], .25)
    return cola([(x, 0, 1), (fim, (.8 if inv else .84) * d, .5)], d + .2)
def _dobras(d): return [.5 * d * (m + i * .1 + .27) for m in (0, 1) for i in range(5)]
def fx_dobra(r, d=.6):
    """mapa de papel: cinco dobras abrem, cinco fecham, com farfalhar por baixo."""
    ps = [(bp(ruido(r, d), 1300, 6500) * (lento(r, d, .03, .2, 1) ** 2 * env(int(d * SR), .008, .12)), 0, .55)]
    for k, t in enumerate(_dobras(d)):
        q = r.uniform(.09, .13); f = r.uniform(.85, 1.2)
        ps.append((estalo(r, q, 900 * f, 7500, 42) + bp(ruido(r, q), 320 * f, 900 * f) * np.exp(-tt(q) * 48).astype(F) * .8, t - .008, r.uniform(.6, 1) * (1 if k % 5 in (0, 4) else .7)))
    return cola(ps, d + .1)
def _giz(r, d, n, macio=False):
    """n riscos seguidos; velocidade máxima no meio de cada um, toque em cada virada."""
    p = tt(d) / d * n; v = (.35 + .65 * np.abs(np.sin(np.pi * p))).astype(F); par = lp((p % 2 < 1).astype(F), 40)
    if macio: x = (bp(ruido(r, d), 260, 1100) * par + bp(ruido(r, d), 380, 1700) * (1 - par)) * v
    else:
        x = (bp(ruido(r, d), 1900, 5200) * par + bp(ruido(r, d), 2600, 7000) * (1 - par)) * v * (.6 + .4 * lento(r, d, .004)) + bp(ruido(r, d), 450, 1100) * v * .4
        x += sen(2350 * r.uniform(.94, 1.06) + 260 * np.sin(np.pi * p), d) * v ** 6 * lento(r, d, .05) ** 3 * .10
    ps = [(x * env(len(x), .004, .05), 0, 1)] + [(estalo(r, .04, 300 if macio else 900, 1800 if macio else 6000, 110), k * d / n, r.uniform(.5, .9)) for k in range(n)]
    return cola(ps, d + .05)
def fx_giz(r, d=.55): return _giz(r, d * .94, 9)
def fx_apagador(r, d=.55): return cola([(_giz(r, d * .94, 9, True), 0, 1), (sino([170, 330], [40, 60], [.7, .3], .12), 0, .7)], d + .05)
def fx_giz_curto(r, d=.32): return _giz(r, min(d, .34) * r.uniform(.94, 1.04), 1)
def fx_lampada(r, d=.45):
    """lâmpada falhando: relé e zumbido nos mesmos instantes em que a imagem pisca (0, .12, .40, .70 de d)."""
    y = tt(d); u = y / d; z = (np.tanh(5 * sen(120 * r.uniform(.98, 1.03), d)) * .3 + bp(ruido(r, d), 2400, 6500) * (sen(120, d) > .3) * .5)
    lig = (.5 * (u < .12) + 1.0 * ((u >= .12) & (u < .26)) + 1.0 * ((u >= .4) & (u < .54)) + .7 * ((u >= .7) & (u < .84)) + .3 * (u >= .84) * (1 - u) / .16).astype(F)
    ps = [(z * lp(lig, 220), 0, .55)] + [(estalo(r, .07, 1300, 8000, 95) + sino([r.uniform(1900, 2700), r.uniform(3600, 4800)], [75, 110], [.35, .2], .07), k * d, g) for k, g in ((0, .75), (.12, .9), (.4, 1), (.7, .6))]
    return cola(ps, d + .08)
def fx_pano_umido(r, d=.6):
    """pano molhado em três passadas (0–.28, .39–.61, .72–1 do caminho), com guincho no vidro e respingo."""
    q = tt(d) / (.96 * d); v = np.zeros(len(q), F); ps = []
    for a, b in ((-.06, .30), (.37, .63), (.70, 1.02)): v += np.where((q > a) & (q < b), np.sin(np.pi * np.clip((q - a) / (b - a), 0, 1)) ** .7, 0).astype(F)
    v = lp(np.maximum(v, .12), 60); x = bp(ruido(r, d), 420, 2600) * v * (.75 + .25 * lento(r, d, .015)) + sen(640 * r.uniform(.9, 1.1) + 420 * v, d) * v ** 6 * .10
    for _ in range(5): t = r.uniform(.12, .9) * d; f = r.uniform(900, 1900); w = tt(.05); ps.append((sen(f * (1 + 6 * w), .05) * np.exp(-w * 90).astype(F), t, r.uniform(.08, .2)))
    return cola([(x * env(len(x), .004, .06), 0, 1), (estalo(r, .06, 250, 1500, 70), 0, .8)] + ps, d + .05)
def fx_sopro(r, d=.5):
    """dissolve: só ar, sem ataque marcado."""
    u = tt(d) / d; f = r.uniform(.85, 1.15); return _varre(r, d, 480 * f, 1100 * f) * (np.sin(np.pi * u ** .8) ** 1.5).astype(F)
def fx_mola(r, d=.45):
    """palavra que salta: toque redondo com a sobra da mola."""
    y = tt(.24); f = 392 * r.uniform(.97, 1.03) * (1 + .30 * np.exp(-y * 22) * np.cos(TAU * 11 * y))
    return ((sen(f, .24) + .28 * sen(2.01 * f, .24)) * np.exp(-y * 17) * np.minimum(y / .003, 1)).astype(F) + estalo(r, .24, 1500, 5000, 160) * .12
def fx_cintilar(r, d=.5):
    """brilho no metal: três sinos pequenos em cascata."""
    b = nota(93) * r.uniform(.98, 1.02); ps = [(sino([b * m, b * m * 2.76], [11, 22], [.6, .18], .42), k * .045 * r.uniform(.85, 1.15), g) for k, (m, g) in enumerate(((1, 1), (1.498, .7), (2, .5)))]
    return cola(ps + [(estalo(r, .05, 4000, 12000, 120), 0, .3)], .55)
def fx_sub_impacto(r, d=.8):
    q = .85; y = tt(q); x = np.tanh(2 * sen(42 * r.uniform(.95, 1.05) + 60 * np.exp(-y * 26), q)) * np.exp(-y * 5.5)
    return ((x + lp(ruido(r, q), 420) * np.exp(-y * 16) * 1.1 + estalo(r, q, 300, 1800, 55) * .45) * env(len(y), .001, .2)).astype(F)
def fx_tique(r, d=.1):
    f = 1500 * r.uniform(.97, 1.03); return sino([f, f * 2.3, f * .5], [85, 130, 60], [.6, .25, .35], .09) + estalo(r, .09, 1800, 7000, 180) * .6
def fx_faisca(r, d=.8):
    """curto no letreiro: estouro e estalinhos que rareiam."""
    d = min(d, .7); y = tt(.16); arco = bp(np.tanh(6 * sen(120, .16)) + ruido(r, .16), 1500, 9000) * np.exp(-y * 20).astype(F)
    return cola([(estalo(r, .09, 900, 10000, 60), 0, 1), (arco, 0, .7)] + [(estalo(r, .03, 2500, 11000, 220), .03 + (d - .08) * r.random() ** 1.8, r.uniform(.2, .7)) for _ in range(16)], d)
def _tac(r, f, g=1): return (sino([f, f * 2.4], [140, 200], [.5, .25], .04) + estalo(r, .04, 1600, 7000, 170) * .6) * F(g)
def fx_contagem(r, d=.6, ini=0.0):
    """números correndo: um toque por passo, desacelerando junto com o easeOut da imagem."""
    n = int(np.clip(d * 18, 6, 14)); f = 1250 * r.uniform(.96, 1.04)
    return cola([(_tac(r, f * (1.35 if k == n - 1 else 1 + .02 * k)), ini + (d - ini) * (1 - (1 - k / n) ** (1 / 3)), 1 if k == n - 1 else .6) for k in range(n)], d + .06)
def fx_letras(r, d=.4):
    """rótulo: a placa cai, o fundo desenrola, as letras batem em cascata."""
    f = r.uniform(.92, 1.1); y = tt(.22); ro = bp(ruido(r, .22), 900, 4200) * (np.minimum(y / .006, 1) * np.exp(-y * 12)).astype(F)
    ps = [(sino([210 * f, 430 * f], [38, 55], [.8, .3], .14) + estalo(r, .14, 500, 3500, 80) * .6, 0, .9), (ro, 0, .35)]
    return cola(ps + [(_tac(r, 1700 * f * r.uniform(.9, 1.12)), .075 + k * .031 * r.uniform(.85, 1.15), .42 * (1 - .06 * k)) for k in range(7)], .4)
def fx_letras_contagem(r, d=.8): return cola([(fx_letras(r), 0, .8), (fx_contagem(r, d, .1), 0, .8)], d + .1)

# nome: (função, nível em dB em relação à voz com ganho 1)
EFEITOS = {n: (globals()['fx_' + n], db) for n, db in dict(
    catraca=-9, tosse=-10, passo_onibus=-13, clique_lanterna=-11, porta_pneumatica=-10, botao=-10, bipe=-13,
    vibracao_celular=-11, msg=-11, sinal_caiu=-12, luzes_apagando=-8, papel=-16, caneta=-17, grave=-7,
    alerta_combustivel=-10, pano_molhado=-13, bomba_combustivel=-15, contador=-15, toque_celular=-8,
    respiracao=-15, gemido_grupo=-12, virada=-6, whoosh=-17, pop=-15, coracao=-11, riser=-10, freio_ar=-13,
    motor_desliga=-11, alarme_carro=-20).items()}
EFEITOS['tosse_abafada'] = EFEITOS['tosse']
MOTION = dict(varrida=-14, folhas=-12, chicote=-13, zoom=-14, dobra=-14, giz=-16, apagador=-16, giz_curto=-16, lampada=-14, pano_umido=-14, sopro=-16,
              mola=-15, cintilar=-16, sub_impacto=-10, tique=-15, faisca=-15, contagem=-16, letras=-15, letras_contagem=-15)
EFEITOS.update({n: (globals()['fx_' + n], db) for n, db in MOTION.items()})

def gerar(nome, seed=0, **op):
    """efeito calibrado: nível K = REF + dB da tabela; pico no máximo 18 dB acima disso."""
    if nome not in EFEITOS: raise KeyError(f"efeito '{nome}' não existe. Disponíveis: {', '.join(sorted(EFEITOS))}")
    f, db = EFEITOS[nome]
    return _calibra(f(np.random.default_rng(seed), **op), db)
def ataque(x):
    """segundos até o som se fazer ouvir: envelope de 2 ms passa de 25% do maior valor dos primeiros 60 ms."""
    e = uniform_filter1d(np.abs(x[:int(.06 * SR)]), int(.002 * SR)); return float(np.argmax(e > .25 * e.max())) / SR if e.size else 0.0
def _afina(x, semitons):
    k = 2 ** (semitons / 12); return np.interp(np.arange(int(len(x) / k)) * k, np.arange(len(x)), x).astype(F)
def _calibra(x, db):
    x = hp(np.asarray(x, F), 28); alvo = REF * 10 ** (db / 20)
    x = x * F(alvo / max(nivel(x), 1e-9))
    x = limitar(x, alvo * 10 ** (18 / 20), .004)
    e = min(len(x), int(.004 * SR)); x[-e:] *= np.linspace(1, 0, e, dtype=F)
    return x

# ================= AMBIENTES =================
def _grilos(r, d, n=4, corte=5200):
    b = np.zeros(int(SR * d), F); y = tt(d)
    for k in range(n):
        f, per, tr = r.uniform(3900, 4900), r.uniform(.55, 1.1), r.uniform(26, 34); u = (y + r.uniform(0, 1)) % per
        e = np.where(u < 3 / tr, np.sin(np.pi * ((u * tr) % 1)) ** 2, 0).astype(F)
        b += sen(f, d) * e * lento(r, d, 3.0, .15, 1) * r.uniform(.4, 1)
    return lp(b, corte)
def _vento(r, d, a=180, b=900):
    g = lento(r, d, 1.7, .15, 1)
    return bp(ruido(r, d), a, b) * g + bp(ruido(r, d), b, b * 2) * g ** 3 * .35
def _hum(d, f=120, amps=(1, .55, .3, .22, .12)):
    return sum(sen(f * (k + 1), d, k) * a for k, a in enumerate(amps))
def _esparso(r, d, media, faz):
    b = np.zeros(int(SR * d), F); t = r.exponential(media)
    while t < d: x, g = faz(); soma(b, x, t, g); t += .15 + r.exponential(media)
    return b
def amb_onibus_parado(r, d, motor=False):
    """motor desligado: ar parado, vento abafado na lata, metal esfriando. motor=True: marcha lenta."""
    x = lp(_vento(r, d, 120, 500), 700) * 1.0 + lp(ruido(r, d), 300) * .5
    x += _esparso(r, d, 1.6, lambda: (sino([r.uniform(1500, 3200), r.uniform(3400, 5000)], [90, 130], [.6, .3], .08), r.uniform(.15, .5)))
    x += _esparso(r, d, 6, lambda: (lp(serra(np.linspace(1, r.uniform(1.1, 1.4), int(.35 * SR)) * r.uniform(70, 110), .35), 900) * env(int(.35 * SR), .1, .2), .25))
    if motor: x += _motor(r, d, 27, 28.5) * 1.6
    return x
def _motor(r, d, a, b):
    f = lento(r, d, 2.5, a, b); m = serra(f, d) * .6 + serra(f * 2, d, .3) * .35 + ruido(r, d) * (.35 + .3 * serra(f, d))
    return lp(m, 420) + bp(m, 420, 1100) * .25
def amb_onibus_andando(r, d):
    x = _motor(r, d, 38, 52) + bp(ruido(r, d), 120, 700) * lento(r, d, .8, .5, .9) * .8
    vib = bp(ruido(r, d), 1400, 3200) * (sen(23, d) > .5) * lento(r, d, .5) ** 3 * .35       # janela tremendo
    bu = lambda: (sino([58, 117, 260], [14, 18, 28], [1, .5, .3], .4) + estalo(r, .4, 500, 2600, 26) * .4, r.uniform(.5, 1.3))
    return x + vib + _esparso(r, d, 2.6, bu)
def amb_rua_madrugada(r, d):
    return _vento(r, d) * 1.0 + _grilos(r, d) * .17 + _hum(d) * .05 * lento(r, d, 2, .7, 1)
def amb_posto(r, d):
    fal = np.where(lento(r, d, .06) > .16, 1, .25) * np.where(lento(r, d, 1.1) > .25, 1, .55); fal = lp(fal, 60)
    neon = np.tanh(4 * _hum(d, 120, (1, .3, .2))) * .12 + bp(ruido(r, d), 2500, 6500) * (sen(120, d) > .7) * .14
    y = tt(d); gel = (sen(58.5, d) * .3 + sen(117, d) * .28 + sen(234, d) * .1) * (.8 + .2 * sen(.7, d)) + lp(ruido(r, d), 400) * .12
    return neon * fal + gel + _vento(r, d) * .28 + _grilos(r, d, 2) * .05
def amb_quarto(r, d):
    x = lp(ruido(r, d), 350) * .16 + lp(_grilos(r, d, 3), 4300) * .07
    ti = [cola([(estalo(r, .07, a, b, 110), 0, 1), (sino([f, f * 2.4], [70, 110], [.5, .25], .07), 0, .8)], .07) for a, b, f in ((1500, 5000, 1450), (1100, 3800, 1120))]
    for k in range(int(d) + 1): soma(x, ti[k % 2], k + .3, .5)
    return sala_(x, 'quarto')[:len(x)]
def amb_cidade_alta(r, d):
    x = _vento(r, d, 140, 700) * 1.0 + lp(ruido(r, d), 160) * 1.3 + _hum(d, 60, (.3, .5, .1)) * .1
    def cao():
        y = tt(.17); l = bp(serra(520 - 900 * y, .17) + ruido(r, .17) * .5, 400, 1300) * np.sin(np.pi * y / .17).astype(F)
        return lp(sala_(cola([(l, k * .33, 1) for k in range(r.integers(2, 4))], 1.2), 'rua', .7), 1100), .22
    return x + _esparso(r, d, 5, cao)
AMBIENTES = {n: (globals()['amb_' + n], db) for n, db in dict(
    onibus_parado=-27, onibus_andando=-21, rua_madrugada=-24, posto=-23, quarto=-25, cidade_alta=-23).items()}

# ================= MÚSICA =================
#               drone pulso cordas motivo ostin trem  ar   pad  piano
CLIMAS = dict(
    tenso     = (1.0, .75,  .75,  .65,   .30,  .22, .35, 0,   0),
    misterio  = (.85, .20,  .50,  .90,   0,    .08, .60, 0,   0),
    urgente   = (.90, 1.0,  .75,  .45,   .95,  .45, .30, 0,   0),
    quente    = (.06, 0,    0,    0,     0,    0,   .12, .85, 1.0),
    esperanca = (.20, .15,  .45,  0,     .25,  0,   .10, .60, .70),
    vazio     = (.55, 0,    0,    .30,   0,    0,   1.0, 0,   0))
CAM = ('drone', 'pulso', 'cordas', 'motivo', 'ostin', 'trem', 'ar', 'pad', 'piano')
ESCURO = [[38, 45, 50, 53], [34, 41, 46, 50], [31, 43, 46, 50], [33, 40, 45, 49]]          # Dm Bb Gm A
CLARO = [[34, 46, 53, 57], [41, 48, 53, 57], [43, 46, 50, 58], [36, 43, 52, 58]]           # Bb7M F Gm C7
MOTIVO = [62, 65, 64, 69]                                                                  # ré fá mi lá: "última linha"
BEAT = 60 / 64; COMP = 4 * BEAT

def _corda(m, d, r, corte, a, rel):
    vib = 1 + .003 * np.sin(TAU * 5 * tt(d)); f = nota(m) * vib
    x = serra(f, d, r.random()) + serra(f * 1.004, d, r.random()) + serra(f * .9965, d, r.random())
    return lp(lp(x, corte), corte * 1.6) * env(int(d * SR), a, rel)
def _piano(m, d, dec=1.6):
    y = tt(d); f = nota(m)
    x = sum(np.sin(TAU * f * k * (1 + .0004 * k * k) * y) * np.exp(-y * dec * (1 + .55 * k)) * a for k, a in ((1, 1), (2, .4), (3, .16), (4, .07)))
    return (x * np.minimum(y / .006, 1)).astype(F) * env(len(y), 0, .1)

def compor(dur, seed, clima):
    """clima: [(t, nome)] já no tempo do arquivo. Devolve a música sem nivelar com a voz."""
    r = np.random.default_rng(1000 + seed); N = int(SR * dur)
    clima = sorted(clima); clima = [(-9, clima[0][1])] + [c for c in clima if c[0] > 0]
    for _, c in clima:
        if c not in CLIMAS: raise KeyError(f"clima '{c}' não existe. Disponíveis: {', '.join(CLIMAS)}")
    y = tt(dur)
    def ganho(i):
        xs, ys = [], []
        for k, (t, c) in enumerate(clima):
            if k: xs += [max(t - .5, xs[-1] + .01)]; ys += [ys[-1]]
            xs += [max(t + 1.1, xs[-1] + .01) if k else -9]; ys += [CLIMAS[c][i]]
        return np.interp(y, xs, ys).astype(F)
    G = {n: ganho(i) for i, n in enumerate(CAM)}
    em = lambda t: [c for tc, c in clima if tc <= t + .3][-1]
    nb = int(dur / COMP) + 1; giro = int(r.integers(0, 2)) * 2
    ac = [((CLARO if em(b * COMP) in ('quente', 'esperanca') else ESCURO)[(b + giro) % 4]) for b in range(nb)]
    ligado = lambda n, b: G[n][int(b * COMP * SR):int((b + 1) * COMP * SR + SR)].max(initial=0) > 0
    L = {n: np.zeros(N, F) for n in CAM if G[n].max() > 0}
    memo = {}
    def m_(k, f):
        if k not in memo: memo[k] = f()
        return memo[k]
    if 'drone' in L:
        f = nota(26); x = serra(f, dur) + serra(f * 1.006, dur, .4) + serra(2 * f * .997, dur, .7) * .8
        a, b = lp(x, 170), bp(x, 170, 520); L['drone'] = a + b * lento(r, dur, 2.8, .2, 1.1)
    if 'ar' in L: L['ar'] = bp(ruido(r, dur), 500, 1100) * lento(r, dur, 1.3) + bp(ruido(r, dur), 1500, 2600) * lento(r, dur, 1.9) * .35
    if 'trem' in L: L['trem'] = lp(serra(nota(74), dur) + serra(nota(77) * 1.002, dur) * .6, 2400) * (.55 + .45 * sen(8.5, dur)) * lento(r, dur, 2.4, .3, 1)
    bat = fx_coracao(r, 1, 64)
    ritmos = [[0, 1, 1.5, 2], [0, 1.5, 2, 3], [0, .5, 1, 2]]; rit = ritmos[int(r.integers(3))]; desl = int(r.integers(1, 3))
    padrao = [0, 0, 2, 0, 1, 0, 2, 1] if r.random() < .5 else [0, 2, 0, 1, 0, 2, 0, 2]
    arp = [0, 2, 3, 1, 3, 2, 3, 1] if r.random() < .5 else [0, 1, 2, 3, 2, 1, 2, 3]
    for b, ch in enumerate(ac):
        t = b * COMP
        if 'pulso' in L and ligado('pulso', b):
            for k in range(4): soma(L['pulso'], bat, t + k * BEAT, 1 if k % 2 == 0 else .75)
        if 'cordas' in L and ligado('cordas', b):
            for n in ch: soma(L['cordas'], m_(('c', n), lambda: _corda(n, COMP + 1.3, r, 620, 1.1, 1.3)), t, 1 if n < 45 else .6)
        if 'pad' in L and ligado('pad', b):
            for n in ch: soma(L['pad'], m_(('p', n), lambda: _corda(n + (12 if n < 46 else 0), COMP + 1.6, r, 900, 1.4, 1.6)), t, .6)
        if 'ostin' in L and ligado('ostin', b):
            for k in range(8):
                n = [ch[0] + 12, ch[1], ch[2]][padrao[k]]
                soma(L['ostin'], m_(('o', n), lambda: _corda(n, .4, r, 1100, .012, .28)), t + k * BEAT / 2, 1 if k % 4 == 0 else .65)
        if 'motivo' in L and ligado('motivo', b) and b % 3 == desl % 3 and t + 5 < dur + 2:
            ult = MOTIVO[3] - (12 if (b // 3) % 2 else 0)
            for q, n in zip(rit, MOTIVO[:3] + [ult]):
                nt = m_(('m', n), lambda: _piano(n, 3.0, 1.1) + sen(nota(n + 12) * 1.002, 3.0) * np.exp(-tt(3.0) * 2.2).astype(F) * .15)
                soma(L['motivo'], nt, t + q * BEAT); soma(L['motivo'], nt, t + (q + .75) * BEAT, .28)
        if 'piano' in L and ligado('piano', b):
            for k in range(8):
                n = ch[arp[k]] + 12; soma(L['piano'], m_(('a', n), lambda: _piano(n, 2.4, 1.4)), t + k * BEAT / 2 + r.uniform(0, .012), .5 + .12 * r.random())
            if b % 2 == 0:
                for q, n in zip([0, 1, 1.5, 2], MOTIVO): soma(L['piano'], m_(('a', n + 12), lambda: _piano(n + 12, 2.4, 1.4)), t + q * BEAT, .8)
    out = np.zeros(N, F)
    db = dict(drone=-3, pulso=-5, cordas=-3, motivo=-3, ostin=-5, trem=-10, ar=-11, pad=-6, piano=-1)
    for n, x in L.items(): out += x * F(10 ** (db[n] / 20) / max(nivel(x), 1e-9)) * G[n]
    return out
def camada_tensao(d, r):
    """cordas em trêmulo + batida que acelera + sopro subindo; termina no máximo."""
    u = tt(d) / d; e = (u ** 1.7).astype(F)
    st = lp(serra(nota(62) * 2 ** (u * 2 / 12), d) + serra(nota(63) * 2 ** (u * 2 / 12), d) + serra(nota(69) * 2 ** (u * 2 / 12), d) * .7, 1900)
    st = st * (.5 + .5 * sen(7 + 5 * u, d)); x = st / max(nivel(st), 1e-9) * e
    su = fx_riser(r, d); x += su / max(nivel(su), 1e-9) * .5
    b = fx_coracao(r, 1, 200)[:int(.24 * SR)]; b = b / max(nivel(b), 1e-9); t = 0.0
    while t < d - .1: soma(x, b, t, .5 + .7 * t / d); t += .8 - .5 * (t / d)
    return x * env(len(x), .05, .02)

# ================= MIX =================
class Mix:
    def __init__(self, proj, seed=None):
        self.P = proj
        sr, v = wf.read(os.path.join(proj, 'audio', 'short.wav'))
        v = v.astype(F) / (np.iinfo(v.dtype).max + 1) if v.dtype.kind == 'i' else v.astype(F)
        if v.ndim > 1: v = v.mean(1)
        if sr != SR: v = resample_poly(v, SR, sr).astype(F)
        self.TL = json.load(open(os.path.join(proj, 'timeline.json'))); self.A = self.TL['A']; self.shots = self.TL.get('shots', [])
        self.fim_voz = len(v) / SR; self.DUR = self.fim_voz + CAUDA; self.N = int(round(self.DUR * SR))
        self.seed = zlib.crc32(os.path.basename(os.path.abspath(proj)).encode()) % 9973 if seed is None else seed
        self.v = np.zeros(self.N, F); soma(self.v, v * F(REF / nivel(v)), PAD)
        self.auto = True; self._ev, self._amb, self._sil, self._ten = [], [], [], []; self._mus = (self.seed, [(0, 'tenso')]); self._mot = None; self._pan = {}; self.estereo = False
    def musica(self, seed=None, clima=None):
        self._mus = (self.seed if seed is None else seed, clima or [(0, 'tenso')])
    def silencio(self, t0, t1, volta=0.7):
        if t1 <= t0: raise ValueError(f'silencio: t1 ({t1}) tem de ser maior que t0 ({t0})')
        self._sil.append((t0 + PAD, t1 + PAD, volta))
    def tensao(self, t0, t1):
        if t1 - t0 < .5: raise ValueError(f'tensao precisa de pelo menos 0,5 s ({t0}→{t1})')
        self._ten.append((t0 + PAD, t1 + PAD))
    def sfx(self, nome, t, ganho=1.0, fim=False, longe=0.0, sala=None, atravessa=False, **op):
        s = self.seed * 1000 + len(self._ev)
        x = gerar(nome, s, **op) if isinstance(nome, str) else _calibra(nome, -12)
        rot = nome if isinstance(nome, str) else 'array'
        if fim: t -= len(x) / SR
        if longe: x = sala_(lp(x, 9000 * (1 - longe) ** 2 + 600), 'rua', .5 * longe) * F(10 ** (-.6 * longe))
        if sala: x = sala_(x, sala)
        if not -len(x) / SR < t < self.DUR: print(f'aviso: {rot} em t={t:.2f}s fica fora do vídeo ({self.DUR:.1f}s)')
        self._ev.append((rot, t + PAD, x * F(ganho), atravessa)); return len(x) / SR
    def motion(self, ganho=1.0):
        """toca os pares sonoros de motion.json (engine/cine/exportar.py). Pode ser chamado em qualquer ordem: os sons entram no final(),
        depois de todos os silencio(). '@nome' = o próprio mix.py toca. Com motion.json, whoosh e pop automáticos saem."""
        p = os.path.join(self.P, 'motion.json')
        if not os.path.exists(p): return []
        self._mot = (json.load(open(p)), ganho); self.auto = False; self.estereo = True; return self._mot[0]
    def _toca_motion(self):
        L, g = self._mot; mudos, n = [], 0
        for e in L:
            som = e.get('som')
            if not som or som[0] == '@': continue
            if som not in EFEITOS: raise KeyError(f"motion.json: som '{som}' ({e.get('origem')}) não existe em som.py")
            if self._no_silencio(e['t'] + PAD): mudos.append(e['origem']); continue
            op = dict(e['op']) if isinstance(e.get('op'), dict) else {}
            if 'd' in inspect.signature(EFEITOS[som][0]).parameters: op.setdefault('d', max(.08, e['d']))
            if som == 'zoom' and e.get('tipo') == 'tela_celular': op.setdefault('inv', True)
            x = gerar(som, self.seed * 1000 + 500 + zlib.crc32(f"{e['origem']}{e['t']}".encode()) % 400, **op)
            if e.get('tom'): x = _calibra(_afina(x, e['tom']), EFEITOS[som][1])
            if e.get('pan'): self._pan[len(self._ev)] = float(np.clip(e['pan'], -1, 1))
            self._ev.append((som, e['t'] + PAD - ataque(x), x * F(e.get('ganho', 1) * g), False)); n += 1
        print(f"motion: {n} sons tocados | {sum(1 for e in L if (e.get('som') or '')[:1] == '@')} pelo mix.py (@)" + (f" | mudos no silêncio: {', '.join(mudos)}" if mudos else ''))
    def rep(self, nome, t0, t1, intervalo, ganho=1.0, jitter=.03, **op):
        r = np.random.default_rng(self.seed + int(t0 * 100)); t = t0
        while t < t1: self.sfx(nome, t, ganho * r.uniform(.85, 1.1), **op); t += intervalo + r.uniform(-jitter, jitter)
    def amb(self, nome, t0=0, t1=None, ganho=1.0, fade=0.6, **op):
        if nome not in AMBIENTES: raise KeyError(f"ambiente '{nome}' não existe. Disponíveis: {', '.join(AMBIENTES)}")
        a = 0.0 if t0 <= 0 else t0 + PAD - fade / 2; b = self.DUR if t1 is None else min(self.DUR, t1 + PAD + fade / 2)
        if b - a < .2: raise ValueError(f'amb {nome}: intervalo curto demais ({t0}→{t1})')
        f, db = AMBIENTES[nome]; r = np.random.default_rng(self.seed * 7 + len(self._amb)); d = max(b - a, 1.5)
        x = np.asarray(f(r, d, **op), F)[:int((b - a) * SR)]
        x = limitar(x * F(REF * 10 ** (db / 20) / max(nivel(x), 1e-9)), REF * 10 ** ((db + 16) / 20))
        fd = min(fade, (b - a) / 2)
        self._amb.append((a, x * env(len(x), .05 if t0 <= 0 else fd, fd if b < self.DUR else .05) * F(ganho)))
    def _no_silencio(self, t): return any(a - .05 <= t < b for a, b, _ in self._sil)
    def _porta(self, piso, sobe):
        g = np.ones(self.N, F); i = lambda t: int(np.clip(t * SR, 0, self.N))
        for a, b, volta in self._sil:
            h = np.ones(self.N, F); x0, x1, x2, x3 = i(a - .15), i(a), i(b), i(b + (volta if sobe is None else sobe))
            h[x0:x1] = np.linspace(1, piso, x1 - x0); h[x1:x2] = piso; h[x2:x3] = np.linspace(piso, 1, x3 - x2)
            g = np.minimum(g, h)
        return g
    def final(self, alvo=-14.0):
        N, v = self.N, self.v
        if self._mot: self._toca_motion()
        if self.auto:
            for s in self.shots[1:]:
                if s.get('dis', 0) > 0 and not self._no_silencio(s['t0'] + PAD): self.sfx('whoosh', s['t0'] - .3)
            for s in self.shots:
                for lt in s.get('labels', []):
                    if lt is not None and not self._no_silencio(lt + PAD): self.sfx('pop', lt - .03)
        # voz ativa (janela 50 ms): referência de todas as medidas
        kv = kpond(v); w = int(.05 * SR); fala = uniform_filter1d(np.abs(v), w) > .012
        vr = float(np.sqrt(np.mean(kv[fala] ** 2)))
        duck = uniform_filter1d(uniform_filter1d(fala.astype(F), int(.18 * SR)), int(.12 * SR))
        porta = self._porta(0, None); fim = env(N, 0, .9)
        rel = lambda x, m: dB(np.sqrt(np.mean(kpond(x)[m] ** 2) + 1e-18) / vr) if m.any() else -99.0
        # música: -14 dB sob a voz, respira +2,5 dB nas pausas
        sd, cl = self._mus; mus = compor(self.DUR, sd, [(t + PAD if t > 0 else 0, c) for t, c in cl])
        mus *= 10 ** (-2.5 / 20 * duck); m = fala & (porta > .9)
        mus *= F(10 ** ((-14.5 - rel(mus, m)) / 20))
        for a, b in self._ten:
            i, j = int(a * SR), min(N, int(b * SR)); x = camada_tensao(b - a, np.random.default_rng(sd + int(a * 10)))[:j - i]
            mus[i:j] *= np.linspace(1, 1.45, j - i, dtype=F); mus[i:j] += x * F(vr * 10 ** (-12 / 20)) * (10 ** (-2.5 / 20 * duck[i:j]))
        mus = limitar(mus * env(N, .05, .9), np.abs(v).max() * .5) * porta
        # ambiente
        am = np.zeros(N, F)
        for a, x in self._amb: soma(am, x, a)
        am *= self._porta(.126, .5) * fim
        # efeitos
        fx = np.zeros(N, F); lado = np.zeros(N, F)      # lado = metade da diferença entre os canais (só existe se houver pan)
        for q, (nome, t, x, atr) in enumerate(self._ev):
            if not atr:
                for a, b, _ in self._sil:
                    k = int((a - t) * SR)
                    if .05 * SR < k < len(x): x = x.copy(); f = min(k, int(.2 * SR)); x[k - f:k] *= np.linspace(1, 0, f, dtype=F); x[k:] = 0
            soma(fx, x, t)
            if q in self._pan: soma(lado, x, t, .7 * self._pan[q])
        fx *= 10 ** (-1.5 / 20 * duck); e = uniform_filter1d(kpond(fx) ** 2, w); at = e > (vr * 10 ** (-26 / 20)) ** 2
        aj = float(np.clip(-12 - rel(fx, at), -4, 1.5)) if at.any() else 0.0
        lado *= 10 ** ((aj - 1.5 * duck) / 20) * env(N, .002, .25)
        fx = limitar(fx * F(10 ** (aj / 20)), np.abs(v).max() * .7, .006) * env(N, .002, .25)
        cama = mus + am + fx; mix = v + cama
        # ganho linear + limitador até o alvo; quem confirma é o ebur128 do ffmpeg
        out = os.path.join(self.P, 'mix'); os.makedirs(out, exist_ok=True); arq = os.path.join(out, 'mix.wav')
        grava = lambda p, x: wf.write(p, SR, np.round(np.clip(x, -1, 1) * 32767).astype(np.int16))
        est = lambda m, k: np.stack([m + lado * F(k), m - lado * F(k)], 1) if self.estereo else m     # abre os canais; a soma L+R é o mono de sempre
        est2 = lambda m, k: (lambda z: z * F(min(1, teto / max(np.abs(z).max(), 1e-9))))(est(m, k))
        teto = 10 ** (-1.05 / 20); alvo_m = alvo - (3.01 if self.estereo else 0)                     # dois canais iguais medem 3 dB a mais que um
        g = 10 ** ((alvo_m - lufs(mix)) / 20)
        for _ in range(4):
            for _ in range(3):
                y = limitar(mix * F(g), teto, tp=True); er = alvo_m - lufs(y); g *= 10 ** (er / 20)
                if abs(er) < .05: break
            grava(arq, est2(y, g)); L, tp = medir(arq)
            if abs(alvo - L) < .3: break
            g *= 10 ** ((alvo - L) / 20)
        grava(os.path.join(out, 'music.wav'), limitar(mus * F(g), teto)); grava(os.path.join(out, 'sfx.wav'), est2(limitar((fx + am) * F(g), teto), g))
        z = np.zeros(N, bool)
        for a, b, _ in self._sil: z[int(a * SR):int(b * SR)] = True
        R = dict(lufs=L, pico_real=tp, pico=dB(np.abs(y).max()), musica=rel(mus, m), efeitos=rel(fx, at), pico_efeitos=dB(np.abs(fx).max() / np.abs(v).max()),
                 ambiente=rel(am, porta > .9), cama_sob_voz=rel(cama, fala), limitador=dB(g * np.abs(mix).max()) - dB(teto), duracao=len(y) / SR, ajuste_fx=aj)
        if z.any(): R['silencio_musica'] = dB(np.abs(mus[z]).max()); R['silencio_ambiente'] = rel(am, z)
        print(f"{L:.1f} LUFS | pico {R['pico']:.1f} dBFS (real {tp:.1f} dBTP) | limitador segurou {max(0, R['limitador']):.1f} dB no maior pico | {R['duracao']:.2f}s = voz {self.fim_voz:.2f} + {CAUDA}")
        print(f"relativo à voz (ponderado K): música {R['musica']:.1f} dB | efeitos {R['efeitos']:.1f} dB (pico {R['pico_efeitos']:.1f}, ajuste {aj:+.1f}) | ambiente {'nenhum' if not self._amb else '%.1f dB' % R['ambiente']} | tudo sob a voz {R['cama_sob_voz']:.1f} dB")
        if z.any(): print(f"silêncios: {len(self._sil)} | música {'zero absoluto' if R['silencio_musica'] < -150 else '%.0f dBFS' % R['silencio_musica']} | ambiente {'nenhum' if not self._amb else '%.1f dB' % R['silencio_ambiente']}")
        if abs(L - alvo) > .7: print('ATENÇÃO: fora de ±0,7 LUFS')
        return R

def medir(arq):
    s = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', arq, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = s[s.rfind('Summary:'):]
    return float(re.search(r'I:\s+(-?[\d.]+|-inf)', s)[1]), float(re.search(r'Peak:\s+(-?[\d.]+|-inf)', s)[1])

if __name__ == '__main__' and sys.argv[1:2] == ['lista']:
    import time
    for n in EFEITOS:
        t = time.time(); x = gerar(n, 1); op = [p for p in inspect.signature(EFEITOS[n][0]).parameters if p != 'r']
        print(f"{n:20s} {len(x)/SR:5.2f}s  K {dB(nivel(x)/REF):6.1f}  rms {dB(np.sqrt(np.mean(x**2))/REF):6.1f}  pico {dB(np.abs(x).max()/REF):6.1f} dB rel. voz  {1000*(time.time()-t):4.0f}ms  {', '.join(op)}")
