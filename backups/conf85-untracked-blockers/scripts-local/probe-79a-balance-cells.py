#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار «مشروعي الآن» (ج.1 «رصيدك») بعد القرار 79 — ف3 وصحة الخليتين.

(أ) الخليتان صحيحتان: «في الصناديق» = الإجمالي الحي (595.500 د = 271.250
    + 327.250 − 3.000) و«لك وعليك» = مستحقاتك المفتوحة (82.500 د)،
    بالشكل الموحد ثلاث خانات (79ز).
(ب) ف3: لا مبلغ يظهر مرتين في الشاشة نفسها — كل نص مبلغ في الشاشة
    (نمط الرقم العشري الموحد) يظهر مرة واحدة (استثناء قوائم البيانات
    لا ينطبق: لا قائمة مبالغ في هذه الشاشة فوق بعضها).
(ج) أرقام القلوب حية: البطل مبيعات اليوم، وخلايا رصيدك من المحددات
    نفسها التي تقرأها المالية.

الناتج: reports/review-phone/probe-79a-balance-cells.json
"""
import glob
import json
import os
import re
import sys
import time

from playwright.sync_api import sync_playwright

URL = "http://127.0.0.1:5077/micro-ui-design-system/"
OUT = "reports/review-phone/probe-79a-balance-cells.json"

READ = r"""(() => {
  const body = document.querySelector('[data-sim-screen-body="today"]');
  if (!body) return null;
  const cells = [...body.querySelectorAll('.sim-p3-cells .mds-metric')].map((c) => c.textContent ?? '');
  const moneyTexts = [...body.querySelectorAll('.mds-money')]
    .map((m) => (m.textContent ?? '').replace(/\s+/g, ' ').trim());
  const hero = body.querySelector('.mds-hero-surface');
  const heroValue = hero ? (hero.textContent ?? '') : '';
  return { cells, moneyTexts, heroHasSales: heroValue.includes('مبيعات'), bodyText: body.textContent ?? '' };
})()"""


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


def run(engine):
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
        page.wait_for_selector('[data-sim-screen-body="today"]', timeout=8000)
        time.sleep(1.2)
        m = page.evaluate(READ)
        page.close()
        browser.close()
    return {"engine": engine, "measure": m}


def judge(row):
    bad = []
    tag = row["engine"]
    m = row["measure"]
    if not m:
        return [f"{tag}/شاشة-اليوم-غائبة"]
    if len(m["cells"]) != 2:
        bad.append(f"{tag}/الخلايا={len(m['cells'])}")
    else:
        if "في الصناديق" not in m["cells"][0] or "595.500" not in m["cells"][0]:
            bad.append(f"{tag}/خلية-الصناديق={m['cells'][0][:40]}")
        if "لك وعليك" not in m["cells"][1] or "82.500" not in m["cells"][1]:
            bad.append(f"{tag}/خلية-لك-وعليك={m['cells'][1][:40]}")
    if not m["heroHasSales"]:
        bad.append(f"{tag}/البطل-ليس-مبيعات-اليوم")
    # ف3: كل مبلغ مرة واحدة في الشاشة
    seen = {}
    for t in m["moneyTexts"]:
        if re.match(r"^[+\u2212]?[\d,]+\.\d{3} د$", t):
            seen[t] = seen.get(t, 0) + 1
    dups = {k: v for k, v in seen.items() if v > 1}
    if dups:
        bad.append(f"{tag}/ف3-مبالغ-مكررة={dups}")
    return bad


def main():
    rows = []
    for engine in ("chromium", "webkit"):
        if engine == "webkit":
            apply_webkit_env()
        rows.append(run(engine))
    fails = []
    for row in rows:
        fails += judge(row)
    verdict = {"VERDICT": "PASS" if not fails else "FAIL", "fails": fails, "rows": rows}
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump(verdict, fh, ensure_ascii=False, indent=1)
    print(verdict["VERDICT"], "—", OUT)
    for f in fails:
        print("  ✗", f)
    if fails:
        sys.exit(1)


main()
