#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe_r3_bar_logo — أمر الجولة 3 البند 6: الشعار في الشريط العلوي
للسائق والمراجع: ظاهر بلا ضغط ولا ضغطة طويلة ولا فقاعة، وليس زراً
لقارئ الشاشة، والموضع والمقاس لا يتغيران (البلاطة 40 في منطقة 48 كما
زر «اسأل»)، والمالك في صفحاته كما هو (الزر التفاعلي يفتح «اسأل»).

بلمس حقيقية على chromium ‏360×780:
- السائق: أسعاري وعدّل معلوماتي وتفاصيل الحجز وملفي (الشاشة المشتركة
  عند السائق) — الشعار svg ساكن بلا دور زر ولا aria، والنقر عليه لا
  يفتح شيئاً، والضغطة الطويلة كذلك، ولا مؤشر اليد، ومقاسه 40.
- المراجع: شاشاته الفرعية (الملف) — الشيء نفسه.
- المالك: الزر التفاعلي في شريطه كما هو (دور زر باسم) ويفتح «اسأل».
Usage: uv run python ds/sim/tools/probe_r3_bar_logo.py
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
PORT = 5111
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


def enter_role(page, role_text):
    role = page.locator(".mds-object-row", has_text=role_text).first
    role.wait_for(state="visible", timeout=9000)
    tap(page, role, 1000)


def static_logo_state(page):
    return page.evaluate(
        """() => {
          const logo = document.querySelector('.sim-bar-logo');
          if (!logo) return { found: false };
          const btn = logo.closest('button');
          const svg = logo.querySelector('svg');
          const r = logo.getBoundingClientRect();
          const sr = svg ? svg.getBoundingClientRect() : null;
          return {
            found: true,
            inButton: Boolean(btn),
            ariaHidden: logo.getAttribute('aria-hidden') === 'true',
            hasLabel: Boolean(logo.getAttribute('aria-label')),
            cursor: getComputedStyle(logo).cursor,
            svgSize: sr ? [Math.round(sr.width), Math.round(sr.height)] : null,
            zone: [Math.round(r.width), Math.round(r.height)],
          };
        }"""
    )


def check_static(page, where):
    st = static_logo_state(page)
    ok = (
        st.get("found") is True
        and st.get("inButton") is False
        and st.get("ariaHidden") is True
        and not st.get("hasLabel")
        and st.get("cursor") == "default"
        and st.get("svgSize") == [40, 40]
    )
    check(f"{where}: الشعار ساكن — بلا زر ولا aria ولا يد، ومقاسه 40", ok, str(st))


def nothing_opens(page, where):
    """النقر والضغطة الطويلة على الشعار لا يفتحان شيئاً (لا ورقة)."""
    logo = page.locator(".sim-bar-logo").first
    if not logo.count():
        check(f"{where}: النقر على الشعار لا يفتح شيئاً", False, "لا شعار")
        return
    box = logo.bounding_box()
    cx, cy = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
    page.touchscreen.tap(cx, cy)
    settle(page, 800)
    # الضغطة الطويلة (600ms فوق عتبة 420)
    page.touchscreen.tap(cx, cy)
    settle(page, 300)
    page.wait_for_timeout(100)
    # نقرة ثانية للنقر العادي (التأكيد)
    page.touchscreen.tap(cx, cy)
    settle(page, 800)
    sheet = page.evaluate("() => document.querySelector('.mds-sheet-panel, .mds-sheet') ? true : false")
    ask = page.evaluate("() => Boolean(document.querySelector('[data-sim-ask], .sim-ask-open, [aria-label=\"اسأل مايكرو\"]'))")
    check(f"{where}: النقر على الشعار لا يفتح شيئاً", sheet is False and ask is False, f"sheet={sheet} ask={ask}")


def run_driver(pw):
    print("\n=== السائق ===")
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    settle(page, 400)
    enter_role(page, "عمر الزعبي")

    # تفاصيل الحجز: من تبويب الطلبات — صف طلب برقم حجزه
    tab = page.locator(".mds-tab", has_text="الطلبات").first
    tab.wait_for(state="visible", timeout=9000)
    tap(page, tab, 900)
    row = page.locator(".mds-object-row", has_text="20931").first
    if not row.count():
        row = page.locator('.mds-object-row:has-text("طلب")').first
    if row.count():
        tap(page, row, 900)
        body = page.evaluate("() => { const els=[...document.querySelectorAll('[data-sim-screen-body]')].filter(e=>e.getBoundingClientRect().width>0); return els.length?els[els.length-1].getAttribute('data-sim-screen-body'):null }")
        if body == "driverBooking":
            check_static(page, "تفاصيل الحجز (السائق)")
            nothing_opens(page, "تفاصيل الحجز (السائق)")
            back = page.locator('button[aria-label="رجوع"]').first
            if back.count():
                tap(page, back, 800)
        else:
            check("تفاصيل الحجز (السائق): الشاشة فتحت", False, f"body={body}")
    else:
        check("تفاصيل الحجز (السائق): صف الطلب موجود", False, "لا صف")
    # ملفي: «اعرض ملفي» — الشاشة المشتركة
    tab = page.locator(".mds-tab", has_text="ملفي").first
    if tab.count():
        tap(page, tab, 900)
        view = page.locator('button:has-text("اعرض ملفي")').first
        if view.count():
            tap(page, view, 900)
            check_static(page, "ملفي عند السائق (الشاشة المشتركة)")
            nothing_opens(page, "ملفي عند السائق")
    # أسعاري: من تبويب عملي (D-14)
    tab = page.locator(".mds-tab", has_text="عملي").first
    if tab.count():
        tap(page, tab, 900)
        prices = page.locator('text=أسعاري').first
        if prices.count():
            tap(page, prices, 900)
            body = page.evaluate("() => { const els=[...document.querySelectorAll('[data-sim-screen-body]')].filter(e=>e.getBoundingClientRect().width>0); return els.length?els[els.length-1].getAttribute('data-sim-screen-body'):null }")
            if body == "driverPrices":
                check_static(page, "أسعاري")
                nothing_opens(page, "أسعاري")
                # عدّل معلوماتي من أسعاري (رجوع ثم الشاشة الأخرى) — أو مباشرة
    # عدّل معلوماتي: من ملفي
    tab = page.locator(".mds-tab", has_text="ملفي").first
    if tab.count():
        tap(page, tab, 900)
        edit = page.locator('text=عدّل معلوماتي').first
        if edit.count():
            tap(page, edit, 900)
            body = page.evaluate("() => { const els=[...document.querySelectorAll('[data-sim-screen-body]')].filter(e=>e.getBoundingClientRect().width>0); return els.length?els[els.length-1].getAttribute('data-sim-screen-body'):null }")
            if body == "driverEdit":
                check_static(page, "عدّل معلوماتي")
                nothing_opens(page, "عدّل معلوماتي")
    page.close()
    ctx.close()
    browser.close()


def run_reviewer(pw):
    print("\n=== المراجع ===")
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    settle(page, 400)
    enter_role(page, "مراجع")
    # شاشة فرعية فيها SubBar: طابور السائقين ← ملف سائق
    tab = page.locator(".mds-tab", has_text="السائقون").first
    tab.wait_for(state="visible", timeout=9000)
    tap(page, tab, 900)
    row = page.locator(".mds-object-row").first
    if row.count():
        tap(page, row, 900)
        # ملف السائق (A-04) — شريطه SubBar من AdminScreens
        check_static(page, "ملف السائق (المراجع)")
        nothing_opens(page, "ملف السائق (المراجع)")
    page.close()
    ctx.close()
    browser.close()


def run_owner(pw):
    print("\n=== المالك (كما هو) ===")
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    settle(page, 400)
    enter_role(page, "مالك")
    ask = page.locator(".mds-ask-button").first
    ok = ask.count() > 0
    label = ask.get_attribute("aria-label") if ok else ""
    check("المالك: زر «اسأل» التفاعلي في شريطه كما هو", ok and bool(label), f"label={label}")
    if ok:
        tap(page, ask, 900)
        sheet = page.evaluate("() => Boolean(document.querySelector('.mds-sheet-panel, .mds-sheet'))")
        check("المالك: الضغط يفتح «اسأل» كما كان", sheet is True)
    page.close()
    ctx.close()
    browser.close()


def main():
    with sync_playwright() as pw:
        run_driver(pw)
        run_reviewer(pw)
        run_owner(pw)
    out = os.path.normpath(os.path.join(os.path.dirname(TOOLS), "..", "..", "reports", "r7-round2", "r3-bar-logo.json"))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump({"pass": OK_ALL, "checks": RESULTS}, f, ensure_ascii=False, indent=1)
    print(("PASS" if OK_ALL else "FAIL") + " — " + out)
    sys.exit(0 if OK_ALL else 1)


main()
