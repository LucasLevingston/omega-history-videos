"""Gera web/words.js a partir de audio/words.json (whisper) alinhado ao texto do roteiro: a legenda usa SEMPRE a grafia do roteiro, com os tempos do whisper.
uso: python3 palavras.py PROJ [--provisorio]   (--provisorio: sem áudio ainda, 2,52 palavras/s com pausas)"""
import sys, os, json, re, difflib, unicodedata
P = sys.argv[1]; txt = open(os.path.join(P, 'script', 'short.txt')).read().replace('"', '')
W = txt.split(); norm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
out = []
if '--provisorio' in sys.argv:
    t = 0.1
    for w in W:
        d = 0.12 + 0.045 * len(w); out.append([w, round(t, 2), round(t + d, 2)]); t += d + (0.45 if w[-1] in '.?:' else 0.2 if w[-1] == ',' else 0.02)
else:
    H = json.load(open(os.path.join(P, 'audio', 'words.json')))['short']
    a, b = [norm(w) for w in W], [norm(h[0]) for h in H]; T = [None] * len(W)
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag == 'equal':
            for k in range(i2 - i1): T[i1 + k] = (H[j1 + k][1], H[j1 + k][2])
        elif i2 > i1:
            if j2 > j1: t0, t1 = H[j1][1], H[j2 - 1][2]
            else: t0 = H[j1 - 1][2] if j1 else 0; t1 = H[j1][1] if j1 < len(H) else t0 + 0.3
            tot = sum(len(w) for w in W[i1:i2]); c = 0
            for k in range(i1, i2): s = t0 + (t1 - t0) * c / tot; c += len(W[k]); T[k] = (s, t0 + (t1 - t0) * c / tot)
            print('DIFERENTE roteiro:', ' '.join(W[i1:i2]), '| ouvido:', ' '.join(h[0] for h in H[j1:j2]))
    out = [[w, round(s, 2), round(e, 2)] for w, (s, e) in zip(W, T)]
open(os.path.join(P, 'web', 'words.js'), 'w').write('window.WORDS=' + json.dumps(out, ensure_ascii=False)); print(len(out), 'palavras, fim', out[-1][2])
