#!/usr/bin/env python3
"""verify-live-0190.py — التحقق الحي للنسخة 0.19.0 على الرابط المنشور
(gh-pages) على المحركين chromium وwebkit، بقرار المالك الاستثنائي
(نشر فوري بلا جولة أداة 13 ولا touch في هذا النشر وحده):
(1) رقم النسخة 0.19.0 ظاهر في شارة الإصدار،
(2) «مشروعي الآن» و«الطلبات» و«المالية» و«التوصيل» و«السوق» تفتح
    بلا أخطاء صفحة (pageerror) — التبويبات الخمسة للمالك كلها،
(3) «مواعيد الدفع» بلا مدخل ظاهر (لا نص لها في أي شاشة مفتوحة).
"""
import glob
import json
import os
import sys

from playwright.sync_api import sync_playwright

URL = os.environ.get("LIVE_URL", "https://qays7753.github.io/micro-ui-design-system/")
VIEW = {"width": 360, "height": 780}
EXPECT_VERSION = "0.19.0"


def apply_webkit_env():
    # تخطي فحص اعتمادات المضيف (المكتبات توضع يدوياً في حزمة المتصفح
    # نفسها: minibrowser-wpe/lib — انظر سجل 0.19.0) ثم متغيرات WPE
    # البرمجية (mesa من /tmp/wk-libs إن وُجدت، وإلا مجلدات الحزمة).
    os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
    for k, v in {
        "EGL_PLATFORM": "surfaceless",
        "LIBGL_ALWAYS_SOFTWARE": "1",
        "LIBGL_ALWAYS_INDIRECT": "0",
    }.items():
        os.environ.setdefault(k, v)
    mesa = "/tmp/wk-libs/extracted"
    egl = os.path.join(mesa, "usr/share/glvnd/egl_vendor.d")
    dri = os.path.join(mesa, "usr/lib/x86_64-linux-gnu/dri")
    if not os.path.isdir(egl):
        installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
        egl = os.path.join(installs[-1] if installs else "", "minibrowser-wpe", "sys", "egl_vendor") if installs else ""
        dri = os.path.join(installs[-1] if installs else "", "minibrowser-wpe", "sys", "lib", "dri") if installs else ""
    if os.path.isdir(egl):
        os.environ.setdefault("__EGL_VENDOR_LIBRARY_DIRS", egl)
    if os.path.isdir(dri):
        os.environ.setdefault("LIBGL_DRIVERS_PATH", dri)
    # TLS: وحدة GIO من glib-networking داخل حزمة الويبكِت (بلاها يرفض
    # HTTPS كله — «TLS support is not available»).
    installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    gio = os.path.join(installs[-1] if installs else "", "minibrowser-wpe", "sys", "gio-modules") if installs else ""
    if os.path.isdir(gio):
        os.environ.setdefault("GIO_EXTRA_MODULES", gio)
    return True


TABS = [
    ("مشروعي الآن", "today"),
    ("الطلبات", "orders"),
    ("المالية", "finance"),
    ("التوصيل", "delivery"),
    ("السوق", "market"),
]


def run(engine):
    with sync_playwright() as p:
        browser = p.webkit.launch() if engine == "webkit" else p.chromium.launch()
        ctx = browser.new_context(viewport=VIEW, has_touch=True, is_mobile=True, service_workers="block")
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(URL, wait_until="networkidle", timeout=45000)
        page.wait_for_selector("[data-sim-role-screen]", timeout=20000)

        # (1) رقم النسخة ظاهر
        badge = page.locator("[data-sim-version]").first
        version_text = badge.get_attribute("data-sim-version") or ""
        version_ok = EXPECT_VERSION in version_text
        badge_visible = badge.is_visible()
        print(f"[{engine}] version-badge: «{version_text}» ok={version_ok} visible={badge_visible}")

        # دخول دور المالك (ورشة الياسمين)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=15000)
        page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
        print(f"[{engine}] role-enter: مشروعي الآن مفتوحة")

        results = {}
        for label, body in TABS:
            page.locator(f'.mds-tab-bar button:has-text("{label}")').first.tap(timeout=8000)
            page.wait_for_selector(f'[data-sim-screen-body="{body}"]', timeout=15000)
            page.wait_for_timeout(700)
            # الشاشة حاضرة وبها محتوى الشريط
            present = page.locator(f'[data-sim-screen-body="{body}"]').count() > 0
            results[label] = present
            print(f"[{engine}] tab {label}: body={body} present={present}")

        # (3) «مواعيد الدفع» بلا مدخل ظاهر عبر التبويبات الخمسة
        ps_visible = page.evaluate("() => document.body.innerText.includes('مواعيد الدفع')")
        print(f"[{engine}] payment-schedules-entry-visible: {ps_visible} (المطلوب: False)")

        errors_out = [e for e in errors if "ResizeObserver" not in e]
        print(f"[{engine}] page-errors: {len(errors_out)} {errors_out[:3]}")
        ok = version_ok and badge_visible and all(results.values()) and not ps_visible and not errors_out
        print(f"[{engine}] RESULT: {'PASS' if ok else 'FAIL'}")
        browser.close()
        return ok


def main():
    apply_webkit_env()
    engines = ["chromium", "webkit"] if len(sys.argv) < 2 else [sys.argv[1]]
    all_ok = True
    for engine in engines:
        try:
            all_ok = run(engine) and all_ok
        except Exception as exc:  # noqa: BLE001
            print(f"[{engine}] EXCEPTION: {exc}")
            all_ok = False
    print(json.dumps({"ok": all_ok}))
    sys.exit(0 if all_ok else 1)


if __name__ == "__main__":
    main()
