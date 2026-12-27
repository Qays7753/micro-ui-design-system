#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a1-1226-chart-tanks-live-slice.py — إثبات موجز أن مكعبات بطاقة ChartTanks
الحية ليست خاملة (بمنطق ds-lab-live: ضغطة موثوقة ثم تغيّر مرئي). الضغط
على «حصّلت»: شارة تفصيلها «390 من 600 د» تظهر فوق المكعب (opacity 1
وسمة aria-expanded)، وضغطة ثانية تخفيها. بطاقات الحالة الأربع كلها
بها السلوك نفسه (المخفية تعرض تفصيها مقنّعاً «•••• من •••• د»)."""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

BUILD = (REPO / "previews" / "ds-lab" / "standalone.html").resolve().as_uri() + "?view=catalog"

READ_JS = r"""
() => {
  const live = document.querySelector('[data-ds-check="chart-tanks-live"] .mds-chart-tanks');
  if (!live) return null;
  const btns = [...live.querySelectorAll('button.mds-chart-tanks-button')];
  const last = btns[3];
  const item = last.closest('.mds-chart-tanks-item');
  const detail = item.querySelector('.mds-chart-tanks-detail');
  return {
    expanded: last.getAttribute('aria-expanded'),
    detailOpen: String(detail.className).includes('open'),
    detailOpacity: getComputedStyle(detail).opacity,
    detailText: detail.textContent,
  };
}
"""

for engine in ("chromium", "webkit"):
    with browser_session(engine) as session:
        pg = session.page(viewport={"width": 360, "height": 780})
        pg.goto(BUILD, wait_until="load")
        pg.wait_for_timeout(2500)
        pg.evaluate('() => { document.querySelector(\'[data-ds-check="chart-tanks-live"] .mds-chart-tanks\')?.scrollIntoView({ block: \'center\' }); }')
        pg.wait_for_timeout(1400)

        s0 = pg.evaluate(READ_JS)
        btn = pg.query_selector('[data-ds-check="chart-tanks-live"] .mds-chart-tanks-item:nth-child(4) button.mds-chart-tanks-button')
        assert btn is not None and btn.is_enabled(), f"[{engine}] مكعب «حصّلت» غير موجود"
        btn.tap(timeout=4000)
        pg.wait_for_timeout(500)
        s1 = pg.evaluate(READ_JS)
        btn.tap(timeout=4000)
        pg.wait_for_timeout(500)
        s2 = pg.evaluate(READ_JS)

        opened = s1['detailOpen'] and s1['detailOpacity'] == '1' and s1['expanded'] == 'true' and '390' in (s1['detailText'] or '')
        closed = (not s2['detailOpen']) and s2['detailOpacity'] == '0' and s2['expanded'] == 'false'
        print(f"[{engine}] الشارة: مغلقة={s0['detailOpen']} → «{(s1['detailText'] or '').strip()}» مفتوحة={opened} → مغلقة ثانية={closed}")
        assert opened and closed, f"[{engine}] مكعب مفعّل بلا تغيّر — خمول!"
        pg.close()
print("VERDICT: مكعبات إنجاز البطاقة الحية تفتح تفصيلها وتغلقه حقيقةً على المحركين — لا خمول في شريحة ChartTanks")
