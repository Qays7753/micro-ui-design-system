#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار تشخيص ج — محاكاة آلية بوابة ds-states نفسها مع التوقيت لكل عنصر.

Reproduces the GATE's own press mechanics exactly (real mouse.move/down,
the 70/80/110 cumulative hold samples, mouse.up, per-press isolation)
while TIMING every sample and logging every silent button and every
stuck overlay with its full identity — the measured verdict the ج.end
instruction demands (component defect vs gateway timing; the gate itself
is never weakened). Chromium, catalog view. Writes
reports/ds-delivery-1/j-diag-active.json.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402
import importlib.util as _ilu
_spec = _ilu.spec_from_file_location("ds_states_mod", str(ROOT / "tools" / "ds-gates" / "ds-states.py"))
gate_mod = _ilu.module_from_spec(_spec)
_spec.loader.exec_module(gate_mod)

BASE_JS = gate_mod.BASE_JS
SNAPSHOT_JS = gate_mod.SNAPSHOT_JS
CENTER_JS = gate_mod.CENTER_JS
STABLE_JS = gate_mod.STABLE_JS
OVERLAYS_JS = gate_mod.OVERLAYS_JS


def main():
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    report = {'engine': 'chromium', 'total': 0, 'silent': [], 'stuck': [], 'errors': []}
    try:
        with browser_session('chromium') as session:
            page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
            page.goto(url, wait_until='domcontentloaded', timeout=30000)
            page.wait_for_selector('.mds-button', state='attached', timeout=15000)
            page.wait_for_timeout(400)
            els = page.evaluate(BASE_JS)
            report['total'] = len(els)
            for el in els:
                arg = {"i": el["i"], "path": el["path"], "text": el["text"], "sec": el["sec"], "tag": el["tag"]}
                try:
                    overlays_before = page.evaluate(OVERLAYS_JS)
                    stable = page.evaluate(STABLE_JS, arg)
                    base = page.evaluate(SNAPSHOT_JS, arg)
                    center = page.evaluate(CENTER_JS, arg)
                    if center is None or base is None or not stable:
                        report['errors'].append({'i': el['i'], 'name': el['text'], 'why': 'vanished mid-scan'})
                        continue
                    page.mouse.move(center["x"], center["y"])
                    page.mouse.down()
                    samples = []
                    active = None
                    for ms in (70, 80, 110):
                        page.wait_for_timeout(ms)
                        s = page.evaluate(SNAPSHOT_JS, arg)
                        samples.append(s)
                        if s is not None and s != base:
                            active = s
                            break
                    page.mouse.up()
                    disabled = page.evaluate(
                        "(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`);"
                        "if (!el && args.path) { el = document.querySelector(args.path); }"
                        "return el ? el.disabled === true : false; }", arg)
                    if not disabled and (active is None or active == base):
                        report['silent'].append({
                            'i': el['i'], 'sec': el['sec'], 'name': el['text'],
                            'path': el['path'],
                            'base': base, 'samples': samples,
                        })
                    # the press's click may open an overlay: isolate like the gate
                    page.wait_for_timeout(60)
                    overlays_after = page.evaluate(OVERLAYS_JS)
                    new_overlays = [o for o in overlays_after if o not in overlays_before]
                    if new_overlays:
                        stuck = page.evaluate(gate_mod.ISOLATE_JS)
                        if stuck:
                            report['stuck'].append({
                                'i': el['i'], 'sec': el['sec'], 'name': el['text'],
                                'opened': new_overlays, 'stillOpen': stuck,
                            })
                        else:
                            page.wait_for_timeout(150)
                except Exception as exc:  # pragma: no cover — diagnostics
                    report['errors'].append({'i': el['i'], 'name': el.get('text'), 'why': repr(exc)[:120]})
            page.close()
    finally:
        server.stop()
    out = ROOT / 'reports' / 'ds-delivery-1' / 'j-diag-active.json'
    out.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('[j-diag-active] wrote', out)
    print('silent:', [(s['i'], s['sec'], s['name']) for s in report['silent']])
    print('stuck:', [(s['i'], s['sec'], s['name'], s['opened']) for s in report['stuck']])
    print('errors:', len(report['errors']))


if __name__ == '__main__':
    main()
