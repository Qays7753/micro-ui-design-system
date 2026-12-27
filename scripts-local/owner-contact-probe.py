#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""قرار المالك — رقم التواصل المشترك على البناء: إعلان، وسائق، وحجز.
«اتصل» يعطي tel:+962777717753 و«واتساب» يعطي https://wa.me/962777717753
على chromium ‏360×780 بخط 100%. الدليل من مراسي ContactBar نفسها، ومن
window.open الذي تفتحه أزرار الإعلان فعلاً بعد onBeforeOpen (معترَض كي
لا يغادر الصفحة) — وبلا onBeforeOpen (سائق/حجز) الضغط يتبع المرساة
نفسها فالمرساة هي الدليل."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds/sim/tools"))
import sim_server  # noqa: E402

sim_server.serve(str(ROOT / "ds/sim/dist"), 5079)
URL = "http://127.0.0.1:5079/micro-ui-design-system/"

from playwright.sync_api import sync_playwright  # noqa: E402

sys.path.insert(0, str(ROOT / "tools"))
from browser_support import chromium_launch_options  # noqa: E402

OUT = ROOT / "logs/owner-contact"
OUT.mkdir(parents=True, exist_ok=True)
TEL = "tel:+962777717753"
WA = "https://wa.me/962777717753"

results: list[dict] = []
ok_all = True


def check(name: str, got, want) -> None:
    global ok_all
    good = want(got) if callable(want) else got == want
    ok_all = ok_all and bool(good)
    results.append({"check": name, "got": str(got), "ok": bool(good)})
    print(("PASS " if good else "FAIL ") + name + " — " + str(got))


def fresh_page(browser, role_row: str):
    """صفحة نظيفة بلا حالة محفوظة، ثم اختيار الدور."""
    page = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
    page.goto(URL)
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    page.locator(f'[data-sim-role-screen] .mds-object-row:has-text("{role_row}")').first.tap()
    page.wait_for_selector(".mds-context-bar", timeout=10000)
    page.wait_for_timeout(700)
    return page


def tap(page, sel, timeout=9000):
    el = page.locator(sel).first
    el.scroll_into_view_if_needed(timeout=timeout)
    el.tap(timeout=timeout)


def contactbar_hrefs(page):
    call = page.locator('.mds-contact-bar a:has-text("اتصل")').evaluate_all(
        "(els) => els.map((e) => e.getAttribute('href'))"
    )
    wa = page.locator('.mds-contact-bar a:has-text("واتساب")').evaluate_all(
        "(els) => els.map((e) => e.getAttribute('href'))"
    )
    return call, wa


with sync_playwright() as pw:
    browser = pw.chromium.launch(**chromium_launch_options())

    # ═══ 1) إعلان السوق — الرقم عند أول ضغطة عبر onBeforeOpen ═══
    page = fresh_page(browser, "مالك")
    tap(page, '[role="tab"]:has-text("السوق")')
    page.wait_for_timeout(1000)
    tap(page, '.mds-listing-card:has-text("كراتين شحن")')
    page.wait_for_selector('[data-sim-screen-body="marketListing"]', timeout=10000)
    page.wait_for_timeout(500)
    # البوابة الأولى: اتصال أول مرة يفتح نصيحة الأمان (M-13)
    page.evaluate(
        "() => { window.__opened = []; window.open = (u) => { window.__opened.push(String(u)); return null; }; }"
    )
    tap(page, 'button:has-text("اتصل")')
    page.wait_for_timeout(400)
    tap(page, 'button:has-text("فهمت، تابع")')
    page.wait_for_timeout(600)
    # الآن ContactBar الحقيقي — الرقم لا يأتي إلا بعد أول ضغطة (2.1.7 ق1):
    # أول ضغطة تفتح عبر window.open، وما بعدها يتبع المرساة نفسها —
    # فالواتساب أولاً (إثبات النافذة) والاتصال بمرساته بعد الكشف.
    tap(page, '.mds-contact-bar a:has-text("واتساب")')
    page.wait_for_timeout(700)
    opened = page.evaluate("() => window.__opened ?? []")
    check("إعلان: نافذة واتساب بعد onBeforeOpen", opened, lambda o: o and o[0].startswith(WA))
    call_hrefs, wa_hrefs = contactbar_hrefs(page)
    check("إعلان: مرساة «اتصل» بعد الكشف", call_hrefs, lambda hs: hs and all(h == TEL for h in hs))
    check("إعلان: مرساة «واتساب» بعد الكشف", wa_hrefs, lambda hs: hs and all(h.startswith(WA) for h in hs))
    page.screenshot(path=str(OUT / "01-market-listing.png"))
    page.close()

    # ═══ 2) ملف السائق — الاتصال والواتساب ثابتان أسفل الملف ═══
    page = fresh_page(browser, "مالك")
    tap(page, '[role="tab"]:has-text("التوصيل")')
    page.wait_for_timeout(900)
    tap(page, 'button:has-text("دليل السائقين")')
    page.wait_for_selector('[data-sim-screen-body="driverDirectory"]', timeout=10000)
    page.wait_for_timeout(400)
    tap(page, 'text=عمر الزعبي')
    page.wait_for_selector('[data-sim-screen-body="driverFile"]', timeout=10000)
    page.wait_for_timeout(500)
    call_hrefs, wa_hrefs = contactbar_hrefs(page)
    check("سائق: مرساة «اتصل»", call_hrefs, lambda hs: hs and all(h == TEL for h in hs))
    check("سائق: مرساة «واتساب»", wa_hrefs, lambda hs: hs and all(h.startswith(WA) for h in hs))
    page.screenshot(path=str(OUT / "02-driver-file.png"))
    page.close()

    # ═══ 3) حجز السائق — هاتف صاحب المشروع في قسم المشروع ═══
    page = fresh_page(browser, "سائق")
    tap(page, '[role="tab"]:has-text("الطلبات")')
    page.wait_for_timeout(900)
    tap(page, 'text=20931')
    page.wait_for_selector('[data-sim-screen-body="driverBooking"]', timeout=10000)
    page.wait_for_timeout(500)
    call_hrefs, wa_hrefs = contactbar_hrefs(page)
    n_bars = page.locator(".mds-contact-bar").count()
    check("حجز: مراسي «اتصل» كلها", call_hrefs, lambda hs: hs and all(h == TEL for h in hs))
    check("حجز: مراسي «واتساب» كلها", wa_hrefs, lambda hs: hs and all(h.startswith(WA) for h in hs))
    page.screenshot(path=str(OUT / "03-booking-project.png"))
    print("عدد أشرطة التواصل في الحجز:", n_bars)
    page.close()

    browser.close()

(ROOT / "tool-results").mkdir(exist_ok=True)
(ROOT / "tool-results/owner-contact-probe.json").write_text(
    json.dumps({"tel": TEL, "wa": WA, "results": results, "ok": ok_all}, ensure_ascii=False, indent=1),
    encoding="utf-8",
)
print("ALL:", "PASS" if ok_all else "FAIL", "— shots in", OUT)
