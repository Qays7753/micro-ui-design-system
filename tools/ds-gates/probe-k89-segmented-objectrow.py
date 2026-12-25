#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-k89-segmented-objectrow — إعادة إنتاج خ8 وخ9 (مواصفة اللوحة §3.8).

خ8  SegmentedControl: أربعة أجزاء تخرج عن الإطار على 320 بخط 100%
    (كل جزء flex: 1 1 0 مع min-width 72 فمجموعها 306 > 288).
    الصحيح: الخانة بعرض محتواها، ولا يتجاوز مجموعها الإطار، وتسمية
    الجزء تلتف على سطرين عند الخط الكبير (البند 7 من 1.2) لا تقص.
خ9  ObjectRow: التسمية تُقص (…) عند 200% والمبلغ بجانبها على السطر
    نفسه. الصحيح (C2): المبلغ ينزل تحت التسمية فتأخذ سطرها كاملاً
    بلا قص، والحالات المتسعة تبقى سطراً واحداً كما هي.

القياس على المختبر (standalone.html?view=catalog) على المحركين:
  - خ8: عينة الأجزاء الأربعة على 320 بخط 100%: عرض المسار، وحدوده،
    وأقصى يمين أي جزء، وقص كل تسمية.
  - خ9: حديقة صف الكائن على 360 بخط 200% (تكبير المختبر نفسه:
    documentElement.style.fontSize): قص التسمية، وموضع عمود النهاية
    (بجانب التسمية أم تحتها).

Usage (من جذر المستودع):
  uv run python tools/ds-gates/probe-k89-segmented-objectrow.py --phase before|after
يكتب reports/ds-standard/k89-<phase>.json
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'
OUT_DIR = ROOT / 'reports' / 'ds-standard'

SEG_JS = """
() => {
  const controls = Array.from(document.querySelectorAll('[data-ds-check="segmented-control"]'));
  // عينة الأجزاء الأربعة: تسمياتها داخل وخارج وتحويل والكل — الجذر هو
  // المسار نفسه (mds-segmented مع data-ds-check على العنصر ذاته)
  const four = controls.filter((track) => {
    const labels = Array.from(track.querySelectorAll('.mds-segmented-segment-label')).map((l) => l.textContent);
    return labels.length === 4 && labels.includes('تحويل') && labels.includes('الكل');
  });
  return four.map((track) => {
    const tBox = track.getBoundingClientRect();
    const segs = Array.from(track.querySelectorAll('.mds-segmented-segment'));
    const per = segs.map((s) => {
      const b = s.getBoundingClientRect();
      const label = s.querySelector('.mds-segmented-segment-label');
      const clipped = label ? label.scrollWidth > label.clientWidth + 1 : false;
      const lines = label ? Math.round(label.getBoundingClientRect().height / 20) : 0;
      return { text: label?.textContent, w: +b.width.toFixed(1),
               right: +((b.right - tBox.left)).toFixed(1),
               left: +((b.left - tBox.left)).toFixed(1), clipped, lines };
    });
    return { trackW: +tBox.width.toFixed(1), trackScrollW: track.scrollWidth,
             trackClientW: track.clientWidth, per,
             maxSegRight: Math.max(...per.map((p) => p.right)),
             minSegLeft: Math.min(...per.map((p) => p.left)) };
  });
}
"""

ROW_JS = """
() => {
  // الصفوف التي يحملها المكوّن نفسه: الفئة والسمة معاً (غلاف الحديقة
  // يحمل السمة وحده، والمكوّن يحملهما معاً)
  const rows = Array.from(document.querySelectorAll('.mds-object-row[data-ds-check="object-row"]'));
  // حديقة صف الكائن: عنوان «سلمى الحوراني» مع قيمة مالية ونهاية زمن
  const garden = rows.filter((r) => {
    const title = r.querySelector('.mds-object-row-title');
    return title && title.textContent === 'سلمى الحوراني' && !!r.querySelector('.mds-object-row-value');
  }).slice(0, 3);
  return garden.map((row) => {
    const title = row.querySelector('.mds-object-row-title');
    const end = row.querySelector('.mds-object-row-end');
    if (!title || !end) return null;
    const tBox = title.getBoundingClientRect();
    const eBox = end.getBoundingClientRect();
    const rBox = row.getBoundingClientRect();
    const clipped = title.scrollWidth > title.clientWidth + 1;
    // النهاية بجانب التسمية = أعلى العمود في نطاق سطر التسمية
    const beside = Math.abs(eBox.top - (tBox.top < eBox.top ? tBox.top : tBox.top)) < 4
      || (eBox.top <= tBox.bottom && eBox.bottom >= tBox.top && eBox.left < tBox.right && eBox.right > tBox.left);
    const overlapLine = eBox.top < tBox.bottom && eBox.bottom > tBox.top;
    return { title: title.textContent,
             clipped, titleClientW: +tBox.width.toFixed(1), titleScrollW: title.scrollWidth,
             endBeside: overlapLine,
             titleTop: +tBox.top.toFixed(1), endTop: +eBox.top.toFixed(1),
             endBelow: eBox.top >= tBox.bottom - 1,
             rowH: +rBox.height.toFixed(1) };
  }).filter(Boolean);
}
"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--phase', required=True, choices=['before', 'after'])
    args = parser.parse_args()

    server = LocalServer(str(STANDALONE.parent))
    server.start()
    base = server.url(STANDALONE.name) + '?view=catalog&tools=1'
    out = {'phase': args.phase, 'engines': {}}
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 320, 'height': 780})
                page.goto(base, wait_until='load', timeout=30000)
                wait_lab_ready(page, timeout_ms=15000)
                page.wait_for_timeout(300)
                seg = page.evaluate(SEG_JS)

                page2 = session.page(viewport={'width': 360, 'height': 780})
                page2.goto(base, wait_until='load', timeout=30000)
                wait_lab_ready(page2, timeout_ms=15000)
                # تكبير المختبر نفسه: المفتاح يضبط خط الجذر
                page2.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                page2.wait_for_timeout(400)
                row = page2.evaluate(ROW_JS)
                out['engines'][engine] = {'segmented320': seg, 'objectRow200': row}
    finally:
        server.stop()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / f'k89-{args.phase}.json'
    path.write_text(json.dumps(out, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-k89/{args.phase}] wrote {path}')

    problems = []
    for engine, data in out['engines'].items():
        for c in data['segmented320']:
            spill_end = c['maxSegRight'] - c['trackW']
            spill_start = -c['minSegLeft']
            inner = c['trackScrollW'] - c['trackClientW']
            clipped = [p['text'] for p in c['per'] if p['clipped']]
            print(f"  {engine}/segmented320: trackW={c['trackW']} scroll={c['trackScrollW']}/{c['trackClientW']} "
                  f"inner-spill={inner} edge-spill start={spill_start:.1f} end={spill_end:.1f} clipped={clipped}")
            if inner > 1 or spill_end > 1 or spill_start > 1:
                problems.append(f'{engine} خ8: الأجزاء تتجاوز الإطار (داخلي {inner}px، حواف {spill_start:.0f}/{spill_end:.0f}px)')
            if clipped:
                problems.append(f'{engine} خ8: تسميات مقصوصة {clipped}')
        for r in (data['objectRow200'] or []):
            print(f"  {engine}/objectRow200: «{r['title']}» clipped={r['clipped']} "
                  f"(scroll {r['titleScrollW']} > client {r['titleClientW']}) endBeside={r['endBeside']} rowH={r['rowH']}")
            if r['clipped'] and r['endBeside']:
                problems.append(f"{engine} خ9: «{r['title']}» مقصوصة والمبلغ بجانبها على 200%")
    if problems:
        for p in problems:
            print('PROBLEM', p)
        if args.phase == 'after':
            raise SystemExit(1)
        print('[probe-k89/before] العيوب حية كما يجب أن تكون في دليل «قبل»')
    else:
        print('[probe-k89] العقد سليم: لا خروج عن الإطار ولا قص بجانب المبلغ')


if __name__ == '__main__':
    main()
