#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe_228_entry — البند 228 (نمط #34): درع نافذة الدخول
(useGhostClickShield مسلّح لأول تركيب للمضيف في screenPresence) يبتلع
النقرة المصنّعة للّمسة الداخلة، بلا أي كبت في الأداة (كبت
_suppress_ghost_click أُزيل من back_walk.py).

المشهد المقيس (DIAGNOSIS 228): لمس صف الدور بtouchend سليم يدخل
التطبيق، ثم النقرة المصنّعة التي يرسلها المتصفح بعد اللمسة تسقط على
بلاطة في الشاشة الأولى فتفتحها (ويبكِت مقيساً: الزائر يهبط في صفحة
قسم لا الرئيسية). بعد التسليح يجب أن يهبط الدخول في الشاشة الأولى
سليماً: لا شاشة فرعية مفتوحة ولا ورقة ولا مدخل شبح في سلسلة التاريخ.

الجولات (لكل محرك: chromium وwebkit — بلا كبت في أي منها):
  1. المالك من شاشة الأدوار (لمس Zman Greens): يهبط في «اليوم»
     (شاشته الأولى) بلا قسم مفتوح ولا ورقة.
  2. الزائر من شاشة الأدوار (لمس «بلا حساب»): يهبط في رئيسية سوقه —
     marketNext-home في بناء القياس (المفاتيح مفتوحة)، أو market في
     بناء main — لا قسم ولا تفاصيل إعلان مفتوحة (مشهد العيب نفسه).
  3. J07 (رحلة الدخول، خلف START_FLOW_READY في بناء القياس وحده):
     شريطها السفلي بusePress (بطاقات الأدوار): لمس «الطلبات» يدخل
     المحاكاة في «الطلبات» سليمة بلا ورقة مفتوحة. (بطاقات J07 الأربع
     بclick السهم عادي — دخولها بلا لمسة مصنّعة أصلاً.)
  4. المس الحقيقي بعد الدخول يمر: لمسة ثانية حقيقية بعد الدخول
     تعمل عملها (تبويب «السوق») — الدرع لا يمس المس الحقيقي.

Usage: uv run python probe_228_entry.py [--dist PATH] [--engine chromium|webkit|both]
"""
import argparse
import glob
import json
import os
import sys
import time

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
PORT = 5096
sim_server.serve(DIST, PORT)
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"

FINISH = (
    "() => document.querySelectorAll('.sim-screen-layer')"
    ".forEach((l) => l.getAnimations({subtree:true}).forEach((a) => {"
    " try { if (a.effect && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); }"
    " catch (e) {} }))"
)

RESULTS = []
OK_ALL = True


def check(name, happened, ok, detail=""):
    global OK_ALL
    RESULTS.append({"الخطوة": name, "ماذا حدث": happened, "النتيجة": bool(ok)})
    OK_ALL = OK_ALL and bool(ok)
    print(f"  [{'OK ' if ok else 'FAIL'}] {name}: {happened}" + (f" — {detail}" if detail else ""))


def settle(page, ms=650):
    time.sleep(ms / 1000)
    page.evaluate(FINISH)


def tap_role(page, name):
    """لمس حقيقي بإحداثيات على صف الدور — بلا أي كبت (البند 228 مُغلق)."""
    loc = page.get_by_role("button", name=name)
    loc.wait_for(state="visible", timeout=12000)
    box = loc.bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)


def app_state(page):
    return page.evaluate(
        "() => ({"
        " screen: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen'),"
        " body: document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body'),"
        " sheet: !!document.querySelector('.mds-sheet-panel'),"
        " hist: JSON.stringify(history.state) })"
    )


def entry_clean(page, name, expect_screen, expect_body=None):
    """دخول ثم فحص: الشاشة الأولى سليمة — لا فرعية ولا ورقة."""
    settle(page, 900)
    st = app_state(page)
    ok = st["screen"] == expect_screen and not st["sheet"]
    if expect_body:
        ok = ok and (st["body"] == expect_body)
    check(name, f"screen={st['screen']} · body={st['body']} · sheet={st['sheet']}", ok,
          "النقرة المصنّعة كانت تفتح بلاطة قسم هنا")
    return st


def run_engine(pw, engine, has_start_flow):
    print(f"\n=== {engine} ===")
    browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()

    # ── 1. المالك من شاشة الأدوار ──
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
    tap_role(page, "Zman Greens")
    entry_clean(page, "المالك: دخول من الأدوار ← اليوم سليمة", "today")

    # ── 4. المس الحقيقي بعد الدخول يمر (لا يمس الدرعُ الحقيقي) ──
    tap = page.get_by_role("tab", name="السوق")
    tap.wait_for(state="visible", timeout=9000)
    settle(page, 150)
    box = tap.bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    settle(page, 900)
    st = app_state(page)
    check("المالك: لمسة حقيقية بعد الدخول تعمل (السوق)", f"screen={st['screen']}",
          st["screen"] in ("market", "marketNext-home"), "الدرع لا يمس المس الحقيقي")

    # ── 2. الزائر من شاشة الأدوار (مشهد العيب المقيس) ──
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
    tap_role(page, "بلا حساب")
    settle(page, 900)
    st = app_state(page)
    # رئيسية سوق الزائر سليمة: الشاشة سوقه وبلا أي قسم/نتائج/فلاتر
    # مفتوحة (عيب البند 228: بلاطة قسم كانت تُفتح) ولا ورقة.
    deep = ("section" in (st["body"] or "")) or ("listing" in (st["body"] or "")) or ("results" in (st["body"] or "")) or ("filters" in (st["body"] or ""))
    ok = not st["sheet"] and not deep and st["screen"] in ("market", "guestMarket")
    check("الزائر: دخول من الأدوار ← رئيسية سوقه", f"screen={st['screen']} · body={st['body']} · sheet={st['sheet']}",
          ok, "النقرة المصنّعة كانت تفتح بلاطة قسم/بطاقة عرض هنا")

    # ── 3. J07 (شريطها السفلي usePress — بناء القياس وحده) ──
    if has_start_flow:
        page.goto(URL + "?start=firstOpen", wait_until="networkidle")
        try:
            page.wait_for_selector('[data-start-screen="firstOpen"]', timeout=8000)
        except Exception:
            check("J07: الرحلة غير موجودة في هذا البناء", "بلا START_FLOW_READY", True, "تُقاس في بناء المفاتيح")
        else:
            settle(page, 800)
            tab = page.get_by_role("tab", name="الطلبات")
            tab.wait_for(state="visible", timeout=9000)
            settle(page, 150)
            box = tab.bounding_box()
            page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
            settle(page, 900)
            st = app_state(page)
            check("J07: لمس «الطلبات» في الشريط السفلي ← الطلبات سليمة",
                  f"screen={st['screen']} · sheet={st['sheet']}",
                  st["screen"] == "orders" and not st["sheet"],
                  "usePress يفجّر عند touchend فتتبعه نقرة مصنّعة — الدرع يبتلعها")
    browser.close()


def apply_webkit_env():
    installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if not installs:
        return False
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    egl_vendor, dri = os.path.join(sysdir, "egl_vendor"), os.path.join(sysdir, "lib", "dri")
    if not (os.path.isdir(egl_vendor) and os.path.isdir(dri)):
        return False
    for k, v in {
        "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
        "EGL_PLATFORM": "surfaceless",
        "LIBGL_ALWAYS_SOFTWARE": "1",
        "LIBGL_ALWAYS_INDIRECT": "0",
        "__EGL_VENDOR_LIBRARY_DIRS": egl_vendor,
        "LIBGL_DRIVERS_PATH": dri,
    }.items():
        os.environ.setdefault(k, v)
    return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist", default=DIST)
    ap.add_argument("--engine", default="both")
    args = ap.parse_args()
    if args.dist != DIST:
        # بناء بديل (بناء main بالمفاتيح مطفأة مثلاً) — يُخدم على المنفذ نفسه
        sim_server.serve(args.dist, PORT)
    engines = ["chromium", "webkit"] if args.engine == "both" else [args.engine]
    if "webkit" in engines and not apply_webkit_env():
        print("webkit env غير متاح")
        engines = [e for e in engines if e != "webkit"]
    with sync_playwright() as pw:
        for engine in engines:
            run_engine(pw, engine, has_start_flow=True)
    out = os.path.join(os.path.dirname(TOOLS), "..", "..", "..", "reports", "ds-a228")
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, "probe-228-entry.json"), "w", encoding="utf-8") as f:
        json.dump(RESULTS, f, ensure_ascii=False, indent=1)
    print("\n" + ("PASS كله" if OK_ALL else "FAIL موجود"))
    sys.exit(0 if OK_ALL else 1)


if __name__ == "__main__":
    main()
