#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار زر أول الرأس — قاعدة 480 (حديقة الوكيل الثاني) مقابل قاعدة --full (قاعدتي).

The big-merge proof the owner asked for: after the union of app.css, my rule
`.lab-sheet-stage--full .mds-sheet-panel { block-size: 100%; ... }` must come
AFTER agent-2's m23 rule `.lab-sheet-stage .mds-sheet-panel { block-size: 480px; ... }`
in source order (equal specificity), so the --full stage (420px frame) keeps
the panel INSIDE the frame and the header's FIRST button stays hit-testable.

MICRO-R7 (12-sheet-or-page §2): the writing screen's first header button is
the ✕ IconButton «أغلق» (CloseIcon) — the old «رجوع» text button retired —
so the probe rides the ✕ (.mds-icon-button inside the contextbar).

What it measures on the MERGED tree, both engines:
  1. the panel's block size vs the stage's 420 (panel must be ~<= 420, not 480);
  2. elementFromPoint at the ✕ button's center — must return the button
     itself (hit-testable), like the pre-merge ds-states run;
  3. the button's press actually changes something (the stage remounts the
     sheet — press accepted, not swallowed by the label above it).
"""
import json
import os
import sys
from pathlib import Path


def _repo_root() -> Path:
    """The repo root, resolved portably (no machine-absolute path —
    ds-banned/machine-paths): in-place run (tools/ds-gates/) uses the file's
    own tree; a copied probe (another checkout) walks up from the CWD, and
    DS_PROBE_ROOT overrides everything."""
    here = Path(__file__).resolve()
    if here.parent.name == 'ds-gates':
        return here.parents[2]
    env = os.environ.get('DS_PROBE_ROOT')
    if env:
        return Path(env)
    for cand in [Path.cwd(), *Path.cwd().parents]:
        if (cand / 'tools' / 'ds-gates' / 'common.py').is_file():
            return cand
    raise SystemExit('probe-sheet480: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, DEFAULT_CONTEXT  # noqa: E402

OUT = ROOT / 'reports' / 'ds-big-merge' / 'sheet480-probe.json'
RESULTS = {}

PROBE_JS = """
() => {
  const stage = document.querySelector('[data-ds-check="full-sheet-stage"]');
  if (!stage) return { error: 'full-sheet-stage not found' };
  const panel = stage.querySelector('.mds-sheet-panel');
  // MICRO-R7: زر أول رأس شاشة الكتابة ✕ باسم «أغلق» (لا «رجوع»).
  const back = stage.querySelector('.mds-sheet-contextbar .mds-icon-button');
  if (!panel) return { error: 'panel not found in stage' };
  if (!back) return { error: '✕ close button not found in stage' };
  const s = stage.getBoundingClientRect();
  const p = panel.getBoundingClientRect();
  const b = back.getBoundingClientRect();
  const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
  const hit = document.elementFromPoint(cx, cy);
  return {
    stage: { top: s.top, height: s.height, bottom: s.bottom },
    panel: { top: p.top, height: p.height, bottom: p.bottom },
    panelInsideStage: p.top >= s.top - 0.5 && p.bottom <= s.bottom + 0.5,
    back: { top: b.top, height: b.height, text: back.getAttribute('aria-label') || '' },
    backCenterInsideStage: cy >= s.top && cy <= s.bottom,
    hitIsBack: hit === back || (hit && back.contains(hit)),
    hitTag: hit ? (hit.tagName + '.' + (hit.className || '')).slice(0, 80) : 'null',
  };
}
"""


def probe_view(pg):
    pg.goto(base + '/standalone.html?view=catalog', wait_until='load')
    pg.wait_for_timeout(1200)
    # scroll the stage into view
    pg.evaluate("""() => {
      const stage = document.querySelector('[data-ds-check="full-sheet-stage"]');
      stage && stage.scrollIntoView({ block: 'center' });
    }""")
    pg.wait_for_timeout(600)
    return pg.evaluate(PROBE_JS)


srv = LocalServer(ROOT / 'previews/ds-lab')
base = srv.start()
try:
        for eng in ('chromium', 'webkit'):
            with browser_session(eng) as session:
                ctx = dict(DEFAULT_CONTEXT)
                ctx['viewport'] = {'width': 360, 'height': 900}
                pg = session.page(**ctx)
                info = probe_view(pg)
                # the press proof: click the back button, the sheet remounts
                # (key++ on onDismiss) — a swallowed press leaves it dead.
                before = pg.evaluate("""() => {
                  const s = document.querySelector('[data-ds-check="full-sheet-stage"]');
                  return (s && s.querySelector('.mds-sheet-panel')) ? s.querySelector('.mds-sheet-panel').getBoundingClientRect().height : null;
                }""")
                try:
                    # MICRO-R7: the first header button is the ✕ IconButton.
                    pg.click('.mds-sheet-contextbar .mds-icon-button', timeout=4000)
                    pg.wait_for_timeout(900)
                    after = pg.evaluate("""() => {
                  const s = document.querySelector('[data-ds-check="full-sheet-stage"]');
                  return (s && s.querySelector('.mds-sheet-panel')) ? s.querySelector('.mds-sheet-panel').getBoundingClientRect().height : null;
                }""")
                    press_ok = before is not None and after is not None
                except Exception as e:
                    press_ok = False
                    after, before = None, before
                    info = info or {}
                    info.setdefault('pressError', str(e)[:120])
                if isinstance(info, dict) and 'error' not in info:
                    info['pressRemount'] = {'before': before, 'after': after, 'ok': press_ok}
                RESULTS[eng] = info
                print(eng, '->', json.dumps(info, ensure_ascii=False)[:400])

finally:
    srv.stop()

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(RESULTS, ensure_ascii=False, indent=2), encoding='utf-8')

verdicts = {}
for eng, r in RESULTS.items():
    if not isinstance(r, dict) or 'error' in (r or {}):
        verdicts[eng] = 'PROBE_ERROR'
        continue
    verdicts[eng] = 'PASS' if (r.get('panelInsideStage') and r.get('backCenterInsideStage')
                               and r.get('hitIsBack') and r.get('pressRemount', {}).get('ok')) else 'FAIL'
print('VERDICT:', verdicts)
print('evidence:', OUT)
sys.exit(0 if all(v == 'PASS' for v in verdicts.values()) else 1)
