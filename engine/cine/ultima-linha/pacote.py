"""Pacote de conferência de um episódio, usado por todos os validadores. uso: python3 pacote.py NN  -> /tmp/val/epNN/
 folha_A/B/C.jpg (1 quadro a cada 1,5 s, com a hora do MP4), trans_1..n.jpg (7 quadros por corte), entradas_1..n.jpg (6 quadros por efeito), fala.txt, som.txt, capa.jpg"""
import sys, os, json, subprocess, difflib, re, unicodedata
from PIL import Image, ImageDraw, ImageFont
e = sys.argv[1]; B = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(B + '/../../..'); P = f'{R}/projetos/ultima-linha/ep{e}'; O = f'/tmp/val/ep{e}'; os.makedirs(O, exist_ok=True)
for f in os.listdir(O):
    if f.endswith('.jpg'): os.remove(f'{O}/{f}')
N = len(os.listdir(P + '/frames')); F = ImageFont.load_default(26); PAD = 6 / 30
def q(i, w): im = Image.open(f'{P}/frames/{max(0, min(N - 1, i)):05d}.jpg'); return im.resize((w, w * 16 // 9), Image.LANCZOS)
def rot(im, s): d = ImageDraw.Draw(im); d.rectangle((0, 0, 12 + 14 * len(s), 34), fill='black'); d.text((6, 2), s, fill='#ff0', font=F); return im
def folha(L, cols, w, nome):   # L = [(quadro, rótulo)]
    h = w * 16 // 9; im = Image.new('RGB', (cols * w, -(-len(L) // cols) * h))
    for k, (i, s) in enumerate(L): im.paste(rot(q(i, w), s) if s else q(i, w), (k % cols * w, k // cols * h))
    im.save(f'{O}/{nome}.jpg', quality=88)
L = [(i, f'{i/30+PAD:.1f}s') for i in range(8, N, 45)]
for k in range(0, len(L), 12): folha(L[k:k + 12], 6, 330, 'folha_' + 'ABCDEF'[k // 12])
T = json.load(open(P + '/timeline.json')); S = T['shots'][1:]
for k in range(0, len(S), 5): folha([(round(s['t0'] * 30) + 1 + j * 3, f"{s['id']} {s['t0']+PAD:.1f}" if j == 0 else '') for s in S[k:k + 5] for j in range(7)], 7, 270, f'trans_{k//5+1}')
M = [m for m in json.load(open(P + '/motion.json')) if not str(m.get('origem', '')).startswith('trans')] if os.path.exists(P + '/motion.json') else []
for k in range(0, len(M), 6): folha([(round(m['t'] * 30) + d, f"{str(m.get('origem',''))[:12]} {m['t']+PAD:.1f}" if d == 0 else '') for m in M[k:k + 6] for d in (0, 2, 4, 8, 14, 24)], 6, 270, f'entradas_{k//6+1}')
Image.open(P + '/thumb.jpg').save(O + '/capa.jpg')
with open(O + '/som.txt', 'w') as f: f.write(subprocess.run(['python3', B + '/som.py', 'valida', P], capture_output=True, text=True).stdout[-9000:])
if not os.path.exists(O + '/fala.txt') or os.path.getmtime(O + '/fala.txt') < os.path.getmtime(P + '/audio/short.wav'):
    from faster_whisper import WhisperModel; import numpy as np
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', P + '/audio/short.wav', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    H = [w for s in WhisperModel('medium', compute_type='int8', cpu_threads=2).transcribe(a, language='pt', beam_size=5, word_timestamps=True)[0] for w in s.words]
    W = json.loads(open(P + '/web/words.js').read().split('=', 1)[1]); n = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
    o = ['ROTEIRO: ' + open(P + '/script/short.txt').read(), 'OUVIDO (whisper medium): ' + ' '.join(w.word.strip() for w in H), '', 'DIFERENÇAS (roteiro | ouvido | hora na voz | confiança):']
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, [n(w[0]) for w in W], [n(w.word) for w in H], autojunk=False).get_opcodes():
        if tag != 'equal': o.append(f"  {' '.join(w[0] for w in W[i1:i2])} | {' '.join(w.word.strip() for w in H[j1:j2])} | {W[min(i1,len(W)-1)][1]:.1f}s | {min([w.probability for w in H[j1:j2]] or [0]):.2f}")
    o.append('PAUSAS > 0,45 s: ' + ', '.join(f"{a_[2]:.1f}→{b_[1]:.1f} depois de '{a_[0]}'" for a_, b_ in zip(W, W[1:]) if b_[1] - a_[2] > .45))
    o.append('PALAVRAS com confiança < 0,5: ' + ', '.join(f'{w.word.strip()} {w.start:.1f}s {w.probability:.2f}' for w in H if w.probability < .5)); open(O + '/fala.txt', 'w').write('\n'.join(o))
print(O, sorted(os.listdir(O)))
