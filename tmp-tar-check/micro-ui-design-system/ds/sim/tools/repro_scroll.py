#!/usr/bin/env python3
"""Reproduce the scroll-inheritance defect (repair round item 4)."""
import sys, time, os
sys.path.insert(0, "tools")
from sim_server import serve
from playwright.sync_api import sync_playwright

# بوابة ds-banned تحظر مسارات الأجهزة المطلقة في الملفات المتتبعة: التنظيف
# القديم للحلقة كان بمسار مطلق، وserve() يفعله بنفسه بمسار مشتق من
# tempfile — فلا حاجة لذلك السطر أصلًا.
serve(os.path.abspath("dist"), 5081)
URL = "http://127.0.0.1:5081/micro-ui-design-system/"

def info(page):
    return page.evaluate(
        "() => ({ y: Math.round(window.scrollY),"
        " max: Math.round(document.scrollingElement.scrollHeight - innerHeight) })"
    )

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
    page.wait_for_selector(".mds-context-bar", timeout=5000)
    time.sleep(0.6)

    # --- Part A: delivery (حجوزاتي, scroll 608) -> booking detail ---
    page.locator('.mds-tab-bar button:has-text("التوصيل")').first.tap(timeout=8000)
    page.wait_for_selector(".sim-delivery-grid", timeout=8000)
    page.locator("button, [role=tab]").filter(has_text="حجوزاتي").first.tap()
    time.sleep(1.2)
    page.evaluate("window.scrollTo(0, 608)")
    page.wait_for_timeout(700)
    s0 = info(page)
    # first booking row in the bookings list
    page.locator("[data-sim-screen-body] .mds-object-row, main .mds-object-row").first.tap()
    page.wait_for_timeout(1700)
    s1 = info(page)
    screen1 = page.get_attribute("main[data-sim-screen]", "data-sim-screen")
    print(f"A) حجوزاتي y={s0['y']}/{s0['max']} -> screen={screen1} y={s1['y']}/{s1['max']}")

    # --- Part B: back, orders (scroll 179) -> view as list ---
    page.locator("button[aria-label*='رجوع']").first.tap()
    page.wait_for_timeout(1200)
    sBack = info(page)
    page.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap(timeout=8000)
    page.wait_for_selector(".mds-month-grid", timeout=8000)
    time.sleep(1.0)
    page.evaluate("window.scrollTo(0, 179)")
    page.wait_for_timeout(700)
    s2 = info(page)
    page.locator("button[aria-label='اعرض كقائمة']").first.tap()
    page.wait_for_timeout(1700)
    s3 = info(page)
    left = page.locator(".mds-month-grid").count()
    print(f"B) after back y={sBack['y']} | orders y={s2['y']}/{s2['max']} -> after list toggle y={s3['y']}/{s3['max']} (month grid left: {left})")
    b.close()
