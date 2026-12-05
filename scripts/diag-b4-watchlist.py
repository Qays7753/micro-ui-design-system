"""Replay the gate EXACTLY (all 344 elements, gate cadence) but print,
for a WATCHLIST of text prefixes, every disabled sample raw. Stop at the
first watchlist failure. This shows whether the restyle EVER lands during
the gate sequence and what the raw values are at each sample.
Watchlist: the 6 failing buttons' name prefixes.
"""
import sys
sys.path.insert(0, 'tools/ds-gates')
from common import browser_session, DEFAULT_CONTEXT, LocalServer
from pathlib import Path

server = LocalServer(Path('previews/ds-lab'))
base = server.start()

SRC = open('tools/ds-gates/ds-states.py').read()
BASE_JS = SRC.split('BASE_JS = """')[1].split('"""')[0]
STABLE_JS = SRC.split('STABLE_JS = """')[1].split('"""')[0]
CENTER_JS = SRC.split('CENTER_JS = """')[1].split('"""')[0]
CLEANUP_JS = SRC.split('CLEANUP_JS = """')[1].split('"""')[0]
OVERLAYS_JS = SRC.split('OVERLAYS_JS = """')[1].split('"""')[0]
ISOLATE_JS = SRC.split('ISOLATE_JS = """')[1].split('"""')[0]
SNAP = """(args) => {
  let el = document.querySelector(`[data-ds-state-probe="${args.i}"]`);
  if (!el && args.path) { el = document.querySelector(args.path); }
  if (!el && args.text && args.sec) {
    const sec = document.getElementById(args.sec);
    if (sec) el = Array.from(sec.querySelectorAll(args.tag || 'button'))
      .find(n => (n.textContent || '').trim().slice(0, 20) === args.text) || null;
    if (el) el.setAttribute('data-ds-state-probe', String(args.i));
  }
  if (!el) return null;
  const st = getComputedStyle(el);
  return ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => st[p]).join('|');
}"""
WATCH = ['رنا العباديفستان', 'سلمى الحورانيفستان', 'أبو محمد (بقالة', 'إلى مرج الحمام', '10:30', 'على الزرقاء، حي معص']

try:
    with browser_session('chromium') as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(base + '/standalone.html?view=catalog&tools=1', wait_until='load', timeout=45000)
        page.wait_for_timeout(150)
        els = page.evaluate(BASE_JS)
        print('total:', len(els), flush=True)
        for el in els:
            arg = {'i': el['i'], 'path': el['path'], 'text': el['text'], 'sec': el.get('sec',''), 'tag': el['tag']}
            watch = any(w in el['text'] for w in WATCH)
            page.evaluate(STABLE_JS, arg)
            b = page.evaluate(SNAP, arg)
            center = page.evaluate(CENTER_JS, arg)
            if center is None or b is None:
                continue
            page.mouse.move(center['x'], center['y'])
            page.mouse.down()
            for ms in (70, 80, 110):
                page.wait_for_timeout(ms)
                a = page.evaluate(SNAP, arg)
                if a is not None and a != b:
                    break
            page.mouse.up()
            oa = page.evaluate(OVERLAYS_JS)
            if oa:
                page.evaluate(ISOLATE_JS)
                page.wait_for_timeout(150)
            if el['tag'] == 'button':
                page.evaluate("(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`); if (el) el.disabled = true; }", arg)
                vals = []
                for ms in (60, 90, 150, 200):
                    page.wait_for_timeout(ms)
                    vals.append(page.evaluate(SNAP, arg))
                page.evaluate("(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`); if (el) el.disabled = false; }", arg)
                ok = any(v is not None and v != b for v in vals)
                if watch:
                    print(f"[{el['i']}] «{el['text'][:18]}» sec={el.get('sec','?')} ok={ok}", flush=True)
                    print(f"    base: {b[:90]}", flush=True)
                    for n, v in enumerate(vals):
                        print(f"    s{n}: {str(v)[:90]}", flush=True)
                    if not ok:
                        print('*** FIRST WATCHED FAILURE — stopping', flush=True)
                        break
            page.evaluate(CLEANUP_JS)
finally:
    server.stop()
