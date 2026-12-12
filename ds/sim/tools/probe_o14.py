#!/usr/bin/env python3
"""مسبار تشخيص رحلة O-14: لماذا لا تتقدم الخطوة 1 بعد كتابة الهاتف؟"""
import os
import sys
import time

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
sim_server.serve(DIST, 5077)
URL = "http://127.0.0.1:5077/micro-ui-design-system/"

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, locale="ar")
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until="networkidle")

    def tap(sel):
        el = page.locator(sel).first
        el.scroll_into_view_if_needed(timeout=5000)
        el.tap(timeout=8000)
        time.sleep(0.5)

    # مالك → الطلبات → قائمة → طلب رنا → احجز توصيلاً → سائد
    page.locator('.sim-role button, [role="button"]').filter(has_text="ورشة الياسمين").first.tap()
    time.sleep(1.2)
    tap('.mds-tab-bar button:has-text("الطلبات")')
    if page.locator(".mds-month-grid").count():
        tap('button[aria-label="اعرض كقائمة"]')
    tap('.mds-agenda-list .mds-object-row:has-text("فستان خطوبة")')
    time.sleep(0.8)
    tap('.mds-action-bar button:has-text("احجز توصيلاً")')
    time.sleep(0.8)
    tap('.mds-object-row:has-text("سائد الحوراني")')
    time.sleep(1.2)
    print("screen:", page.evaluate("document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')"))
    print("banner:", page.evaluate("document.body.innerText.includes('من الطلب 1192')"))

    # املأ الهاتف ثم التالي
    phone = page.locator('input[aria-label="هاتف المستلم"]')
    print("phone input count:", phone.count())
    phone.fill("0795550011")
    time.sleep(0.4)
    val = page.evaluate("document.querySelector('input[aria-label=\"هاتف المستلم\"]')?.value")
    print("phone value after fill:", val)

    # أوقظ منفذ العرض (علة #38: الشريط مثبت خارج الشاشة حتى أول حدث)
    page.evaluate("(() => { window.dispatchEvent(new Event('resize')); document.querySelector('.sim-screen__body')?.scrollBy(0, 1); })()")
    time.sleep(0.8)
    bar_y = page.evaluate("(() => document.querySelector('.mds-action-bar')?.getBoundingClientRect().y)()")
    print("bar y after nudge:", bar_y)
    # اضغط التالي (زر ActionBar)
    tap('.mds-action-bar button:has-text("التالي")')
    time.sleep(1.0)
    print("step2:", page.evaluate("document.body.innerText.includes('الخطوة 2 من 3')"))
    print("errors visible:", page.evaluate("document.body.innerText.includes('اختر')"))
    errs = page.evaluate("[...document.querySelectorAll('.mds-text-field--error, .mds-field--error')].map((e) => e.textContent.slice(0,60))")
    print("error fields:", errs)
    page.screenshot(path="/tmp/probe-o14-step1.png")
    browser.close()
