#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار تشخيص ج3/webkit — هل لوحة الحساب تُغلق فعلًا؟

The ds-states webkit round flagged three «ورقة لا تُغلق» on the LIVE
account SidePanel (the overlay's identity = its textContent's first 24
chars: «ورشة الياسمين للخياطةورش» = the owner panel, «سسلمى الحورانيورشة
الياس» = the reviewer panel). The owner's ruling: diagnose by
MEASUREMENT — component defect or gate timing; never weaken the gate.

This probe reproduces the gate's OWN close flow on webkit AND with
generous waits, measuring WHEN the panel leaves the DOM after each
close path (the scrim tap, Escape, and both together), for every bar
entry that opens the panel (the live demo's entry, the project-switcher
garden's entry, and the entry-state rows):
  - press the entry (the panel opens — the entrance is motion.emphasized
    360ms + the motion.sheet-open-settle newborn window 350ms),
  - run the gate's exact ISOLATE flow (scrim tap -> 260ms -> Escape ->
    220ms, up to 4 rounds) and record the ms the panel left the DOM,
  - then run a generous variant (the same paths with 1500ms waits).
If the panel closes in both, the verdict is GATE TIMING on the slow
webkit engine; if it never closes, it is a component defect.
"""

import json
import os
import sys
import time
from pathlib import Path


def _repo_root() -> Path:
    here = Path(__file__).resolve()
    if here.parent.name == 'ds-gates':
        return here.parents[2]
    env = os.environ.get('DS_PROBE_ROOT')
    if env:
        return Path(env)
    for cand in [Path.cwd(), *Path.cwd().parents]:
        if (cand / "tools" / "ds-gates" / "common.py").is_file():
            return cand
    raise SystemExit('probe-j3-webkit-close: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

GATE_ISOLATE_JS = """
async (args) => {
  const msTap = args.msTap, msEscape = args.msEscape, maxRounds = args.maxRounds;
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const vis = (el) => el.getClientRects().length > 0;
  const openOverlays = () => Array.from(document.querySelectorAll('[role="dialog"], .mds-side-panel, [class*="mds-confirm"]'))
    .filter(el => el.closest('.lab-sheet-stage') === null && vis(el));
  const t0 = performance.now();
  let rounds = 0;
  while (openOverlays().length && rounds < maxRounds) {
    for (const el of openOverlays()) {
      const r = el.getBoundingClientRect();
      const scrim = el.querySelector('.mds-sheet-scrim, .mds-side-panel-scrim') || el;
      const tap = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX: r.left + 8, clientY: r.top + 8 };
      scrim.dispatchEvent(new PointerEvent('pointerdown', tap));
      scrim.dispatchEvent(new PointerEvent('pointerup', tap));
      scrim.dispatchEvent(new MouseEvent('click', tap));
    }
    await sleep(msTap);
    if (openOverlays().length) {
      const frozen = [];
      for (const stage of document.querySelectorAll('.lab-sheet-stage')) {
        const freeze = (e) => { if (e.key === 'Escape') e.stopPropagation(); };
        stage.addEventListener('keydown', freeze, true);
        frozen.push([stage, freeze]);
      }
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await sleep(msEscape);
      for (const [stage, freeze] of frozen) stage.removeEventListener('keydown', freeze, true);
    }
    rounds++;
  }
  return { closed: openOverlays().length === 0, ms: Math.round(performance.now() - t0), rounds };
}
"""

PRESS_JS = """
(el) => {
  const r = el.getBoundingClientRect();
  const x = r.x + r.width / 2;
  const y = r.y + r.height / 2;
  el.scrollIntoView({ block: 'center' });
  const opts = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX: x, clientY: y };
  el.dispatchEvent(new PointerEvent('pointerdown', opts));
  el.dispatchEvent(new PointerEvent('pointerup', opts));
  el.dispatchEvent(new MouseEvent('click', opts));
}
"""

PANEL_ALIVE_JS = "() => Array.from(document.querySelectorAll('[role=\"dialog\"], .mds-side-panel, [class*=\"mds-confirm\"]')).filter(el => el.closest('.lab-sheet-stage') === null && el.getClientRects().length > 0).map(el => (el.getAttribute('aria-label') || el.textContent.trim().slice(0, 24)) + '@' + (el.getAttribute('data-ds-sheet-level') || '')).sort()"


def run_engine(engine):
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    out = {}
    try:
        with browser_session(engine) as session:
            page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
            page.goto(url, wait_until='domcontentloaded', timeout=30000)
            page.wait_for_timeout(600)
            # every bar entry that opens the LIVE panel
            entries = page.evaluate(
                "() => Array.from(document.querySelectorAll('.mds-project-switcher--bar'))"
                ".filter(el => el.offsetParent !== null)"
                ".map(el => ({ name: (el.getAttribute('aria-label') || el.textContent).trim().slice(0, 24),"
                "              sec: (el.closest('section[id]') || {}).id || '' }))"
            )
            for spec in entries:
                # re-open the page fresh for each entry (a clean panel session)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_timeout(500)
                handle = page.query_selector(f"section#{spec['sec']} .mds-project-switcher--bar")
                if not handle:
                    out[spec['name']] = {'error': 'entry not found'}
                    continue
                # a TRUSTED press like the gate's own primary path
                handle.click()
                page.wait_for_timeout(150)
                opened = page.evaluate(PANEL_ALIVE_JS)
                # the gate's exact flow (tap 260, escape 220, 4 rounds)
                gate = page.evaluate(GATE_ISOLATE_JS, {'msTap': 260, 'msEscape': 220, 'maxRounds': 4})
                # if the gate flow failed, give the generous variant
                generous = None
                if not gate['closed']:
                    generous = page.evaluate(GATE_ISOLATE_JS, {'msTap': 1500, 'msEscape': 1500, 'maxRounds': 3})
                out[spec['name']] = {'opened': opened, 'gateFlow': gate, 'generousFlow': generous}
            page.close()
    finally:
        server.stop()
    return out


def main():
    results = {}
    for engine in ('chromium', 'webkit'):
        results[engine] = run_engine(engine)
    verdicts = []
    problems = []
    for engine, per in results.items():
        for name, r in per.items():
            if r.get('error'):
                problems.append(f'{engine}/{name}: {r["error"]}')
                continue
            if not r['opened']:
                problems.append(f'{engine}/{name}: the press did not open the panel ({r["opened"]})')
                continue
            g = r['gateFlow']
            if g['closed']:
                verdicts.append(f'{engine}/{name}: closed by the gate flow in {g["ms"]}ms ({g["rounds"]} rounds)')
            else:
                v = r.get('generousFlow')
                if v and v['closed']:
                    verdicts.append(
                        f'{engine}/{name}: the gate flow FAILED (gate timing) but the generous flow closed it in {v["ms"]}ms — the panel DOES close')
                else:
                    verdicts.append(f'{engine}/{name}: NEVER closes — a component defect')
                    problems.append(f'{engine}/{name}: the panel never closes')
    results['verdicts'] = verdicts
    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-delivery-1' / 'j3-webkit-close.json'
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-j3/webkit-close] wrote {out}')
    for v in verdicts:
        print('VERDICT', v)
    for p in problems:
        print('PROBLEM', p)
    if problems:
        raise SystemExit(1)
    print('[probe-j3/webkit-close] every panel closes — measured on both engines')


if __name__ == '__main__':
    main()
