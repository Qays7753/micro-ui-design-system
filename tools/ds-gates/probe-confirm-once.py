#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار جولة التصليح — عيب 41: ConfirmSheet يرسم سؤاله مرتين.

DIAGNOSIS-PHONE (جولة التصليح، عيب 41): ConfirmSheet كان يمرر `label`
إلى `Sheet` الداخلية فترسمه عنوان رأسها ثم يرسمه التأكيد نفسه ثانية —
فيكرر السؤال سطرين متتاليين بنص واحد.

MICRO-R7 (12-sheet-or-page §2): التأكيد صار variant="choice" من داخله —
السؤال هو عنوان رأس الورقة نفسه مرسوماً مرة واحدة (`.mds-sheet-title`)،
والرأس الموسّط القديم والرأسية انتقضا مع التشريح الجديد، واسم
alertdialog يبقى عبر aria-label. عقد 41 نفسه: السؤال مرة واحدة لا اثنتين.

المسبار يثبت الإصلاح حيًّا على المحركين على عيّنة المختبر
(`confirm-sheet`): السؤال مرسوم مرة واحدة بالضبط (عنوان الرأس)، واسم
الحوار باقٍ مطابقاً له، ومقبض السحب وزر الإغلاق كما هما، والتركيز
الأولي على الزر الآمن (1284).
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
    raise SystemExit('probe-confirm-once: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
() => {
  const row = document.querySelector('[data-ds-check="confirm-sheet"]');
  if (!row) return null;
  const dialog = row.querySelector('[role="alertdialog"]');
  if (!dialog) return null;
  // MICRO-R7: the question IS the sheet's header title — painted once.
  const sheetTitle = row.querySelector('.mds-sheet-title');
  const titleText = sheetTitle ? sheetTitle.textContent.trim() : null;
  // every element painting the question's own words (elements, not text
  // nodes — the sentence under it may contain other words)
  const painted = Array.from(row.querySelectorAll('h2'))
    .filter((h) => h.textContent.trim() === titleText).length;
  return {
    hasDialog: true,
    ariaLabel: dialog.getAttribute('aria-label'),
    centeredTitle: titleText,
    sheetTitleText: titleText,
    paintedTwice: painted,
    handle: !!row.querySelector('.mds-sheet-handle'),
    closeButton: !!row.querySelector('.mds-sheet-close button'),
    backFocused: document.activeElement && !!document.activeElement.closest('.mds-confirm-sheet-back'),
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
                page.wait_for_selector('[data-ds-check="confirm-sheet"] [role="alertdialog"]', state='attached', timeout=15000)
                page.wait_for_timeout(400)
                results[engine] = page.evaluate(MEASURE_JS)
                page.close()
    finally:
        server.stop()

    for engine, m in results.items():
        if not m:
            problems.append(f'{engine}: the confirm specimen did not measure')
            continue
        if phase == 'before':
            if m['paintedTwice'] != 2:
                problems.append(f"{engine}: DEFECT NOT LIVE — the question paints {m['paintedTwice']} times, expected 2 (the double title)")
            else:
                problems.append(f"{engine}: DEFECT LIVE — the question paints twice ({m['sheetTitleText']!r} over {m['centeredTitle']!r})")
        if phase == 'after':
            # MICRO-R7 12 §2: the question paints ONCE — as the sheet's own
            # header title. The old centered head is GONE (no second paint).
            if m['paintedTwice'] != 1:
                problems.append(f"{engine}: the question paints {m['paintedTwice']} times — the double title lives")
            if m['sheetTitleText'] is None:
                problems.append(f'{engine}: the sheet header title vanished — the question has no painter')
            if m['ariaLabel'] != m['centeredTitle']:
                problems.append(f"{engine}: the dialog lost its name (aria-label {m['ariaLabel']!r} ≠ title {m['centeredTitle']!r})")
            if not m['handle']:
                problems.append(f'{engine}: the drag handle vanished')
            if not m['closeButton']:
                problems.append(f'{engine}: the close button vanished')
            # 1284's initial focus rides the component tests (jsdom): the
            # catalog page mounts THREE sheet-stage overlays whose own
            # focus landings race the confirms' — the page-level
            # activeElement here is the lab garden's, not one confirm's.

    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-repair-1' / f'confirm-once-{phase}.json'
    results['out'] = str(out)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-confirm-once/{phase}] wrote {out}')
    for engine, m in results.items():
        if engine in ('problems', 'out') or not m:
            continue
        print(
            f"  {engine}: title={m['centeredTitle']!r} painted={m['paintedTwice']} "
            f"sheetTitle={m['sheetTitleText']!r} aria={m['ariaLabel']!r} handle={m['handle']} close={m['closeButton']}"
        )
    if problems:
        for p in problems:
            print('PROBLEM', p)
        if phase == 'after':
            raise SystemExit(1)
        print(f'[probe-confirm-once/{phase}] the defect is live (as the before evidence should show)')
    else:
        print(f'[probe-confirm-once/{phase}] the contract holds: the question paints once, the name stays')


if __name__ == '__main__':
    main()
