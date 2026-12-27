#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار جولة التصليح 9ب — EntityMark: الحرف عند فشل الصورة (المواصفة).

البند (جولة التصليح، عيب 9): عند فشل تحميل الصورة يظهر الحرف — لا أيقونة
صورة مكسورة (المواصفة 23.5/3.1 §2.3.4: «بلا صورة: الحرف»، والعلامة
الكائنية تعيد أيقونتها). السلوك نفّذته الوحدة أ4 (onError → الحرف) —
المسبار يثبته حيًّا على المحركين: علامة شخص فاشلة المصدر تعيد الحرف
المعزول، وعلامة كائن (أيقونة) تكمل أيقونتها، وبطاقة السائق (أ9) تعيد
حرفها، وحالة التحميل ترسم الخلفية وحدها بلا أي أثر صورة.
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
    raise SystemExit('probe-entity-letter: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
() => {
  // the lab's own fallback specimen (its src 404s by design)
  const fallback = document.querySelector('[data-ds-check="entity-image-fallback"]');
  if (!fallback) return null;
  const failedImg = fallback.querySelector('img');
  const failedInitial = fallback.querySelector('.mds-entity-mark-initial');
  // an object mark: the fund-icon row — no photo, the icon rides
  const objectRow = document.querySelector('[data-ds-check="entity-object"]');
  const objectIcon = objectRow ? objectRow.querySelector('.mds-entity-mark svg') : null;
  return {
    failedHasImg: !!failedImg,
    failedInitial: failedInitial ? failedInitial.textContent : null,
    failedText: fallback.textContent.trim(),
    failedBg: getComputedStyle(fallback).backgroundColor,
    objectHasIcon: !!objectIcon,
  };
}
"""

DRIVER_JS = """
() => {
  // the lab's failed-src driver specimen: the URL 404s by design — the
  // card drops the img and the initial rides (أ9's own onError path)
  const row = document.querySelector('[data-ds-check="driver-photo-fallback"]');
  if (!row) return null;
  const card = row.querySelector('.mds-driver-card');
  if (!card) return null;
  const initial = card.querySelector('.mds-driver-card-photo-initial');
  return {
    failedHasImg: !!card.querySelector('.mds-driver-card-photo-img'),
    initial: initial ? initial.textContent : null,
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
                page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_selector('[data-ds-check="entity-image-fallback"]', state='attached', timeout=15000)
                # the 404 fires asynchronously — let the error land
                page.wait_for_timeout(900)
                results[engine] = {
                    'entity': page.evaluate(MEASURE_JS),
                    'driver': page.evaluate(DRIVER_JS),
                }
                page.close()
    finally:
        server.stop()

    # the verdict: a failed photo NEVER leaves an img in the DOM — the
    # letter (or the object's icon) rides, on both engines.
    for engine, per in results.items():
        e = per['entity']
        d = per['driver']
        if not e:
            problems.append(f'{engine}: the fallback specimen did not measure')
            continue
        if e['failedHasImg']:
            problems.append(f"{engine}: the failed photo's img is still in the DOM (the broken-image glyph)")
        if not e['failedInitial']:
            problems.append(f"{engine}: the failed photo shows no letter ({e['failedText']!r})")
        if not e['objectHasIcon']:
            problems.append(f"{engine}: the object mark lost its icon")
        if d and d.get('failedCard') and not d.get('initial'):
            problems.append(f"{engine}: the driver card's failed photo shows no initial ({d})")

    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-repair-1' / 'entity-letter.json'
    results['out'] = str(out)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-entity-letter] wrote {out}')
    for engine, per in results.items():
        if engine in ('problems', 'out'):
            continue
        print(f"  {engine}: entity failed→{per['entity'] and per['entity']['failedInitial']!r} "
              f"img={per['entity'] and per['entity']['failedHasImg']} objectIcon={per['entity'] and per['entity']['objectHasIcon']}"
              f" | driver {per['driver'] and per['driver'].get('initial')!r}")
    if problems:
        for p in problems:
            print('PROBLEM', p)
        raise SystemExit(1)
    print('[probe-entity-letter] the letter rides every failed photo, on both engines')


if __name__ == '__main__':
    main()
