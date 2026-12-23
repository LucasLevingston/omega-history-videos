# uso: python3 exportar.py PROJ [PROJ...] — grava timeline.json, motion.json (se houver motion.js) e thumb.jpg 1080×1920 q92, de uma vez
import sys, os, json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(); ruim = 0
    for P in map(os.path.abspath, sys.argv[1:]):
        pg = b.new_page(viewport={'width': 1080, 'height': 1920}); L = []
        pg.on('console', lambda m: L.append(m.text)); pg.on('pageerror', lambda e: L.append('ERRO ' + str(e)))
        pg.goto('file://' + P + '/web/cena.html'); pg.wait_for_timeout(500); pg.evaluate('document.fonts.ready.then(() => 1)')
        T = pg.evaluate('timeline()'); json.dump(T, open(P + '/timeline.json', 'w'), indent=1, ensure_ascii=False)
        M = pg.evaluate('window.motionTimeline ? motionTimeline() : null')
        if M is not None: json.dump(M, open(P + '/motion.json', 'w'), indent=1, ensure_ascii=False)
        pg.evaluate('thumb()'); pg.wait_for_timeout(150); pg.screenshot(path=P + '/thumb.jpg', type='jpeg', quality=92); pg.close()
        print(os.path.basename(P), f"| {len(T['shots'])} planos | {len(M or [])} efeitos | fim {T['A'].get('end')}", *('\n  ' + x for x in sorted(set(L)))); ruim += any(x.startswith('ERRO') for x in L)
    b.close()
sys.exit(1 if ruim else 0)
