#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار أ17/هيرو — قيمة البطل عند خط 200% (ملاحظة الوكيل الثاني على أ14).

The evidence probe for the hero-value fix (REPORT-B's note on أ14): at
font 200% the value measured 392px wide inside a 360 screen — past the
hero's own edge. The fix: 23.8's drop to number-lg now engages by
MEASURED fit (the hidden hero-size measurer), so the zoomed value lands
at the lg size inside the hero. Recorded on BOTH engines at 360 and
320, at 100% and 200%: the value's width, its right edge against the
viewport, and the applied size class.
"""
import json
import os
import sys
from pathlib import Path


def _repo_root() -> Path:
    here = Path(__file__).resolve()
    if here.parent.name == 'ds-gates':
        return here.parents[2]
    env = os.environ.get('DS_PROBE_ROOT')
    if env:
        return Path(env)
    for cand in [Path.cwd(), *Path.cwd().parents]:
        if (cand / 'tools' / 'ds-gates' / 'common.py').is_file():
            return cand
    raise SystemExit('probe-a17-hero-200: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

HERO_JS = """
() => {
  const h = document.querySelector('[data-ds-check="hero-surface"]');
  if (!h) return null;
  const v = h.querySelector('.mds-hero-value');
  const r = v.getBoundingClientRect();
  return { valueW: Math.round(r.width * 10) / 10,
           valueRight: Math.round((r.right - innerWidth) * 10) / 10,
           cls: v.className.replace('mds-hero-value', '').trim() };
}
"""


def main():
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    results = {}
    problems = []
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                per = {}
                for width in (360, 320):
                    page = session.page(viewport={'width': width, 'height': 780}, device_scale_factor=3)
                    page.goto(url, wait_until='domcontentloaded', timeout=30000)
                    page.wait_for_selector('[data-ds-check="hero-surface"]', state='attached', timeout=15000)
                    page.wait_for_timeout(400)
                    at100 = page.evaluate(HERO_JS)
                    page.evaluate(
                        "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
                        ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
                    )
                    page.wait_for_timeout(500)
                    at200 = page.evaluate(HERO_JS)
                    per[f'{width}'] = {'100': at100, '200': at200}
                    # the verdict: the zoomed value drops to the lg size and
                    # stays INSIDE the viewport (its right edge ≤ 0 past it)
                    if not at200 or '--lg' not in (at200['cls'] or ''):
                        problems.append(f'{engine}/{width}@200%: the value did not drop to number-lg ({at200})')
                    elif at200['valueRight'] > 1:
                        problems.append(f'{engine}/{width}@200%: the value still escapes the viewport ({at200})')
                    if at100 and '--hero' not in (at100['cls'] or ''):
                        problems.append(f'{engine}/{width}@100%: the value is not at the hero size ({at100})')
                    page.close()
                results[engine] = per
    finally:
        server.stop()
    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-delivery-1' / 'a17-hero-200.json'
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-a17/hero-200] wrote {out}')
    for p in problems:
        print('PROBLEM', p)
    if problems:
        raise SystemExit(1)
    print('[probe-a17/hero-200] the zoomed value drops to number-lg and stays inside, on both engines')


if __name__ == '__main__':
    main()
