#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-sheet-row-ghost — the inner-close ghost click never lands (#34).

DIAGNOSIS-PHONE #34 (the repair round): a press on a ROW inside a sheet —
its usePress firing at pointerup — closes the sheet instantly (the app
unmounts it in the press handler), and the browser's synthesized trailing
click then falls on whatever stands at the same point in the NEW DOM:
WebKit retargets it onto the page behind (in the sim, the QuickActions
tile under the project sheet opened «سجّل حركة» behind the finger's
back). The repair pairs the row-close press like the scrim pair: any
press that started inside the panel arms a one-shot capture-phase
swallow for a click landing outside every live sheet.

The lab's own compose screen IS the diagnosis shape: the ContextBar's
ProjectSwitcher opens the project sheet, whose rows close it on press.
The probe counts every click that REACHES the page (bubble phase at
document) around a real row tap on both engines:

  - GHOST: after the row's tap closes the sheet, zero clicks may reach
    the page (before the repair the retargeted one did);
  - REAL: a genuine next tap still lands — the guard never over-blocks.

Usage (from the repository root, against the CURRENT standalone):
  uv run python tools/ds-gates/probe-sheet-row-ghost.py --phase before|after
Writes reports/ds-repair-1/sheet-row-ghost-<phase>.json.
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'
OUT_DIR = ROOT / 'reports' / 'ds-repair-1'

INSTRUMENT_JS = """
() => {
  window.__pageClicks = 0;
  document.addEventListener('click', () => {
    window.__pageClicks += 1;
  }, false);
  return true;
}"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--phase', required=True, choices=['before', 'after'])
    args = parser.parse_args()

    server = LocalServer(str(STANDALONE.parent))
    server.start()
    url = server.url(STANDALONE.name) + '?tools=1'  # compose is default
    out = {'phase': args.phase, 'engines': {}}
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780},
                                    has_touch=True, is_mobile=True)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                wait_lab_ready(page, timeout_ms=15000)
                page.wait_for_timeout(400)
                page.evaluate(INSTRUMENT_JS)
                # open the project sheet from the compose bar's switcher
                page.tap('button[data-ds-check="project-switcher"]')
                page.wait_for_selector(
                    '.mds-sheet .mds-object-row', timeout=10000)
                page.wait_for_timeout(400)  # past the open settle window
                before = page.evaluate('() => window.__pageClicks')
                # the row INSIDE the sheet: its press closes the sheet
                page.tap('.mds-sheet .mds-object-row')
                page.wait_for_timeout(500)  # the ghost click window passes
                ghost = page.evaluate('() => window.__pageClicks') - before
                sheet_gone = page.evaluate(
                    "() => document.querySelector('.mds-sheet') === null")
                # the control: a REAL next tap must still land
                page.tap('button[data-ds-check="project-switcher"]')
                page.wait_for_timeout(400)
                real = page.evaluate('() => window.__pageClicks') - before - ghost
                ok = bool(sheet_gone and ghost == 0 and real >= 1)
                out['engines'][engine] = {
                    'ok': ok, 'ghostClicks': ghost, 'realClicks': real,
                    'sheetGone': sheet_gone,
                }
    finally:
        server.stop()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / f'sheet-row-ghost-{args.phase}.json'
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    for engine, v in out['engines'].items():
        print(f"[{engine}] ghostClicks={v['ghostClicks']} realClicks={v['realClicks']} "
              f"sheetGone={v['sheetGone']}")
    if all(v['ok'] for v in out['engines'].values()):
        print(f"PASS — the inner-close ghost click never reaches the page ({args.phase}).")
        return 0
    print(f"FAIL — an inner-close ghost click reached the page ({args.phase}).")
    return 1


if __name__ == '__main__':
    sys.exit(main())
