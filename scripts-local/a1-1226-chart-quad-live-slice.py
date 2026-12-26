#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a1-1226-chart-quad-live-slice.py — إثبات موجز أن زر ChartQuad الوحيد المفعّل
ليس خاملاً (بمنطق ds-lab-live: ضغطة موثوقة ثم تغيّر مرئي في العنصر أو الصفحة).
البطاقة الحية تقلب زر «غيّر الأرقام» بين مجموعات الأرقام الثلاث (u):
مالك 1 (1240 / لك 210 عليك 160) ← مالك 2 (915 / 80 320) ← مالك 3 (2060 / 410 0).
بطاقات الحالة العشر كلها بلا أزرار أصلاً فلا خمولة مفعّلة في الشريحة.
القياس: نص الوسط وأول عمودين قبل كل ضغطة وبعدها، على المحركين."""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

BUILD = (REPO / "previews" / "ds-lab" / "standalone.html").resolve().as_uri() + "?view=catalog"

READ_JS = r"""
() => {
  const live = document.querySelector('section#chart-quad [data-ds-check="chart-quad-live"] .mds-chart-quad');
  if (!live) return null;
  const center = live.querySelector('.mds-chart-quad-center-number')?.textContent || '';
  const cells = Array.from(live.querySelectorAll('.mds-chart-quad-cell'))
    .slice(1)  // the center li is first
    .map(c => c.style.getPropertyValue('--mds-chart-quad-size'));
  const aria = live.getAttribute('aria-label') || '';
  return {center, cells, aria};
}
"""

for engine in ("chromium", "webkit"):
    with browser_session(engine) as session:
        pg = session.page(viewport={"width": 360, "height": 780})
        pg.goto(BUILD, wait_until="load")
        pg.wait_for_timeout(2000)

        button = pg.query_selector('section#chart-quad [data-ds-check="chart-quad-live"] button.lab-key')
        assert button is not None, f"[{engine}] زر «غيّر الأرقام» غير موجود"
        assert button.is_enabled(), f"[{engine}] الزر معطّل"

        s0 = pg.evaluate(READ_JS)
        button.tap(timeout=4000)
        pg.wait_for_timeout(1000)  # انتهاء انتقال الأعمدة (رسم يدخل ثم ينتقل)
        s1 = pg.evaluate(READ_JS)
        button.tap(timeout=4000)
        pg.wait_for_timeout(1000)
        s2 = pg.evaluate(READ_JS)
        button.tap(timeout=4000)
        pg.wait_for_timeout(1000)
        s3 = pg.evaluate(READ_JS)  # عودة إلى المجموعة الأولى

        changed1 = (s0["center"] != s1["center"]) or (s0["cells"] != s1["cells"])
        changed2 = (s1["center"] != s2["center"]) or (s1["cells"] != s2["cells"])
        wrapped = (s0["center"] == s3["center"]) and (s0["cells"] == s3["cells"])
        print(f"[{engine}] الوسط: «{s0['center']}» → «{s1['center']}» → «{s2['center']}»")
        print(f"[{engine}] أحجام الأعمدة: {s0['cells']} → {s1['cells']} → {s2['cells']}")
        print(f"[{engine}] ضغطة1 غيّرت: {changed1} | ضغطة2 غيّرت: {changed2} | الثالثة تعيد للأولى: {wrapped}")
        assert changed1 and changed2 and wrapped, f"[{engine}] زر مفعّل بلا تغيّر — خمول!"
        pg.close()
print("VERDICT: زر «غيّر الأرقام» يقلب المجموعات الثلاث حقيقةً على المحركين — لا خمول في شريحة ChartQuad")
