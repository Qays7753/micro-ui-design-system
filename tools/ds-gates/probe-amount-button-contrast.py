#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-amount-button-contrast — دليل إصلاح مبلغ زر القرار (أمر المالك
26/12، الجزء 1): «زر وافق بـ 4.000 د — المبلغ بلون داكن على خلفية
بترولية فلا يُقرأ … اجعل المبلغ يأخذ لون الزر في كل حالاته: العادي
والمضغوط والمعطل والمخفي، وفي NotificationBanner أيضاً. الدليل: تباين
لون المبلغ مع خلفية زره، 4.5 على الأقل.»

السبب كان Money يلوّن نفسه (text-primary) داخل الزر؛ الإصلاح inherit
على نمط HeroSurface (القرار 85 §2.6). المسبار يقيس من بناء المختبر، في
كل حالة، لون المبلغ المحسوب وخلفية زره، ويحسب تباين WCAG، ويشترط
(أ) المبلغ بلون زره حرفياً (نص المبلغ = color الزر) و(ب) التباين ≥ 4.5:

  1. row-main-normal — «وافق بـ 4.000 د» الرئيسي ساكناً.
  2. row-main-pressed — نفسه والضغط مستمر (زر الفأرة ممسوكاً على
     موضع الزر: :active حقيقي بخلفية brand-anchor-pressed).
  3. row-main-hidden — مفاتيح إخفاء المبالغ مفتوحة: قناع «•••• د»
     داخل الزر بلون الزر.
  4. page-main-disabled — «خبر الشبكة» في صفحة الإشعارات يعطّل زري
     القرار: المبلغ المعطل بلون زره المعطل.
  5. banner-normal — مبلغ جملة البطاقة النازلة على خلفية بطاقتها.
  6. banner-hidden — قناع المبلغ في البطاقة بلون بطاقتها.

Usage: uv run python tools/ds-gates/probe-amount-button-contrast.py
Writes reports/amount-button-contrast/measure.json.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'
OUT_DIR = ROOT / 'reports' / 'amount-button-contrast'

MEASURE_JS = """
(arg) => {
  const btn = document.querySelector(arg);
  if (!btn) return { missing: 'button' };
  const money = btn.querySelector('.mds-money');
  if (!money) return { missing: 'money' };
  const b = getComputedStyle(btn);
  const m = getComputedStyle(money);
  return {
    buttonColor: b.color,
    buttonBg: b.backgroundColor,
    moneyColor: m.color,
    text: (btn.textContent || '').trim(),
  };
}
"""


def _lum(hexcolor):
    h = hexcolor.lstrip('#')
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))

    def f(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    r, g, b = f(r), f(g), f(b)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(fg, bg):
    """WCAG 2.x contrast ratio of two computed rgb() strings."""
    def parse(c):
        nums = [float(x) for x in c.replace('rgba', '').replace('rgb', '')
                .strip('() ').split(',')[:3]]
        return '#%02X%02X%02X' % tuple(int(round(v)) for v in nums)

    la, lb = _lum(parse(fg)), _lum(parse(bg))
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def main():
    server = LocalServer(str(STANDALONE.parent))
    server.start()
    url = server.url(STANDALONE.name) + '?view=catalog&tools=1'
    out = {'engines': {}}
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780},
                                    has_touch=True, locale='ar')
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                wait_lab_ready(page, timeout_ms=15000)
                page.wait_for_timeout(400)
                rows = {}

                sel = ('[data-ds-check="notification-row"] '
                       '.mds-notification-row-action--main')
                page.locator(sel).first.scroll_into_view_if_needed()
                page.wait_for_timeout(200)

                # 1 — normal
                rows['row-main-normal'] = dict(page.evaluate(MEASURE_JS, sel))

                # 2 — pressed: hold the pointer down on the button (:active)
                box = page.locator(sel).first.bounding_box()
                page.mouse.move(box['x'] + box['width'] / 2,
                                box['y'] + box['height'] / 2)
                page.mouse.down()
                page.wait_for_timeout(250)
                rows['row-main-pressed'] = dict(page.evaluate(MEASURE_JS, sel))
                page.mouse.up()
                page.wait_for_timeout(200)

                # 3 — hidden amounts (the app toggle)
                page.evaluate(
                    '() => document.querySelector(\'[data-ds-check="amount-visibility-toggle"]\').click()')
                page.wait_for_timeout(300)
                rows['row-main-hidden'] = dict(page.evaluate(MEASURE_JS, sel))

                # 6 — banner hidden (amounts still hidden)
                page.locator('section#notification-banner button',
                             has_text='أعد البطاقة').nth(1).scroll_into_view_if_needed()
                page.locator('section#notification-banner button',
                             has_text='أعد البطاقة').nth(1).tap()
                page.wait_for_timeout(900)
                banner_sel = ('.lab-banner-amount-stage .mds-notification-banner '
                              '.mds-notification-banner-card')
                rows['banner-hidden'] = dict(page.evaluate(MEASURE_JS, banner_sel))

                # back to shown amounts for the plain banner
                page.evaluate(
                    '() => document.querySelector(\'[data-ds-check="amount-visibility-toggle"]\').click()')
                page.wait_for_timeout(300)
                page.locator('section#notification-banner button',
                             has_text='أعد البطاقة').nth(1).tap()
                page.wait_for_timeout(900)
                rows['banner-normal'] = dict(page.evaluate(MEASURE_JS, banner_sel))

                # 4 — disabled: «خبر الشبكة» makes the page's decision
                # buttons disabled (offline)
                page.locator('section#notifications-page button',
                             has_text='خبر الشبكة').first.scroll_into_view_if_needed()
                page.locator('section#notifications-page button',
                             has_text='خبر الشبكة').first.tap()
                page.wait_for_timeout(400)
                disabled_sel = ('.lab-notifications-page-stage '
                                '.mds-notification-row-action--main')
                rows['page-main-disabled'] = dict(
                    page.evaluate(MEASURE_JS, disabled_sel))

                for name, r in rows.items():
                    if 'missing' in r:
                        r['ok'] = False
                        continue
                    r['contrast'] = round(
                        contrast(r['moneyColor'], r['buttonBg']), 2)
                    # (a) the amount rides the BUTTON's own ink literally,
                    # (b) the WCAG contrast with the button's background.
                    r['followsButtonColor'] = (r['moneyColor'] == r['buttonColor'])
                    r['ok'] = bool(r['followsButtonColor'] and r['contrast'] >= 4.5)
                out['engines'][engine] = rows
    finally:
        server.stop()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / 'measure.json'
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1),
                    encoding='utf-8')

    ok_all = True
    for engine, rows in out['engines'].items():
        for name, r in rows.items():
            state = ('MISSING' if 'missing' in r
                     else f"contrast={r.get('contrast')} "
                          f"follows={r.get('followsButtonColor')}")
            print(f'[{engine}] {name}: {state} '
                  f"{'OK' if r.get('ok') else 'FAIL'}")
            ok_all = ok_all and bool(r.get('ok'))
    print('PASS — المبلغ بلون زره في كل حالاته، والتباين ≥ 4.5.'
          if ok_all else 'FAIL — راجع الحالات أعلاه.')
    return 0 if ok_all else 1


if __name__ == '__main__':
    sys.exit(main())
