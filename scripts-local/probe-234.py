#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-234.py — البند 234 (أمر المالك 28/12، الجزء 1) على بناء المفاتيح
الستة مفتوحة (START_FLOW وMARKET_NEXT وMONEY_NEXT وNOTIFY_ORDERS_NEXT
وPANEL_NEXT وSEARCH_NEXT):

المشهد الأصلي: المالك ← الطلبات ← «اعرض كقائمة» ← «اعرض كتقويم» ← رجوع
الهاتف: يجب أن يعود إلى القائمة (لا يخرج من التطبيق).

مشاهد إضافية لتثبيت الإصلاح (السبب الجذري: التغطية — شريط الأدوات تحت
عنوان الأجندة اللاصق في بناء البحث قبل 106adaf3f):
  B: القائمة ممرّرة للأسفل ثم «اعرض كتقويم» — الزر ما زال مكشوفاً
     ويُلمس فعلاً (elementFromPoint).
  C: عرض محفوظ «قائمة» عند الدخول (localStorage) ← «اعرض كتقويم» ←
     رجوع ← قائمة.
  D: فتح البحث ثم إلغاؤه ثم المبدّل — التمرير لم يقفز والتبديل يعمل.

Usage: uv run python /home/z/my-project/scripts/probe-234.py [--engine chromium|webkit|both]
"""
import argparse
import glob
import json
import os
import sys
import time

REPO = "/home/z/my-project/work/micro-ui"
sys.path.insert(0, os.path.join(REPO, "ds/sim/tools"))
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(REPO, "ds/sim/dist")
PORT = 5094
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"

FINISH = (
    "() => document.querySelectorAll('.sim-screen-layer')"
    ".forEach((l) => l.getAnimations({subtree:true}).forEach((a) => {"
    " try { if (a.effect && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); }"
    " catch (e) {} }))"
)

RESULTS = []


def check(name, ok, detail=""):
    RESULTS.append({"name": name, "ok": bool(ok), "detail": detail})
    print(f"  [{'OK ' if ok else 'FAIL'}] {name}: {detail}")


def settle(page, ms=650):
    time.sleep(ms / 1000)
    page.evaluate(FINISH)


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


def tap(page, role=None, name=None, selector=None, index=0):
    loc = page.get_by_role(role, name=name) if role else page.locator(selector)
    loc.nth(index).wait_for(state="visible", timeout=9000)
    loc.nth(index).scroll_into_view_if_needed()
    settle(page, 150)
    box = loc.nth(index).bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)


def tap_tour(page, selector=None, role=None, name=None, wait_ms=650):
    """لمسة حقيقية — لا تفشل إن غاب الهدف."""
    loc = page.get_by_role(role, name=name) if role else page.locator(selector)
    try:
        loc.first.wait_for(state="visible", timeout=3500)
        loc.first.scroll_into_view_if_needed()
        settle(page, 150)
        box = loc.first.bounding_box()
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        settle(page, wait_ms)
        return True
    except Exception:
        return False


def covering_at(page, selector):
    """من يستقبل اللمس في مركز العنصر؟ (عنصر آخر يغطيه إن لم يكن هو/أبناؤه)"""
    box = page.locator(selector).first.bounding_box()
    if not box:
        return "none"
    return page.evaluate(
        """([x, y]) => {
          const el = document.elementFromPoint(x, y);
          if (!el) return 'none';
          const btn = document.querySelector(arguments_noop);
          return el.outerHTML.slice(0, 90);
        }""".replace("arguments_noop", "''"),
        [box["x"] + box["width"] / 2, box["y"] + box["height"] / 2],
    )


def covered(page, selector):
    """هل العنصر نفسه (أو أحد أبنائه) يستقبل النقطة المركزية؟"""
    box = page.locator(selector).first.bounding_box()
    if not box:
        return None
    return page.evaluate(
        """([sel, x, y]) => {
          const target = document.querySelector(sel);
          const el = document.elementFromPoint(x, y);
          return { hit: !!el && (el === target || target.contains(el)) };
        }""",
        [selector, box["x"] + box["width"] / 2, box["y"] + box["height"] / 2],
    )


def enter_owner(page, saved_view=None):
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    if saved_view:
        page.evaluate(f"() => window.localStorage.setItem('micro-sim:orders-view', '{saved_view}')")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
    page.evaluate(
        "() => { if (!window.__ghostSup) { window.__ghostSup = (e) =>"
        " { e.preventDefault(); e.stopPropagation(); };"
        " document.addEventListener('click', window.__ghostSup, true); } }"
    )
    tap(page, role="button", name="Zman Greens")
    settle(page, 800)
    page.evaluate(
        "() => { if (window.__ghostSup) {"
        " document.removeEventListener('click', window.__ghostSup, true);"
        " delete window.__ghostSup; } }"
    )


def orders_view(page):
    return page.evaluate("document.querySelector('[data-sim-orders-view]')?.getAttribute('data-sim-orders-view')")


def hist_state(page):
    return page.evaluate("JSON.stringify(history.state)")


def screen_of(page):
    return page.evaluate("document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')")


def body_still_app(page):
    return page.evaluate(
        "() => !!document.querySelector('[data-sim-screen], [data-sim-role-screen], .sim-screen')"
    )


def run_engine(pw, engine):
    print(f"\n=== {engine} ===")
    browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()

    # ── A: المشهد الأصلي (البند 234) ──
    print("── A: المشهد الأصلي")
    enter_owner(page)
    tap(page, role="tab", name="الطلبات")
    page.wait_for_selector("[data-sim-orders-view]", timeout=9000)
    settle(page)
    check("A: دخول الطلبات (الافتراضي تقويم)", orders_view(page) == "calendar", f"view={orders_view(page)}")
    hit = covered(page, 'button[aria-label="اعرض كقائمة"]')
    check("A: زر «اعرض كقائمة» مكشوف اللمس", bool(hit and hit["hit"]), f"hit={hit}")
    tap(page, role="button", name="اعرض كقائمة")
    settle(page)
    check("A: «اعرض كقائمة» بدّل العرض", orders_view(page) == "list", f"view={orders_view(page)}")
    hit = covered(page, 'button[aria-label="اعرض كتقويم"]')
    check("A: زر «اعرض كتقويم» مكشوف اللمس (في القائمة)", bool(hit and hit["hit"]), f"hit={hit}")
    tap(page, role="button", name="اعرض كتقويم")
    settle(page)
    check("A: «اعرض كتقويم» بدّل العرض", orders_view(page) == "calendar", f"view={orders_view(page)}")
    check("A: التقويم دفع مدخل simOrdersView", "simOrdersView" in hist_state(page), f"state={hist_state(page)}")
    page.evaluate("() => history.back()")
    settle(page)
    alive = body_still_app(page)
    check("A: رجوع الهاتف يبقى في التطبيق", alive, f"alive={alive}")
    if alive:
        check("A: رجوع الهاتف يعود إلى القائمة", orders_view(page) == "list",
              f"view={orders_view(page)} · state={hist_state(page)}")

    # ── B: القائمة ممرّرة ثم التبديل (انحدار التغطية بالعنوان اللاصق) ──
    # بعد A: view=list (الرجوع أعادها) — التمرير مباشرة ثم «اعرض كتقويم».
    print("── B: القائمة ممرّرة ثم التبديل")
    check("B: الوضع الحالي قائمة", orders_view(page) == "list", f"view={orders_view(page)}")
    scrolled = page.evaluate(
        """() => {
          // في بناء البحث: صفحة PageSearch هي حاوية التمرير (الأجندة
          // الداخلية تتسع فيتخطف التمرير الخارجي) — مرّر أيهما يتحرك.
          const cands = ['.mds-page-search-page', '.mds-agenda-list-scroll'];
          for (const sel of cands) {
            const el = document.querySelector(sel);
            if (!el) continue;
            el.scrollTop = 420;
            if (el.scrollTop > 0) return { sel, y: el.scrollTop };
            el.scrollTop = 0;
          }
          window.scrollTo(0, 420);
          return { sel: 'window', y: window.scrollY };
        }"""
    )
    settle(page, 300)
    hit = covered(page, 'button[aria-label="اعرض كتقويم"]')
    check("B: زر «اعرض كتقويم» مكشوف بعد تمرير 420", bool(hit and hit["hit"]),
          f"scrolled={scrolled} · hit={hit}")
    ok = tap_tour(page, selector='button[aria-label="اعرض كتقويم"]')
    settle(page)
    check("B: التبديل يعمل بعد التمرير", orders_view(page) == "calendar",
          f"tapped={ok} · view={orders_view(page)}")
    check("B: المدخل مدفوع بعد التمرير", "simOrdersView" in hist_state(page), f"state={hist_state(page)}")
    page.evaluate("() => history.back()")
    settle(page)
    check("B: رجوع الهاتف يعود إلى القائمة (بعد التمرير)",
          body_still_app(page) and orders_view(page) == "list",
          f"view={orders_view(page)} · alive={body_still_app(page)}")

    # ── C: عرض محفوظ «قائمة» عند الدخول ──
    print("── C: عرض محفوظ «قائمة»")
    enter_owner(page, saved_view="list")
    tap(page, role="tab", name="الطلبات")
    page.wait_for_selector("[data-sim-orders-view]", timeout=9000)
    settle(page)
    check("C: الدخول بعرض قائمة محفوظ", orders_view(page) == "list", f"view={orders_view(page)} · state={hist_state(page)}")
    tap(page, role="button", name="اعرض كتقويم")
    settle(page)
    check("C: «اعرض كتقويم» من قائمة محفوظة", orders_view(page) == "calendar", f"view={orders_view(page)}")
    check("C: المدخل مدفوع", "simOrdersView" in hist_state(page), f"state={hist_state(page)}")
    page.evaluate("() => history.back()")
    settle(page)
    check("C: رجوع الهاتف يعود إلى القائمة المحفوظة",
          body_still_app(page) and orders_view(page) == "list",
          f"view={orders_view(page)}")

    # ── D: فتح البحث وإلغاؤه ثم المبدّل ──
    print("── D: البحث ثم المبدّل")
    y_before = page.evaluate("() => document.querySelector('.mds-page-search-page')?.scrollTop ?? window.scrollY")
    tap(page, role="button", name="الطلبات. اضغط للبحث في الطلبات")
    settle(page, 500)
    typed = page.evaluate("() => { const i = document.querySelector('.mds-page-search-input');"
                           " i.focus(); return document.activeElement === i; }")
    check("D: البحث فتح والحقل مركز", typed, f"focused={typed}")
    tap(page, role="button", name="إلغاء")
    settle(page, 600)
    y_after = page.evaluate("() => document.querySelector('.mds-page-search-page')?.scrollTop ?? window.scrollY")
    check("D: الإغلاق لم يقفز بموضع الصفحة", abs(y_after - y_before) <= 2, f"y {y_before}→{y_after}")
    # الوضع بعد C: قائمة — فالمبدّل المتاح «اعرض كتقويم».
    tap(page, role="button", name="اعرض كتقويم")
    settle(page)
    check("D: المبدّل يعمل بعد البحث", orders_view(page) == "calendar", f"view={orders_view(page)}")
    check("D: التبديل بعد البحث يدفع المدخل", "simOrdersView" in hist_state(page), f"state={hist_state(page)}")
    page.evaluate("() => history.back()")
    settle(page)
    check("D: الرجوع الأخير يعود إلى القائمة",
          body_still_app(page) and orders_view(page) == "list", f"view={orders_view(page)}")

    browser.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", default="both", choices=["chromium", "webkit", "both"])
    args = ap.parse_args()
    apply_webkit_env()
    sim_server.serve(DIST, PORT)
    engines = ["chromium", "webkit"] if args.engine == "both" else [args.engine]
    with sync_playwright() as pw:
        for e in engines:
            run_engine(pw, e)
    failed = sum(1 for r in RESULTS if not r["ok"])
    print(f"\nprobe-234: {len(RESULTS) - failed}/{len(RESULTS)} ناجح، {failed} فشل")
    out = os.path.join(REPO, "reports/probe-234.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(RESULTS, f, ensure_ascii=False, indent=1)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
