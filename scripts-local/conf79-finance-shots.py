#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""لقطات «المالية» عند المالك — قبل/بعد القرار 79 (القسم 1، MICRO-POLISH-R2).

لكل محرك × خط (100/200%) على 360×780: الدخول لورشة الياسمين ثم تبويب
المالية، تحقق h1 ظاهر وfont-size (16/32) قبل اللقطة، ثم md5 للملف.
phase = before|after (قبل من منفذ 5078 على نسخة main قبل التغيير، بعد من 5077).
"""
import glob
import hashlib
import os
import sys

from playwright.sync_api import sync_playwright

PHASE = sys.argv[1] if len(sys.argv) > 1 else "after"
PORT = sys.argv[2] if len(sys.argv) > 2 else ("5078" if PHASE == "before" else "5077")
BASE = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"
OUTDIR = "reports/review-phone"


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


def snap(engine, scale):
    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        b = bt.launch()
        ctx = b.new_context(
            viewport={"width": 360, "height": 780},
            has_touch=True,
            is_mobile=True,
            locale="ar",
            service_workers="block",
        )
        p = ctx.new_page()
        p.goto(BASE, wait_until="networkidle")
        p.evaluate(
            "async () => { try { const r = await navigator.serviceWorker.getRegistrations();"
            " for (const x of r) await x.unregister(); const k = await caches.keys();"
            " for (const c of k) await caches.delete(c); } catch {} }"
        )
        p.reload(wait_until="networkidle")
        p.evaluate(f"() => {{ document.documentElement.style.fontSize = '{scale * 100}%'; }}")
        p.wait_for_timeout(250)
        p.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
        p.wait_for_timeout(1100)
        p.locator('.mds-tab-bar button:has-text("المالية")').first.tap()
        p.wait_for_timeout(1400)
        fs = p.evaluate("() => parseFloat(getComputedStyle(document.documentElement).fontSize)")
        h1 = p.evaluate(
            "() => !!document.querySelector('h1') && document.querySelector('h1').offsetHeight > 0"
        )
        assert abs(fs - 16 * scale) < 1.5, f"font-size {fs} != {16 * scale}"
        assert h1, "h1 غائب"
        # لقطة أعلى الشاشة (البطل والشبكة) ثم الشبكة نفسها عند التمرير إليها
        out1 = f"{OUTDIR}/conf79-finance-{PHASE}-{engine}-360-f{scale}-top.png"
        p.screenshot(path=out1)
        p.evaluate(
            "() => { const el = document.getElementById('finance-funds');"
            " if (el) el.scrollIntoView({block: 'start'}); }"
        )
        p.wait_for_timeout(700)
        out2 = f"{OUTDIR}/conf79-finance-{PHASE}-{engine}-360-f{scale}-funds.png"
        p.screenshot(path=out2)
        b.close()
        for out in (out1, out2):
            with open(out, "rb") as fh:
                md5 = hashlib.md5(fh.read()).hexdigest()
            print(f"{out} md5={md5}")


for engine in ("chromium", "webkit"):
    if engine == "webkit":
        apply_webkit_env()
    for scale in (1, 2):
        snap(engine, scale)
print("OK")
