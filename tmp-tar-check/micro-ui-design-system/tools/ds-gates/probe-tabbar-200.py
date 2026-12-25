#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار جولة التصليح 7د — تسميات TabBar مقصوصة عند خط 200% (ج2/#14).

DIAGNOSIS-PHONE (البند 4 + #14، وقرار المالك 2026-12-09): تسميات
التبويبات كانت مقصوصة بعلامة الحذف (`TabBar.css` — `white-space:
nowrap` + `text-overflow: ellipsis`) والشريط لا يكبر (65 = 64 + الحد
عند 100% و200% معًا). قرار المالك: الاسم **يلتف إلى سطرين بدل القص**،
والشريط **يطول بقدر ذلك** — 64 (`size.tab-bar`) حدها الأدنى لا
ارتفاعها المثبت، وقاعدة تكبير النص ج2 بندها («الارتفاعات أدنى تتبع
النص»).

المسبار يقيس الشريط الحي في المختبر على المحركين (360 و320، 100%
و200%) على عيّنتين:
  - `tab-bar`:    المسرح المحدود بـ320 (أقسى حالة — التبويب 64px).
  - `tab-bar-wide`: المسرح بعرض الشاشة نفسه (عقد 23.20: «مشروع اليوم»
    سطر واحد بخمسة عناصر على 360 عند 100%).
لكل تسمية: النص الكامل في DOM، القص الأفقي (scrollWidth مقابل
clientWidth)، عدد الأسطر المرسومة (مستطيلات مدى النص)، وارتفاع
الشريط — والحكم بعد الإصلاح: صفر قص في كل حالة، الالتفاف إلى سطرين
حيث لا يتسع السطر، والشريط ينمو مع السطر الثاني ولا يقل عن 64.
"""
import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools' / 'ds-gates'))

from common import ROOT, LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
(specSel) => {
  const stage = document.querySelector(specSel);
  if (!stage) return null;
  const bar = stage.querySelector('.mds-tab-bar');
  if (!bar) return null;
  const tabs = Array.from(bar.querySelectorAll('.mds-tab'));
  const per = tabs.map((tab) => {
    const label = tab.querySelector('.mds-tab-label');
    const barRect = bar.getBoundingClientRect();
    const labelBox = label.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(label);
    const rects = Array.from(range.getClientRects());
    const runL = Math.min(...rects.map((r) => r.left));
    const runR = Math.max(...rects.map((r) => r.right));
    // The line count from the label's own BOX height over one line box —
    // getClientRects fragments a single bidi/ellipsis line on Chromium,
    // so rects.length is NOT the line count; the box height is.
    const oneLine = rects.length ? rects[0].height : labelBox.height;
    const lines = oneLine > 0 ? Math.round(labelBox.height / oneLine) : 0;
    return {
      text: label.textContent,
      full: label.textContent.length,
      clipped: Math.round(Math.max(0, label.scrollWidth - label.clientWidth) * 10) / 10,
      lines,
      labelW: Math.round(labelBox.width * 10) / 10,
      labelH: Math.round(labelBox.height * 10) / 10,
      lineH: Math.round(oneLine * 10) / 10,
      escapesBar: Math.round((Math.max(0, barRect.left - runL) + Math.max(0, runR - barRect.right)) * 10) / 10,
    };
  });
  const tabHs = tabs.map((t) => Math.round(t.getBoundingClientRect().height * 10) / 10);
  return {
    barW: Math.round(bar.getBoundingClientRect().width * 10) / 10,
    barH: Math.round(bar.getBoundingClientRect().height * 10) / 10,
    maxTabH: Math.max(...tabHs),
    minTabH: Math.min(...tabHs),
    per,
  };
}
"""


def run_case(page, url, spec_sel):
    page.goto(url, wait_until='domcontentloaded', timeout=30000)
    page.wait_for_selector(spec_sel + ' .mds-tab-bar', state='attached', timeout=15000)
    page.wait_for_timeout(400)
    at100 = page.evaluate(MEASURE_JS, spec_sel)
    page.evaluate(
        "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
        ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
    )
    page.wait_for_timeout(500)
    at200 = page.evaluate(MEASURE_JS, spec_sel)
    return {'100': at100, '200': at200}


SPECS = [
    ('tab-bar', '[data-ds-check="tab-bar"]'),
    ('tab-bar-wide', '[data-ds-check="tab-bar-wide"]'),
]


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
                per_engine = {}
                for width in (360, 320):
                    page = session.page(viewport={'width': width, 'height': 780}, device_scale_factor=3)
                    for name, spec in SPECS:
                        per_engine[f'{width}/{name}'] = run_case(page, url, spec)
                    page.close()
                results[engine] = per_engine
    finally:
        server.stop()

    # العقد بعد الإصلاح (قرار المالك):
    #  1. صفر قص أفقي في كل حالة (لا ellipsis) — النص كامل في DOM.
    #  2. الالتفاف: التسمية التي لا يتسع لها السطر تلف إلى سطرين
    #     (مستطيلات مدى >= 2) ولا تفيض عن الشريط.
    #  3. الشريط ينمو مع السطر الثاني (ارتفاعه عند 200% > ارتفاعه عند
    #     100% حيث وُجد التفاف) ولا ينقص عن 64.
    #  4. عقد 23.20 باقٍ: على المسرح العريض بعرض 360 عند 100% كل
    #     التسميات سطر واحد (بما فيها «مشروع اليوم»).
    for engine, per_engine in results.items():
        for case, data in per_engine.items():
            for scale in ('100', '200'):
                m = data[scale]
                if not m:
                    problems.append(f'{engine}/{case}@{scale}%: the bar did not measure')
                    continue
                clipped = [p for p in m['per'] if p['clipped'] > 0.5]
                if clipped:
                    problems.append(
                        f"{engine}/{case}@{scale}%: clipped labels {[(p['text'], p['clipped']) for p in clipped]}"
                    )
                escaped = [p for p in m['per'] if p['escapesBar'] > 0.5]
                if escaped:
                    problems.append(
                        f"{engine}/{case}@{scale}%: labels escaping the bar {[(p['text'], p['escapesBar']) for p in escaped]}"
                    )
                if m['barH'] + 0.5 < 64:
                    problems.append(f"{engine}/{case}@{scale}%: the bar {m['barH']}px under its own 64 floor")
                if m['maxTabH'] - m['barH'] > 0.5:
                    problems.append(
                        f"{engine}/{case}@{scale}%: the tallest tab {m['maxTabH']}px taller than the bar {m['barH']}px"
                    )
                wrapped = [p for p in m['per'] if p['lines'] > 1]
                if phase == 'after' and scale == '200' and not wrapped:
                    problems.append(f"{engine}/{case}@200%: no label wrapped — the wrap decision is not live")
                # the wrapped bar must GROW: 200% height > 100% height when a
                # wrap exists at 200% but not at 100%.
                if phase == 'after':
                    at100, at200 = data['100'], data['200']
                    if at100 and at200:
                        wrapped100 = any(p['lines'] > 1 for p in at100['per'])
                        wrapped200 = any(p['lines'] > 1 for p in at200['per'])
                        if wrapped200 and not wrapped100 and at200['barH'] <= at100['barH'] + 0.5:
                            problems.append(
                                f"{engine}/{case}: the bar did not grow with the wrap "
                                f"({at100['barH']}px -> {at200['barH']}px)"
                            )
        # 23.20 on the wide stage at the 360 viewport, 100%: one line each.
        wide = per_engine.get('360/tab-bar-wide', {})
        m = wide.get('100')
        if phase == 'after' and m:
            multiline = [p for p in m['per'] if p['lines'] > 1]
            if multiline:
                problems.append(
                    f"{engine}/360/tab-bar-wide@100%: the 23.20 one-line contract broke {[(p['text'], p['lines']) for p in multiline]}"
                )

    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-repair-1' / f'tabbar-200-{phase}.json'
    results['out'] = str(out)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-tabbar-200/{phase}] wrote {out}')
    for engine, per_engine in results.items():
        if engine in ('problems', 'out'):
            continue
        for case, data in per_engine.items():
            m100, m200 = data['100'], data['200']
            if not m100 or not m200:
                print(f'  {engine}/{case}: NOT MEASURED')
                continue
            clip100 = sum(p['clipped'] for p in m100['per'])
            clip200 = sum(p['clipped'] for p in m200['per'])
            wrap100 = [p['text'] for p in m100['per'] if p['lines'] > 1]
            wrap200 = [p['text'] for p in m200['per'] if p['lines'] > 1]
            print(
                f"  {engine}/{case}: 100% barH={m100['barH']} clipped={clip100} wrapped={wrap100} | "
                f"200% barH={m200['barH']} clipped={clip200} wrapped={wrap200}"
            )
    if problems:
        for p in problems:
            print('PROBLEM', p)
        if phase == 'after':
            raise SystemExit(1)
        print(f'[probe-tabbar-200/{phase}] the defect is live (as the before evidence should show)')
    else:
        print(f'[probe-tabbar-200/{phase}] the contract holds: no clip, wrap where needed, the bar grows')


if __name__ == '__main__':
    main()
