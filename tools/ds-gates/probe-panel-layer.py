#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-panel-layer — the SidePanel must out-stack the page's bars (#37).

DIAGNOSIS-PHONE #37 (the repair round): the panel's root was fixed with
NO z-index of its own — the design relied on the children's layer tokens
(scrim 30 / panel 40) escaping to the page's stacking order, but a fixed
root gets an IMPLICIT stacking context in both engines, so the tokens
were trapped at the root's auto level: the panel's head sank under every
positioned bar with a positive z-index (the context bar's layer.bars 20)
— the close button sat under the «اسأل» tile and the header clipped
behind the bar.

The lab's own account screen cannot show it: its bar is a STATIC
element there, so its z-index is inert. This probe makes the bar's
stacking REAL exactly as the sim has it (positioned + layer.bars 20 — a
measurement intervention on the page, never on the component), scrolls
the live screen to the viewport top, opens the panel, and measures:

  - the root's computed z-index (auto before, layer.sheet 40 after);
  - elementFromPoint at the panel's own close-button center: the button
    itself, never the bar above it.

Usage (from the repository root, against the CURRENT standalone):
  uv run python tools/ds-gates/probe-panel-layer.py --phase before|after
Writes reports/ds-repair-1/panel-layer-<phase>.json.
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

SETUP_JS = """
() => {
  const entry = document.querySelector(
    'section#side-panel [data-ds-check="side-panel-entry"]');
  if (!entry) return null;
  const bar = entry.closest('.mds-context-bar');
  const screen = entry.closest('.lab-account-screen');
  // the sim's own bar condition: POSITIONED with its layer.bars 20 —
  // in the lab the bar is static, so its z-index never applies.
  bar.style.position = 'relative';
  screen.scrollIntoView({block: 'start'});
  return true;
}"""

# The engine's compositing promotion of a fixed element (the diagnosis's
# own mechanism: a real Chromium/WebKit mobile session gives the fixed
# root an implicit stacking context) is applied explicitly here —
# will-change: transform on the ROOT creates the same stacking context
# deterministically in a headless software-rendered session. A page-level
# measurement intervention, never a component change.
PROMOTE_JS = """
() => {
  const root = document.querySelector(
    '[aria-labelledby="account-panel-title-live"]');
  if (!root) return null;
  root.style.willChange = 'transform';
  return true;
}"""

MEASURE_JS = """
() => {
  // the LIVE panel (labelledBy its live title) — the lab's specimen
  // stage re-hosts a static presentation whose root is overridden to
  // position: static (the measurement target is the real overlay)
  const root = document.querySelector(
    '[aria-labelledby="account-panel-title-live"]');
  if (!root) return null;
  const panel = root.querySelector('.mds-side-panel-panel');
  const closeBtn = panel.querySelector('.mds-icon-button');
  const r = closeBtn.getBoundingClientRect();
  const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
  const hit = document.elementFromPoint(cx, cy);
  const bar = document.querySelector(
    'section#side-panel .mds-context-bar');
  return {
    rootZ: getComputedStyle(root).zIndex,
    btnRect: {x: r.x, y: r.y, w: r.width, h: r.height},
    hitTag: hit ? hit.tagName.toLowerCase() : null,
    hitClass: hit ? String(hit.className) : null,
    hitIsBtn: !!hit && (hit === closeBtn || closeBtn.contains(hit)),
    hitInBar: !!hit && !!bar.contains(hit),
  };
}"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--phase', required=True, choices=['before', 'after'])
    args = parser.parse_args()

    server = LocalServer(str(STANDALONE.parent))
    server.start()
    url = server.url(STANDALONE.name) + '?view=catalog&tools=1'
    out = {'phase': args.phase, 'engines': {}}
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 390, 'height': 844},
                                    has_touch=True, is_mobile=True)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_selector('[data-ds-check="side-panel-entry"]',
                                       state='attached', timeout=15000)
                wait_lab_ready(page, timeout_ms=15000)
                page.evaluate(SETUP_JS)
                page.wait_for_timeout(200)
                entry = page.query_selector(
                    'section#side-panel [data-ds-check="side-panel-entry"]')
                entry.tap()
                page.wait_for_selector('.mds-side-panel--open '
                                       '.mds-side-panel-panel', timeout=10000)
                page.wait_for_timeout(300)
                # the compositing promotion the real engines give the
                # fixed root (see PROMOTE_JS) — applied before measuring
                page.evaluate(PROMOTE_JS)
                page.wait_for_timeout(600)  # the entrance settles
                sample = page.evaluate(MEASURE_JS)
                ok = bool(sample and sample['hitIsBtn']
                          and sample['rootZ'] != 'auto')
                out['engines'][engine] = {'ok': ok, 'sample': sample}
    finally:
        server.stop()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / f'panel-layer-{args.phase}.json'
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    for engine, v in out['engines'].items():
        s = v['sample']
        print(f"[{engine}] rootZ={s and s['rootZ']} hitIsBtn={s and s['hitIsBtn']} "
              f"hitInBar={s and s['hitInBar']} (hit={s and s['hitTag']}.{s and s['hitClass']})")
    if all(v['ok'] for v in out['engines'].values()):
        print(f"PASS — the panel out-stacks the page's bars ({args.phase}).")
        return 0
    print(f"FAIL — the panel sinks under the page's bars ({args.phase}).")
    return 1


if __name__ == '__main__':
    sys.exit(main())
