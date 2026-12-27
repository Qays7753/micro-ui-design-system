#!/usr/bin/env python3
"""مسبار البند 166 — إعادة إنتاج مقطع O-14 وحده: لماذا فشلت خطوة
«ورقة O-14 «من يوصّل الطلب؟»» في touch_audit المالك؟ يطبع حالة الأوراق
الكلية (المفتوحة الآن) ونص innerText للأقسام.
"""
import glob
import json
import os
import sys
import time

from playwright.sync_api import sync_playwright

URL = "http://127.0.0.1:5077/micro-ui-design-system/"
VIEW = {"width": 390, "height": 844}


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


def main():
    engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    with sync_playwright() as p:
        if engine == "webkit":
            apply_webkit_env()
            browser = p.webkit.launch()
        else:
            browser = p.chromium.launch()
        page = browser.new_page(viewport=VIEW, has_touch=True, is_mobile=True)
        page.goto(URL, wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=8000)
        time.sleep(2.5)

        def tap(sel, label):
            time.sleep(0.45)
            el = page.locator(f".sim-screen-layer:not(.sim-screen-layer--leaving) {sel}").first
            if el.count() == 0:
                el = page.locator(sel).first
            try:
                el.scroll_into_view_if_needed(timeout=4000)
            except Exception as e:
                print(f"TAP-SCROLL-FAIL {label}: {e}")
            el.tap(timeout=4000)
            print(f"TAPPED {label}")

        tap('.mds-tab-bar button:has-text("الطلبات")', "تبويب الطلبات")
        time.sleep(0.8)
        if page.evaluate("(() => !document.querySelector('.mds-month-grid'))()"):
            pass
        else:
            tap('button[aria-label="اعرض كقائمة"]', "اعرض كقائمة")
            time.sleep(0.6)
        tap('.mds-agenda-list .mds-object-row:has-text("فستان خطوبة") >> nth=0', "طلب رنا 1192")
        time.sleep(0.7)
        dump_sheets(page, "بعد فتح ورقة الطلب 1192")
        tap('.mds-action-bar button:has-text("احجز توصيلاً")', "«احجز توصيلاً» → O-14")
        time.sleep(0.7)
        dump_sheets(page, "بعد «احجز توصيلاً» (ينبغي ورقة O-14)")

        info = page.evaluate(
            """() => {
              const out = {};
              out.fav = document.body.innerText.includes('المفضلون');
              out.recent = document.body.innerText.includes('استعملتهم مؤخراً');
              out.caption = document.body.innerText.includes('إلى رنا العبادي، تلاع العلي');
              out.all = document.body.innerText.includes('كل السائقين');
              out.sheets = [...document.querySelectorAll('.mds-sheet')].map((s) => {
                const lbl = s.querySelector('h2');
                return { label: lbl ? lbl.textContent : null, text: s.innerText.slice(0, 300) };
              });
              return out;
            }"""
        )
        print("PROBE:", json.dumps(info, ensure_ascii=False, indent=2))
        browser.close()


def dump_sheets(page, when):
    state = page.evaluate(
        """() => {
          const all = [...document.querySelectorAll('.mds-sheet')].map((s) => ({
            label: (s.querySelector('h2') || {}).textContent || null,
            level: s.getAttribute('data-ds-sheet-level'),
          }));
          return { all };
        }"""
    )
    print(f"SHEETS {when}: {json.dumps(state, ensure_ascii=False)}")


if __name__ == "__main__":
    main()
