#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار ج1 — رموز الشريط واليوم، وأيقونة القائمة، وبلاطة AskButton الفعلية.

The evidence probe for unit ج1 (MAIN-SCREENS-1.1 §7.2/§7.3 and the PLAN's
تنبيه): §1.1 says size.bar-button (40) is «the same value as
size.ask-button, which becomes an alias for it» — but tokens.json has NO
size.ask-button, so the ruling was: verify the ACTUAL AskButton tile and
symbol by measurement, make size.bar-button the family's source token,
and record the difference (nothing chosen arbitrarily). Measured live on
BOTH engines at 360 and 320, at 100% and 200%:

  - the AskButton's own box (w/h) and computed background (a tile would
    paint surface; the actual is transparent),
  - the symbol's rendered size inside it (the spec's family table says
    «الأيقونة 24 Regular»; the actual is the ask symbol at 28),
  - the two new tokens as computed CSS custom properties
    (--mds-size-bar-button = 40px, --mds-size-day-square = 44px),
  - the one new icon (view-list / Phosphor list-bullets) at its
    documented Regular 24.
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
    raise SystemExit('probe-j1-bar-tokens: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
() => {
  const ask = document.querySelector('[data-ds-check="ask-button"]');
  if (!ask) return null;
  const r = ask.getBoundingClientRect();
  const cs = getComputedStyle(ask);
  const svg = ask.querySelector('svg');
  const iconSlot = document.querySelector('[data-ds-check="view-list-icon"] svg');
  const iconSlot2 = document.querySelector('[data-ds-check="main-screens-icons"] [data-ds-check="view-list-icon"]');
  const root = getComputedStyle(document.documentElement);
  return {
    askButton: {
      w: Math.round(r.width * 10) / 10,
      h: Math.round(r.height * 10) / 10,
      background: cs.backgroundColor,
      display: cs.display,
    },
    askSymbol: svg ? { w: svg.getBoundingClientRect().width, h: svg.getBoundingClientRect().height } : null,
    viewListIcon: iconSlot2 ? { w: iconSlot2.getBoundingClientRect().width } : null,
    tokens: {
      barButton: root.getPropertyValue('--mds-size-bar-button').trim(),
      daySquare: root.getPropertyValue('--mds-size-day-square').trim(),
      touchMin: root.getPropertyValue('--mds-size-touch-min').trim(),
      askSymbolToken: root.getPropertyValue('--mds-size-ask-symbol').trim(),
    },
  };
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
                    page.wait_for_selector('[data-ds-check="ask-button"]', state='attached', timeout=15000)
                    page.wait_for_timeout(400)
                    at100 = page.evaluate(MEASURE_JS)
                    page.evaluate(
                        "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
                        ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
                    )
                    page.wait_for_timeout(500)
                    at200 = page.evaluate(MEASURE_JS)
                    per[f'{width}'] = {'100': at100, '200': at200}
                    for tag, m in (('100', at100), ('200', at200)):
                        if not m:
                            problems.append(f'{engine}/{width}@{tag}: the lab did not render the ask button')
                            continue
                        # The ACTUAL anatomy (the recorded difference): a 48
                        # transparent touch box with the 28 symbol — no 40
                        # tile, no 24 icon.
                        if abs(m['askButton']['w'] - 48) > 0.5 or abs(m['askButton']['h'] - 48) > 0.5:
                            problems.append(f"{engine}/{width}@{tag}: the ask box is not 48 ({m['askButton']})")
                        if m['askButton']['background'] == 'rgba(0, 0, 0, 0)':
                            m['askButton']['tile'] = 'none (transparent — no 40 tile)'
                        else:
                            problems.append(f"{engine}/{width}@{tag}: the ask button paints a background ({m['askButton']})")
                        if not m['askSymbol'] or abs(m['askSymbol']['w'] - 28) > 0.5:
                            problems.append(f"{engine}/{width}@{tag}: the symbol is not 28 ({m['askSymbol']})")
                        # The new tokens land as real custom properties.
                        if m['tokens']['barButton'] != '40px':
                            problems.append(f"{engine}/{width}@{tag}: --mds-size-bar-button is {m['tokens']['barButton']}")
                        if m['tokens']['daySquare'] != '44px':
                            problems.append(f"{engine}/{width}@{tag}: --mds-size-day-square is {m['tokens']['daySquare']}")
                        # The new icon renders at its documented Regular 24.
                        if not m['viewListIcon'] or abs(m['viewListIcon']['w'] - 24) > 0.5:
                            problems.append(f"{engine}/{width}@{tag}: view-list is not 24 ({m['viewListIcon']})")
                    page.close()
                results[engine] = per
    finally:
        server.stop()
    results['problems'] = problems
    results['verdict'] = (
        'AskButton الفعلي: صندوق 48 (size.touch-min) شفاف بلا بلاطة 40، ورمزه 28 (size.ask-symbol) '
        'لا 24 — لا يطابق وصف عائلة البلاطة في 1.1؛ size.ask-button غير موجود في tokens.json؛ '
        'فـsize.bar-button (40) هو مصدر بلاطة الشريط للعائلة (ج2/ج3)، وAskButton باقٍ كما هو (1.2.3)'
    )
    out = ROOT / 'reports' / 'ds-delivery-1' / 'j1-bar-tokens.json'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-j1/bar-tokens] wrote {out}')
    for p in problems:
        print('PROBLEM', p)
    if problems:
        raise SystemExit(1)
    print('[probe-j1/bar-tokens] tokens 40/44 land; view-list at 24; the actual ask anatomy recorded')


if __name__ == '__main__':
    main()
