#!/usr/bin/env python3
"""verify-part3.py — تحقق بالمتصفح لعناصر الجزء 3 (زر التراجع، رقاقة المفضلون، حقلا السعر، اعترض)."""
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

from playwright.sync_api import sync_playwright
from browser_support import chromium_launch_options
import importlib.util

spec = importlib.util.spec_from_file_location("hc", ROOT / "tools" / "host-check.py")
hc = importlib.util.module_from_spec(spec)
sys.modules["hc"] = hc
spec.loader.exec_module(hc)

SIM = ROOT / "ds" / "sim"
srv = hc.StaticServer(SIM / "dist", 5194, prefix="/micro-ui-design-system")
time.sleep(0.6)
base = "http://127.0.0.1:5194"


def enter(page, role_text):
    page.goto(base + "/micro-ui-design-system/", wait_until="domcontentloaded")
    page.wait_for_timeout(1000)
    for _ in range(16):
        if page.query_selector("[data-sim-role-screen]"):
            break
        page.wait_for_timeout(250)
    page.get_by_text(role_text, exact=True).first.tap()
    page.wait_for_timeout(900)


with sync_playwright() as pw:
    b = pw.chromium.launch(**chromium_launch_options())
    ctx = b.new_context(viewport=hc.VIEWPORT, locale="ar", has_touch=True)
    page = ctx.new_page()
    page.route("**/registerSW.js", lambda r: r.fulfill(status=200, content_type="application/javascript", body=""))

    # 1) التوصيل: رقاقة المفضلون (FilterChips) وزر التراجع في توست القرار
    enter(page, "ورشة الياسمين للخياطة")
    page.locator(".mds-tab-bar [role=tab]", has_text="التوصيل").first.tap()
    page.wait_for_timeout(900)
    # توست القرار أولاً (بانتظار قرارك على شاشة حجوزاتي)
    recv = page.get_by_text("استلمت", exact=True)
    if recv.count():
        recv.first.tap()
        page.wait_for_timeout(700)
        undo = page.query_selector(".mds-toast .mds-button--text--sm")
        print("1c) toast undo is Button text/sm:", bool(undo), "| text:", (undo.text_content() or "").strip() if undo else None)
        cls = page.evaluate("() => { const b = document.querySelector('.mds-toast .mds-button--text--sm'); return b ? getComputedStyle(b).color : null; }")
        print("1d) undo color (on-dark-action):", cls)
        if undo:
            undo.tap()
            page.wait_for_timeout(500)
            print("1e) undo tapped — toast gone:", not page.query_selector(".mds-toast"))
    else:
        print("1c) لا زر «استلمت» ظاهر (لا حجز بانتظار قرارك في هذه البذرة)")
    # ثم الدليل
    page.get_by_text("دليل السائقين", exact=True).first.tap()
    page.wait_for_timeout(900)
    chip = page.query_selector(".mds-filter-chips .mds-filter-chip")
    print("1a) favorites chip (mds-chip):", bool(chip), "| text:", (chip.text_content() or "").strip()[:20] if chip else None)
    before = page.evaluate("() => document.querySelectorAll('.sim-fav-toggle').length")
    page.get_by_text("المفضلون", exact=False).first.tap()
    page.wait_for_timeout(500)
    sel_state = page.evaluate("() => { const c = document.querySelector('.mds-filter-chips .mds-filter-chip'); return c ? c.getAttribute('aria-pressed') : null; }")
    print("1b) sim-fav-toggle left:", before, "| chip aria-pressed after tap:", sel_state)

    # 2) تقديم السائق: الروابط النصية وحقلا السعر — من لوحة حساب المالك
    #    ← «قدّم كسائق» (D-01)
    enter(page, "ورشة الياسمين للخياطة")
    page.locator('[aria-label="القائمة"]').first.tap()
    page.wait_for_timeout(800)
    page.get_by_text("قدّم كسائق", exact=True).first.tap()
    page.wait_for_timeout(900)
    apply_links = page.query_selector_all("button.mds-button--text--sm")
    print("2a) apply text buttons on step1:", len(apply_links))
    # الوصول لخطوة السعر (5): «التالي» أربع مرات
    for _ in range(4):
        nxt = page.get_by_text("التالي", exact=True)
        if nxt.count():
            nxt.first.tap()
            page.wait_for_timeout(400)
        else:
            break
    amount = page.query_selector(".mds-amount-field")
    print("2b) step5 price is AmountField:", bool(amount))
    if amount:
        label = page.evaluate("() => document.querySelector('.mds-amount-field')?.textContent?.slice(0, 60)")
        unit = page.query_selector(".mds-amount-field__unit, .mds-amount-field [data-ds-check]")
        print("2c) field text:", label, "| unit node:", bool(unit))

    ctx.close()
    b.close()
srv.stop()
