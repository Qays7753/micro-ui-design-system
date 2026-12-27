"""لقطات «التوصيل» (حجوزاتي) عند المالك — قبل/بعد القرار 78.
قبل: بناء 4651f782 (worktree على منفذ 5078) — بعد: البناء الحالي (5077).
لكل محرك × خط (100/200%) على 390×844: تحقق h1 ظاهر وfont-size (16/32)
قبل اللقطة، ثم md5 للملف."""
import hashlib
import os
import sys
from playwright.sync_api import sync_playwright

BEFORE = "http://127.0.0.1:5078/micro-ui-design-system/"
AFTER = "http://127.0.0.1:5077/micro-ui-design-system/"

def apply_webkit_env():
    import glob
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

def snap(engine, base, phase, scale):
    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        b = bt.launch()
        ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, locale="ar", service_workers="block")
        p = ctx.new_page()
        p.goto(base, wait_until="networkidle")
        p.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); const k = await caches.keys(); for (const c of k) await caches.delete(c); } catch {} }")
        p.reload(wait_until="networkidle")
        p.evaluate(f"() => {{ document.documentElement.style.fontSize = '{scale * 100}%'; }}")
        p.wait_for_timeout(250)
        p.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
        p.wait_for_timeout(1100)
        p.locator('.mds-tab-bar button:has-text("التوصيل")').first.tap()
        p.wait_for_timeout(900)
        fs = p.evaluate("() => parseFloat(getComputedStyle(document.documentElement).fontSize)")
        h1 = p.evaluate("() => !!document.querySelector('h1') && document.querySelector('h1').offsetHeight > 0")
        assert abs(fs - 16 * scale) < 1.5, f"font-size {fs} != {16 * scale}"
        assert h1, "h1 غائب"
        out = f"reports/review-phone/conf78-delivery-{phase}-{engine}-390x844-f{scale}.png"
        p.screenshot(path=out)
        b.close()
        return {"md5": hashlib.md5(open(out, "rb").read()).hexdigest(), "font": fs, "h1": h1, "file": out}

def main():
    res = {}
    for engine in ("chromium", "webkit"):
        apply_webkit_env()
        for scale in (1, 2):
            res[f"before-{engine}-f{scale}"] = snap(engine, BEFORE, "before", scale)
            print(f"before {engine} f{scale*100}:", res[f"before-{engine}-f{scale}"]["md5"][:10], "fs=", res[f"before-{engine}-f{scale}"]["font"])
            res[f"after-{engine}-f{scale}"] = snap(engine, AFTER, "after", scale)
            print(f"after  {engine} f{scale*100}:", res[f"after-{engine}-f{scale}"]["md5"][:10], "fs=", res[f"after-{engine}-f{scale}"]["font"])
    import json
    json.dump(res, open("reports/review-phone/conf78-delivery-shots.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

if __name__ == "__main__":
    main()
