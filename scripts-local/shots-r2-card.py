#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""لقطات R2 §2 — بطاقة إعلان السوق قبل/بعد: محركان × 360×780 × خط 100/200%.

الاستعمال:
  .venv/bin/python scripts-local/shots-r2-card.py بعد REPO/ds/sim/dist
  .venv/bin/python scripts-local/shots-r2-card.py قبل /tmp/before-wt/ds/sim/dist

«قبل» تُخدم من بناء origin/main (worktree منفصل — بناء 0.17.6 + إصلاح
«·»): صورة 4:3 بحشوة داخلية وعنوان أولاً وسطر مورد·مدينة. «بعد» من بناء
هذه الجولة: صورة 1:1 حتى الحواف وسعر أولاً وثلاثة أسطر.
الناتج: reports/market-j-r4/j-r2card-{mode}-f{100,200}-360{,-webkit}.png
"""
import glob
import os
import sys
import time

from playwright.sync_api import sync_playwright

MODE = sys.argv[1] if len(sys.argv) > 1 else "بعد"
DIST = os.path.abspath(sys.argv[2] if len(sys.argv) > 2 else "ds/sim/dist")
OUT_DIR = "reports/market-j-r4"

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "ds", "sim", "tools"))
import sim_server  # noqa: E402

sim_server.serve(DIST, 5077)
URL = "http://127.0.0.1:5077/micro-ui-design-system/"


def apply_webkit_env():
    installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if not installs:
        return
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    egl_vendor, dri = os.path.join(sysdir, "egl_vendor"), os.path.join(sysdir, "lib", "dri")
    if os.path.isdir(egl_vendor) and os.path.isdir(dri):
        for k, v in {
            "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
            "EGL_PLATFORM": "surfaceless",
            "LIBGL_ALWAYS_SOFTWARE": "1",
            "LIBGL_ALWAYS_INDIRECT": "0",
            "__EGL_VENDOR_LIBRARY_DIRS": egl_vendor,
            "LIBGL_DRIVERS_PATH": dri,
        }.items():
            os.environ.setdefault(k, v)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    for engine in ("chromium", "webkit"):
        if engine == "webkit":
            apply_webkit_env()
        with sync_playwright() as pw:
            browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
            ctx = browser.new_context(
                viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True, locale="ar"
            )
            page = ctx.new_page()
            page.goto(URL, wait_until="networkidle")
            page.evaluate(
                "async () => { try { const r = await navigator.serviceWorker.getRegistrations();"
                " for (const x of r) await x.unregister(); } catch {} }"
            )
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
            time.sleep(0.9)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
            page.wait_for_selector(".mds-context-bar", timeout=8000)
            time.sleep(1.1)
            tab = page.locator('.mds-tab-bar button:has-text("السوق")').first
            tab.scroll_into_view_if_needed(timeout=4000)
            box = tab.bounding_box(timeout=6000)
            page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
            time.sleep(1.6)
            for scale in (100, 200):
                page.locator(".sim-market-grid2").scroll_into_view_if_needed(timeout=6000)
                time.sleep(0.5)
                # ننزل حتى تظهر صورتان صفا كاملاً بإطار الشاشة
                page.evaluate(
                    "() => { const g = document.querySelector('.sim-market-grid2');"
                    " if (g) { const sc = g.closest('.sim-screen__body') || document.scrollingElement;"
                    " sc.scrollTop = sc.scrollTop + 40; } }"
                )
                if scale == 200:
                    page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                    time.sleep(0.6)
                    page.locator(".sim-market-grid2").scroll_into_view_if_needed(timeout=6000)
                    time.sleep(0.5)
                time.sleep(0.7)
                suffix = "" if engine == "chromium" else "-webkit"
                path = f"{OUT_DIR}/j-r2card-{MODE}-f{scale}-360{suffix}.png"
                page.screenshot(path=path)
                print("SHOT", path)
            page.close()
            browser.close()


main()
