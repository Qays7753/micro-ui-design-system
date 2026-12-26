#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a5-1226-ask-button-live-slice.py — شريحة الخامس من ds-lab-live: عيّنتا زر
«اسأل» اللتان كانتا معطلّتين (معالج فارغ) صارتا حيتين بمنطق البوابة نفسه —
ضغطة موثوقة ثم تغيّر مرئي في العينة أو الصفحة. أمر المالك 26/12: «إن كان
معالجها فارغاً فاجعل الضغط يظهر أثراً في العينة. لا تعدّل البوابة، ولا
تُعد ds-lab-live كاملة: شريحتك تكفي.»

(1) ask-compose (قسم اسأل في المختبر): الضغط يظهر سطر عدّ في العينة نفسها
    («زر «اسأل» — نُقر N») — التغيّر داخل data-ds-check="ask-compose".
(2) context-bar-search-idle (حديقة مربع البحث): الضغط يفتح ورقة «اسأل»
    على مستوى التطبيق (setAskOpen) — التغيّر في الصفحة (.mds-sheet).
"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

BUILD = (REPO / "previews" / "ds-lab" / "standalone.html").resolve().as_uri() + "?view=catalog"

READ_COMPOSE_JS = r"""
() => {
  const stage = document.querySelector('[data-ds-check="ask-compose"]');
  if (!stage) return null;
  const rows = [...stage.querySelectorAll('.lab-row .lab-label')].map((el) => el.textContent.trim());
  return { labels: rows, text: stage.textContent };
}
"""

for engine in ("chromium", "webkit"):
    with browser_session(engine) as session:
        pg = session.page(viewport={"width": 360, "height": 780})
        pg.goto(BUILD, wait_until="load")
        pg.wait_for_timeout(2000)

        # ---- (1) ask-compose: الضغط يظهر أثر العدّ داخل العينة ----
        s0 = pg.evaluate(READ_COMPOSE_JS)
        assert s0 is not None, f"[{engine}] عينة ask-compose غير موجودة"
        assert 'نُقر' not in s0['text'], f"[{engine}] سطر العدّ ظاهر قبل الضغط"
        btn = pg.query_selector('[data-ds-check="ask-compose"] .mds-ask-button')
        assert btn is not None and btn.is_enabled(), f"[{engine}] زر «اسأل» في ask-compose غير موجود"
        btn.scroll_into_view_if_needed()
        btn.tap(timeout=4000)
        pg.wait_for_timeout(500)
        s1 = pg.evaluate(READ_COMPOSE_JS)
        hit_row = any('نُقر 1' in r for r in s1['labels'])
        print(f"[{engine}] ask-compose: ضغطة → سطر العدّ ظاهر = {hit_row} ({[r for r in s1['labels'] if 'نُقر' in r]})")

        # الضغطة الثانية تزيد العدّ (العينة تحيي كل ضغطة لا الأولى وحدها)
        btn.tap(timeout=4000)
        pg.wait_for_timeout(500)
        s2 = pg.evaluate(READ_COMPOSE_JS)
        hit_row2 = any('نُقر 2' in r for r in s2['labels'])
        print(f"[{engine}] ask-compose: ثانية → العدّ زاد = {hit_row2}")

        # ---- (2) context-bar-search-idle: الضغط يفتح ورقة «اسأل» ----
        idle = pg.query_selector('[data-ds-check="context-bar-search-idle"]')
        assert idle is not None, f"[{engine}] عينة context-bar-search-idle غير موجودة"
        btn2 = pg.query_selector('[data-ds-check="context-bar-search-idle"] .mds-ask-button')
        assert btn2 is not None and btn2.is_enabled(), f"[{engine}] زر «اسأل» في search-idle غير موجود"
        sheet_before = pg.evaluate("() => document.querySelectorAll('.mds-sheet').length")
        btn2.scroll_into_view_if_needed()
        btn2.tap(timeout=4000)
        pg.wait_for_timeout(600)
        sheet_after = pg.evaluate("() => document.querySelectorAll('.mds-sheet').length")
        opened = sheet_after > sheet_before
        print(f"[{engine}] context-bar-search-idle: ضغطة → ورقة «اسأل» فُتحت = {opened} (قبل {sheet_before}/بعد {sheet_after})")
        # أغلق الورقة كي تبقى الصفحة نظيفة
        if opened:
            pg.keyboard.press("Escape")
            pg.wait_for_timeout(400)

        ok = hit_row and hit_row2 and opened
        print(f"[{engine}] الشريحة: {'خضراء' if ok else 'حمراء'}")
        assert ok, f"[{engine}] عيّنتا زر «اسأل» ليستا حيتين"
print("A5 ASK-BUTTON LIVE SLICE: OK (chromium + webkit)")
