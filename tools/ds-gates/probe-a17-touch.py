#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار أ17 — مناطق اللمس الفعلية لعيوب اللمس (DIAGNOSIS-PHONE #23–#26).

The أ17 evidence probe (PLAN-DELIVERY أ-1 unit أ17, the owner's ruling:
judge by the ACTUAL touch region, ≥ size.touch-min, keeping the drawn
size). Each defect's fix is measured LIVE on both engines against the
lab's real specimens — the region measured the way a finger meets the
page: elementFromPoint scanning outward from the element's center in
the four directions (a pseudo box's hits resolve to its originating
element), recording the full extent that answers the tap.

  --defect 23  Button sm: the drawn pill stays 44; the region must span
               size.touch-min vertically (the #23 measurement caught the
               row giving 44 and nothing more).
  --defect 24  FilterChips: the drawn chip stays size.chip 40; the
               region must span size.touch-min vertically.
  --defect 25  IconButton: squeezed by a flex row (the diagnosis caught
               20–24 wide): the box itself must hold size.icon-button
               under a live shrink pressure (flex: none + min floors).
  --defect 26  HeroSurface source link: the drawn line stays 20; the
               region must span size.touch-min vertically.

The baseline (before) numbers are the third agent's live measurements
recorded in DIAGNOSIS-PHONE.md; this probe writes the after.
"""
import argparse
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
    raise SystemExit('probe-a17-touch: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

OUT_DIR = ROOT / 'reports' / 'ds-delivery-1'
TOUCH_MIN = 48

REGION_JS = """
(sel) => {
  const el = typeof sel === 'string' ? document.querySelector(sel) : sel;
  if (!el) return null;
  el.scrollIntoView({ block: 'center', inline: 'center' });
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const hit = (x, y) => {
    const at = document.elementFromPoint(x, y);
    return at === el || (at !== null && el.contains(at));
  };
  // 0.5px steps: the centers are fractional and a 1px grid quantizes a
  // 48px region to 47 — the finger does not quantize.
  let top = cy;
  while (top > 0 && hit(cx, top - 0.5)) top -= 0.5;
  let bottom = cy;
  while (bottom < innerHeight && hit(cx, bottom + 0.5)) bottom += 0.5;
  let left = cx;
  while (left > 0 && hit(left - 0.5, cy)) left -= 0.5;
  let right = cx;
  while (right < innerWidth && hit(right + 0.5, cy)) right += 0.5;
  return {
    box: { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 },
    region: { w: Math.round((right - left) * 10) / 10,
              h: Math.round((bottom - top) * 10) / 10,
              top: Math.round(top * 10) / 10, bottom: Math.round(bottom * 10) / 10,
              left: Math.round(left * 10) / 10, right: Math.round(right * 10) / 10 },
  };
}
"""

SQUEEZE_JS = """
() => {
  // A live shrink pressure: a narrow flex row whose first member
  // demands far more than the space — the diagnosis's header/period
  // rows. The icon button must hold its own ground (#25).
  const host = document.createElement('div');
  host.style.cssText = 'display: flex; width: 120px; overflow: hidden;';
  const pressure = document.createElement('div');
  pressure.style.cssText = 'flex: 1 1 auto; min-width: 220px; background: none;';
  const source = document.querySelector('.mds-icon-button');
  if (!source) return null;
  const btn = source.cloneNode(true);
  host.appendChild(pressure);
  host.appendChild(btn);
  document.body.appendChild(host);
  const r = btn.getBoundingClientRect();
  const cs = getComputedStyle(btn);
  const out = { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
                flex: cs.flex, minWidth: cs.minWidth, minHeight: cs.minHeight };
  host.remove();
  return out;
}
"""

BASELINE = {
    '23': {'box': [56.5, 44], 'region': [56.5, 44]},
    '24': {'box': [72, 40], 'region': [72, 40]},
    '25': {'box': [20, 48], 'region': [38, 94]},
    '26': {'box': [62.5, 20], 'region': [122.5, 38]},
}

SELECTORS = {
    '23': '.mds-button--sm:not(.mds-button--large)',
    '24': '.mds-filter-chip',
    '26': '.mds-hero-source',
}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--defect', required=True, choices=['23', '24', '25', '26'])
    args = parser.parse_args()

    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    results = {'defect': args.defect, 'baseline': BASELINE[args.defect], 'engines': {}}
    problems = []
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_timeout(500)
                if args.defect == '25':
                    data = {'box': page.evaluate(SQUEEZE_JS)}
                    results['engines'][engine] = data
                    if not data['box'] or abs(data['box']['w'] - 48) > 0.5 or abs(data['box']['h'] - 48) > 0.5:
                        problems.append(
                            f"{engine}: the squeezed icon button box {data['box']} does not hold size.icon-button"
                        )
                else:
                    data = page.evaluate(REGION_JS, SELECTORS[args.defect])
                    results['engines'][engine] = data
                    if not data:
                        problems.append(f'{engine}: the specimen was not found')
                    elif data['region']['h'] + 0.5 < TOUCH_MIN:
                        problems.append(
                            f"{engine}: the actual touch region is only {data['region']['h']} high < size.touch-min"
                        )
                page.close()
    finally:
        server.stop()

    results['problems'] = problems
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / f'a17-touch-{args.defect}.json'
    out_path.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-a17/{args.defect}] wrote {out_path}')
    for p in problems:
        print('PROBLEM', p)
    if problems:
        raise SystemExit(1)
    print(f'[probe-a17/{args.defect}] the actual touch region holds size.touch-min on both engines')


if __name__ == '__main__':
    main()
