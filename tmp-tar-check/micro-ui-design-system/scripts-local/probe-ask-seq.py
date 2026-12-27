#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-ask-seq.py — DIAGNOSIS #88's Ask-sample transient, reproduced the
gate's way: the close press on ask specimen 1 (i=701) remounts the sample
(sampleKey++), and the FRESH specimen rides its entry transition — the grab
layer is mid-flight when the gate presses the NEXT close button (i=707),
and the press lands on the grab, not the button.
This probe replays EXACTLY that sequence with the gate's own STABLE/SNAPSHOT
machinery and answers: is the press covered at i=707 in the full-sequence
world (after 701's press) but answered in a fresh page?"""
import sys, re
sys.path.insert(0, 'tools/ds-gates')
from pathlib import Path
from common import LocalServer, browser_session, wait_lab_ready

src = open('tools/ds-gates/ds-states.py', encoding='utf-8').read()
def grab(name):
    m = re.search(name + r' = """(.*?)"""\n', src, re.S)
    return m.group(1)
BASE_JS = grab('BASE_JS'); STABLE_JS = grab('STABLE_JS'); CENTER_JS = grab('CENTER_JS')
mp = re.search(r'STYLE_PROPS = \((.*?)\)', src, re.S)
import json as _json
STYLE_PROPS = eval('(' + mp.group(1) + ')')
mt = re.search(r'SNAPSHOT_JS = """(.*?)""" % json', src, re.S)
SNAP = mt.group(1) % _json.dumps(list(STYLE_PROPS))

server = LocalServer(Path('previews/ds-lab'))
url = server.start() + "/standalone.html?view=catalog"
try:
    with browser_session('chromium') as s:
        page = s._browser.new_context(viewport={"width": 360, "height": 780}).new_page()
        page.goto(url, wait_until="load", timeout=30000)
        wait_lab_ready(page)
        els = page.evaluate(BASE_JS)
        targets = {e['i']: e for e in els if 'أغلق Ask Micro' in (e.get('text') or '')}
        print('close buttons at:', sorted(targets))
        def probe(i, note):
            el = targets[i]
            arg = {"i": el["i"], "path": el["path"], "text": el["text"], "sec": el["sec"], "tag": el["tag"]}
            stable = page.evaluate(STABLE_JS, arg)
            base = page.evaluate(SNAP, arg)
            center = page.evaluate(CENTER_JS, arg)
            page.mouse.move(center["x"], center["y"])
            page.mouse.down()
            a = None
            for ms in (70, 80, 110):
                page.wait_for_timeout(ms)
                a = page.evaluate(SNAP, arg)
                if a is not None and a != base: break
            cover = page.evaluate("""(c) => {
              const t = document.elementFromPoint(c.x, c.y);
              return t ? t.tagName + '.' + String(t.className).slice(0, 40) : null;
            }""", center)
            page.mouse.up()
            ok = a is not None and a != base
            print(f"[{note}] i={i} stable={stable} answered={ok} covered_by={cover}")
            return ok
        # dynamic indexes: the lab garden changes with every edit —
        # probe the four close buttons in their real order.
        idxs = sorted(targets)
        for n, i in enumerate(idxs):
            probe(i, f'step{n+1}-of-{len(idxs)}')
finally:
    server.stop()
