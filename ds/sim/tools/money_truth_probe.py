#!/usr/bin/env python3
"""money_truth_probe.py — القياس الحي لصدق المبالغ في «لك وعليك» (مراجعة
هاتف المالك): المبلغان على شاشة المالية الحية بالمحركين على 390×844 —
كلاهما بقاعدة Money نفسها (القرار 25 compact): «82.500 د» (82 ديناراً
و500 فلس) و«1,472 د» (1,472 ديناراً — القيمة الحقيقية من البيانات:
1,472,000 فلساً، لا 1.472)، والوصف بالعدد المعزول «عند 3 عملاء» و«عند
4 موردين» (لا «لـ4 موردين» الملتصقة).

Usage: uv run python ds/sim/tools/run_gate.py money_truth_probe [chromium|webkit]
"""
import glob
import os
import sys
import time

from playwright.sync_api import sync_playwright

VIEW = {"width": 390, "height": 844}
URL = "http://127.0.0.1:5077/micro-ui-design-system/"
EXPECT = {
    "forYou": "82.500",
    "againstYou": "1,472",
    "forYouCounted": "عند 3 عملاء",
    "againstYouCounted": "عند 4 موردين",
}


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


READ_CELLS = """
(() => {
  const cells = [...document.querySelectorAll('.sim-p3-cells .mds-metric')];
  return cells.map((c) => c.textContent ?? '');
})()
"""


def main():
    engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    if engine == "webkit":
        apply_webkit_env()
    fails = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
        ctx = browser.new_context(viewport=VIEW, has_touch=True, is_mobile=True, locale="ar")
        page = ctx.new_page()
        page.goto(URL, wait_until="networkidle")
        page.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); } catch {} }")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        time.sleep(0.9)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=8000)
        time.sleep(1.1)
        # تبويب المالية
        tab = page.locator('.mds-tab-bar button:has-text("المالية")').first
        tab.scroll_into_view_if_needed(timeout=4000)
        box = tab.bounding_box(timeout=6000)
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        time.sleep(1.4)
        cells = page.evaluate(READ_CELLS)
        print(f"المحرك {engine} · خليتا P3: {len(cells)}")
        if len(cells) != 2:
            fails.append(f"عدد الخلايا {len(cells)} لا 2")
        else:
            for i, (label, key) in enumerate([("لك", "forYou"), ("عليك", "againstYou")]):
                text = cells[i]
                ok_val = EXPECT[key] in text
                print(f"  {label}: «{EXPECT[key]}» {'✓' if ok_val else '✗ — النص: ' + text.strip()[:60]}")
                if not ok_val:
                    fails.append(f"{label} بلا «{EXPECT[key]}»: {text.strip()[:60]}")
            counted_ok0 = EXPECT["forYouCounted"] in cells[0]
            counted_ok1 = EXPECT["againstYouCounted"] in cells[1]
            stuck_bad = "لـ4" in cells[1]
            print(f"  الوصف: «{EXPECT['forYouCounted']}» {'✓' if counted_ok0 else '✗'} · «{EXPECT['againstYouCounted']}» {'✓' if counted_ok1 else '✗'} · لا «لـ4» ملتصقة {'✓' if not stuck_bad else '✗'}")
            if not counted_ok0:
                fails.append("خلية لك بلا «عند 3 عملاء»")
            if not counted_ok1:
                fails.append("خلية عليك بلا «عند 4 موردين»")
            if stuck_bad:
                fails.append("«لـ4» الملتصقة ما زالت في خلية عليك")
        browser.close()

    repo = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
    log_path = os.path.join(repo, "logs", f"money-truth-{engine}.log")
    with open(log_path, "w", encoding="utf-8") as fh:
        fh.write(f"money_truth_probe · {engine} · {time.strftime('%Y-%m-%d %H:%M')}\n")
        fh.write("FAIL: " + "; ".join(fails) + "\n" if fails else "OK: المبلغان بقاعدة Money والعدد معزول\n")
    print(f"السجل: {log_path}")
    if fails:
        print("✗ " + "؛ ".join(fails))
        sys.exit(1)
    print("✓ المبلغان من قاعدة Money نفسها والعدد المعزول في الوصف")


main()
