#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a5-1227-back-scroll-repro.py — عيب الرجوع (تفاصيل الإعلان، الجزء 1 عيب 4):
«الرجوع يعيد القائمة إلى أولها: كان التمرير 200 فصار 0» (رصد المنسق).
البناء: dist المحاكاة بالمفتاح مقلوباً محلياً (بناء قياس لا يُرفع).

يقود كالمستخدم: المالك (Zman Greens) ← تبويب «السوق» ← بلاطة قسم «التغليف»
(شاشة القسم في جولة السوق 2.0) ← تمرير القائمة إلى 200 ← فتح تفاصيل إعلان
(بطاقة ظاهرة كاملة — وإلا مرّرها Playwright إلى مركزها بنفسه فخفض التمرير
وهو أثر أداة لا أثر تطبيق) ← زر الرجوع. النتيجة الصادقة: القسم نفسه عند
200 لا الرئيسية عند 0 — على المحركين.

هذا الملف نفسه هو اختبار المتصفح المرفوع للعيب (أمر المنسق: «أصلحه،
وأضف له اختبار متصفح») — يعيّر بالخروج عن غير الصفر حين يكسر العيبُ
الرجوعَ مجدداً.
"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
sys.path.insert(0, str(REPO / "ds" / "sim" / "tools"))
from common import browser_session  # noqa: E402
import sim_server  # noqa: E402

DIST = str((REPO / "ds" / "sim" / "dist").resolve())
TARGET = 200


def drive_to_section(pg, base):
    pg.goto(base, wait_until="load")
    pg.wait_for_timeout(900)
    role = pg.query_selector("text=Zman Greens")
    if role is not None:
        role.tap(timeout=6000)
        pg.wait_for_timeout(1200)
    tab = pg.query_selector("[role=tab] >> text=السوق")
    if tab is not None:
        tab.tap(timeout=6000)
        pg.wait_for_timeout(1000)
    tile = pg.query_selector("text=التغليف")
    if tile is not None:
        tile.tap(timeout=6000)
        pg.wait_for_timeout(900)
    pg.wait_for_selector(".mds-listing-card", timeout=8000)
    pg.wait_for_timeout(800)


def fully_visible_card(pg):
    """بطاقة ظاهرة كاملة فوق حجز شريط التبويبات — ضغطها لا يمرّرها Playwright."""
    return pg.evaluate("""() => {
      const bar = 96;
      for (const el of document.querySelectorAll('.mds-listing-card')) {
        const r = el.getBoundingClientRect();
        if (r.top >= 0 && r.bottom <= window.innerHeight - bar) return true;
      }
      return false;
    }""")


def tap_visible_card(pg):
    """اضغط أول بطاقة ظاهرة كاملة (بإحداثيات لمس حقيقية على مركزها)."""
    box = pg.evaluate("""() => {
      const bar = 96;
      for (const el of document.querySelectorAll('.mds-listing-card')) {
        const r = el.getBoundingClientRect();
        if (r.top >= 0 && r.bottom <= window.innerHeight - bar) {
          return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
        }
      }
      return null;
    }""")
    assert box, "لا بطاقة ظاهرة كاملة بعد التمرير"
    pg.touchscreen.tap(box["x"], box["y"])
    pg.wait_for_timeout(600)


def main():
    server = sim_server.serve(DIST, 5079)
    base = "http://127.0.0.1:5079/micro-ui-design-system"
    ok_all = True
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                pg = session.page(viewport={"width": 360, "height": 780}, has_touch=True)
                drive_to_section(pg, base)
                # مرّر القائمة إلى 200 بالضبط
                pg.evaluate(f"window.scrollTo(0, {TARGET})")
                pg.wait_for_timeout(400)
                before = pg.evaluate("window.scrollY")
                assert fully_visible_card(pg), f"[{engine}] لا بطاقة ظاهرة كاملة عند 200"
                # افتح التفاصيل (بطاقة ظاهرة كاملة — بلا تمرير أداة)
                tap_visible_card(pg)
                pg.wait_for_selector('[data-sim-screen-body="marketListing-kit"]', timeout=8000)
                pg.wait_for_timeout(900)
                body = pg.evaluate(
                    "() => document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body')"
                )
                # ارجع بزر الرجوع في شريط التفاصيل
                back = pg.query_selector('.kit-tb .kit-b[aria-label="رجوع"]')
                assert back is not None, f"[{engine}] زر الرجوع غير موجود"
                back.tap(timeout=6000)
                pg.wait_for_timeout(1400)
                after = pg.evaluate("window.scrollY")
                backbody = pg.evaluate(
                    "() => document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body')"
                )
                ok = abs(after - TARGET) <= 2 and backbody == "marketNext-section"
                ok_all = ok_all and ok
                print(f"[{engine}] detail={body} | back→{backbody} y: {before} → {after} "
                      f"{'OK' if ok else 'FAIL (القائمة لم تعد إلى موضعها/شاشتها)'}")
    finally:
        server.shutdown()
    print("PASS" if ok_all else "FAIL")
    sys.exit(0 if ok_all else 1)


if __name__ == "__main__":
    main()
