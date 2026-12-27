#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a1-1226-chart-ring-live-slice.py — إثبات موجز أن صفوف بطاقة ChartRing
الحية ليست خاملة (بمنطق ds-lab-live: ضغطة موثوقة ثم تغيّر مرئي في العنصر
أو الصفحة). الضغط على «توصيل»: النسبة «20%» تحل محل المجموع في الوسط
والصف يوسم aria-pressed والباقي يبهت (فقد 0.25)، وضغطة ثانية ترجع
«640 د» وتلغي الوسم. بطاقات الحالة الثماني بالكامل صفوفها أزرار حية
بها السلوك نفسه (المضغوطة منها تبدأ محددة)."""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

BUILD = (REPO / "previews" / "ds-lab" / "standalone.html").resolve().as_uri() + "?view=catalog"

READ_JS = r"""
() => {
  const live = document.querySelector('[data-ds-check="chart-ring-live"] .mds-chart-ring');
  if (!live) return null;
  const center = live.querySelector('.mds-chart-ring-center')?.textContent || '';
  const pressed = [...live.querySelectorAll('.mds-chart-ring-row[aria-pressed="true"]')].length;
  const faded = [...live.querySelectorAll('.mds-chart-ring-slice--faded')].length;
  return { center, pressed, faded };
}
"""

for engine in ("chromium", "webkit"):
    with browser_session(engine) as session:
        pg = session.page(viewport={"width": 360, "height": 780})
        pg.goto(BUILD, wait_until="load")
        pg.wait_for_timeout(2000)

        s0 = pg.evaluate(READ_JS)
        row = pg.query_selector('[data-ds-check="chart-ring-live"] .mds-chart-ring-rows li:nth-child(2) .mds-chart-ring-row')
        # ul > li > button: the second li (توصيل) carries the change arrow
        assert row is not None and row.is_enabled(), f"[{engine}] صف «توصيل» غير موجود"
        row.tap(timeout=4000)
        pg.wait_for_timeout(600)  # انتهاء انتقال البهوت 200ms + هامش
        s1 = pg.evaluate(READ_JS)
        row.tap(timeout=4000)
        pg.wait_for_timeout(600)
        s2 = pg.evaluate(READ_JS)

        picked = ('20%' in s1['center']) and ('توصيل' in s1['center'])
        faded = s1['faded'] == 4 and s1['pressed'] == 1
        released = ('640' in s2['center']) and s2['pressed'] == 0 and s2['faded'] == 0
        print(f"[{engine}] الوسط: «{s0['center'].strip()}» → «{s1['center'].strip()}» → «{s2['center'].strip()}»")
        print(f"[{engine}] ضغط: اختيار={picked} بهوت={faded} | ثانية: عودة={released}")
        assert picked and faded and released, f"[{engine}] صف مفعّل بلا تغيّر — خمول!"
        pg.close()
print("VERDICT: صفوف الحلقة الحية تختار وتبهت وتُرجع حقيقةً على المحركين — لا خمول في شريحة ChartRing")
