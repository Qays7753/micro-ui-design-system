#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe_233_tabback — البند 233 (أمر المنسق 28/12 الجزء 3): تبويب
«السوق» يعيد المالك إلى «المحفوظة» — المطلوب أن يرجع رجوع الهاتف إلى
رئيسية السوق أولاً لا أن يخرج من التطبيق.

العقد المقيس (نمط probe_dest الذي رصد به الثالث العيب):
  المالك: رئيسية السوق ← «المحفوظة» (forward) ← تبويب خارج (مشروعي
  الآن) ← تبويب السوق ← رجوع الهاتف: رئيسية السوق ثم الجذر.

يبني على ds/sim/dist بـVITE_MARKET_NEXT=1 محلياً (المفتاح false على
main — البناء القياسي لا يُنشر).
Usage: uv run python ds/sim/tools/probe_233_tabback.py [chromium|webkit]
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
PORT = 5098
sim_server.serve(DIST, PORT)
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"

RESULTS = []
OK_ALL = True


def check(title, ok, note=""):
    global OK_ALL
    RESULTS.append({"title": title, "ok": bool(ok), "note": note})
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


def tap(page, role=None, name=None, selector=None, exact=False):
    loc = page.get_by_role(role, name=name, exact=exact) if role else page.locator(selector)
    loc.first.wait_for(state="visible", timeout=9000)
    loc.first.scroll_into_view_if_needed()
    settle(page, 150)
    box = loc.first.bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    settle(page, 700)


def has(page, name):
    """شاشة حاضرة: علامة data-sim-screen-body باسمها (الجولة سوق 2.0
    تركب داخل حاوية الشاشة فلا يكفي أول عنصر — الفحص بالاسم)."""
    return page.locator(f'[data-sim-screen-body="{name}"]').count() > 0


def hist_state(page):
    st = page.evaluate("() => JSON.stringify(window.history.state)")
    return json.loads(st) if st and st != "null" else None


def run_engine(pw, engine):
    print(f"\n=== {engine} ===")
    browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
    settle(page, 800)
    # البند 228: بلا أي كبت — درع نافذة الدخول يبتلع النقرة المصنّعة
    tap(page, role="button", name="Zman Greens")
    settle(page, 900)

    # 1) تبويب السوق: رئيسية السوق 2.0
    tap(page, role="tab", name="السوق")
    page.wait_for_selector('[data-sim-screen-body="marketNext-home"]', timeout=12000)
    settle(page, 600)
    check(f"{engine}: دخول رئيسية السوق", has(page, "marketNext-home"))
    check(f"{engine}: الجذر بلا مدخل فوقه", hist_state(page) is None, f"state={hist_state(page)}")

    # 2) «المحفوظة» من الرئيسية (forward — نمط المالك)
    tap(page, role="button", name="المحفوظة")
    page.wait_for_selector('[data-sim-screen-body="savedListings"]', timeout=12000)
    settle(page, 600)
    check(f"{engine}: دخول المحفوظة من الرئيسية", has(page, "savedListings"))
    check(f"{engine}: مدخل المحفظة مدفوع (simScreen=market)", (hist_state(page) or {}).get("simScreen") == "market",
          f"state={hist_state(page)}")

    # 3) مغادرة بالتبويب إلى «مشروعي الآن»
    tap(page, role="tab", name="مشروعي الآن")
    page.wait_for_selector('[data-sim-screen-body="today"]', timeout=12000)
    settle(page, 600)
    check(f"{engine}: مغادرة بالتبويب نظيفة (بلا مدخل عالق)", hist_state(page) is None, f"state={hist_state(page)}")

    # 4) العودة بتبويب السوق: المحفظة كما تُركت — وبمدخل هذه المرة (233)
    tap(page, role="tab", name="السوق")
    page.wait_for_selector('[data-sim-screen-body="savedListings"]', timeout=12000)
    settle(page, 600)
    check(f"{engine}: عودة التبويب إلى المحفظة (آخر شاشة سوق)", has(page, "savedListings"))
    st = hist_state(page) or {}
    check(f"{engine}: البند 233 — مدخل الشاشة مدفوع فوق الجذر (simScreen=market)",
          st.get("simScreen") == "market", f"state={st}")

    # 5) رجوع الهاتف الأول: رئيسية السوق أولاً — لا خروج من التطبيق
    page.go_back()
    settle(page, 900)
    page.wait_for_selector('[data-sim-screen-body="marketNext-home"]', timeout=12000)
    check(f"{engine}: الرجوع الأول يعيد إلى رئيسية السوق (لا المحفظة ولا خروج)", has(page, "marketNext-home") and not has(page, "savedListings"))
    check(f"{engine}: الجذر بلا مدخلات فانتوم فوقه", hist_state(page) is None, f"state={hist_state(page)}")

    # 6) الرجوع الثاني: من جذر التبويب — نقطة الخروج الصحيحة (لا شاشة
    #    تُغلق فوق الجذر؛ التاريخ لا يعود شيئاً فالتطبيق على جذره)
    # الرجوع الثاني: من جذر التبويب — نقطة الخروج الصحيحة للتطبيق (لا
    # شاشة تُغلق فوق الجذر؛ التاريخ لا يجد شيئاً قبله فيترك الصفحة).
    page.go_back()
    settle(page, 900)
    check(f"{engine}: الرجوع الثاني من الجذر يخرج من التطبيق (نقطة الخروج الصحيحة)",
          not has(page, "savedListings") and not has(page, "marketNext-section"),
          f"stillInApp={has(page, 'marketNext-home')}")
    ctx.close()
    browser.close()


def main():
    engines = [a for a in sys.argv[1:] if not a.startswith("--")] or ["chromium"]
    import glob
    if "webkit" in engines:
        installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
        if not installs:
            print("webkit env غير متاح")
            engines = [e for e in engines if e != "webkit"]
            if not engines:
                sys.exit(2)
        sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
        for k, v in {
            "EGL_PLATFORM": "surfaceless",
            "LIBGL_ALWAYS_SOFTWARE": "1",
            "LIBGL_ALWAYS_INDIRECT": "0",
            "__EGL_VENDOR_LIBRARY_DIRS": os.path.join(sysdir, "egl_vendor"),
            "LIBGL_DRIVERS_PATH": os.path.join(sysdir, "lib", "dri"),
        }.items():
            os.environ.setdefault(k, v)
    with sync_playwright() as pw:
        for engine in engines:
            run_engine(pw, engine)
    out = os.path.join(TOOLS, "..", "..", "..", "reports")
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, "probe-233-tabback.json"), "w", encoding="utf-8") as f:
        json.dump(RESULTS, f, ensure_ascii=False, indent=1)
    print("\n" + ("PASS كله" if OK_ALL else "FAIL موجود"))
    sys.exit(0 if OK_ALL else 1)


if __name__ == "__main__":
    main()
