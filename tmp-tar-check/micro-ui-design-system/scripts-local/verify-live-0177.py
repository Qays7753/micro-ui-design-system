#!/usr/bin/env python3
"""verify-live-0177.py — التحقق الحي للنسخة 0.17.7 على الرابط المنشور
(gh-pages) على المحركين: (1) رقم النسخة ظاهر في شارة الإصدار،
(2) رحلة الحجز تمر من الطلب حتى الخطوة 3: الطلبات ← قائمة ← طلب رنا
«فستان خطوبة» (1192) ← «احجز توصيلاً» ← ورقة «من يوصّل الطلب؟» فوق ورقة
«طلب 1192» ← اختيار سائد الحوراني ← النموذج «الخطوة 1 من 3» ← كتابة
الهاتف ← «التالي» ← «الخطوة 2 من 3» ← «التالي» ← «الخطوة 3 من 3».
"""
import glob
import json
import os
import sys
import time

from playwright.sync_api import sync_playwright

URL = os.environ.get("LIVE_URL", "https://qays7753.github.io/micro-ui-design-system/")
VIEW = {"width": 390, "height": 844}
EXPECT_VERSION = "0.17.7"


def apply_webkit_env():
    installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if not installs:
        return False
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    egl = os.path.join(sysdir, "egl_vendor")
    dri = os.path.join(sysdir, "lib", "dri")
    if not (os.path.isdir(egl) and os.path.isdir(dri)):
        return False
    for k, v in {
        "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
        "EGL_PLATFORM": "surfaceless",
        "LIBGL_ALWAYS_SOFTWARE": "1",
        "LIBGL_ALWAYS_INDIRECT": "0",
        "__EGL_VENDOR_LIBRARY_DIRS": egl,
        "LIBGL_DRIVERS_PATH": dri,
    }.items():
        os.environ.setdefault(k, v)
    return True


def run(engine):
    with sync_playwright() as p:
        browser = p.webkit.launch() if engine == "webkit" else p.chromium.launch()
        ctx = browser.new_context(viewport=VIEW, has_touch=True, is_mobile=True, service_workers="block")
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(URL, wait_until="networkidle", timeout=45000)
        page.wait_for_selector("[data-sim-role-screen]", timeout=20000)

        # (1) رقم النسخة ظاهر
        badge = page.locator("[data-sim-version]").first
        version_text = badge.get_attribute("data-sim-version") or ""
        version_ok = EXPECT_VERSION in version_text
        badge_visible = badge.is_visible()
        print(f"[{engine}] version-badge: «{version_text}» ok={version_ok} visible={badge_visible}")

        # (2) رحلة الحجز من الطلب حتى الخطوة 3
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=15000)
        time.sleep(2.5)

        def tap(sel, label, timeout=8000):
            time.sleep(0.5)
            el = page.locator(f".sim-screen-layer:not(.sim-screen-layer--leaving) {sel}").first
            if el.count() == 0:
                el = page.locator(sel).first
            el.scroll_into_view_if_needed(timeout=timeout)
            el.tap(timeout=timeout)
            print(f"[{engine}] tap: {label}")

        tap('.mds-tab-bar button:has-text("الطلبات")', "تبويب الطلبات")
        time.sleep(1.0)
        if page.evaluate("(() => !document.querySelector('.mds-month-grid'))()"):
            pass
        else:
            tap('button[aria-label="اعرض كقائمة"]', "اعرض كقائمة")
            time.sleep(0.8)
        tap('.mds-agenda-list .mds-object-row:has-text("فستان خطوبة") >> nth=0', "طلب رنا 1192")
        time.sleep(0.9)
        stack_after_order = page.evaluate(
            "() => [...document.querySelectorAll('.mds-sheet')].map((s) => (s.querySelector('h2')||{}).textContent)"
        )
        tap('.mds-action-bar button:has-text("احجز توصيلاً")', "«احجز توصيلاً»")
        time.sleep(0.9)
        stack_after_pick = page.evaluate(
            "() => [...document.querySelectorAll('.mds-sheet')].map((s) => (s.querySelector('h2')||{}).textContent)"
        )
        pick_ok = page.evaluate(
            "() => document.body.innerText.includes('من يوصّل الطلب؟') && document.body.innerText.includes('المفضلون')"
        )
        print(f"[{engine}] sheets over order: {stack_after_order} → after احجز توصيلاً: {stack_after_pick} pick_ok={pick_ok}")
        tap('.mds-object-row:has-text("سائد الحوراني")', "اختيار سائد الحوراني")
        time.sleep(1.2)

        step1 = page.evaluate(
            "() => ({ body: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen'), s1: document.body.innerText.includes('الخطوة 1 من 3'), banner: document.body.innerText.includes('من الطلب 1192'), sheets: document.querySelectorAll('.mds-sheet').length })"
        )
        print(f"[{engine}] after pick: {json.dumps(step1, ensure_ascii=False)}")
        # الحقل قرب الشريط الثابت: fill بلا نقرة (كما تفعل أداة touch) —
        # النقرة على الحقل تصطدم بشريط الإجراءات فوقه.
        page.fill('input[aria-label="هاتف المستلم"]', "0795550011")
        print(f"[{engine}] fill: هاتف المستلم")
        tap('.mds-action-bar button:has-text("التالي")', "«التالي» (1→2)")
        time.sleep(1.0)
        step2 = page.evaluate(
            "() => ({ body: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen'), s2: document.body.innerText.includes('الخطوة 2 من 3'), chips: document.body.innerText.includes('غداً') && document.body.innerText.includes('29/11') })"
        )
        print(f"[{engine}] step2: {json.dumps(step2, ensure_ascii=False)}")
        # وقت الوصول بلا افتراضي (كما في رحلة touch): اختر فترة ثم التالي.
        tap('.mds-filter-chips button:has-text("أي وقت في اليوم")', "فترة «أي وقت في اليوم»")
        time.sleep(0.5)
        tap('.mds-action-bar button:has-text("التالي")', "«التالي» (2→3)")
        time.sleep(1.0)
        step3 = page.evaluate(
            "() => ({ body: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen'), s3: document.body.innerText.includes('الخطوة 3 من 3'), load: document.body.innerText.includes('الحمولة') })"
        )
        print(f"[{engine}] step3: {json.dumps(step3, ensure_ascii=False)}")

        ok = (
            version_ok
            and badge_visible
            and step1.get("body") == "bookingForm"
            and step1.get("s1")
            and step1.get("banner")
            and step1.get("sheets") == 0
            and step2.get("s2")
            and step3.get("s3")
        )
        print(f"[{engine}] RESULT: {'PASS' if ok else 'FAIL'} | page-errors: {len(errors)}")
        if errors:
            print(f"[{engine}] errors: {errors[:5]}")
        browser.close()
        return ok and not errors


if __name__ == "__main__":
    results = {}
    for engine in (sys.argv[1:] or ["chromium", "webkit"]):
        if engine == "webkit":
            apply_webkit_env()
        results[engine] = run(engine)
    print("SUMMARY:", json.dumps(results))
    sys.exit(0 if all(results.values()) else 1)
