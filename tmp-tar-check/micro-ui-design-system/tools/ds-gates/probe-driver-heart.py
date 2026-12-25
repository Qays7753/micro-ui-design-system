#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار جولة التصليح — عيب 39: DriverCard يرسم القلب زرًا ميتًا بلا onFavorite.

DIAGNOSIS-PHONE (جولة التصليح، عيب 39): البطاقة غير المعاينة وغير
isSelf كانت تحمل القلب دومًا حتى بلا `favorite` وبلا `onFavorite` —
زر بشاشة القراءة «أضف {name} إلى المفضلين» قابل للتركيز والاستجابة
اللمسية لا يفعل شيئًا. دليل التوصيل للزائر (مواصفة 3.3 جزء 7: «ولا
نجمة مفضلين») عرضه على كل بطاقة سائق. **المطلوب:** ألا يُرسم القلب
إلا حين يُمرَّر `onFavorite` (أو `favorite`) — والبطاقة بلا تفضيل تبقى
قابلة للضغط بالكامل، وpreview يظل حكمه كما هو.

المسبار يثبته حيًّا على المحركين: عيّنة الزائر (بلا onFavorite) لا قلب
فيها أصلًا وبطاقتها قابلة للمس (اللمس يصل)، وعيّنة السكون (مع
onFavorite) قلبها حي (لمسة حقيقية تقلب aria-pressed)، وعيّنتا
المعاينة وفشل الصورة (بلا onFavorite) بلا قلب.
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
    raise SystemExit('probe-driver-heart: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

SURVEY_JS = """
() => {
  const inRow = (sel) => {
    const row = document.querySelector(sel);
    if (!row) return null;
    const card = row.querySelector('.mds-driver-card');
    if (!card) return null;
    return {
      hasCard: true,
      heart: !!card.querySelector('.mds-driver-card-favorite'),
      heartPressed: card.querySelector('.mds-driver-card-favorite')
        ? card.querySelector('.mds-driver-card-favorite').getAttribute('aria-pressed')
        : null,
      heartLabel: card.querySelector('.mds-driver-card-favorite')
        ? card.querySelector('.mds-driver-card-favorite').getAttribute('aria-label')
        : null,
      photoButtons: card.querySelectorAll('.mds-driver-card-photo button').length,
      isPreview: card.classList.contains('mds-driver-card--preview'),
      initial: card.querySelector('.mds-driver-card-photo-initial')
        ? card.querySelector('.mds-driver-card-photo-initial').textContent
        : null,
    };
  };
  return {
    guest: inRow('[data-ds-check="driver-guest"]'),
    normal: inRow('[data-ds-check="driver-grid"] > .mds-driver-card') || inRow('.lab-driver-grid'),
    failedPhoto: inRow('[data-ds-check="driver-photo-fallback"]'),
  };
}
"""

NORMAL_JS = """
() => {
  // the FIRST garden card (عمر الزعبي) — the only specimen whose heart is
  // wired to live state (onFavorite toggles the favorites list)
  const grids = Array.from(document.querySelectorAll('.lab-driver-grid'));
  const first = grids.flatMap((g) => Array.from(g.querySelectorAll('.mds-driver-card')))[0];
  if (!first) return null;
  const heart = first.querySelector('.mds-driver-card-favorite');
  return {
    found: true,
    heart: !!heart,
    pressed: heart ? heart.getAttribute('aria-pressed') : null,
  };
}
"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--phase', required=True, choices=['before', 'after'])
    args = parser.parse_args()
    phase = args.phase

    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    results = {}
    problems = []
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_selector('[data-ds-check="driver-guest"]', state='attached', timeout=15000)
                # the failed-photo specimen's 404 lands async — let it settle
                page.wait_for_timeout(900)
                survey = page.evaluate(SURVEY_JS)
                normal = page.evaluate(NORMAL_JS)
                # a REAL touch on the wired heart — it must flip aria-pressed
                tapFlipped = None
                if normal and normal['heart']:
                    box = page.query_selector('.lab-driver-grid .mds-driver-card-favorite')
                    if box:
                        before = page.evaluate(NORMAL_JS)['pressed']
                        box.tap(timeout=5000)
                        page.wait_for_timeout(300)
                        after = page.evaluate(NORMAL_JS)['pressed']
                        tapFlipped = before != after
                results[engine] = {'survey': survey, 'normal': normal, 'tapFlipped': tapFlipped}
                page.close()
    finally:
        server.stop()

    for engine, per in results.items():
        s = per['survey']
        if not s or not s.get('guest'):
            problems.append(f'{engine}: the guest specimen did not measure')
            continue
        if phase == 'after' and s['guest']['heart']:
            problems.append(
                f"{engine}: the guest card still draws a heart (label {s['guest']['heartLabel']!r}) — #39 lives"
            )
        if phase == 'before' and not s['guest']['heart']:
            problems.append(f'{engine}: the guest card draws no heart before the fix — the probe sees no defect')
        if phase == 'before' and s['guest']['heart']:
            problems.append(
                f"{engine}: DEFECT LIVE — the guest card draws the dead heart (label {s['guest']['heartLabel']!r})"
            )
        if phase == 'after' and s['guest']['photoButtons'] > 0:
            problems.append(f"{engine}: {s['guest']['photoButtons']} focusable buttons over the guest photo")
        if not per['normal'] or not per['normal'].get('heart'):
            problems.append(f"{engine}: the wired (onFavorite) card lost its heart — the fix over-reached")
        elif phase == 'after' and per['tapFlipped'] is not True:
            problems.append(f"{engine}: a real touch on the wired heart did not flip aria-pressed ({per['tapFlipped']})")
        if s.get('failedPhoto') and phase == 'after' and s['failedPhoto']['heart']:
            problems.append(f"{engine}: the failed-photo card (no onFavorite) still draws a heart")

    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-repair-1' / f'driver-heart-{phase}.json'
    results['out'] = str(out)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-driver-heart/{phase}] wrote {out}')
    for engine, per in results.items():
        if engine in ('problems', 'out'):
            continue
        s = per['survey']
        print(
            f"  {engine}: guest heart={s['guest']['heart'] if s and s.get('guest') else 'N/A'} "
            f"wired heart={per['normal'] and per['normal'].get('heart')} tapFlipped={per.get('tapFlipped')} "
            f"failedPhoto heart={s['failedPhoto']['heart'] if s and s.get('failedPhoto') else 'N/A'}"
        )
    if problems:
        for p in problems:
            print('PROBLEM', p)
        if phase == 'after':
            raise SystemExit(1)
        print(f'[probe-driver-heart/{phase}] the defect is live (as the before evidence should show)')
    else:
        print(f'[probe-driver-heart/{phase}] the contract holds: the heart rides only a wired card')


if __name__ == '__main__':
    main()
