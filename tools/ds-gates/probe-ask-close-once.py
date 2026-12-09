#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار جولة التصليح — عيب 42: ورقة «اسأل» تحمل زرّي إغلاق.

DIAGNOSIS-PHONE (جولة التصليح، عيب 42): AskPanel يركّب Sheet الداخلية
فترسم رأسها القياسي وزر إغلاقها الزاوي، ثم يرسم زر إغلاق ثانيًا في صف
رقاقة السياق كما توجبه مواصفته (§7.1) — زرّان 48×48 لنفس الفعل بمسافة
83px عموديًا. **المطلوب:** مصدر واحد — زر AskPanel المواصفي يبقى، وزر
الورقة الزاوي يُسكَت (hideClose).

المسبار يثبته حيًّا على المحركين على عيّنة المختبر (حديقة AskPanel،
داخل مسرح الورقة): عنصر إغلاق واحد بالضبط (زر صف الرقاقة)، صفر زر زاوي
للورقة، وصفر أزرار إغلاق أخرى في الحوار كله.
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
    raise SystemExit('probe-ask-close-once: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
() => {
  const dialog = document.querySelector('[data-ds-check="ask-panel"]');
  if (!dialog) return null;
  const closer = (b) => (b.getAttribute('aria-label') || '').startsWith('أغلق')
    || b.closest('.mds-sheet-close') !== null
    || b.closest('.mds-ask-panel-close') !== null;
  const closeButtons = Array.from(dialog.querySelectorAll('button')).filter(closer);
  return {
    dialogFound: true,
    sheetCorner: !!dialog.querySelector('.mds-sheet-close'),
    panelRowClose: !!dialog.querySelector('.mds-ask-panel-close'),
    panelRowCloseRect: (() => {
      const el = dialog.querySelector('.mds-ask-panel-close');
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
    })(),
    closeCount: closeButtons.length,
    closeLabels: closeButtons.map((b) => b.getAttribute('aria-label')),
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
                page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_selector('[data-ds-check="ask-panel"]', state='attached', timeout=15000)
                page.wait_for_timeout(400)
                results[engine] = page.evaluate(MEASURE_JS)
                page.close()
    finally:
        server.stop()

    for engine, m in results.items():
        if not m or not m.get('dialogFound'):
            problems.append(f'{engine}: the ask sheet specimen did not measure')
            continue
        if phase == 'before':
            if m['closeCount'] != 2:
                problems.append(f"{engine}: DEFECT NOT LIVE — {m['closeCount']} closers, expected 2")
            else:
                problems.append(f"{engine}: DEFECT LIVE — {m['closeLabels']} (corner + chip-row)")
        if phase == 'after':
            if m['sheetCorner']:
                problems.append(f'{engine}: the Sheet corner close still renders')
            if not m['panelRowClose']:
                problems.append(f'{engine}: the panel\'s own §7.1 close is gone — the fix over-reached')
            if m['closeCount'] != 1:
                problems.append(f"{engine}: {m['closeCount']} close-labeled buttons, expected exactly 1 ({m['closeLabels']})")

    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-repair-1' / f'ask-close-once-{phase}.json'
    results['out'] = str(out)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-ask-close-once/{phase}] wrote {out}')
    for engine, m in results.items():
        if engine in ('problems', 'out') or not m:
            continue
        print(f"  {engine}: closers={m['closeCount']} labels={m['closeLabels']} corner={m['sheetCorner']} rowClose={m['panelRowClose']}")
    if problems:
        for p in problems:
            print('PROBLEM', p)
        if phase == 'after':
            raise SystemExit(1)
        print(f'[probe-ask-close-once/{phase}] the defect is live (as the before evidence should show)')
    else:
        print(f'[probe-ask-close-once/{phase}] the contract holds: ONE closer rides the ask sheet')


if __name__ == '__main__':
    main()
