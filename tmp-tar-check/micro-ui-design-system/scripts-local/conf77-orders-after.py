"""قياس القرار 77 (سطر المبدّل الموحد) — بعد التنفيذ.
لكل محرك × viewport (360×780 و390×844) × خط (100/200%):
- المسافة بين الشريط العلوي (bottom) وأول بكسل في شبكة الشهر (top): كانت 116.
- موضع أول طلب في قائمة اليوم (كان 702 بخط 200% بعد إصلاح الانزياح، و561 بخط 100%).
- لا فيض أفقي عند 320 بخط 200% (scrollWidth <= clientWidth).
- زر + وأيقونة المنتجات موجودان على سطر المبدّل بأهداف لمس ≥48.
"""
import json
import os
import sys
from glob import glob as _glob
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5077/micro-ui-design-system/"

def apply_webkit_env():
    installs = sorted(_glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if not installs:
        return
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    egl_vendor, dri = os.path.join(sysdir, "egl_vendor"), os.path.join(sysdir, "lib", "dri")
    if not (os.path.isdir(egl_vendor) and os.path.isdir(dri)):
        return
    for k, v in {
        "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
        "EGL_PLATFORM": "surfaceless",
        "LIBGL_ALWAYS_SOFTWARE": "1",
        "LIBGL_ALWAYS_INDIRECT": "0",
        "__EGL_VENDOR_LIBRARY_DIRS": egl_vendor,
        "LIBGL_DRIVERS_PATH": dri,
    }.items():
        os.environ.setdefault(k, v)

MEASURE = """() => {
  const out = {};
  const bar = document.querySelector('.mds-context-bar');
  out.barBottom = bar ? Math.round(bar.getBoundingClientRect().bottom * 10) / 10 : null;
  const grid = document.querySelector('.sim-month-strip');
  if (grid) {
    out.gridTop = Math.round(grid.getBoundingClientRect().top * 10) / 10;
    out.gapBarToGrid = out.barBottom != null ? Math.round((out.gridTop - out.barBottom) * 10) / 10 : null;
  }
  const firstRow = document.querySelector('.sim-ord-day .mds-order-row, .sim-ord-day .sim-orow');
  out.firstOrderTop = firstRow ? Math.round(firstRow.getBoundingClientRect().top * 10) / 10 : null;
  const ps = document.querySelector('.mds-period-switcher');
  out.switcherH = ps ? Math.round(ps.getBoundingClientRect().height * 10) / 10 : null;
  // أهداف لمس البلاطات على السطر
  out.tiles = [...document.querySelectorAll('.mds-period-switcher .mds-icon-button')].map((b) => {
    const r = b.getBoundingClientRect();
    return Math.round(Math.min(r.width, r.height) * 10) / 10;
  });
  // فيض أفقي
  const de = document.documentElement;
  out.hOverflow = de.scrollWidth - de.clientWidth;
  // الشهر يلتف فوق الأزرار عند 200%؟ ارتفاع السطر وحالة الالتفاف
  out.switcherWrapped = ps ? getComputedStyle(ps).flexWrap : null;
  return out;
}"""

def run(engine):
    if engine == "webkit":
        apply_webkit_env()
    results = {}
    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        browser = bt.launch()
        for w, h in [(360, 780), (390, 844)]:
            for scale in (1, 2):
                ctx = browser.new_context(viewport={"width": w, "height": h}, has_touch=True, is_mobile=True, locale="ar")
                page = ctx.new_page()
                page.goto(BASE, wait_until="networkidle")
                page.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); const k = await caches.keys(); for (const c of k) await caches.delete(c); } catch {} }")
                page.reload(wait_until="networkidle")
                page.evaluate(f"() => {{ document.documentElement.style.fontSize = '{scale * 100}%'; }}")
                page.wait_for_timeout(250)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
                page.wait_for_timeout(1100)
                page.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap()
                page.wait_for_timeout(800)
                results[f"{w}x{h}@{scale * 100}%"] = page.evaluate(MEASURE)
                ctx.close()
        # فيض 320 بخط 200%
        ctx = browser.new_context(viewport={"width": 320, "height": 780}, has_touch=True, is_mobile=True, locale="ar")
        page = ctx.new_page()
        page.goto(BASE, wait_until="networkidle")
        page.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); } catch {} }")
        page.reload(wait_until="networkidle")
        page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
        page.wait_for_timeout(250)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
        page.wait_for_timeout(1100)
        page.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap()
        page.wait_for_timeout(800)
        m = page.evaluate(MEASURE)
        # الأزرار لا تختفي عند الالتفاف
        m["tilesVisible"] = page.locator('.mds-period-switcher .mds-icon-button:visible').count()
        results["320x780@200%"] = m
        ctx.close()
        browser.close()
    return results

def main():
    out = {}
    for engine in (sys.argv[1:] or ["chromium", "webkit"]):
        out[engine] = run(engine)
    with open("reports/ds-standard/conf77-orders-after.json", "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    for engine, data in out.items():
        for key, m in data.items():
            print(f"{engine} {key}: gap={m.get('gapBarToGrid')} firstOrder={m.get('firstOrderTop')} tiles={m.get('tiles')} overflow={m.get('hOverflow')} wrapped={m.get('switcherWrapped')} visible={m.get('tilesVisible')}")

if __name__ == "__main__":
    main()
