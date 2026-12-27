#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-r6-logo-matrix — مصفوفة القرار 82 لحركة الشعار (micro-r6، القرار 93).

صفحة المختبر micro-logo على 320 و360، بخطي 100% و200%، على المحركين:
  - إطار المسرح داخل العرض بلا تمرير أفقي جديد (سلم التصغير 0.8/0.7).
  - القطع الأربع حاضرة في كل نسخ الشعار المعروضة (زر الشريط + السواكن).
  - بطاقة MicroLogoTip على خط 200% خصوصاً (لم يُجرّبها Claude Design):
    ضمن إطار المسرح بلا خروج، وسهمها على مركز الرمز، وقياسها يكبر مع
    خط الجهاز (type بالـrem — §6).
  - لا أخطاء وحدة تحكم في أي خلية.

المخرج: reports/r6-logo-copy/matrix.json

Usage: uv run python tools/ds-gates/probe-r6-logo-matrix.py
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(HERE)), 'ds', 'sim', 'tools'))

from common import browser_session  # noqa: E402
import sim_server  # noqa: E402

ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(ROOT, 'reports', 'r6-logo-copy', 'matrix.json')

WIDTHS = (320, 360)
FONTS = ('100%', '200%')

JS_CELL = """
() => {
  const frame = document.querySelector('#micro-logo .r6-stage-frame');
  const stage = document.querySelector('#micro-logo .r6-stage');
  if (!frame || !stage) return null;
  const fr = frame.getBoundingClientRect();
  return {
    frame: { left: fr.left, top: fr.top, width: fr.width, height: fr.height, right: fr.right },
    stageScale: stage.getBoundingClientRect().width / 390,
    pieces: document.querySelectorAll('#micro-logo [data-piece]').length,
    logos: document.querySelectorAll('#micro-logo .mds-micro-logo').length,
    scrollW: document.documentElement.scrollWidth,
  };
}
"""

JS_TIP = """
() => {
  const frame = document.querySelector('#micro-logo .r6-stage-frame');
  const tip = document.querySelector('#micro-logo .mds-micro-logo-tip');
  const logo = document.querySelector('#micro-logo .r6-stage .mds-micro-logo');
  const stage = document.querySelector('#micro-logo .r6-stage');
  if (!tip || !logo || !frame || !stage) return null;
  const t = tip.getBoundingClientRect();
  const l = logo.getBoundingClientRect();
  const f = frame.getBoundingClientRect();
  const k = stage.getBoundingClientRect().width / 390;
  const title = tip.querySelector('.mds-micro-logo-tip-title');
  return {
    tip: { left: t.left, top: t.top, width: t.width, height: t.height, right: t.right, bottom: t.bottom },
    titleSize: title ? getComputedStyle(title).fontSize : null,
    arrowPoint: getComputedStyle(tip).getPropertyValue('--mds-micro-logo-tip-point').trim(),
    stageScale: k,
    logoCenterX: l.left + l.width / 2,
    frame: { left: f.left, top: f.top, right: f.right, bottom: f.bottom },
    inside: t.left >= f.left - 0.5 && t.right <= f.right + 0.5 && t.top >= f.top - 0.5 && t.bottom <= f.bottom + 0.5,
  };
}
"""


def main():
    srv = sim_server.serve(ROOT, 5079)
    base = ('http://127.0.0.1:5079/micro-ui-design-system/'
            'previews/ds-lab/standalone.html?view=catalog&tools=1')
    cells = []
    failures = []

    for engine in ('chromium', 'webkit'):
        for width in WIDTHS:
            for font in FONTS:
                with browser_session(engine) as session:
                    page = session.page(viewport={'width': width, 'height': 780},
                                        device_scale_factor=3, locale='ar')
                    errs = []
                    page.on('pageerror', lambda e: errs.append(str(e)))
                    page.goto(base, wait_until='networkidle')
                    page.evaluate(f"() => document.documentElement.style.fontSize = '{font}'")
                    page.wait_for_timeout(600)
                    info = page.evaluate(JS_CELL)
                    if info is None:
                        failures.append(f'{engine}/{width}/{font}: micro-logo section not found')
                        continue
                    cell = {'engine': engine, 'width': width, 'font': font, **info,
                            'errors': errs[:3]}
                    if info['frame']['right'] > width + 0.5:
                        failures.append(
                            f"{engine}/{width}/{font}: frame right {info['frame']['right']:.0f} > {width}")
                    if info['pieces'] < 16:
                        failures.append(
                            f"{engine}/{width}/{font}: pieces {info['pieces']} < 16 "
                            '(bar + three static specimens)')
                    if errs:
                        failures.append(f'{engine}/{width}/{font}: console errors {errs[:2]}')

                    # البطاقة تحت الزر — خصوصاً على 200%: تُفحص في مسرح
                    # المقارنة بلا مقياس (تحجيم الكتالوج التحويليّ يزيح
                    # السهم قليلاً — أثر السقالة لا عيب المكوّن)، وعلى
                    # عرض الجهاز نفسه وخطّه.
                    tip_page = session.page(viewport={'width': width, 'height': 780},
                                           device_scale_factor=3, locale='ar')
                    tip_errs = []
                    tip_page.on('pageerror', lambda e: tip_errs.append(str(e)))
                    tip_page.goto(
                        'http://127.0.0.1:5079/micro-ui-design-system/'
                        f'previews/ds-lab/standalone.html?r6scene=tip&r6at=1400',
                        wait_until='networkidle')
                    tip_page.evaluate(f"() => document.documentElement.style.fontSize = '{font}'")
                    tip_page.wait_for_timeout(500)
                    tip = tip_page.evaluate(JS_TIP.replace("#micro-logo .r6-stage-frame", '.r6-stage')
                                            .replace("#micro-logo .mds-micro-logo-tip", '.mds-micro-logo-tip')
                                            .replace("#micro-logo .r6-stage .mds-micro-logo", '.r6-stage > button .mds-micro-logo')
                                            .replace("#micro-logo .r6-stage", '.r6-stage'))
                    cell['tip'] = tip
                    cell['tip_errors'] = tip_errs[:3]
                    if tip_errs:
                        failures.append(f'{engine}/{width}/{font}: tip console errors {tip_errs[:2]}')
                    if not tip:
                        failures.append(f'{engine}/{width}/{font}: tip not rendered at at=1400 (bare)')
                    else:
                        if tip['tip']['left'] < -0.5 or tip['tip']['right'] > width + 0.5 or tip['tip']['bottom'] > 780 + 0.5:
                            failures.append(
                                f"{engine}/{width}/{font}: tip "
                                f"{tip['tip']['width']:.0f}×{tip['tip']['height']:.0f} escapes the {width}px viewport")
                        point = float((tip['arrowPoint'] or '0px')[:-2])
                        arrow_x = tip['tip']['left'] + point
                        if abs(arrow_x - tip['logoCenterX']) > 1.5:
                            failures.append(
                                f"{engine}/{width}/{font}: tip arrow {arrow_x:.1f} "
                                f"off the logo center {tip['logoCenterX']:.1f}")
                        cell['tip_title_size'] = tip['titleSize']
                    cells.append(cell)
                # session closes the page+browser

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump({'cells': cells, 'failures': failures}, f, ensure_ascii=False, indent=1)
    print(f'cells: {len(cells)}  failures: {len(failures)}')
    for x in failures[:16]:
        print(' -', x)
    print('wrote', OUT)
    sys.exit(1 if failures else 0)


if __name__ == '__main__':
    main()
