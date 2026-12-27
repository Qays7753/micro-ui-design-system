#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار جولة التصليح 7ج — وحدة البطل «د» تنزل وحدها عند خط 200%.

DIAGNOSIS-PHONE (جولة التصليح، عيب 7): مواصفة 2.2/2.6 (MAIN-SCREENS-1.1)
تقول إن القيمة عند خط 200% تنزل إلى number-lg — القيمة = الرقم مع
وحدته في سطر واحد. المقيّس الحالي (أ17) قاس الأرقام وحدها: حين تتسع
الأرقام ولا يتسع «الرقم + الوحدة» بقيت القيمة بحجم display-hero
الهائل بينما تلتف الوحدة وحدها تحتها (الحالة الحية: قيمة بسبعة محارف
عند 200% — أرقام 280px + وحدة 20px ضد صندوق 288px).

المسبار يقيس حديقتين حيتين على المحركين (390 و360 و320، 100% و200%):
- hero-unit (قيمة متوسطة «325,750 د»): عيب الجولة نفسه — يجب أن تنزل
  القيمة إلى number-lg ويجتمع الرقم مع وحدته في سطر واحد.
- bidi (القيمة الطويلة «1,245.750 د»): تنزل إلى number-lg دائمًا،
  والسطر الواحد حيث يتسع (390)، والتشطير الموثق (27.8: الوحدة تحت
  الرقم غير المكسور) حيث لا يتسع ولو سطر واحد (360/320).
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
    raise SystemExit('probe-hero-unit-200: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
(check) => {
  const row = check === 'bidi'
    ? document.querySelector('.lab-row[data-ds-check="bidi"]')
    : document.querySelector(`[data-ds-check="${check}"]`);
  if (!row) return null;
  const hero = row.querySelector('.mds-hero-surface');
  if (!hero) return null;
  const value = hero.querySelector('.mds-hero-value');
  const unit = hero.querySelector('.mds-hero-unit');
  if (!value || !unit) return null;
  const vr = value.getBoundingClientRect();
  const ur = unit.getBoundingClientRect();
  // one line: the runs' vertical ranges intersect (they share a row) —
  // a unit that dropped alone sits fully BELOW the number.
  const shared = Math.min(vr.bottom, ur.bottom) - Math.max(vr.top, ur.top);
  return {
    valueW: Math.round(vr.width * 10) / 10,
    unitW: Math.round(ur.width * 10) / 10,
    oneLine: shared > 4,
    cls: value.className.replace('mds-hero-value', '').trim(),
  };
}
"""


def run_case(page, url, check):
    page.goto(url, wait_until='domcontentloaded', timeout=30000)
    page.wait_for_selector(f'[data-ds-check="{check}"] .mds-hero-value', state='attached', timeout=15000)
    page.wait_for_timeout(400)
    at100 = page.evaluate(MEASURE_JS, check)
    page.evaluate(
        "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
        ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
    )
    page.wait_for_timeout(500)
    at200 = page.evaluate(MEASURE_JS, check)
    return {'100': at100, '200': at200}


def main():
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    results = {}
    problems = []
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                per = {}
                for width in (390, 360, 320):
                    page = session.page(viewport={'width': width, 'height': 780}, device_scale_factor=3)
                    per[f'{width}'] = {
                        'mid': run_case(page, url, 'hero-unit'),
                        'long': run_case(page, url, 'bidi'),
                    }
                    page.close()
                results[engine] = per
    finally:
        server.stop()

    # the verdict: the MID-LENGTH value (the defect's own class) rides
    # ONE line with its unit at 200% on EVERY width — at number-lg where
    # the hero size cannot hold the line (360/320), at the hero size
    # where it can (390: 291px fits the 318px box); the LONG value is at
    # number-lg at 200% and one line wherever the line can fit (390);
    # 100% never drops the unit alone.
    for engine, per in results.items():
        for case, data in per.items():
            mid100, mid200 = data['mid']['100'], data['mid']['200']
            long100, long200 = data['long']['100'], data['long']['200']
            if not (mid100 and mid200 and long100 and long200):
                problems.append(f'{engine}/{case}: a hero did not measure')
                continue
            if not mid100['oneLine']:
                problems.append(f"{engine}/{case}@100%: the mid value's unit dropped alone ({mid100})")
            if not mid200['oneLine']:
                problems.append(
                    f"{engine}/{case}@200%: the mid value's unit still drops alone "
                    f"(cls={mid200['cls']} valueW={mid200['valueW']} unitW={mid200['unitW']})"
                )
            if not long100['oneLine']:
                problems.append(f"{engine}/{case}@100%: the long value's unit dropped alone ({long100})")
            if '--lg' not in (long200['cls'] or ''):
                problems.append(f"{engine}/{case}@200%: the long value is not at number-lg ({long200['cls']})")
            if not long200['oneLine'] and int(case) >= 390:
                problems.append(
                    f"{engine}/{case}@200%: the long value fits one line here but the unit dropped "
                    f"(valueW={long200['valueW']} unitW={long200['unitW']})"
                )

    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-repair-1' / 'hero-unit-200-before.json'
    results['out'] = str(out)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-hero-unit-200/before] wrote {out}')
    for engine, per in results.items():
        if engine in ('problems', 'out'):
            continue
        for case, data in per.items():
            m, l = data['mid']['200'], data['long']['200']
            print(f"  {engine}/{case}: mid oneLine={m and m['oneLine']} cls={m and m['cls']} valueW={m and m['valueW']} | "
                  f"long oneLine={l and l['oneLine']} cls={l and l['cls']} valueW={l and l['valueW']}")
    if problems:
        for p in problems:
            print('PROBLEM', p)
        raise SystemExit(1)
    print('[probe-hero-unit-200/before] the unit never drops alone while the value stays huge')


if __name__ == '__main__':
    main()
