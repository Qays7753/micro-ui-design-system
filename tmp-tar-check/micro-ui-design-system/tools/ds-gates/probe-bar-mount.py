#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-bar-mount — the ActionBar must never mount off-screen (#38).

DIAGNOSIS-PHONE #38 (the repair round): useVisualViewport's first read
trusted a single moment-in-time value, so a bar mounting during a
screen transition could capture the transient artifact — the visual
viewport reporting height 0 — and derive keyboardHeight = the WHOLE
innerHeight. The bar's keyboardPin then mounted it above the top of the
screen (getBoundingClientRect().y = −77 on a 390×844 phone, 3/3 visits
to the driver's file; «احجز توصيلاً» untouchable) and nothing corrected
it: no viewport event fires once the transition settles.

This probe models the poisoned mount FAITHFULLY and deterministically:
before the page loads, window.visualViewport is stubbed to the artifact
(height 0, offsetTop 0, scale 1) that never fires an event — the exact
frozen state the bar was left in. The compose screen's movement sheet
(an ActionBar that mounts during the sheet's opening transition) is
opened with a real press, and the bar's rect is measured on both
engines: the bar must be ON the screen.

Usage (from the repository root, against the CURRENT standalone):
  uv run python tools/ds-gates/probe-bar-mount.py --phase before|after
Writes reports/ds-repair-1/bar-mount-<phase>.json.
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

# The poisoned viewport stub: installed BEFORE any page script runs.
INIT = """
Object.defineProperty(window, 'visualViewport', {
  value: {
    height: 0, offsetTop: 0, scale: 1,
    addEventListener: () => {}, removeEventListener: () => {},
  },
  configurable: true,
});
"""

MEASURE_JS = """
() => {
  const bar = document.querySelector('.mds-sheet .mds-action-bar');
  if (!bar) return null;
  const r = bar.getBoundingClientRect();
  return {x: r.x, y: r.y, w: r.width, h: r.height,
          vh: window.innerHeight, vw: window.innerWidth,
          bottomStyle: bar.style.bottom || null,
          keyboardPin: bar.style.bottom !== ''};
}"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--phase', required=True, choices=['before', 'after'])
    args = parser.parse_args()

    server = LocalServer(str(STANDALONE.parent))
    server.start()
    url = server.url(STANDALONE.name) + '?tools=1'
    out = {'phase': args.phase, 'engines': {}}
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                # A phone-shaped viewport with touch: the #38 conditions.
                page = session.page(viewport={'width': 390, 'height': 844},
                                    has_touch=True, is_mobile=True)
                page.add_init_script(INIT)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                wait_lab_ready(page, timeout_ms=15000)
                # the compose screen: the empty page state carries the
                # movement sheet's opener (و-1 item 14)
                page.wait_for_timeout(400)
                page.tap('button.lab-key:has-text("فراغ")')
                page.wait_for_timeout(200)
                page.tap('button:has-text("سجّل حركة")')
                page.wait_for_selector('.mds-sheet .mds-action-bar',
                                       timeout=10000)
                # measure DURING the opening transition (the poisoned
                # mount), then after it settles — both must be on-screen
                during = page.evaluate(MEASURE_JS)
                page.wait_for_timeout(700)
                settled = page.evaluate(MEASURE_JS)
                ok = all(bool(s) and s['y'] > 0 and s['y'] + s['h'] <= s['vh'] + 1
                         for s in (during, settled))
                out['engines'][engine] = {
                    'ok': ok, 'during': during, 'settled': settled,
                }
    finally:
        server.stop()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / f'bar-mount-{args.phase}.json'
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    for engine, v in out['engines'].items():
        d, s = v['during'], v['settled']
        print(f"[{engine}] during: y={d and d['y']} pin={d and d['keyboardPin']} "
              f"settled: y={s and s['y']} pin={s and s['keyboardPin']}")
    if all(v['ok'] for v in out['engines'].values()):
        print(f"PASS — the ActionBar stays on the screen through the poisoned mount ({args.phase}).")
        return 0
    print(f"FAIL — the ActionBar mounted off the screen ({args.phase}).")
    return 1


if __name__ == '__main__':
    sys.exit(main())
