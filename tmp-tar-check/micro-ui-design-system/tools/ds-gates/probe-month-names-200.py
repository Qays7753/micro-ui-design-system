#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار جولة التصليح 7ب — أسماء أيام MonthGrid تتراكب عند خط 200%.

DIAGNOSIS-PHONE (جولة التصليح، عيب 7): صف أسماء الأيام (§3.5: ارتفاع
24، micro في منتصف كل عمود) ارتفاعه مثبت 24px، وكل اسم في عموده بلا
التفاف — عند خط 200% يتضاعف النص (micro تصير 24px) بينما العمود ثابت
(العرض ÷ 7)، فتفيض الأسماء الطويلة («اثنين»، «ثلاثاء»، «أربعاء») فوق
جيرانها أفقياً وتفيض رأسياً عن صفّه ذي الارتفاع المثبت.

المسبار يقيس الشبكة الحية في المختبر على المحركين (360 و320، 100%
و200%): تقاطع مستطيلات الأسماء المتجاورة، وفيض كل اسم داخل عموده،
وارتفاع الصف الفعلي مقابل ارتفاع نص الاسم.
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
    raise SystemExit('probe-month-names-200: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
() => {
  const grid = document.querySelector('[data-ds-check="month-grid"]');
  if (!grid) return null;
  const row = grid.querySelector('.mds-month-days');
  if (!row) return null;
  const names = Array.from(row.querySelectorAll('.mds-month-day-name'));
  // The BOX rect is the grid column (never overlaps by construction) —
  // the defect is the GLYPHS: a centered name wider than its column
  // paints into its neighbors. Measure the text's own run rect.
  const per = names.map((n) => {
    const box = n.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(n);
    const run = range.getBoundingClientRect();
    return {
      name: n.textContent,
      boxL: Math.round(box.left * 10) / 10, boxR: Math.round(box.right * 10) / 10,
      runL: Math.round(run.left * 10) / 10, runR: Math.round(run.right * 10) / 10,
      runH: Math.round(run.height * 10) / 10,
      escapes: Math.round((Math.max(0, box.left - run.left) + Math.max(0, run.right - box.right)) * 10) / 10,
    };
  });
  // pairwise intersection between ADJACENT names' GLYPH runs.
  let overlaps = 0;
  const pairs = [];
  for (let i = 1; i < per.length; i++) {
    const a = per[i - 1], b = per[i];
    const x = Math.min(a.runR, b.runR) - Math.max(a.runL, b.runL);
    if (x > 0.5) { overlaps++; pairs.push(a.name + '×' + b.name + ' ' + Math.round(x * 10) / 10 + 'px'); }
  }
  // the alignment: the first week row's own cell boxes — every name's
  // column must sit over its days (the names ARE the columns' headers).
  const week = grid.querySelector('.mds-month-week');
  const cells = week ? Array.from(week.children).map((c) => {
    const r = c.getBoundingClientRect();
    return { l: Math.round(r.left * 10) / 10, r: Math.round(r.right * 10) / 10 };
  }) : [];
  const drift = per.map((p, i) => cells[i] ? Math.round((Math.max(0, Math.max(p.boxL - cells[i].l, cells[i].r - p.boxR))) * 10) / 10 : null);
  const rowH = row.getBoundingClientRect().height;
  const maxNameH = Math.max(...per.map((p) => p.runH));
  return {
    names: per.map((p) => p.name),
    rowH: Math.round(rowH * 10) / 10,
    maxNameH: Math.round(maxNameH * 10) / 10,
    adjacentOverlaps: overlaps,
    overlapPairs: pairs,
    per,
    cellDrift: drift,
  };
}
"""


def run_case(page, url):
    page.goto(url, wait_until='domcontentloaded', timeout=30000)
    page.wait_for_selector('[data-ds-check="month-grid"] .mds-month-days', state='attached', timeout=15000)
    page.wait_for_timeout(400)
    at100 = page.evaluate(MEASURE_JS)
    page.evaluate(
        "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
        ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
    )
    page.wait_for_timeout(500)
    at200 = page.evaluate(MEASURE_JS)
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
                for width in (360, 320):
                    page = session.page(viewport={'width': width, 'height': 780}, device_scale_factor=3)
                    per[f'{width}'] = run_case(page, url)
                    page.close()
                results[engine] = per
    finally:
        server.stop()

    # the verdict: at 200% no two adjacent names' glyph runs intersect,
    # no name's glyphs escape its own column, and the row is never
    # shorter than its own text, on both engines.
    for engine, per in results.items():
        for case, data in per.items():
            at200 = data['200']
            at100 = data['100']
            if not at200 or not at100:
                problems.append(f'{engine}/{case}: the grid did not measure')
                continue
            if at100['adjacentOverlaps'] > 0:
                problems.append(f"{engine}/{case}@100%: {at100['adjacentOverlaps']} adjacent overlaps {at100['overlapPairs']}")
            if at200['adjacentOverlaps'] > 0:
                problems.append(
                    f"{engine}/{case}@200%: {at200['adjacentOverlaps']} adjacent overlaps {at200['overlapPairs']}"
                )
            escaped = [p for p in at200['per'] if p['escapes'] > 0.5]
            if escaped:
                problems.append(
                    f"{engine}/{case}@200%: names escaping their columns {[(p['name'], p['escapes']) for p in escaped]}"
                )
            drift = [d for d in (at200['cellDrift'] or []) if d is not None and d > 0.5]
            if drift:
                problems.append(
                    f"{engine}/{case}@200%: the names row drifted off its cells by {max(drift)}px"
                )
            if at200['rowH'] + 0.5 < at200['maxNameH']:
                problems.append(
                    f"{engine}/{case}@200%: the names row {at200['rowH']}px is shorter than its own text {at200['maxNameH']}px"
                )

    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-repair-1' / 'month-names-200-before.json'
    results['out'] = str(out)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-month-names-200/before] wrote {out}')
    for engine, per in results.items():
        if engine in ('problems', 'out'):
            continue
        for case, data in per.items():
            print(f"  {engine}/{case}: 100% rowH={data['100']['rowH']} maxName={data['100']['maxNameH']} overlaps={data['100']['adjacentOverlaps']} | "
                  f"200% rowH={data['200']['rowH']} maxName={data['200']['maxNameH']} overlaps={data['200']['adjacentOverlaps']} "
                  f"escaped={[p['name'] for p in data['200']['per'] if p['escapes'] > 0.5]}")
    if problems:
        for p in problems:
            print('PROBLEM', p)
        raise SystemExit(1)
    print('[probe-month-names-200/before] the names never overlap')


if __name__ == '__main__':
    main()
