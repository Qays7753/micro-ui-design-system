#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار أ3 — trimZeros في صفحة المختبر، على المحركين، بأربع هيئات.

The أ3 evidence probe (spec 3.1 §2.3.2, PLAN-DELIVERY unit أ3): the lab's
money-trim row — three trimZeros Money (3.500 / 0.750 / 2.125) plus the
default compact beside them (12.350) — measured on BOTH engines at
360×780 and 320, font scale 100% and 200% (the lab's own keys are
clicked — the real reflow, not a synthetic font-size poke).

For every config and every Money element in the row it records: the
visual text, the fraction element's own text (the trim's proof —
«.5» / «.75» / «.125» vs the default «.350»), the aria words (full
fils kept), and the geometry (height, right edge vs the viewport —
nothing may overflow horizontally; wrapping is the row's own rule).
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
    raise SystemExit('probe-a3-trim: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

OUT_DIR = ROOT / 'reports' / 'ds-delivery-1'
RESULTS = {}

PROBE_JS = """
() => {
  const row = document.querySelector('[data-ds-check="money-trim"]');
  if (!row) return { error: 'money-trim row not found' };
  const moneys = Array.from(row.querySelectorAll('.mds-money'));
  const compact = document.querySelector('[data-ds-check="money-compact"]');
  const out = {
    rootFontSize: getComputedStyle(document.documentElement).fontSize,
    viewport: { w: innerWidth, h: innerHeight },
    moneys: moneys.map((m) => {
      const frac = m.querySelector('.mds-money-fraction');
      const aria = m.querySelector('.mds-visually-hidden');
      const r = m.getBoundingClientRect();
      return {
        text: m.textContent.trim(),
        fraction: frac ? frac.textContent : null,
        aria: aria ? aria.textContent.trim() : null,
        height: Math.round(r.height * 10) / 10,
        right: Math.round((r.right - innerWidth) * 10) / 10, // <= 0 = inside the viewport
      };
    }),
    defaultCompact: compact
      ? {
          fraction: compact.querySelector('.mds-money-fraction')
            ? compact.querySelector('.mds-money-fraction').textContent
            : null,
          text: compact.textContent.trim(),
        }
      : { error: 'money-compact row not found' },
  };
  return out;
}
"""

CONFIGS = [
    ('360-100', 360, 100),
    ('360-200', 360, 200),
    ('320-100', 320, 100),
    ('320-200', 320, 200),
]


def main():
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    # the catalog view (the component zoo) with the classic tools strip —
    # the documented gate target (resolve_page_target pins the same pair).
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                per_engine = {}
                for name, width, scale in CONFIGS:
                    page = session.page(
                        viewport={'width': width, 'height': 780},
                        device_scale_factor=3,
                    )
                    page.goto(url, wait_until='domcontentloaded', timeout=30000)
                    page.wait_for_selector('[data-ds-check="money-trim"]', state='attached', timeout=15000)
                    if scale == 200:
                        # click the lab's own 200% key — the real reflow
                        page.evaluate(
                            "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
                            ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
                        )
                        page.wait_for_timeout(250)
                    data = page.evaluate(PROBE_JS)
                    # hard assertions recorded with the sample
                    problems = []
                    if 'error' in data:
                        problems.append(data['error'])
                    else:
                        fr = [m['fraction'] for m in data['moneys']]
                        if fr[:3] != ['.5', '.75', '.125']:
                            problems.append(f'fractions {fr!r} != [.5, .75, .125]')
                        # the row's own default (no trimZeros) keeps «.350»
                        if len(fr) < 4 or fr[3] != '.350':
                            problems.append(f"default fraction {fr[3:]}!r != '.350'")
                        for m in data['moneys']:
                            if m['right'] > 0:
                                problems.append(f"money overflows viewport by {m['right']}px: {m['text']!r}")
                        if data['moneys'] and data['moneys'][0]['aria'] != '3 دينار و500 فلس':
                            problems.append(
                                f"aria {data['moneys'][0]['aria']!r} != '3 دينار و500 فلس'"
                            )
                    per_engine[name] = {'sample': data, 'problems': problems}
                    page.close()
                RESULTS[engine] = per_engine
    finally:
        server.stop()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for engine, per_engine in RESULTS.items():
        out = OUT_DIR / f'a3-trim-{engine}.json'
        out.write_text(json.dumps(per_engine, ensure_ascii=False, indent=2), encoding='utf-8')
        bad = [p for cfg in per_engine.values() for p in cfg['problems']]
        print(f'{engine}: wrote {out.name} — ' + ('CLEAN' if not bad else f'PROBLEMS {bad}'))
        for cfg_name, cfg in per_engine.items():
            print(f"  {cfg_name}: fontSize={cfg['sample'].get('rootFontSize')} "
                  f"fractions={[m.get('fraction') for m in cfg['sample'].get('moneys', [])]} "
                  f"default={cfg['sample'].get('defaultCompact', {}).get('fraction')}")


if __name__ == '__main__':
    main()
