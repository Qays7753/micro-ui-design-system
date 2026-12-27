#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — DELIVERY-PHOTOS-R4 الجزء 4: لقطات التحقق بعد الصور.

1) دليل السائقين O-01 (المالك)، وملف السائق O-04، وحجوزاتي وصفوفها O-09،
   وشاشة السائق نفسه D-13، وشاشات المراجع A-02 وA-03 (معاينة التقديم
   الحية في المحاكاة) وA-06، وخطوة التقديم D-02.1 (الرفع المحاكى) —
   390×844 بخط 100% و130% و200%.
2) حالة التحميل: شبكة بطيئة قبل اكتمال الصور (throttle).
3) الصورة المعطوبة: منع ملفات delivery/*.webp فتظهر الحروف البديلة
   (البطاقات، ورأس الملف، وصندوق «غير متاح الآن» 1:1).
4) حالة «غير متاح الآن» بصورتها الحقيقية 1:1 (إيقاف الاستقبال ثم ملف
   السائق من حجز).
Usage: python3 scripts-local/shots-delivery-r4.py
"""
import os
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

OUT = REPO / "reports" / "delivery-photos-r4"


def _sim_version_args(font):
    """مفتاح التخزين الحي — يُقرأ من مصدر المحاكاة (DATA_VERSION في
    storage.ts). الكتابة الحرفية 'micro-sim:v2' كانت بعد القرار 75ج
    (قفزة الإصدار 2←3) قبراً صامتاً: الكتابة تذهب إلى مفتاح لم يعد
    يقرؤه التطبيق فيبقى خط الجذر 100% في كل جلسة «بخط 200%» مزعومة
    (16px بدل 32px) — النمط نفسه كما في أداة 13 وenter_role_font."""
    import re as _re
    v = 2
    try:
        src = REPO / "ds" / "sim" / "src" / "state" / "storage.ts"
        m = _re.search(r"DATA_VERSION\s*=\s*(\d+)", src.read_text(encoding="utf-8"))
        if m:
            v = int(m.group(1))
    except Exception:
        pass
    return {"key": f"micro-sim:v{v}", "version": v, "font": font}


SET_FONT = """(args) => { const key = args.key;
  let env = { version: args.version, state: {} };
  try { env = JSON.parse(localStorage.getItem(key)) || env; } catch { }
  env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: args.font } };
  localStorage.setItem(key, JSON.stringify(env)); }"""


def shot(page, name):
    OUT.mkdir(parents=True, exist_ok=True)
    page.screenshot(path=str(OUT / f"{name}.png"))
    print(f"shot: {name}", flush=True)


def fresh(page, url, font):
    page.goto(url, wait_until="load")
    page.evaluate(
        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
        " for (const r of regs) await r.unregister();"
        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.evaluate(SET_FONT, _sim_version_args(font))
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
    time.sleep(0.4)


def tab(page, label):
    page.locator(f'.mds-tab-bar .mds-tab:has-text("{label}")').first.tap()
    time.sleep(1.1)


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="shots-del-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink((REPO / "ds" / "sim" / "dist").resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    try:
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 390, "height": 844},
                                device_scale_factor=2, has_touch=True, is_mobile=True)
            for font in (100, 130, 200):
                # ── المالك: O-09 حجوزاتي (صفوف بانتظار قرارك بعلامات 44)
                fresh(page, url, font)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
                time.sleep(1.6)
                tab(page, "التوصيل")
                shot(page, f"o09-bookings-f{font}-390")

                # O-01 دليل السائقين من بلاطة «دليل السائقين»
                page.locator('.mds-quick-actions-tile:has-text("دليل السائقين")').first.tap()
                time.sleep(1.4)
                shot(page, f"o01-directory-f{font}-390")

                # O-04 ملف عمر (علامة 64 بصورته الحقيقية)
                page.locator(".mds-driver-card").first.tap()
                time.sleep(1.5)
                shot(page, f"o04-driverfile-f{font}-390")
                page.locator('[aria-label^="رجوع إلى"]').first.tap()
                time.sleep(0.9)

                # D-02.1: التقديم (الرفع المحاكى) — الدليل ← حجوزاتي
                # (رئيسية: زر القائمة على الشاشات الرئيسية وحدها)
                page.locator('[aria-label^="رجوع إلى"]').first.tap()
                time.sleep(0.9)
                page.locator('[aria-label="القائمة"]').first.tap()
                time.sleep(1.0)
                page.locator('[data-sim-account-panel] .mds-object-row:has-text("قدّم كسائق")').first.tap()
                time.sleep(1.2)
                page.locator('button:has-text("ابدأ التقديم")').first.tap()
                time.sleep(1.2)
                page.locator('text=الصورة الشخصية').first.scroll_into_view_if_needed()
                time.sleep(0.6)
                shot(page, f"d021-apply-f{font}-390")

                # ── السائق نفسه: D-13 رأس ملفي
                fresh(page, url, font)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("عمر الزعبي")').first.tap()
                time.sleep(1.6)
                tab(page, "ملفي")
                shot(page, f"d13-mine-f{font}-390")

                # ── المراجع: A-02 طلبات السائقين ثم A-03 مهند (الحرف)
                fresh(page, url, font)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("مراجعة المنصة")').first.tap()
                time.sleep(1.6)
                tab(page, "التوصيل")
                page.locator('text=طلبات السائقين').first.tap()
                time.sleep(1.2)
                shot(page, f"a02-requests-f{font}-390")
                page.locator('text=مهند العامري').first.tap()
                time.sleep(1.3)
                shot(page, f"a03-review-f{font}-390")
                # رجوعان: A-03 ← A-02 ← جذر «التوصيل» (الشريط الرئيسي)
                page.locator('[aria-label="رجوع"]').first.tap()
                time.sleep(0.9)
                page.locator('[aria-label="رجوع"]').first.tap()
                time.sleep(0.9)

                # A-05 كل السائقين ثم A-06 سجل عمر (رأس 64 بصورته)
                tab(page, "السائقون")
                shot(page, f"a05-drivers-f{font}-390")
                page.locator('.mds-object-row:has-text("عمر الزعبي")').first.tap()
                time.sleep(1.4)
                shot(page, f"a06-record-f{font}-390")

            # ── حالة التحميل: شبكة بطيئة قبل اكتمال الصور
            fresh(page, url, 100)
            ctx = page.context
            try:
                ctx.set_offline(False)
            except Exception:  # noqa: BLE001
                pass
            client = ctx.new_cdp_session(page)
            client.send("Network.enable")
            client.send("Network.emulateNetworkConditions",
                        {"offline": False, "downloadThroughput": 40 * 1024, "uploadThroughput": 40 * 1024, "latency": 400})
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
            time.sleep(1.2)
            tab(page, "التوصيل")
            page.locator('.mds-quick-actions-tile:has-text("دليل السائقين")').first.tap()
            time.sleep(0.9)
            shot(page, "loading-o01-390")
            client.send("Network.emulateNetworkConditions",
                        {"offline": False, "downloadThroughput": -1, "uploadThroughput": -1, "latency": 0})
            time.sleep(1.5)

            # ── «غير متاح الآن» بصورتها الحقيقية 1:1: المراجع يوقف عمر
            #    إدارياً (A-06 ← A-07) ثم المالك يفتح ملفه من حجوزاته
            fresh(page, url, 100)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("مراجعة المنصة")').first.tap()
            time.sleep(1.6)
            tab(page, "السائقون")
            page.locator('.mds-object-row:has-text("عمر الزعبي")').first.tap()
            time.sleep(1.4)
            page.locator('button:has-text("أوقف السائق")').first.tap()
            time.sleep(1.2)
            page.fill('textarea', 'اختبار حالة غير متاح في المحاكاة')
            time.sleep(0.6)
            # زر A-07 الرئيسي (يعمل بعد السبب) ثم زر ورقة التأكيد —
            # كلاهما «أوقف السائق» (والعنوان «أوقف عمر الزعبي؟» نص الورقة)
            page.locator('button:has-text("أوقف السائق")').first.tap()
            time.sleep(1.0)
            page.locator('.mds-confirm-sheet button:has-text("أوقف السائق")').first.tap()
            time.sleep(1.4)
            page.locator('[aria-label="رجوع"]').first.tap()
            time.sleep(0.9)
            page.locator('[aria-label="القائمة"]').first.tap()
            time.sleep(1.0)
            page.locator('[data-sim-account-panel] .mds-object-row:has-text("سجّل الخروج")').first.tap()
            time.sleep(1.2)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
            time.sleep(1.6)
            tab(page, "التوصيل")
            # صف قرار لعمر في «بانتظار قرارك» يفتح O-10 (الضغط على الصف
            # لا زره) ← قسم السائق ← O-04
            page.locator('.sim-needs-row:has-text("عمر") .mds-object-row').first.tap()
            time.sleep(1.5)
            page.locator('.mds-object-row:has-text("السائق 1042")').first.tap()
            time.sleep(1.4)
            shot(page, "unavailable-o04-390")

            # ── الصورة المعطوبة: منع ملفات التوصيل فتظهر الحروف
            def block_delivery(route):
                route.abort()
            page.route("**/delivery/*.webp", block_delivery)
            fresh(page, url, 100)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
            time.sleep(1.6)
            tab(page, "التوصيل")
            page.locator('.mds-quick-actions-tile:has-text("دليل السائقين")').first.tap()
            time.sleep(1.6)
            shot(page, "broken-o01-390")
            # ملف سائد بلا صورة: الحرف في رأس الكيان 64
            page.locator('.mds-driver-card:has-text("سائد الحوراني")').first.tap()
            time.sleep(1.5)
            shot(page, "broken-o04-390")
            page.locator('[aria-label^="رجوع إلى"]').first.tap()
            time.sleep(0.8)
            # الدليل شاشة فرعية: رجوع آخر إلى حجوزاتي (رئيسية) ثم القائمة
            page.locator('[aria-label^="رجوع إلى"]').first.tap()
            time.sleep(0.9)
            page.locator('[aria-label="القائمة"]').first.tap()
            time.sleep(1.0)
            page.locator('[data-sim-account-panel] .mds-object-row:has-text("سجّل الخروج")').first.tap()
            time.sleep(1.2)
            # الحرف في رأس ملف السائق نفسه (D-13)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("عمر الزعبي")').first.tap()
            time.sleep(1.6)
            tab(page, "ملفي")
            shot(page, "broken-d13-390")
            page.unroute("**/delivery/*.webp", block_delivery)
    finally:
        server.stop()
    print("done")


if __name__ == "__main__":
    main()
