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
    fim=True: o som TERMINA em t (riser). longe=0..1: abafa, afasta. sala='onibus'|'rua'|'quarto'|'tunel': reverberação.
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
`python3 som.py valida PROJ` refaz o mix numa pasta temporária (não grava nada em PROJ) e confere com o mix/mix.wav que existe:
    LUFS, pico, nível de cada efeito contra a voz no momento em que toca, silêncios, pares com o motion.json e sincronia do ataque.
    Sai com código 1 se houver item em CORRIGIR; CONFERIR = precisa de ouvido/olho (gancho de direção pode ser de propósito).
SONS DOS EPS. 06–09: fx_* depois de "EPS. 06–09" (d = duração; porta_aco e portao_aco batem em t + d) e ambientes tunel_molhado, rua_dia, garagem, estrada.
"""
import sys, os, json, re, subprocess, inspect, zlib
import numpy as np, scipy.io.wavfile as wf
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly, lfilter, iirpeak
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
    d, corte, u = {'onibus': (0.35, 3500, .22), 'rua': (1.6, 1800, .30), 'quarto': (0.5, 2600, .2), 'tunel': (1.3, 3200, .3)}[tipo]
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

# --- frio × calor (ep. 06): transições brasas, geada, palma e racha ---
def _crepitar(r, d, n, a, b): return [(estalo(r, .05, a, b, r.uniform(120, 260)), d * r.random(), r.uniform(.2, .8)) for _ in range(n)]
def fx_brasas(r, d=.5):
    """a imagem queima: estouro de faísca, labareda que cresce e estalinhos."""
    u = tt(d) / d; f = r.uniform(.92, 1.1); lam = (np.minimum(u / .04, 1) * (.35 + .65 * np.sin(np.pi * u ** .8))).astype(F)
    x = (bp(ruido(r, d), 90, 520) * 1.3 + _varre(r, d, 500 * f, 2600 * f) * .8) * lam * lento(r, d, .05, .55, 1)
    return cola([(x * env(len(x), .003, .08), 0, 1), (estalo(r, .08, 900, 9000, 80), 0, .8)] + _crepitar(r, d, 16, 1500, 10000), d + .12)
def fx_geada(r, d=.6):
    """gelo fecha: tique de vidro, cristais que adensam até 0,5·d, trava, e derrete em ar com três gotas."""
    h = .5 * d; y = tt(h); ran = bp(ruido(r, h), 3000, 11000) * _impulsos(r, h, 90, .8).clip(0, 1) * (.3 + .7 * y / h).astype(F) * 3 + _varre(r, h, 1500, 6000) * .5 * (y / h).astype(F)
    ps = [(sino([2900, 4700, 7100], [40, 55, 70], [.5, .35, .2], .15), 0, .8), (estalo(r, .05, 2500, 12000, 150), 0, .8), (ran, 0, 1), (sino([1450, 3300, 5200], [18, 26, 40], [.5, .4, .2], .3) + estalo(r, .3, 600, 6000, 60) * .6, h, .9)]
    ps += [(sen(f * (1 + .5 * np.exp(-tt(.09) * 60)), .09) * np.exp(-tt(.09) * 45).astype(F), h + d * a, .3) for a, f in ((.16, 1500), (.27, 1150), (.4, 1750))]
    m = d - h; return cola(ps + [(_varre(r, m, 3800, 700) * (1 - tt(m) / m).astype(F), h, .5)], d + .2)
def fx_palma(r, d=.6):
    """mão no vidro molhado: sopro que embaça, quatro passadas com guincho de pele e gotas."""
    y = tt(d); q = np.clip((y / d - .1) / .86, 0, 1); v = lp((.2 + .8 * np.abs(np.sin(np.pi * q * 3.6)) ** .7).astype(F), 60); f = r.uniform(.94, 1.07)
    x = bp(ruido(r, d), 500, 3000) * v * .7 + sen((820 + 520 * v) * f, d) * v ** 5 * .16 * (.6 + .4 * np.sign(sen(70, d))) + bp(ruido(r, d), 250, 1200) * np.exp(-y * 14).astype(F) * .9
    return cola([(x * env(len(x), .004, .07), 0, 1), (estalo(r, .07, 180, 1300, 60), 0, .8)] + [(sen(r.uniform(1100, 2000) * (1 + 6 * tt(.05)), .05) * np.exp(-tt(.05) * 90).astype(F), d * r.uniform(.2, .9), .15) for _ in range(5)], d + .06)
def fx_racha(r, d=.45):
    """a tela trinca (0 a 0,4·d), parte com um golpe em 0,4·d e as metades escorregam."""
    c = .4 * d; m = d - c; w = tt(m) / m
    ps = [(estalo(r, .09, 1200, 12000, 70) + sino([2100, 3900, 6100], [45, 60, 80], [.4, .3, .2], .09), 0, 1)] + [(estalo(r, .05, 1500, 11000, 160), c * (k + .6 * r.random()) / 7, .35 + .08 * k) for k in range(1, 7)]
    return cola(ps + [(sino([62, 124, 260], [14, 20, 34], [1, .5, .3], .35) + estalo(r, .35, 250, 5000, 40) * .8, c, 1.1), (_varre(r, m, 900, 3200) * np.sin(np.pi * w ** .7).astype(F), c, .8)], d + .22)
def fx_escovada(r, d=.55):
    """escova gigante cruza a tela: cerdas em três batidas, água arrastada e respingo no fim."""
    y = tt(d); u = y / d; f = r.uniform(.93, 1.08); v = (np.minimum(u / .04, 1) * np.sin(np.pi * np.clip(.12 + .88 * u, 0, 1)) ** .8).astype(F)
    bate = (.35 + .65 * (.5 + .5 * np.cos(TAU * 3 * u)) ** 2).astype(F); x = (bp(ruido(r, d), 450 * f, 1900 * f) + bp(ruido(r, d), 2200, 7000) * .5) * bate * v + lp(ruido(r, d), 240) * v * .5
    ps = [(sen(r.uniform(900, 1800) * (1 + 5 * tt(.05)), .05) * np.exp(-tt(.05) * 85).astype(F), d * a, r.uniform(.1, .22)) for a in (.45, .6, .72, .85, .93)]
    return cola([(x, 0, 1), (estalo(r, .07, 220, 1800, 60), 0, .7)] + ps, d + .07)
def fx_espuma(r, d=.6):
    """bolhas sobem (tons que crescem), cobrem com ar macio e estouram em cascata."""
    y = tt(d); u = y / d; ar = bp(ruido(r, d), 500, 3200) * (np.sin(np.pi * u) ** 1.6).astype(F) * .5
    ps = [(sen((420 + 700 * k / 11) * r.uniform(.9, 1.1) * (1 + 9 * tt(.055)), .055) * np.exp(-tt(.055) * 60).astype(F), .45 * d * k / 11, .5 if k == 0 else r.uniform(.2, .38)) for k in range(12)]
    ps += [(estalo(r, .025, 2500, 11000, 260), d * (.54 + .4 * k / 13 + .02 * r.random()), r.uniform(.15, .4)) for k in range(14)]
    return cola([(ar, 0, 1), (estalo(r, .04, 700, 4000, 140), 0, .4)] + ps, d + .06)
def fx_fresta_luz(r, d=.55):
    """faixa de luz: lâmina de metal leve no começo, ar quente que abre."""
    y = tt(d); u = y / d; f = r.uniform(.95, 1.06)
    x = _varre(r, d, 300, 2600) * (np.minimum(u / .04, 1) * (1 - u) ** .7).astype(F); br = (sen(294 * f, d) + .7 * sen(440 * f, d) + .4 * sen(587 * f, d)) * (np.sin(np.pi * u) ** 1.4).astype(F) * .10
    return cola([(x, 0, 1), (br, 0, 1), (sino([1240 * f, 2150 * f], [32, 48], [.3, .18], .16) + estalo(r, .16, 1500, 6000, 120) * .3, 0, .7)], d + .05)
def fx_pe_sombra(r, d=.4):
    """um corredor passa rente à porta: pisada seca e o vento do corpo."""
    u = tt(d) / d; x = _varre(r, d, 1500, 260) * (np.minimum(u / .05, 1) * (1 - u) ** 1.1).astype(F)
    return cola([(x, 0, .9), (_pisada(r, .95), 0, 1), (_pisada(r, .85), .62 * d, .45)], d + .1)

def fx_diesel(r, d=.55):
    """diesel sobe e escoa: líquido grosso em duas levas, bolhas graves e um glub no meio."""
    y = tt(d); u = y / d; f = r.uniform(.94, 1.06)
    x = (bp(ruido(r, d), 180 * f, 900 * f) + lp(ruido(r, d), 220) * .7) * (np.abs(np.sin(TAU * u)) ** .6).astype(F) * (.7 + .3 * lento(r, d, .03))
    ps = [(sen(r.uniform(170, 420) * (1 + 7 * tt(.07)), .07) * np.exp(-tt(.07) * 50).astype(F), d * r.uniform(.05, .9), r.uniform(.25, .55)) for _ in range(11)]
    return cola([(x * env(len(x), .004, .07), 0, 1), (estalo(r, .07, 160, 900, 60), 0, .6), (sino([96 * f, 190 * f], [18, 30], [.6, .25], .2), .46 * d, .8)] + ps, d + .1)
def fx_mascara_solda(r, d=.55):
    """visor desce (ar grave), trava com estalo plástico em 0,38·d e sobe com um sopro."""
    a = .38 * d; b = .42 * d; wa = tt(a) / a; wb = tt(b) / b
    bate = estalo(r, .09, 500, 4200, 70) + sino([210, 520, 1350], [34, 55, 80], [.6, .35, .2], .09)
    return cola([(_varre(r, a, 2200, 380) * (np.minimum(wa / .06, 1) * wa ** .5).astype(F), 0, .8), (bate, a, 1.2), (_varre(r, b, 400, 2600) * (np.sin(np.pi * wb) ** 1.3).astype(F), .58 * d, .65)], d + .08)
def fx_estrada(r, d=.55):
    """trilho tine, o chão ronca e o asfalto abre."""
    y = tt(d); u = y / d; f = r.uniform(.95, 1.05)
    x = lp(ruido(r, d), 320) * (np.sin(np.pi * np.clip(.15 + .85 * u, 0, 1)) ** .8).astype(F)
    ps = [(estalo(r, .05, 700, 5000, 130) + sino([880 * f, 2030 * f], [40, 60], [.3, .18], .05), d * k, g) for k, g in ((0, 1), (.13, .6), (.25, .45))]
    ab = tt(.45 * d) / (.45 * d)
    return cola([(x * env(len(x), .004, .08), 0, .9), (_varre(r, .45 * d, 500, 3200) * (np.sin(np.pi * ab) ** 1.3).astype(F), .54 * d, .7)] + ps, d + .08)

# nome: (função, nível em dB em relação à voz com ganho 1)
EFEITOS = {n: (globals()['fx_' + n], db) for n, db in dict(
    catraca=-9, tosse=-10, passo_onibus=-13, clique_lanterna=-11, porta_pneumatica=-10, botao=-10, bipe=-13,
    vibracao_celular=-11, msg=-11, sinal_caiu=-12, luzes_apagando=-8, papel=-16, caneta=-17, grave=-7,
    alerta_combustivel=-10, pano_molhado=-13, bomba_combustivel=-15, contador=-15, toque_celular=-8,
    respiracao=-15, gemido_grupo=-12, virada=-6, whoosh=-17, pop=-15, coracao=-11, riser=-10, freio_ar=-13,
    motor_desliga=-11, alarme_carro=-20).items()}
EFEITOS['tosse_abafada'] = EFEITOS['tosse']
MOTION = dict(varrida=-14, folhas=-12, chicote=-13, zoom=-14, dobra=-14, giz=-16, apagador=-16, giz_curto=-16, lampada=-14, pano_umido=-14, sopro=-16,
              mola=-15, cintilar=-16, sub_impacto=-10, tique=-15, faisca=-15, contagem=-16, letras=-15, letras_contagem=-15,
              brasas=-14, geada=-14, palma=-14, racha=-12, escovada=-13, espuma=-14, diesel=-14, mascara_solda=-13, estrada=-14, fresta_luz=-14, pe_sombra=-14)
EFEITOS.update({n: (globals()['fx_' + n], db) for n, db in MOTION.items()})

# ================= EPS. 06–09: fuga, lava-jato, rádio, garagem, Pastel =================
# d = duração do corpo; nos de batida no fim (porta_aco, portao_aco) a batida cai exatamente em t + d.
def _ress(x, modos):
    """corpo que ressoa: soma de picos estreitos (freq, Q, ganho)."""
    return sum(lfilter(*iirpeak(f, q, fs=SR), x) * g for f, q, g in modos).astype(F)
def _nv(x, g=1.0): return x * F(g / max(nivel(x), 1e-9))
def _harm(f0, d, forma, fmax=5000, r=None, rouco=0.0):
    """voz por harmônicos: f0 = curva em Hz; forma = [(freq, largura, ganho)] com freq/ganho em número ou curva."""
    y = tt(d); f0 = np.broadcast_to(np.asarray(f0, float), y.shape)
    if rouco: f0 = f0 * (1 + rouco * lento(r, d, .006, -1, 1))
    fase = TAU * np.cumsum(f0) / SR; x = np.zeros(len(y))
    for k in range(1, int(fmax / f0.min()) + 1):
        f = k * f0; a = sum(g / (1 + ((f - c) / (l / 2)) ** 2) for c, l, g in forma) * (f < fmax)
        x += np.sin(k * fase) * a / k ** .35
    return x.astype(F)
def _impulsos(r, d, hz, jit=.35):
    """trem de impulsos irregular; hz = curva de taxa."""
    p = np.cumsum(hz + 0 * tt(d)) / SR; p = p + jit * lento(r, d, 1 / max(20, float(np.mean(hz))), -.5, .5)
    x = np.zeros(len(p), F); i = np.flatnonzero(np.diff(np.floor(np.maximum.accumulate(p))) > 0); x[i] = r.uniform(.35, 1, len(i)); return x
def _crepita(r, d, taxa, a, b, k=160, forte=3.0):
    """estalinhos soltos (fogo, gelo, chama): muitos fracos, poucos fortes."""
    ps = [(estalo(r, .05, a * r.uniform(.8, 1.3), b * r.uniform(.7, 1), k * r.uniform(.6, 1.6)), r.uniform(0, max(.01, d - .05)), r.random() ** forte * 1.6 + .06) for _ in range(max(1, int(d * taxa)))]
    return cola(ps, d)

def fx_motor_acelera(r, d=3.0, f0=30, f1=62, troca=.62):
    """ônibus arranca: giro sobe, troca de marcha em troca·d (0 = sem troca), sobe de novo; turbina por cima."""
    u = tt(d) / d
    if troca: g = np.where(u < troca, (u / troca) ** .75, .42 + .5 * (np.maximum(u - troca, 0) / (1 - troca)) ** .8); pe = 1 - .75 * _sino_g(u, troca, .035)
    else: g = u ** .75; pe = np.ones(len(u), F)
    g = uniform_filter1d(g, int(.09 * SR)); f = f0 + (f1 - f0) * g; f = f * (1 + .012 * lento(r, d, .05, -1, 1))
    m = np.tanh(1.8 * (serra(f, d) * .7 + serra(f * 2, d, .3) * .5 + serra(f * 3.01, d, .6) * .3))
    adm = bp(ruido(r, d), 300, 1600) * (.45 + .55 * np.maximum(serra(f * 2, d), 0)) * (.35 + .65 * g)
    x = lp(m, 380) * .55 + bp(m, 380, 1900) * 1.3 + adm * .9 + sen(f * 27, d) * g ** 2 * .035
    return (x * pe * (.45 + .55 * g)).astype(F) * env(len(u), .06, .25)
def _pisada(r, v):
    """um pé no asfalto; v=1 corrida (seca), v→0 arrastada."""
    d = .13 + .34 * (1 - v); y = tt(d + .05); f = r.uniform(80, 125)
    b = sino([f, f * 2.1], [38, 52], [.9, .4], d + .05) * (.35 + .65 * v) + estalo(r, d + .05, 350, 4200, 75) * (.45 + 1.1 * v)
    ar = bp(ruido(r, d + .05), 700, 3600) * (np.sin(np.pi * np.clip(y / d, 0, 1)) ** 1.5 * (.85 - .6 * v)).astype(F) * lento(r, d + .05, .02, .5, 1)
    return (b + ar * .8) * env(len(y), .002, .03)
def fx_corrida_grupo(r, d=5.0, vel=(1.0, .3), n=7):
    """n pessoas correndo. vel = número (constante) ou (começo, fim): 1 = disparada (~3 passos/s cada), .3 = quase parando, pé arrastado."""
    va, vb = vel if isinstance(vel, (tuple, list)) else (vel, vel); b = np.zeros(int(SR * (d + .5)), F)
    for k in range(n):                                                  # o primeiro é o mais perto: dá o compasso
        t, q, lado, perto = (r.uniform(0, 1 / (.55 + 2.65 * va)), r.uniform(.88, 1.12), r.uniform(.85, 1.15), r.uniform(.4, .85)) if k else (.02, 1.0, 1.03, 1.25)
        while t < d - .05:
            v = float(np.clip((va + (vb - va) * t / d) * q, .12, 1.15)); x = _pisada(r, min(v, 1))
            soma(b, x, t, perto * r.uniform(.7, 1.1) * (.55 + .45 * min(v, 1))); lado = 2 - lado; t += lado / (.55 + 2.65 * v) * r.uniform(.94, 1.06)
    return b * env(len(b), .01, .3)
def fx_vento_janela(r, d=4.0, uivo=.5):
    """vento na fresta da janela; uivo = 0..1 quanto assobia."""
    g = lento(r, d, .8, .25, 1); u = lento(r, d, .55, 0, 1); n = ruido(r, d); x = bp(n, 180, 900) * g + bp(n, 900, 3200) * g ** 2 * .4
    ass = sum(sen(f * (1 + .10 * u + .012 * lento(r, d, .07, -1, 1)), d) * a for f, a in ((610, .5), (1225, .16))) + _ress(n, [(700, 14, 1.6)])
    return (x + ass * (g * u) ** 1.5 * uivo * .9) * env(len(x), .25, .4)
def fx_fogo(r, d=4.0, forca=1.0):
    """carro em chamas: sopro grave que lambe + crepitar. forca 0..1.5."""
    lam = lento(r, d, .11, .35, 1) * lento(r, d, .7, .6, 1); x = bp(ruido(r, d), 70, 420) * lam * 1.2 * forca + bp(ruido(r, d), 420, 1500) * lam ** 2 * .45
    return (x + _crepita(r, d, 26, 1100, 9000, 170) * 1.9 + _crepita(r, d, 2.2, 350, 3500, 70, 1.2) * 1.2) * env(len(x), .2, .4)
def fx_calor(r, d=4.0):
    """camada de calor: ar que treme, zumbido quente e um fio de cigarra ao longe. Para ficar por baixo."""
    tr = .6 + .4 * sen(5.3 + .8 * lento(r, d, .9, -1, 1), d); x = (sen(196, d) + sen(197.7, d) + .6 * sen(294.6, d) + .5 * sen(393, d) + .3 * sen(589, d)) * .16 * tr
    cig = bp(ruido(r, d), 4300, 5900, 3) * (.55 + .45 * sen(47, d)) * lento(r, d, 1.1, .3, 1) * .34
    return (x + cig + bp(ruido(r, d), 400, 1100) * tr * .16) * env(len(x), min(.7, d / 3), min(.7, d / 3))
def fx_gelo(r, d=1.6, n=14):
    """estalos finos de gelo se formando: tique agudo que escorrega para baixo; adensa até o fim."""
    ps = []
    for k in range(n):
        q = .09; y = tt(q); f = r.uniform(2600, 6800); t = d * (k + r.random()) / n; t = d * (t / d) ** .75
        ps.append((sen(f * (1 + .5 * np.exp(-y * 130)), q) * np.exp(-y * r.uniform(60, 130)).astype(F) * .7 + estalo(r, q, 3000, 13000, 260) * .8, min(t, d - .02), r.uniform(.2, 1) ** 1.5))
    fio = bp(ruido(r, d), 5000, 11000) * _impulsos(r, d, 55, .8).clip(0, 1); fio = bp(fio, 3500, 11000) * 2.2 * (tt(d) / d).astype(F)
    return cola(ps + [(fio, 0, 1)], d + .12)
def fx_relogio(r, d=4.0, ritmo=1.0):
    """tique-taque; ritmo = batidas por segundo; a primeira cai em t."""
    f = r.uniform(.97, 1.03); T = [_ress(estalo(r, .12, 700, 9000, 260), [(a * f, 22, 2.2), (b * f, 28, 1.6), (430 * f, 9, .9)]) + estalo(r, .12, 2500, 9000, 420) * .5 for a, b in ((2250, 4100), (1750, 3300))]
    return cola([(T[k % 2], k / ritmo, 1 if k % 2 == 0 else .8) for k in range(max(1, int(np.ceil(d * ritmo - 1e-6))))], max(d, .14))
_CHAPA = [(168, 9, 1.0), (247, 11, .9), (391, 14, .8), (612, 16, .7), (935, 20, .8), (1480, 24, .75), (2310, 28, .6), (3650, 30, .35)]
def _pancada_aco(r, f=1.0, cauda=1.0, d=1.1):
    """pancada em chapa grande: soco grave, modos da chapa, tremor das lâminas."""
    ex = estalo(r, d, 60, 6000, 95); y = tt(d); corpo = sino([a * f * r.uniform(.98, 1.02) for a, _, _ in _CHAPA], [(7 + 2.2 * k) / cauda for k in range(len(_CHAPA))], [g * .30 for _, _, g in _CHAPA], d)
    tre = bp(ruido(r, d), 900, 4200) * np.abs(sen(23 * f, d)) ** 3 * (np.exp(-y * 8 / cauda) * np.minimum(y / .02, 1)).astype(F) * .22
    return sino([62 * f, 118 * f], [13, 18], [.55, .4], d) + corpo * 1.3 + ex * .6 + tre
def fx_porta_aco(r, d=2.4, abre=False):
    """porta de enrolar. Desce ganhando velocidade e BATE em t+d. abre=True: sobe no motor, constante, e trava em t+d."""
    u = tt(d) / d; taxa = (15 + 5 * lento(r, d, .3)) * np.minimum(u / .08, 1) if abre else 7 + 24 * u ** 1.3
    p = _impulsos(r, d, taxa, .2); la = _ress(lfilter([1], [1, -.985], p) * ruido(r, d), [(a * r.uniform(.96, 1.05), q * .8, g) for a, q, g in _CHAPA]) * 1.6
    ras = bp(ruido(r, d), 500, 3200) * (.25 + .75 * uniform_filter1d(lfilter([1], [1, -.9992], p).astype(F), 200)) * .28
    vol = (.75 + .1 * u) if abre else (.35 + .65 * u); x = (la + ras + (lp(serra(94 * np.minimum(u / .06, 1) + 1, d), 700) * .16 if abre else 0)) * vol
    fim = _pancada_aco(r, 1.25, .5, .7) if abre else _pancada_aco(r, 1.0, 1.1, 1.3)
    m = nivel(x); return cola([(x.astype(F) * env(len(u), .03, .02), 0, 1), (fim * F(m * (1.5 if abre else 3.2) / nivel(fim)), d, 1)], d + (.7 if abre else 1.3))
def fx_escova(r, d=4.0, arranque=.9, parada=0.0, hz=2.6):
    """escova gigante de lava-jato: motor pega em `arranque` s, cerdas batem a cada volta; parada = s finais desacelerando (0 = corta suave)."""
    y = tt(d); v = np.minimum(y / max(arranque, .02), 1) ** 1.3
    if parada: v = v * np.clip((d - y) / parada, 0, 1) ** .8
    fase = TAU * np.cumsum(hz * v) / SR; bate = (.32 + .68 * (.5 + .5 * np.sin(2 * fase)) ** 2.2).astype(F)
    cer = (bp(ruido(r, d), 500, 1900) + bp(ruido(r, d), 1900, 6500) * .55) * bate * (v ** 1.5).astype(F)
    mot = lp(serra(50 + 68 * v, d) * .5 + serra(100 + 136 * v, d, .4) * .35, 1100) * (.25 + .75 * v).astype(F) * .42
    lig = estalo(r, .2, 250, 3500, 45) + sino([150, 420], [24, 36], [.9, .4], .2)
    return cola([((cer + mot) * env(len(y), .01, .25), .02, 1), (lig, 0, .9)], d + .03)
def fx_agua_jato(r, d=3.0):
    """jato de pressão: estouro da válvula, leque de água, respingo no metal."""
    y = tt(d); e = (np.minimum(y / .03, 1) * (.75 + .5 * np.exp(-y * 6))).astype(F); x = bp(ruido(r, d), 900, 9500) * lento(r, d, .05, .75, 1) * e + bp(ruido(r, d), 180, 700) * lento(r, d, .09, .3, 1) * .55
    pi = cola([(sen(r.uniform(700, 2100) * (1 + 5 * tt(.05)), .05) * np.exp(-tt(.05) * 85).astype(F), t, r.uniform(.1, .45)) for t in r.uniform(.08, max(.09, d - .05), int(18 * d))], d)
    return cola([(x * env(len(y), 0, .3), 0, 1), (pi, 0, .8), (estalo(r, .08, 300, 2500, 60), 0, .8)], d)
def fx_batida_aco(r, n=1, intervalo=.55, forca=1.0):
    """pancada de fora na porta de aço (mão aberta/ombro); n pancadas irregulares. forca<1 = mais surda."""
    ps, t = [], 0.0
    for k in range(n): x = _pancada_aco(r, r.uniform(.88, 1.15), .8); ps.append((x if forca >= 1 else lp(x, 700 + 5000 * forca), t, r.uniform(.7, 1) if k else 1)); t += intervalo * r.uniform(.7, 1.35)
    return cola(ps, max(q[1] for q in ps) + 1.1)
def fx_arranhar(r, d=1.6, n=3):
    """unhas descendo o aço: n puxadas, quatro unhas que prendem e soltam, chapa ressoando."""
    ps, q = [], d / n
    for k in range(n):
        dd = q * r.uniform(.78, .92); u = tt(dd) / dd; v = (np.sin(np.pi * u ** .7) ** .8).astype(F); x = np.zeros(len(u), F); fk = r.uniform(.93, 1.08)
        for j in range(4):
            hz = r.uniform(210, 420) * (1.25 - .5 * u) * (.5 + .5 * v); p = _impulsos(r, dd, hz, .5)
            x += _ress(p, [(m * fk * r.uniform(.97, 1.03), 18, g) for m, g in ((1180, .8), (1930, 1), (2870, 1), (4150, .8), (5600, .5))]) * lento(r, dd, .035, .35, 1) * r.uniform(.6, 1)
        gui = sen((2450 * fk - 500 * u) * (1 + .01 * lento(r, dd, .012, -1, 1)), dd) * lento(r, dd, .06) ** 3 * .025
        ps.append(((_nv(x) + _nv(bp(ruido(r, dd), 2200, 7000) * lento(r, dd, .012, .2, 1), .20) + _nv(gui, .28) + _nv(bp(ruido(r, dd), 220, 620), .16)) * v, k * q, r.uniform(.8, 1) if k else 1))
    return cola(ps, d + .05)
def fx_latido(r, n=1, gap=.30, tom=1.0):
    """au! curto e simpático de cachorro médio-pequeno; n latidos; tom>1 = menor."""
    ps = []
    for k in range(n):
        d = r.uniform(.15, .18); y = tt(d); u = y / d; f = 455 * tom * r.uniform(.96, 1.05)
        f0 = f * (.72 + .5 * np.sin(np.pi * np.clip(u * 1.05, 0, 1)) ** .8 - .16 * u); ab = np.sin(np.pi * u ** .75) ** .8
        x = _harm(f0, d, [(620 + 680 * ab, 420, 1), (1350 + 650 * ab, 520, .7), (3100, 900, .28)], 7000, r, .035)
        x = np.tanh(1.3 * x / np.abs(x).max()) + bp(ruido(r, d), 900, 4200) * .16
        e = (np.minimum(u / .09, 1) * np.minimum((1 - u) / .45, 1) ** 1.4).astype(F)
        ps.append((x * e, k * (d + gap) * r.uniform(.96, 1.04), 1 if k == 0 else r.uniform(.8, 1)))
    return sala_(cola(ps, ps[-1][1] + .2), 'onibus', .16)
def fx_ofegar_cao(r, d=2.4, ritmo=3.8):
    """arfar feliz, boca aberta: solta (mais claro) e puxa; ritmo = ciclos por segundo."""
    ps, t = [], 0.0
    while t < d - .16:
        c = r.uniform(.92, 1.08) / ritmo
        for t0, q, fs, g in ((0, .5, [(1150, 1), (2350, .8), (4200, .35)], 1), (.5, .42, [(800, .8), (1700, .8), (3200, .4)], .5)):
            y = tt(c * q); ps.append((formantes(ruido(r, c * q), fs, .32) * (np.sin(np.pi * (y / (c * q)) ** .6) ** 1.6).astype(F), t + t0 * c, g * r.uniform(.8, 1.1)))
        t += c
    return cola(ps, d)
def fx_rabo_batendo(r, d=1.6, ritmo=4.6, piso='aco'):
    """rabo no chão; piso='aco' (ônibus/porta) ou 'banco' (estofado, só o baque)."""
    ps, t = [], 0.0
    while t < d - .05:
        f = r.uniform(120, 150); x = sino([f, f * 2.2, f * 3.7], [34, 44, 60], [.9, .5, .25], .2) + estalo(r, .2, 300, 1500, 75) * .8 + bp(ruido(r, .2), 900, 3000) * np.exp(-tt(.2) * 45).astype(F) * .18
        if piso == 'aco': x += _ress(estalo(r, .2, 200, 3000, 200), [(410, 14, 1.2), (890, 16, .6)])
        ps.append((x, t, r.uniform(.6, 1))); t += r.uniform(.88, 1.12) / ritmo
    return cola(ps, d + .15)
def _tilinta(r, d, n, f, k, dens=1.0):
    ps = []
    for q in range(n):
        b = f * r.choice([1, 1.13, 1.31, 1.52]) * r.uniform(.985, 1.015)
        ps.append((sino([b, b * 1.47, b * 2.32], [k, k * 1.3, k * 1.9], [.6, .35, .2], .28) + estalo(r, .28, 3500, 12000, 300) * .4, d * ((q + r.random() * .8) / n) ** dens, r.uniform(.35, 1)))
    return cola(ps, d + .3)
def fx_chaveiro(r, d=.8):
    """molho de chaves mexido."""
    return _tilinta(r, d, max(4, int(d * 15)), 2700, 22) + cola([(bp(ruido(r, d), 2500, 8000) * lento(r, d, .04) ** 2 * .10, 0, 1)], d + .3)
def fx_coleira(r, d=.7):
    """plaquinha da coleira: tilintar leve, no passo do cachorro."""
    return _tilinta(r, d, max(3, int(d * 9)), 3500, 30)
def fx_radio_chiado(r, d=3.0):
    """chiado de AM: ruído de banda estreita que respira + estática."""
    x = bp(ruido(r, d), 350, 3600, 3) * (.65 + .35 * lento(r, d, .25)) + _crepita(r, d, 16, 700, 4000, 220) * 2.2
    return (bp(x, 300, 3800) + sen(120, d) * .05) * env(len(x), .02, .08)
_VOG = dict(a=(840, 1450, 2750), e=(560, 2050, 2850), i=(390, 2450, 3050), o=(560, 1020, 2700), u=(410, 880, 2650))
def fx_radio_voz(r, d=4.0, chiado=.22, f0=205):
    """voz de mulher no AM, ao longe: sílabas ao acaso, sem palavra nenhuma. chiado = 0..1 quanto a estática cobre."""
    pt, fr, am, fo, cons, t = [0.0], [f0], [0.0], [_VOG['a']], [], .06; vg = list(_VOG); w = lambda T, f, a, v: (pt.append(max(T, pt[-1] + .001)), fr.append(f), am.append(a), fo.append(v))
    while t < d - min(.55, d * .4):
        n = int(r.integers(5, 11))
        for k in range(n):
            q = r.uniform(.13, .19) * (1.5 if k == n - 1 else 1)
            if t + q > d - .05: break
            v = np.array(_VOG[vg[r.integers(5)]]) * .72 + np.array((560, 1550, 2800)) * .28; ton = k in (1, n - 2) or r.random() < .2
            f = f0 * (1.16 - .30 * k / n + (.16 if ton else 0) + r.uniform(-.04, .04)); tipo = r.integers(4); a = (1 if ton else .68) * r.uniform(.85, 1)
            w(t, f * .97, (.04, .30, .34, .10)[tipo], v * (.75, 1.12, 1)); w(t + q * .32, f, a, v); w(t + q * .75, f * .98, a * .85, v); t += q
            if tipo == 3: cons.append((bp(ruido(r, .08), 1900, 3300) * env(int(.08 * SR), .02, .03), t - q - .03, .5))
            if tipo == 0: cons.append((estalo(r, .03, 900, 3000, 150), t - q + .015, .5))
        w(t + .03, fr[-1] * .9, 0, fo[-1]); t += r.uniform(.28, .55); w(t - .03, f0 * 1.1, 0, fo[-1])
    y = tt(d); cur = lambda c, j=.02: uniform_filter1d(np.interp(y, pt, c), int(j * SR)); fo = np.array(fo)
    x = _harm(cur(fr, .04) * (1 + .012 * np.sin(TAU * 5.2 * y)), d, [(cur(fo[:, i], .04), l, g) for i, l, g in ((0, 170, 1), (1, 230, .75), (2, 330, .4))], 3600, r, .012) * cur(am).astype(F)
    x = x / max(nivel(x), 1e-9) * .1; x += cola(cons, d)[:len(x)] * .10
    x = np.tanh(3.2 * bp(x, 420, 2700, 3) / .3) * .3 * (.55 + .45 * lento(r, d, .7))                        # alto-falante de painel + sinal que vai e vem
    ch = bp(ruido(r, d), 400, 3300, 2); x = x / max(nivel(x), 1e-9) + ch / nivel(ch) * chiado * (1.2 - .5 * lento(r, d, .7)) + sen(1130 + 8 * lento(r, d, .8), d) * .035
    return bp(x, 380, 3000, 2) * env(len(x), .03, .1)
def fx_sintonia(r, d=1.6, acha=True):
    """girar o botão: chiado varrendo, apito de batimento que desce e sobe, pedaços de estação; acha=True para limpo no fim."""
    u = tt(d) / d; x = _varre(r, d, 700, 2600, .5, 7) * 1.1 + bp(ruido(r, d), 400, 3400) * .35; ap = np.zeros(len(u), F)
    for c, l in ((.22, .13), (.55, .10), (.90, .16)): ap += sen(60 + 2600 * np.minimum(np.abs(u - c) / l, 1), d) * _sino_g(u, c, l * .55)
    voz = fx_radio_voz(r, max(d, .6), 0)[:len(u)]; voz = voz / max(nivel(voz), 1e-9) * .16 * (_sino_g(u, .38, .05) + _sino_g(u, .72, .05))
    return cola([((bp(x, 350, 3500) * ((1 - .75 * np.clip((u - .85) / .15, 0, 1)) if acha else 1) * .5 + ap * .17 + voz) * env(len(u), .02, .06), 0, 1), (estalo(r, .05, 900, 5000, 130), 0, .35)], d)
def fx_sinalizador(r, d=4.0):
    """risca, pega fogo e fica chiando: chama de magnésio com cuspidas."""
    q = .32; risca = bp(ruido(r, .2), 1800, 7500) * (np.minimum(tt(.2) / .1, 1) * env(int(.2 * SR), .01, .03)).astype(F) * .5; dd = max(d - .22, .3); y = tt(dd)
    ign = (bp(ruido(r, dd), 250, 1600) * np.exp(-y * 5.5) * 1.6 + lp(ruido(r, dd), 260) * np.exp(-y * 7) * 1.6).astype(F) * np.minimum(y / .015, 1).astype(F)
    ch = (bp(ruido(r, dd), 1500, 5200) + bp(ruido(r, dd), 5200, 12000) * .6) * lento(r, dd, .03, .6, 1) * lento(r, dd, .3, .7, 1) * np.minimum(y / .12, 1).astype(F) * .5 + bp(ruido(r, dd), 180, 700) * lento(r, dd, .05, .2, 1) * .3
    return cola([(risca, 0, 1), ((ign + ch + _crepita(r, dd, 14, 1200, 9000, 120) * 1.1) * env(len(y), 0, min(.4, dd / 3)), .22, 1)], d)
def fx_portao_aco(r, d=3.0, bate=True):
    """portão de correr pesado: roda no trilho, rangido, e batida no batente em t+d."""
    u = tt(d) / d; v = (np.minimum(u / .12, 1) * (1 - .25 * u)).astype(F); rod = _ress(_impulsos(r, d, 13 * v + 2, .5) + ruido(r, d) * .012, [(95, 5, 2.2), (185, 7, 2), (430, 12, 1.4), (980, 18, .8), (2100, 24, .4)]) * 1.6
    tri = bp(ruido(r, d), 130, 900) * v * lento(r, d, .08, .5, 1) * .35
    fr = 540 * (1 + .22 * lento(r, d, .35, -1, 1)); ran = _harm(fr, d, [(1150, 500, 1), (2500, 700, .6)], 5000, r, .03) * lento(r, d, .22) ** 3 * .22 * v
    x = (_nv(rod) + _nv(tri, .5) + _nv(ran, .5)) * v * env(len(u), .05, .03); ps = [(x, 0, 1), (estalo(r, .2, 150, 2500, 40), 0, .4)]
    if bate: f = _pancada_aco(r, .72, 1.5, 1.5); ps.append((f * F(nivel(x) * 3 / nivel(f)), d, 1))
    return cola(ps, d + (1.5 if bate else .15))
def fx_gerador(r, d=4.0, partida=False):
    """gerador a diesel; partida=True: tosse duas vezes e pega (0,9 s)."""
    y = tt(d); f = 27 * (1 + .02 * lento(r, d, .3, -1, 1)); g = np.ones(len(y), F)
    if partida: f = f * np.interp(y, [0, .25, .3, .55, .6, 1.0, 1.5], [.45, .5, .4, .55, .5, 1.12, 1]); g = np.interp(y, [0, .04, .22, .3, .34, .52, .6, .75], [0, .8, .7, .15, .8, .7, .3, 1]).astype(F)
    p = _impulsos(r, d, f, .06); x = _ress(p, [(78, 3, 5), (160, 5, 5), (330, 6, 4), (720, 8, 2.6), (1500, 9, 1.3)]) * 1.8
    return (x + sen(120, d) * .05 + bp(ruido(r, d), 300, 2200) * (.6 + .4 * sen(f, d)) * .06) * g * env(len(y), .02, .3)
def fx_holofote(r, d=1.8):
    """refletor de pátio: chave pesada, estalo do reator e zumbido que firma."""
    y = tt(d); ch = sino([88, 176, 520, 1310], [16, 20, 34, 50], [1, .6, .35, .2], .5) + estalo(r, .5, 250, 4500, 55) * 1.1
    z = np.tanh(3 * _hum(d, 120, (1, .5, .45, .3, .25, .2))) * np.minimum(y / .35, 1) * (.6 + .4 * np.exp(-y * 2)) * .16 + bp(ruido(r, d), 2500, 7000) * (sen(120, d) > .4) * .08 * np.exp(-y * 3)
    return cola([(ch, 0, 1), (estalo(r, .06, 1500, 8000, 120), .09, .6), (z.astype(F) * env(len(y), .02, .5), .05, 1)], d + .06)
def fx_inventario(r, obj='plastico'):
    """pousar no banco/mesa. obj: vidro | plastico (garrafa d'água) | metal (faca, lata) | papel (pacote) | caixa (caixa de som, kit) | louca."""
    baq = lambda f, k, g: sino([f, f * 1.9], [k, k * 1.4], [.8, .35], .16) * F(g) + estalo(r, .16, 200, 1400, 80) * F(g * .7); v = r.uniform(.95, 1.06)
    if obj == 'vidro': return cola([(sino([1780 * v, 3390 * v, 5480 * v], [20, 28, 40], [.55, .35, .2], .4) + estalo(r, .4, 2500, 11000, 260) * .5, t, g) for t, g in ((0, 1), (.075, .35))] + [(baq(190, 45, .5), 0, 1)], .5)
    if obj == 'louca': return cola([(sino([1120 * v, 2310 * v, 3870 * v], [26, 34, 48], [.6, .35, .2], .35) + estalo(r, .35, 1500, 8000, 230) * .5, t, g) for t, g in ((0, 1), (.09, .5), (.15, .28), (.19, .15))] + [(baq(170, 45, .5), 0, 1)], .6)
    if obj == 'metal': return cola([(sino([920 * v, 2140 * v, 3310 * v, 5050 * v], [15, 19, 26, 34], [.4, .5, .4, .25], .45) + estalo(r, .45, 1200, 9000, 180) * .7, t, g) for t, g in ((0, 1), (.06, .45), (.105, .2))] + [(baq(150, 40, .7), 0, 1)], .6)
    if obj == 'plastico':
        ag = cola([(sen(r.uniform(320, 620) * (1 + 3.5 * tt(.09)), .09) * np.exp(-tt(.09) * 38).astype(F) * env(int(.09 * SR), .008, .01), t, g) for t, g in ((.05, .4), (.12, .45), (.2, .25))], .32)
        return cola([(baq(135 * v, 36, 1), 0, 1), (_ress(estalo(r, .16, 300, 5000, 150), [(690 * v, 8, 1.5), (1540 * v, 9, 1.2), (2650, 10, .7)]), 0, 1), (ag, 0, .8)], .4)
    if obj == 'papel': return cola([(baq(160, 55, .5), .02, 1), (fx_papel(r, .26), 0, 1.6), (_crepita(r, .2, 60, 1800, 9000, 260), 0, .7)], .32)
    if obj == 'caixa': return cola([(baq(95 * v, 24, 1.3), 0, 1), (_ress(estalo(r, .2, 150, 3000, 120), [(330, 5, 9), (610, 6, 9), (1250, 7, 7)]), 0, 1), (estalo(r, .06, 900, 5000, 140), .05, .4)], .4)
    raise KeyError(f"inventario: obj '{obj}' não existe (vidro, plastico, metal, papel, caixa, louca)")
def fx_pratinho(r, obj='louca'): return fx_inventario(r, obj)

EP69 = dict(motor_acelera=-11, corrida_grupo=-12, vento_janela=-17, fogo=-14, calor=-20, gelo=-15, relogio=-15, porta_aco=-9, escova=-13, agua_jato=-15, batida_aco=-8,
            arranhar=-11, latido=-10, ofegar_cao=-15, rabo_batendo=-14, chaveiro=-15, coleira=-17, radio_chiado=-16, radio_voz=-12, sintonia=-13, sinalizador=-12,
            portao_aco=-10, gerador=-15, holofote=-11, inventario=-13, pratinho=-14)
EFEITOS.update({n: (globals()['fx_' + n], db) for n, db in EP69.items()})

def fx_fita(r, d=.5):
    """fita de isolamento (ep. 10): guincho do rolo desenrolando até cobrir (0,5·d), estalo e o arranco."""
    def rasgo(q, f0, f1): x = _varre(r, q, f0, f1) * (lento(r, q, .006, .15, 1) ** 2); return x * env(len(x), .004, .03)
    return cola([(rasgo(.5 * d, 900, 4200), 0, 1), (estalo(r, .09, 500, 6000, 70), .48 * d, 1.1), (rasgo(.45 * d, 4200, 1200), .54 * d, .8)], d + .1)
EFEITOS['fita'] = (fx_fita, -13)

def fx_riscos(r, d=.5):
    """três riscos (ep. 11): três arranhões secos em 0, 0,15·d e 0,3·d e as tiras correndo a partir de 0,46·d."""
    def arranho(f):
        q = .2 * d + .03; x = _varre(r, q, 1800 * f, 6500 * f) * (lento(r, q, .004, .2, 1) ** 2)
        return cola([(x * env(len(x), .002, .03), 0, 1), (estalo(r, .04, 1500, 8000, 160), 0, .6)], q + .02)
    q = .54 * d; u = tt(q) / q; ar = _varre(r, q, 500, 2800) * (np.sin(np.pi * u ** .8) ** 1.4).astype(F)
    return cola([(arranho(1 + .08 * k), .15 * d * k, .8 + .1 * k) for k in range(3)] + [(ar, .46 * d, .7)], d + .08)
EFEITOS['riscos'] = (fx_riscos, -13)

def fx_portao_corre(r, d=.6):
    """transição portão (ep. 13): roda no trilho fechando, batida em 0,43·d e corre de novo a partir de 0,55·d."""
    ida = fx_portao_aco(r, .43 * d, False); volta = fx_portao_aco(r, .45 * d, False)
    return cola([(ida, 0, 1), (estalo(r, .16, 110, 1800, 34), .42 * d, .9), (volta, .55 * d, .8)], d + .2)
EFEITOS['portao_corre'] = (fx_portao_corre, -13)

def fx_folha(r, d=.55):
    """folha de caderno virando (ep. 13): farfalhar que sobe e um tapa de papel no fim."""
    u = tt(d) / d; x = _varre(r, d, 1100, 5200) * (np.sin(np.pi * u ** .7) ** 1.3).astype(F) * (lento(r, d, .012, .35, 1) ** 2)
    return cola([(x, 0, 1), (estalo(r, .09, 700, 7000, 60), .86 * d, .7)], d + .1)
EFEITOS['folha'] = (fx_folha, -14)

# ----- ep. 17: para-choques, ondas da caixa de som/latido e o xale -----
def fx_parachoque(r, d=.55):
    """trilhos correndo, pancada de ferro em 0,42·d e o arrasto abrindo."""
    u = tt(.4 * d) / (.4 * d); ida = _varre(r, .4 * d, 250, 1500) * (u ** 1.6).astype(F)
    volta = _varre(r, .4 * d, 1500, 300); volta = volta * env(len(volta), .02, .12)
    return cola([(ida, 0, .7), (estalo(r, .22, 90, 3200, 24), .42 * d, 1.2), (estalo(r, .12, 1200, 5200, 40), .43 * d, .6), (volta, .58 * d, .6)], d + .2)
EFEITOS['parachoque'] = (fx_parachoque, -12)

def fx_onda_som(r, d=.55):
    """grave de caixa de som e o ar da onda abrindo."""
    y = tt(.3); b = (sen(50 + 110 * np.exp(-y * 22), .3) * np.exp(-y * 11)).astype(F)
    u = tt(d) / d; ar = _varre(r, d, 400, 3600) * (np.sin(np.pi * u ** .8) ** 1.3).astype(F)
    return cola([(b, 0, 1), (ar, 0, .7)], d + .1)
EFEITOS['onda_som'] = (fx_onda_som, -14)

def fx_xale(r, d=.6):
    """lã grossa passando: farfalhar grave e macio."""
    u = tt(d) / d; x = _varre(r, d, 350, 2200) * (np.sin(np.pi * u ** .75) ** 1.2).astype(F) * (lento(r, d, .02, .4, 1) ** 2)
    return cola([(x, 0, 1)], d + .08)
EFEITOS['xale'] = (fx_xale, -15)

# ----- ep. 16: gotas na lente e pisca-alerta -----
def fx_gotas_tela(r, d=.6):
    """pingos estouram na lente, cada vez mais juntos, e um chiado de água fecha."""
    def pingo(): q = .09; t = tt(q); return (sen(r.uniform(700, 1600) * (1 + 7 * t), q) * np.exp(-t * 55)).astype(F) + estalo(r, q, 1500, 8000, 150) * .5
    ps = [(pingo(), d * .75 * (i / 11) ** .8, r.uniform(.4, 1)) for i in range(12)]
    return cola(ps + [(_varre(r, d, 2500, 6000) * _sino_g(tt(d) / d, .7, .25), 0, .35)], d + .12)
def fx_pisca_alerta(r, d=.55):
    """relé do pisca: dois tique-taques com um bipe curto, nos clarões (.22·d e .58·d)."""
    def tac(f): return sino([f, f * 2.3], [90, 130], [.6, .3], .09) + estalo(r, .09, 900, 6000, 160) * .6
    return cola([(tac(620), .22 * d, 1), (tac(470), .4 * d, .6), (tac(620), .58 * d, 1), (tac(470), .78 * d, .6)], d + .1)
EFEITOS.update({'gotas_tela': (fx_gotas_tela, -14), 'pisca_alerta': (fx_pisca_alerta, -13)})

# ----- ep. 15: piscada, gaveta, sintonia -----
def fx_piscada(r, d=.45):
    """pálpebras: fecham (0 a .44·d) num tapa macio e abrem com um sopro."""
    y = tt(d); u = y / d; x = _varre(r, d, 900, 260) * (_sino_g(u, .3, .18) + .5 * _sino_g(u, .75, .16))
    q = .12; t = tt(q); tapa = (sen(92 * r.uniform(.95, 1.05), q) * np.exp(-t * 34)).astype(F) + estalo(r, q, 200, 1400, 70) * .6
    return cola([(x, 0, 1), (tapa * env(len(t), .002, .03), .44 * d, .8)], d + .1)
def fx_gaveta_abre(r, d=.55):
    """gaveta de madeira corre no trilho e bate no fim (.82·d)."""
    a = .82 * d; u = tt(a) / a; v = (np.minimum(u / .08, 1) * (.35 + .65 * np.sin(np.pi * u) ** .7)).astype(F)
    corre = (bp(ruido(r, a), 220, 1500) * (.6 + .4 * lento(r, a, .012)) + bp(ruido(r, a), 2600, 5200) * .15) * v * env(len(u), .01, .02)
    f = r.uniform(.93, 1.07); bat = sino([105 * f, 230 * f, 520 * f], [18, 30, 46], [1, .5, .25], .25) + estalo(r, .25, 300, 2600, 55) * .7
    return cola([(corre, 0, .7), (bat, a, 1.1), (sino([2100 * f, 3300 * f], [40, 60], [.3, .15], .1), a + .03, .4)], d + .2)
EFEITOS.update({'piscada': (fx_piscada, -14), 'gaveta_abre': (fx_gaveta_abre, -13)})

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
def amb_tunel_molhado(r, d):
    """lava-jato fechado: oco grave, goteiras com eco, fio de água no ralo."""
    def gota():
        q = .10; y = tt(q); f = r.uniform(650, 1700); return (sen(f * (1 + 4.5 * y), q) * np.exp(-y * 42) * np.minimum(y / .002, 1)).astype(F) + estalo(r, q, 1500, 6000, 260) * .3, r.uniform(.25, 1)
    g = _esparso(r, d, .75, gota); ralo = bp(ruido(r, d), 500, 1500) * lento(r, d, .05) ** 2 * lento(r, d, 1.5, .3, 1) * .10
    return sala_(g * .8 + ralo, 'tunel', .75)[:len(g)] + bp(ruido(r, d), 70, 260) * lento(r, d, 2, .6, 1) * .30
def amb_rua_dia(r, d):
    """rua vazia sob sol forte: cigarras em ondas, ar parado, um zumbido de inseto que passa."""
    x = _vento(r, d, 160, 600) * .5; y = tt(d)
    for k in range(3):
        f = r.uniform(4200, 5600); am = np.abs(sen(r.uniform(38, 58), d, r.random())) ** 1.5; on = np.clip(.5 + .75 * np.sin(TAU * y / r.uniform(5, 9) + r.uniform(0, 6)), .06, 1).astype(F)
        x += (bp(ruido(r, d), f * .93, f * 1.07) * .8 + sen(f * (1 + .004 * lento(r, d, .03, -1, 1)), d) * .10) * am * on * r.uniform(.35, .8)
    q = 1.6; mosca = lambda: (lp(serra(215 * (1 + .06 * lento(r, q, .12, -1, 1)), q), 1600) * np.sin(np.pi * tt(q) / q).astype(F) ** 2, r.uniform(.08, .16))
    return x + _esparso(r, d, 7, mosca)
def amb_garagem(r, d):
    """pátio da garagem à noite: gerador atrás do muro, zumbido de refletor, vento."""
    g = fx_gerador(r, d); g = sala_(lp(g, 750), 'rua', .5)[:int(SR * d)]; h = np.tanh(3 * _hum(d, 120, (1, .4, .3, .2))) * .10 + bp(ruido(r, d), 2800, 6500) * (sen(120, d) > .6) * .05
    return g / nivel(g) * .1 + h * .28 + _vento(r, d, 150, 700) * .16 + _grilos(r, d, 2) * .03
def amb_estrada(r, d):
    """dentro do ônibus na BR: motor em rotação alta, vento corrido, junta do asfalto em pares."""
    x = _motor(r, d, 50, 56) + bp(ruido(r, d), 200, 1300) * lento(r, d, .9, .55, 1) * .75 + bp(ruido(r, d), 1300, 3600) * lento(r, d, .6, .3, 1) ** 2 * .16
    ju = lambda: (cola([(sino([66, 132, 290], [22, 28, 40], [1, .5, .3], .25) + estalo(r, .25, 400, 1800, 45) * .4, t, 1) for t in (0, .17)], .45), r.uniform(.4, .9))
    return x + _esparso(r, d, 2.2, ju)
AMBIENTES = {n: (globals()['amb_' + n], db) for n, db in dict(
    onibus_parado=-27, onibus_andando=-21, rua_madrugada=-24, posto=-23, quarto=-25, cidade_alta=-23,
    tunel_molhado=-24, rua_dia=-24, garagem=-24, estrada=-21).items()}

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
        L, g = self._mot; mudos, n = [], 0; self._n_mix = len(self._ev)      # daqui para a frente os eventos são do motion.json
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
        out = getattr(self, '_saida', None) or os.path.join(self.P, 'mix'); os.makedirs(out, exist_ok=True); arq = os.path.join(out, 'mix.wav')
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
        self._est = dict(v=v, mus=mus, am=am, fx=fx, fala=fala, vr=vr, porta=porta, duck=duck, aj=aj, arq=arq)   # trilhas para o valida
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

# ================= VALIDAÇÃO DE UM EPISÓDIO =================
ALTO, BAIXO = -8.0, -26.0
SUBJETIVOS = {'coracao', 'grave', 'riser', 'respiracao', 'whoosh', 'pop', 'calor', 'vento_janela'}      # som sem imagem que é linguagem, não erro
def valida(proj):
    """relatório objetivo do mix; devolve (corrigir, conferir)."""
    import runpy, tempfile, io, contextlib, shutil, traceback
    proj = os.path.abspath(proj); ruim, ver = [], []; tmp = tempfile.mkdtemp(prefix='valida_'); feitos = []; orig = Mix.final; log = io.StringIO()
    def final(self, *a, **k):
        self._saida = tmp; R = orig(self, *a, **k); feitos.append((self, R)); return R
    arg, dirv, cam = sys.argv, os.getcwd(), list(sys.path); Mix.final = final
    try:
        os.chdir(proj); sys.argv = ['mix.py', proj]
        with contextlib.redirect_stdout(log): runpy.run_path(os.path.join(proj, 'mix.py'), run_name='__main__')
    except (Exception, SystemExit) as e:
        if not feitos: traceback.print_exc()
    finally: sys.argv, Mix.final = arg, orig; os.chdir(dirv); sys.path[:] = cam
    if not feitos:
        shutil.rmtree(tmp, ignore_errors=True); print('CORRIGIR: o mix.py não chegou ao M.final() desta biblioteca; nada foi validado'); return ['mix.py não roda'], []
    M, R = feitos[-1]; E = M._est; v, fx, am, mus, fala, vr = (E[k] for k in ('v', 'fx', 'am', 'mus', 'fala', 'vr')); N = len(v)
    le = lambda p: (lambda s, x: x.astype(F) / 32768 if x.ndim == 1 else x.mean(1).astype(F) / 32768)(*wf.read(p))
    novo = le(E['arq']); real = os.path.join(M.P, 'mix', 'mix.wav'); w = int(.05 * SR); nw = N // w; hms = lambda t: f"{t + 1e-6:6.2f}"
    jan = lambda x: np.mean(kpond(x)[:nw * w].reshape(nw, w) ** 2, 1) + 1e-20
    print(f"== {os.path.basename(proj)} | tempos da timeline (no arquivo, some {PAD} s)")
    # 1. arquivo
    if os.path.exists(real):
        arq = le(real); L, tp = medir(real); n = min(len(arq), len(novo)); dif = dB(np.sqrt(np.mean((arq[:n] - novo[:n]) ** 2)) / max(np.sqrt(np.mean(novo[:n] ** 2)), 1e-9))
        igual = dif < -30 and abs(len(arq) - len(novo)) < SR * .05
        if not igual: ruim.append(f"mix/mix.wav está desatualizado em relação ao mix.py/voz/timeline (diferença {dif:.0f} dB, {len(arq)/SR:.2f}s × {len(novo)/SR:.2f}s): rode o mix.py")
    else: arq, L, tp, igual = novo, R['lufs'], R['pico_real'], True; ver.append('mix/mix.wav ainda não existe; medi a versão refeita')
    print(f"ARQUIVO  {L:.1f} LUFS | pico real {tp:.1f} dBTP | {len(arq)/SR:.2f}s | música {R['musica']:.1f} dB, ambiente {R['ambiente']:.1f} dB, tudo sob a voz {R['cama_sob_voz']:.1f} dB (contra a voz)")
    if abs(L + 14) > .7: ruim.append(f'volume {L:.1f} LUFS, fora de -14 ±0,7')
    if tp > -.9: ruim.append(f'pico real {tp:.1f} dBTP, acima de -1')
    if R['cama_sob_voz'] > -7: ruim.append(f"tudo que toca sob a voz soma {R['cama_sob_voz']:.1f} dB: a fala perde clareza (limite -7)")
    # 2. efeitos contra a voz: cada evento isolado, com o ganho, o abaixamento e os cortes do mix
    ev_, fl = jan(v), fala[:nw * w].reshape(nw, w).mean(1) > .5; ec = jan(mus + am); gm = 10 ** (E['aj'] / 20) * 10 ** (-1.5 / 20 * E['duck']); it = []
    for q, (nome, t, x, atr) in enumerate(M._ev):
        if not atr:
            for a, b, _ in M._sil:
                k = int((a - t) * SR)
                if .05 * SR < k < len(x): x = x.copy(); f = min(k, int(.2 * SR)); x[k - f:k] *= np.linspace(1, 0, f, dtype=F); x[k:] = 0
        i = int(round(t * SR)); y = x[max(0, -i):]; i = max(i, 0); y = y[:max(0, N - i)]
        if len(y) < 48: ruim.append(f'{nome} em {t - PAD:.2f}s cai fora do vídeo'); continue
        y = y * gm[i:i + len(y)]; j0, j1 = i // w, min(nw, -(-(i + len(y)) // w)); z = np.zeros((j1 - j0) * w, F); s = i - j0 * w; m = min(len(y), len(z) - s); z[s:s + m] = y[:m]
        if j1 <= j0: continue
        e = np.mean(kpond(z).reshape(-1, w) ** 2, 1) + 1e-20; at = e > e.max() * 10 ** -1.5; f_ = fl[j0:j1] & at
        viz = slice(max(0, j0 - 20), min(nw, j1 + 20)); vv = ev_[viz][fl[viz]]; sob = f_.sum() * .05 >= .1
        lv = 10 * np.log10(vv.mean()) if sob and len(vv) else dB(vr); rel = 10 * np.log10(e[f_ if sob else at].mean()) - lv
        it.append(dict(q=q, nome=nome, t=t, d=len(y) / SR, rel=float(rel), sob=sob, cama=float(10 * np.log10(e[at].mean() / ec[j0:j1][at].mean())), y=y, i=i))
    gr = []
    for a in sorted(it, key=lambda a: a['t']):                                                  # repetições seguidas viram uma linha
        g = next((g for g in reversed(gr) if g[0]['nome'] == a['nome'] and a['t'] - g[-1]['t'] - g[-1]['d'] < .9), None)
        g.append(a) if g else gr.append([a])
    print(f"EFEITOS  {len(it)} eventos | nível contra a voz naquele trecho (sob a fala) ou contra a voz média (na pausa); 'cama' = contra música + ambiente")
    for g in gr:
        r0, r1 = min(a['rel'] for a in g), max(a['rel'] for a in g); a = g[0]; rs = max((b['rel'] for b in g if b['sob']), default=-99); rp = max((b['rel'] for b in g if not b['sob']), default=-99); marca = ''; onde = f"{a['nome']}{' ×%d' % len(g) if len(g) > 1 else ''} em {a['t'] - PAD:.2f}s"
        if rs > ALTO: marca = 'ALTO'; ruim.append(f"{onde}: {rs:.1f} dB contra a voz, sob a fala (limite {ALTO:.0f}); baixe o ganho ×{10 ** ((ALTO - 1 - rs) / 20):.2f} ou mude o instante")
        elif rp > -2: marca = 'alto na pausa'; ver.append(f"{onde}: {rp:.1f} dB na pausa, quase igual à voz")
        if r1 < BAIXO: marca = 'INAUDÍVEL'; ruim.append(f"{onde}: {r1:.1f} dB, inaudível (piso {BAIXO:.0f}); suba o ganho ×{10 ** ((BAIXO + 6 - r1) / 20):.1f} ou tire")
        elif max(b['cama'] for b in g) < -9: marca = marca or 'encoberto'; ver.append(f"{onde}: {max(b['cama'] for b in g):.0f} dB abaixo de música + ambiente, encoberto")
        print(f"  {hms(a['t'] - PAD)}–{g[-1]['t'] + g[-1]['d'] - PAD:6.2f}  {a['nome'][:18]:18s} {'×%d' % len(g) if len(g) > 1 else '':4s} {'fala ' if rs > -99 else 'pausa'} {r1:6.1f} dB{' (até %.1f)' % r0 if r1 - r0 > 1 else '':14s} cama {max(b['cama'] for b in g):+5.0f}  {marca}")
    # 3. silêncios
    em = 10 * np.log10(np.mean(novo[:nw * w].reshape(nw, w) ** 2, 1) + 1e-12); q_ = em < -45; k = 0; print('SILÊNCIOS')
    for a, b, _ in M._sil:
        s = slice(int(a * SR), int(min(b, M.DUR) * SR)); m = slice(int(a * SR) // w + 1, max(int(a * SR) // w + 2, int(b * SR) // w)); nf = sorted({c['nome'] for c in it if c['t'] < b - .02 and c['t'] + c['d'] > a + .02 and np.abs(fx[s]).max() > 1e-4})
        fa = float(fl[m].mean()); print(f"  {hms(a - PAD)}–{b - PAD:6.2f}  marcado {b - a:.2f}s | música {dB(np.abs(mus[s]).max()):.0f} dBFS | mix mediano {np.median(em[m]):.0f} dBFS | fala em {100 * fa:.0f}% | efeitos dentro: {', '.join(nf) or 'nenhum'}")
        if fa < .1 and not nf and np.median(em[m]) > -40: ruim.append(f'silêncio de {a - PAD:.2f}s não é silêncio: mix em {np.median(em[m]):.0f} dBFS')
        if b - a < .25: ver.append(f'silêncio de {a - PAD:.2f}s dura só {b - a:.2f}s: passa despercebido')
    while k < nw:
        if not q_[k]: k += 1; continue
        j = k
        while j < nw and q_[j]: j += 1
        a, b = k * .05, j * .05; k = j
        if b - a >= .3 and a > .25 and b < M.DUR - .3:
            decl = any(s0 - .3 < b and s1 + .3 > a for s0, s1, _ in M._sil); print(f"  {hms(a - PAD)}–{b - PAD:6.2f}  real, abaixo de -45 dBFS{'' if decl else '  NÃO MARCADO'}")
            if not decl: ver.append(f'buraco de {b - a:.2f}s em {a - PAD:.2f}s sem M.silencio(): som morreu sem querer?')
    # 4. pares com a imagem
    p = os.path.join(M.P, 'motion.json'); mo = json.load(open(p)) if os.path.exists(p) else None; print('IMAGEM × SOM')
    if mo is None: ver.append('sem motion.json: pares visuais e sincronia não conferidos')
    mo = mo or []; pares = []
    if mo and not M._mot: ruim.append('motion.json existe e o mix.py não chama M.motion(): nenhum efeito visual tem som')
    n_mot = 0; ini_mot = getattr(M, '_n_mix', len(M._ev))
    por_q = {a['q']: a for a in it}; toc = [e for e in mo if e.get('som') and e['som'][0] != '@' and not M._no_silencio(e['t'] + PAD)] if M._mot else []
    for k, e in enumerate(toc):
        if ini_mot + k in por_q: pares.append((e, por_q[ini_mot + k])); n_mot += 1
    for e in mo:
        som, onde = e.get('som'), f"{e['origem']} em {e['t']:.2f}s"
        if not som: ver.append(f'{onde}: efeito visual sem som (som nulo no motion.json)')
        elif som[0] == '@':
            c = [a for a in it if a['nome'] == som[1:] and a['q'] < ini_mot and a['t'] - PAD - .6 <= e['t'] <= a['t'] - PAD + max(.6, a['d'] - .1)]
            if not c: ruim.append(f'{onde}: a imagem espera {som[1:]} do mix.py e ele não toca ali')
            else: pares.append((e, min(c, key=lambda a: abs(a['t'] - PAD - e['t']))))
        elif M._no_silencio(e['t'] + PAD): ver.append(f'{onde}: {som} mudo por cair num silêncio')
    marcos = [e['t'] for e in mo] + [s['t0'] for s in M.shots] + [float(t) for t in M.A.values() if isinstance(t, (int, float))]
    soltos = [g[0] for g in gr if g[0]['q'] < ini_mot and g[0]['nome'] not in SUBJETIVOS and min((abs(m - (g[0]['t'] - PAD)) for m in marcos), default=9) > .6]
    for a in soltos: ver.append(f"{a['nome']} em {a['t'] - PAD:.2f}s: som sem corte, âncora nem efeito visual a menos de 0,6 s; a imagem mostra isso?")
    print(f"  {len(mo)} efeitos visuais | {n_mot} com som próprio | {sum(1 for e in mo if (e.get('som') or '')[:1] == '@')} pelo mix.py | {len(soltos)} sons sem marco de imagem")
    # 5. sincronia: procura a forma de onda do efeito no arquivo final (±150 ms)
    med = fora = 0; fol = int(.15 * SR); alvo_ = np.pad(arq if igual else novo, (fol, fol))
    for e, a in pares:
        at = ataque(a['y']); k0 = max(0, int((at - .01) * SR)); mo_ = hp(a['y'][k0:k0 + int(.18 * SR)], 120); i = a['i'] + k0 + fol
        if len(mo_) < .03 * SR or i + len(mo_) + fol > len(alvo_): continue
        tr = hp(alvo_[i - fol:i + len(mo_) + fol], 120); c = fftconvolve(tr, mo_[::-1], 'valid'); ac = np.r_[0, np.cumsum(tr.astype(float) ** 2)]; en = np.sqrt(np.maximum(ac[len(mo_):] - ac[:-len(mo_)], 1e-12) * np.sum(mo_ ** 2))
        c = c[:len(en)] / en[:len(c)]; b = int(np.argmax(np.abs(c)))
        if abs(c[b]) < .45: continue                                                           # coberto por voz/música: não isolável
        ms = 1000 * ((i - 2 * fol + b) / SR + (at - k0 / SR) - PAD - e['t']); med += 1
        if ms < -80 or ms > 120: fora += 1; ver.append(f"{a['nome']} × {e['origem']} em {e['t']:.2f}s: ataque {abs(ms):.0f} ms {'antes' if ms < 0 else 'depois'} da imagem")
    print(f"  sincronia: {med} de {len(pares)} ataques isoláveis no arquivo final, {med - fora} dentro de -80/+120 ms")
    for t in [l for l in log.getvalue().splitlines() if l.startswith(('aviso', 'ATENÇÃO'))]: ver.append(t)
    for tit, l in (('CORRIGIR', ruim), ('CONFERIR', ver)): print(f"{tit}: {len(l) or 'nada'}", *('\n  - ' + x for x in l), sep='')
    shutil.rmtree(tmp, ignore_errors=True); return ruim, ver

if __name__ == '__main__' and sys.argv[1:2] == ['valida']:
    if len(sys.argv) < 3: sys.exit('uso: python3 som.py valida PROJ')
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import som as _som      # o mix.py importa este mesmo módulo
    sys.exit(1 if any([_som.valida(p)[0] for p in sys.argv[2:]]) else 0)

if __name__ == '__main__' and sys.argv[1:2] == ['lista']:
    import time
    for n in EFEITOS:
        t = time.time(); x = gerar(n, 1); op = [p for p in inspect.signature(EFEITOS[n][0]).parameters if p != 'r']
        print(f"{n:20s} {len(x)/SR:5.2f}s  K {dB(nivel(x)/REF):6.1f}  rms {dB(np.sqrt(np.mean(x**2))/REF):6.1f}  pico {dB(np.abs(x).max()/REF):6.1f} dB rel. voz  {1000*(time.time()-t):4.0f}ms  {', '.join(op)}")
