"""[49] fails in the full sequence but passes standalone. Reproduce with
JUST elements 40..49 (the sheet section's own presses before it), then
probe [49] with raw prints. If it fails, bisect down; if it passes, the
poison is earlier (the ~40 elements before the sheet section).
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
  if (!el) return null;
  const st = getComputedStyle(el);
  return ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => st[p]).join('|');
}"""

def run_seq(page, els, lo, hi, target):
    for el in els:
        if not (lo <= el['i'] <= hi):
            continue
        arg = {'i': el['i'], 'path': el['path']}
        page.evaluate(STABLE_JS, arg)
        b = page.evaluate(SNAP, arg)
        center = page.evaluate(CENTER_JS, arg)
        if center is None or b is None:
            continue
        page.mouse.move(center['x'], center['y'])
        page.mouse.down()
        page.wait_for_timeout(70)
        page.evaluate(SNAP, arg)
        page.wait_for_timeout(190)
        page.mouse.up()
        oa = page.evaluate(OVERLAYS_JS)
        if oa:
            page.evaluate(ISOLATE_JS)
            page.wait_for_timeout(150)
        if el['tag'] == 'button':
            page.evaluate("(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`); if (el) el.disabled = true; }", arg)
            page.wait_for_timeout(120)
            page.evaluate(SNAP, arg)
            page.wait_for_timeout(320)
            page.evaluate("(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`); if (el) el.disabled = false; }", arg)
        page.evaluate(CLEANUP_JS)
    # probe the target
    arg = {'i': target['i'], 'path': target['path']}
    page.evaluate(STABLE_JS, arg)
    b = page.evaluate(SNAP, arg)
    center = page.evaluate(CENTER_JS, arg)
    page.mouse.move(center['x'], center['y'])
    page.mouse.down()
    page.wait_for_timeout(260)
    page.mouse.up()
    oa = page.evaluate(OVERLAYS_JS)
    if oa:
        page.evaluate(ISOLATE_JS)
        page.wait_for_timeout(150)
    page.evaluate("(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`); if (el) el.disabled = true; }", arg)
    vals = []
    for ms in (120, 100, 100, 200):
        page.wait_for_timeout(ms)
        vals.append(page.evaluate(SNAP, arg))
    page.evaluate("(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`); if (el) el.disabled = false; }", arg)
    return b, vals

try:
    with browser_session('chromium') as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(base + '/standalone.html?view=catalog&tools=1', wait_until='load', timeout=45000)
        page.wait_for_timeout(150)
        els = page.evaluate(BASE_JS)
        target = els[49]
        # window 40..49
        b, vals = run_seq(page, els, 40, 49, target)
        ok = any(v is not None and v != b for v in vals)
        print('window 40-49:', 'OK' if ok else 'FAIL')
        if ok:
            # widen: 0..49
            page.goto(base + '/standalone.html?view=catalog&tools=1', wait_until='load', timeout=45000)
            page.wait_for_timeout(150)
            els = page.evaluate(BASE_JS)
            b, vals = run_seq(page, els, 0, 49, target)
            ok = any(v is not None and v != b for v in vals)
            print('window 0-49:', 'OK' if ok else 'FAIL')
            print('base:', b[:90])
            for n, v in enumerate(vals):
                print(f's{n}:', str(v)[:90])
finally:
    server.stop()
