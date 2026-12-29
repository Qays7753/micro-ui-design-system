#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe_r3_sheets — أمر الجولة 3 البند 7 (12-sheet-or-page في ملفات
التوصيل): بلمس حقيقية على chromium ‏360×780:
- شاشة الكتابة «وافق على الطلب» (السائق): تفتح size=full برأس ✕، وتغيير
  السعر ثم ✕ يسأل «تترك ما كتبته؟» — «اتركه» يغلق و«أكمل الكتابة» يبقي.
  وبلا تغيير ✕ يغلق مباشرة بلا سؤال.
- لوح الاختيار «لماذا تعتذر؟» (السائق): variant=choice يفتح ويغلق بالضغط
  خارجه (الستارة).
- صفحة «راجع الطلب» (نموذج الحجز): صفحة لها رجوع — سهم الرجوع يعيد إلى
  الخطوات، وإرسال الطلب يغادر.
Usage: uv run python ds/sim/tools/probe_r3_sheets.py
"""
import json
import os
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
PORT = 5116
sim_server.serve(DIST, PORT)
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"

RESULTS = []
OK_ALL = True


def check(title, ok, note=""):
    global OK_ALL
    RESULTS.append({"الخطوة": title, "ماذا حدث": note, "النتيجة": bool(ok)})
    print(f"[{'OK ' if ok else 'FAIL'}] {title}" + (f" — {note}" if note else ""))
    if not ok:
        OK_ALL = False


def settle(page, ms=650):
    page.wait_for_timeout(ms)
    page.evaluate(
        "() => document.querySelectorAll('.sim-screen-layer')"
        ".forEach((l) => l.getAnimations({subtree:true}).forEach((a) => {"
        " try { if (a.effect && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); }"
        " catch (e) {} }))"
    )


def tap(page, loc, settle_ms=700):
    loc.scroll_into_view_if_needed()
    settle(page, 150)
    box = loc.bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    settle(page, settle_ms)


def run_driver(pw):
    print("\n=== السائق: شاشة الكتابة ولوح الاختيار ===")
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    settle(page, 400)
    role = page.locator(".mds-object-row", has_text="عمر الزعبي").first
    role.wait_for(state="visible", timeout=9000)
    tap(page, role, 1000)
    tab = page.locator(".mds-tab", has_text="الطلبات").first
    tab.wait_for(state="visible", timeout=9000)
    tap(page, tab, 900)
    page.wait_for_selector('[data-sim-screen-body="driverOrders"]', timeout=9000)
    settle(page, 400)

    # شاشة الكتابة «وافق على الطلب»: من تفاصيل الحجز زر «وافق»
    row = page.locator(".mds-object-row", has_text="20931").first
    if not row.count():
        row = page.locator('.mds-object-row:has-text("طلب")').first
    tap(page, row, 900)
    body = page.evaluate("() => { const els=[...document.querySelectorAll('[data-sim-screen-body]')].filter(e=>e.getBoundingClientRect().width>0); return els.length?els[els.length-1].getAttribute('data-sim-screen-body'):null }")
    accept_btn = page.locator('button:has-text("وافق")').first
    if accept_btn.count():
        tap(page, accept_btn, 900)
    full = page.evaluate("() => { const d = [...document.querySelectorAll('[role=dialog]')].at(-1); return d ? d.className : ''; }")
    check("«وافق على الطلب»: شاشة كتابة كاملة (size=full)", "mds-sheet--size-full" in (full or ""), full[:60])

    # ✕ بلا تغيير: يغلق مباشرة (لا سؤال)
    close = page.locator('button[aria-label="أغلق"]').first
    check("رأسها زر ✕ («أغلق»)", close.count() > 0)
    tap(page, close, 800)
    gone = page.evaluate("() => !document.querySelector('[role=dialog]')")
    check("✕ بلا تغيير يغلق مباشرة (بلا سؤال)", gone is True)

    # ثانية: عد إلى القائمة ثم افتحها وغيّر السعر ثم ✕ → يسأل
    back = page.locator('button[aria-label="رجوع"]').first
    if back.count():
        tap(page, back, 800)
    tap(page, row, 900)
    accept_btn = page.locator('button:has-text("وافق")').first
    if accept_btn.count():
        tap(page, accept_btn, 900)
    inp = page.locator('[role=dialog] input[type=text], [role=dialog] input').first
    if inp.count():
        inp.fill("4.750")
        settle(page, 400)
        tap(page, page.locator('button[aria-label="أغلق"]').first, 800)
        ask = page.evaluate("() => [...document.querySelectorAll('button')].some((b) => (b.textContent||'').trim() === 'اتركه')")
        check("✕ فوق كتابة غير محفوظة يسأل «تترك ما كتبته؟»", ask is True)
        stay = page.locator('button:has-text("أكمل الكتابة")').first
        if stay.count():
            tap(page, stay, 700)
            still = page.evaluate("() => { const ds=[...document.querySelectorAll('[role=dialog]')].map(d=>d.getAttribute('aria-label')); return ds.some(l=>(l||'').includes('وافق على الطلب')); }")
            check("«أكمل الكتابة» يبقي الشاشة", still is True)
            tap(page, page.locator('button[aria-label="أغلق"]').first, 700)
            tap(page, page.locator('button:has-text("اتركه")').first, 800)
            left = page.evaluate("() => !document.querySelector('[role=dialog]')")
            check("«اتركه» يغلق الشاشة", left is True)
        else:
            check("«أكمل الكتابة» يبقي الشاشة", False, "الزر غير موجود")

    page.close()
    ctx.close()
    browser.close()


def run_owner(pw):
    print("\n=== المالك: صفحة «راجع الطلب» ===")
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    settle(page, 400)
    role = page.locator(".mds-object-row", has_text="مالك").first
    role.wait_for(state="visible", timeout=9000)
    tap(page, role, 1000)
    tab = page.locator(".mds-tab", has_text="التوصيل").first
    tab.wait_for(state="visible", timeout=9000)
    tap(page, tab, 900)
    book = page.locator(".sim-delivery-tiles .mds-tile").filter(has_text="احجز توصيلاً").first
    tap(page, book, 900)
    body = page.evaluate("() => { const els=[...document.querySelectorAll('[data-sim-screen-body]')].filter(e=>e.getBoundingClientRect().width>0); return els.length?els[els.length-1].getAttribute('data-sim-screen-body'):null }")
    # المربع الغامق يفتح دليل «السائقون» أولاً (ب2) — اختر سائقاً
    if body == "driverDirectory":
        driver_card = page.locator(".mds-driver-card", has_text="عمر الزعبي").first
        if driver_card.count():
            tap(page, driver_card, 900)
        # البطاقة تفتح ملف السائق (O-04) — الحجز من زره الثابت
        book_btn = page.locator('button:has-text("احجز")').first
        if book_btn.count():
            tap(page, book_btn, 1000)
        body = page.evaluate("() => { const els=[...document.querySelectorAll('[data-sim-screen-body]')].filter(e=>e.getBoundingClientRect().width>0); return els.length?els[els.length-1].getAttribute('data-sim-screen-body'):null }")
    check("نموذج الحجز فتح (bookingForm)", body == "bookingForm", f"body={body}")
    # الخطوة 1: املأ الوجهة (المحافظة موجودة من الدليل، والباقي يُكتب)
    def fill(label, value):
        f = page.locator(f'input[aria-label="{label}"]').first
        if f.count():
            f.fill(value)
            settle(page, 250)
    fill("المحافظة (التسليم)", "الزرقاء")
    fill("المنطقة", "حي معصوم")
    fill("اسم المستلم", "سلمى الحوراني")
    fill("هاتف المستلم", "0791112223")
    # وصف العنوان textarea بلا aria-label — أول textarea في الخطوة
    addr = page.locator("textarea").first
    if addr.count():
        addr.fill("بناية 12، الطابق الثاني، قرب الجامع")
        settle(page, 250)
    # الخطوات: 1 → التالي، 2 (اختر وقت الوصول) → التالي، 3 → أرسل الطلب
    tap(page, page.locator('button:has-text("التالي")').first, 1000)
    any_time = page.locator('button:has-text("أي وقت في اليوم")').first
    if any_time.count():
        tap(page, any_time, 600)
    tap(page, page.locator('button:has-text("التالي")').first, 1000)
    tap(page, page.locator('button:has-text("أرسل الطلب")').first, 1400)
    review_open = page.evaluate("() => { const bar = document.querySelector('.mds-context-bar-name'); return bar ? bar.textContent : ''; }")
    check("«راجع الطلب» صفحة بعنوان في الشريط", "راجع الطلب" in (review_open or ""), review_open)
    no_sheet = page.evaluate("() => !document.querySelector('[role=dialog]')")
    check("المراجعة ليست ورقة (بلا dialog)", no_sheet is True)
    back = page.locator('button[aria-label="رجوع"]').first
    tap(page, back, 900)
    steps_back = page.evaluate("() => { const bar = document.querySelector('.mds-context-bar-name'); return bar ? bar.textContent : ''; }")
    check("سهم الرجوع يعيد إلى الخطوات («احجز توصيلاً»)", "احجز توصيلاً" in (steps_back or ""), steps_back)
    page.close()
    ctx.close()
    browser.close()



def run_choice(pw):
    """لوح الاختيار: خيارات الحجز في تفاصيل حجز السائق (زر ⋯)."""
    print("\n=== السائق: لوح الاختيار ===")
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    settle(page, 400)
    role = page.locator(".mds-object-row", has_text="عمر الزعبي").first
    role.wait_for(state="visible", timeout=9000)
    tap(page, role, 1000)
    tab = page.locator(".mds-tab", has_text="الطلبات").first
    tab.wait_for(state="visible", timeout=9000)
    tap(page, tab, 900)
    page.wait_for_selector('[data-sim-screen-body="driverOrders"]', timeout=9000)
    settle(page, 400)
    row = page.locator(".mds-object-row", has_text="20931").first
    if not row.count():
        row = page.locator('.mds-object-row:has-text("طلب")').first
    tap(page, row, 900)
    more = page.locator('button:has-text("⋯"), button[aria-label*="خيارات"], button[aria-label="المزيد"]').first
    if more.count():
        tap(page, more, 800)
        cls = page.evaluate("() => { const d=[...document.querySelectorAll('[role=dialog]')].at(-1); return d?d.className:''; }")
        check("«خيارات الحجز»: لوح اختيار (variant=choice)", "mds-sheet--choice" in (cls or ""), cls[:60])
        # الإغلاق بالضغط خارجه (الستارة)
        page.touchscreen.tap(30, 700)
        settle(page, 800)
        closed = page.evaluate("() => !document.querySelector('[role=dialog]')")
        check("لوح الاختيار يغلق بالضغط خارجه", closed is True)
    else:
        check("«خيارات الحجز»: لوح اختيار (variant=choice)", False, "زر الخيارات غير موجود")
    page.close()
    ctx.close()
    browser.close()


def main():
    with sync_playwright() as pw:
        run_driver(pw)
        run_choice(pw)
        run_owner(pw)
    out = os.path.normpath(os.path.join(os.path.dirname(TOOLS), "..", "..", "reports", "r7-round2", "r3-sheets.json"))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump({"pass": OK_ALL, "checks": RESULTS}, f, ensure_ascii=False, indent=1)
    print(("PASS" if OK_ALL else "FAIL") + " — " + out)
    sys.exit(0 if OK_ALL else 1)


main()
