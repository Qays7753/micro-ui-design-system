#!/usr/bin/env python3
"""مسبار تشخيص رحلة O-14: الرجوع من O-10 بعد الإرسال (طبقة enter-forward العالقة)."""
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

ANIMS_JS = (
    "(() => { const l = document.querySelector('.sim-screen-layer');"
    " const a = l ? l.getAnimations({ subtree: true }) : [];"
    " return { layer: l ? l.getAttribute('data-ds-screen') : null, animCount: a.length,"
    " anims: a.map((x) => ({ n: x.animationName || String(x.transitionProperty || 'cs'), s: x.playState })) }; })()"
)
FINISH_JS = (
    "(() => { document.querySelectorAll('.sim-screen-layer')"
    ".forEach((l) => l.getAnimations({subtree:true}).forEach((a) => a.finish())); })()"
)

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
    afill = page.locator('input[aria-label="هاتف المستلم"]')
    afill.fill("0795550011")
    time.sleep(0.4)
    page.evaluate("(() => { window.dispatchEvent(new Event('resize')); document.querySelector('.sim-screen__body')?.scrollBy(0, 1); })()")
    time.sleep(0.5)
    tap('.mds-action-bar button:has-text("التالي")')
    time.sleep(0.6)
    print("step2:", page.evaluate("document.body.innerText.includes('الخطوة 2 من 3')"))
    tap('.mds-filter-chips button:has-text("أي وقت في اليوم")')
    time.sleep(0.3)
    page.evaluate("(() => { window.dispatchEvent(new Event('resize')); document.querySelector('.sim-screen__body')?.scrollBy(0, 1); })()")
    time.sleep(0.4)
    tap('.mds-action-bar button:has-text("التالي")')
    time.sleep(0.6)
    print("step3:", page.evaluate("document.body.innerText.includes('الخطوة 3 من 3')"))
    tap('.mds-action-bar button:has-text("أرسل الطلب")')
    time.sleep(1.0)
    print("review sheet:", page.locator(".mds-sheet").count(), page.evaluate("document.querySelector('.mds-sheet')?.getAttribute('aria-label')"))
    tap('.mds-sheet .mds-action-bar button:has-text("أرسل الطلب")')
    time.sleep(1.5)
    print("after send screen:", page.evaluate("document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')"))
    print("card:", page.evaluate("document.body.innerText.includes('طلبك لدى سائد الحوراني')"))
    back = page.locator('.mds-context-bar button[aria-label*="رجوع"]')
    print("back label:", back.first.get_attribute("aria-label") if back.count() else None)
    box = back.first.bounding_box()
    print("back box:", box)
    at_point = page.evaluate(
        "(b) => { const el = document.elementFromPoint(b.x + b.width/2, b.y + b.height/2);"
        " return { tag: el?.tagName, cls: el?.className?.toString?.().slice(0, 80),"
        "  own: el?.closest('button')?.getAttribute('aria-label') }; }",
        box,
    )
    print("element at back point:", at_point)
    print("layer anims:", page.evaluate(ANIMS_JS))
    # انتهِ بالحركات العالقة ثم جرّب الرجوع
    page.evaluate(FINISH_JS)
    time.sleep(0.6)
    print("layer after finish:", page.evaluate("document.querySelector('.sim-screen-layer')?.getAttribute('data-ds-screen')"))
    back.first.tap(timeout=8000)
    time.sleep(1.2)
    print("after back screen:", page.evaluate("document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')"))
    browser.close()
