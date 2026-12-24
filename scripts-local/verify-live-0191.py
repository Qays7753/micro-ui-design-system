#!/usr/bin/env python3
"""verify-live-0191.py — التحقق الحي للنسخة 0.19.1 على الرابط المنشور
(gh-pages) على المحركين chromium وwebkit:
(1) رقم النسخة 0.19.1 ظاهر في شارة الإصدار،
(2) التبويبات الخمسة للمالك تفتح بلا أخطاء صفحة، و«مواعيد الدفع» بلا
    مدخل ظاهر،
(3) دين 45.000 في «راجع فلوسك» (من حالة الانقطاع من لوحة المحاكاة)
    يظهر 45.000 لا «45,000.000»،
(4) أول طلب بعد الطيّ: مقبض الطيّ يطوي الشهر إلى أسبوع وعنوان اليوم
    وأول طلب تحته يصيبان نفسيهما لا الشبكة (elementFromPoint).
"""
import glob
import json
import os
import sys
import time

from playwright.sync_api import sync_playwright

URL = os.environ.get("LIVE_URL", "https://qays7753.github.io/micro-ui-design-system/")
VIEW = {"width": 360, "height": 780}
EXPECT_VERSION = "0.19.1"


def apply_webkit_env():
    os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
    for k, v in {
        "EGL_PLATFORM": "surfaceless",
        "LIBGL_ALWAYS_SOFTWARE": "1",
        "LIBGL_ALWAYS_INDIRECT": "0",
    }.items():
        os.environ.setdefault(k, v)
    installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if installs:
        base = os.path.join(installs[-1], "minibrowser-wpe", "sys")
        egl = os.path.join(base, "egl_vendor")
        dri = os.path.join(base, "lib", "dri")
        gio = os.path.join(base, "gio-modules")
        if os.path.isdir(egl):
            os.environ.setdefault("__EGL_VENDOR_LIBRARY_DIRS", egl)
        if os.path.isdir(dri):
            os.environ.setdefault("LIBGL_DRIVERS_PATH", dri)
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

FOLD_AND_HIT = r"""(() => {
  const grid = document.querySelector('.mds-month-grid');
  const hd = document.querySelector('.sim-ordcal-hd');
  const row = document.querySelector('.sim-orow');
  if (!grid || !hd) return { ready: false };
  const hit = (el) => {
    if (!el) return null;
    const b = el.getBoundingClientRect();
    const h = document.elementFromPoint(b.left + b.width / 2, b.top + Math.min(b.height / 2, 30));
    if (!h) return { name: 'none' };
    return { name: (typeof h.className === 'string' && h.className.split(' ')[0]) || h.tagName,
             inGrid: !!h.closest('.mds-month-grid, .sim-ordcal-cal'),
             inTitle: !!h.closest('.sim-ordcal-hd'),
             inRow: !!h.closest('.sim-orow') };
  };
  return { ready: true, week: grid.hasAttribute('data-fold-week'),
           handle: document.querySelector('.mds-month-collapse')?.getAttribute('aria-label') ?? null,
           titleHit: hit(hd), rowHit: hit(row),
           rows: document.querySelectorAll('.sim-orow').length };
})()"""


def run(engine):
    with sync_playwright() as p:
        browser = p.webkit.launch() if engine == "webkit" else p.chromium.launch()
        ctx = browser.new_context(viewport=VIEW, has_touch=True, is_mobile=True, service_workers="block")
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(URL, wait_until="networkidle", timeout=45000)
        page.wait_for_selector("[data-sim-role-screen]", timeout=20000)

        # (1) رقم النسخة ظاهر (شارة شاشة الأدوار)
        badge = page.locator("[data-sim-version]").first
        version_text = badge.get_attribute("data-sim-version") or ""
        version_ok = EXPECT_VERSION in version_text
        print(f"[{engine}] version-badge: «{version_text}» ok={version_ok}")
        checks = {"version": version_ok}

        # (3) قبل الدخول: لوحة المحاكاة من شارة النسخة (ضغطة مطوّلة)
        # ثم مفتاح «حالة الانقطاع (20 يوماً)» — ليظهر مدخل «راجع فلوسك».
        review_ok = False
        amount_ok = False
        try:
            time.sleep(1.0)
            b = badge.bounding_box()
            x, y = b["x"] + b["width"] / 2, b["y"] + b["height"] / 2
            if engine == "chromium":
                cdp = ctx.new_cdp_session(page)
                cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
                time.sleep(0.9)
                cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
            else:
                page.mouse.move(x, y)
                page.mouse.down()
                time.sleep(0.9)
                page.mouse.up()
            time.sleep(1.0)
            page.locator(".mds-sheet").last.wait_for(state="visible", timeout=8000)
            tgl = page.locator('.mds-sheet .mds-toggle:has-text("حالة الانقطاع")').first
            tgl.scroll_into_view_if_needed(timeout=6000)
            time.sleep(0.3)
            tb = tgl.bounding_box()
            page.touchscreen.tap(tb["x"] + tb["width"] / 2, tb["y"] + tb["height"] / 2)
            time.sleep(0.8)
            sel = page.evaluate("() => [...document.querySelectorAll('.mds-sheet .mds-toggle')].filter(t=>t.textContent.includes('الانقطاع')).map(t=>t.className.includes('--selected'))")
            print(f"[{engine}] absence-toggle-selected: {sel}")
            # إغلاق اللوحة بالستار الحقيقي
            pt = page.evaluate("""(() => { const sheets = document.querySelectorAll('.mds-sheet');
                const top = sheets[sheets.length - 1]; const scrim = top?.querySelector('.mds-sheet-scrim');
                if (scrim) { const r = scrim.getBoundingClientRect(); return Math.round(r.top) + 30; }
                return 40; })()""")
            page.touchscreen.tap(180, pt)
            time.sleep(0.8)
        except Exception as exc:  # noqa: BLE001
            print(f"[{engine}] absence-toggle EXCEPTION: {exc}")

        # دخول دور المالك
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=15000)
        page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
        time.sleep(1.2)

        try:
            # بطاقة العودة (R-6) في «مشروعي الآن»: نص الغياب وزر «ابدأ»
            # يفتح «راجع فلوسك» (moneyReview).
            card = page.locator(".sim-situation-card").first
            card.wait_for(state="visible", timeout=9000)
            card_txt = card.inner_text(timeout=3000)
            print(f"[{engine}] return-card: {card_txt[:80]!r}")
            page.locator(".sim-situation-card button").first.tap(timeout=8000)
            time.sleep(1.6)
            body_txt = page.evaluate("() => document.body.innerText")
            review_ok = "45.000" in body_txt or "راجع" in body_txt
            amount_ok = ("45.000" in body_txt) and ("45,000.000" not in body_txt)
            print(f"[{engine}] review-open: {review_ok} · debt45-as-45.000: {amount_ok}"
                  f" · has-45,000.000: {'45,000.000' in body_txt}")
            # إغلاق المراجعة إن فتحت فوق الشاشة
            try:
                page.locator('[aria-label*="رجوع"]').first.tap(timeout=2500)
                time.sleep(0.6)
            except Exception:  # noqa: BLE001
                pass
        except Exception as exc:  # noqa: BLE001
            print(f"[{engine}] review-check EXCEPTION: {exc}")
        checks["debt-45"] = review_ok and amount_ok

        # (2) التبويبات الخمسة تفتح
        tabs_ok = True
        for label, body in TABS:
            page.locator(f'.mds-tab-bar button:has-text("{label}")').first.tap(timeout=8000)
            page.wait_for_selector(f'[data-sim-screen-body="{body}"]', timeout=15000)
            page.wait_for_timeout(500)
            present = page.locator(f'[data-sim-screen-body="{body}"]').count() > 0
            tabs_ok = tabs_ok and present
            print(f"[{engine}] tab {label}: present={present}")
        checks["tabs"] = tabs_ok

        # «مواعيد الدفع» بلا مدخل ظاهر
        ps_visible = page.evaluate("() => document.body.innerText.includes('مواعيد الدفع')")
        checks["no-payment-schedules-entry"] = not ps_visible
        print(f"[{engine}] payment-schedules-entry-visible: {ps_visible} (المطلوب: False)")

        # (3) دين 45.000 في «راجع فلوسك» عبر حالة الانقطاع
        review_ok = False
        amount_ok = False

        # (4) أول طلب بعد الطيّ
        fold_ok = False
        try:
            page.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap(timeout=8000)
            page.wait_for_selector('[data-sim-screen-body="orders"]', timeout=15000)
            time.sleep(1.0)
            handle = page.locator(".mds-month-collapse").first
            handle.wait_for(state="visible", timeout=8000)
            handle.tap(timeout=8000)
            time.sleep(1.1)
            m = page.evaluate(FOLD_AND_HIT)
            fold_ok = (m.get("week") is True and m.get("handle") == "اعرض الشهر كاملاً"
                       and m.get("titleHit", {}).get("inTitle") is True
                       and not m.get("titleHit", {}).get("inGrid")
                       and (m.get("rowHit") is None or (m.get("rowHit", {}).get("inRow") is True
                                                         and not m.get("rowHit", {}).get("inGrid"))))
            print(f"[{engine}] fold: {json.dumps(m, ensure_ascii=False)[:260]}")
        except Exception as exc:  # noqa: BLE001
            print(f"[{engine}] fold-check EXCEPTION: {exc}")
        checks["fold-first-order"] = fold_ok

        errors_out = [e for e in errors if "ResizeObserver" not in e]
        print(f"[{engine}] page-errors: {len(errors_out)} {errors_out[:3]}")
        ok = all(checks.values()) and not errors_out
        print(f"[{engine}] RESULT: {'PASS' if ok else 'FAIL'} {json.dumps(checks)}")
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
