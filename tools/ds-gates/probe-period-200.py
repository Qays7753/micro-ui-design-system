#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار جولة التصليح 7أ — تسمية PeriodSwitcher الشهرية عند خط 200% مع trailing.

DIAGNOSIS-PHONE (جولة التصليح، عيب 7): في شريط الطلبات الجديد (ج6 —
MAIN-SCREENS-1.1 §4.1) تُقص تسمية الشهر «11/2026» إلى نحو حرف واحد
(«.1») عند خط 200%: البلاطة الزائدة (تبديل العرض) تجوع الصف المرن،
والتسمية هي العنصر القابل للانكماش الوحيد فتنهار إلى لا شيء رغم أن
قاعدة البند 1.27-6 تقول «التسمية 96 على الأقل».

المسبار يقيس الحديقة الحية (شريط الطلبات في مختبر المكتبة) على
المحركين، على عرضين (360 و320)، وبالحالتين: داخل الشهر الحالي، وبعد
«السابق» (خارجه — يظهر زر «هذا الشهر» الذي يزيد الجوع). لكل حالة:
عرض التسمية المرئي، وعدد المحارف الظاهرة فعليًا، وهل الصف فاض عن
الشاشة.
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
    raise SystemExit('probe-period-200: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
() => {
  const strip = document.querySelector('.lab-month-orders .mds-period-switcher');
  if (!strip) return null;
  // MICRO-R7 (2/09 §ب): الحجم الواحد صار شريط mds-period-bar — لا تسمية
  // سطر ولا زر قفز بعد اليوم (الوسط هو الرجوع). عقد الالتفاف عند 200%
  // يثبته مسبار الشريط probe-3-period-bar.py؛ هذا المسبار ينسحب بهدوء.
  if (strip.querySelector('.mds-period-bar')) return { superseded: true };
  const label = strip.querySelector('.mds-period-label');
  if (!label) return null;
  const text = strip.querySelector('.mds-period-label-text');
  const row = strip.getBoundingClientRect();
  const lr = label.getBoundingClientRect();
  // how many characters are ACTUALLY visible: walk the text with a range
  // and count glyphs whose rect intersects the label box.
  let visible = 0;
  if (text) {
    const range = document.createRange();
    const node = text.firstChild;
    if (node) {
      for (let i = 0; i < node.textContent.length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const r = range.getBoundingClientRect();
        if (r.left >= lr.left - 0.5 && r.right <= lr.right + 0.5 && r.width > 0) visible++;
      }
    }
  }
  const jump = strip.querySelector('.mds-period-jump');
  return {
    labelText: text ? text.textContent : null,
    labelW: Math.round(lr.width * 10) / 10,
    visibleChars: visible,
    ellipsis: text ? getComputedStyle(text).textOverflow : null,
    jump: !!jump,
    rowRight: Math.round((row.right - innerWidth) * 10) / 10,
    rowScrollW: Math.round(strip.scrollWidth),
    rowClientW: Math.round(strip.clientWidth),
  };
}
"""


def run_case(page, url, press_back):
    page.goto(url, wait_until='domcontentloaded', timeout=30000)
    page.wait_for_selector('.lab-month-orders .mds-period-switcher', state='attached', timeout=15000)
    page.wait_for_timeout(400)
    if press_back:
        # «السابق» steps outside the current month — «هذا الشهر» appears.
        # usePress is pointer-only: a synthetic click() fires nothing, a
        # real Playwright tap carries the pointerdown/pointerup pair.
        page.tap('.lab-month-orders .mds-period-switcher button[aria-label="الشهر السابق"]')
        page.wait_for_timeout(300)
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
    # MICRO-R7 (2/09 §ب): الحجم الواحد صار شريط mds-period-bar — لا تسمية
    # سطر تُجاع ولا زر قفز (الوسط هو الرجوع). عقد 200% يثبته الآن
    # probe-3-period-bar.py (البطاقة تأخذ سطرها وحدها)، فهذا
    # المسبار القديم ينسحب بهدوء بدل أن يتعثر على تشريح رحل.
    try:
        with browser_session('chromium') as session:
            page = session.page(viewport={'width': 360, 'height': 780})
            page.goto(url, wait_until='domcontentloaded', timeout=30000)
            page.wait_for_timeout(600)
            if page.evaluate(
                "() => !!document.querySelector('.lab-month-orders .mds-period-bar')"
            ):
                server.stop()
                print('[probe-period-200] SUPERSEDED: the one-size strip is the '
                      'mds-period-bar now (MICRO-R7 2/09 §ب) — the 200% contract '
                      'lives in probe-3-period-bar.py (the card takes its own line).')
                return
    finally:
        pass
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                per = {}
                for width in (360, 320):
                    page = session.page(
                        viewport={'width': width, 'height': 780},
                        device_scale_factor=3,
                        has_touch=True,
                        is_mobile=True,
                    )
                    per[f'{width}'] = run_case(page, url, press_back=False)
                    per[f'{width}_jump'] = run_case(page, url, press_back=True)
                    page.close()
                results[engine] = per
    finally:
        server.stop()

    # the verdict: at 200% the month label still shows more than a single
    # glyph («11/2026» may ellipsize per §1.27-5, but never starve to ~1)
    # and the row never overflows the viewport.
    for engine, per in results.items():
        for case, data in per.items():
            if not data['200']:
                problems.append(f'{engine}/{case}@200%: the strip did not measure')
                continue
            at200 = data['200']
            if at200['labelW'] < 40:
                problems.append(
                    f"{engine}/{case}@200%: the label starved to {at200['labelW']}px"
                    f" ({at200['visibleChars']} visible chars)"
                )
            if at200['visibleChars'] <= 1:
                problems.append(
                    f"{engine}/{case}@200%: only {at200['visibleChars']} visible chars in «{at200['labelText']}»"
                )
            if at200['rowRight'] > 1:
                problems.append(
                    f"{engine}/{case}@200%: the row escapes the viewport by {at200['rowRight']}px"
                )

    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-repair-1' / 'period-200-before.json'
    results['out'] = str(out)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-period-200/before] wrote {out}')
    for engine, per in results.items():
        if engine == 'problems' or engine == 'out':
            continue
        for case, data in per.items():
            print(f"  {engine}/{case}: 100% labelW={data['100'] and data['100']['labelW']} "
                  f"chars={data['100'] and data['100']['visibleChars']} | "
                  f"200% labelW={data['200'] and data['200']['labelW']} "
                  f"chars={data['200'] and data['200']['visibleChars']} jump={data['200'] and data['200']['jump']}")
    if problems:
        for p in problems:
            print('PROBLEM', p)
        raise SystemExit(1)
    print('[probe-period-200/before] the label keeps its readable width at 200%')


if __name__ == '__main__':
    main()
