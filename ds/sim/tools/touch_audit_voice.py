#!/usr/bin/env python3
"""touch_audit_voice.py — مسارات الصوت وحدها من جولة touch (القرار 86).

الجولة الكاملة (كل زر في كل شاشة في كل دور) تُدار من touch_audit.py؛ هذا
ملفٌ التفافيّ فوقها يعيد عيّنة الصوت وحدها على البناء النهائي بعد دمج
main — أمر المالك 25/12/2026: «مسارات الصوت وحدها من touch على البناء
النهائي». لا يُحذف فحص ولا يُمسّ سلوك الجولة الكاملة؛ هذا تشغيل محصور:

  - المالك: الجولة الكاملة للصوت (full=True — ص1 ص2 ص4 ص6 ص9 ص12)
    بعد enter_owner_with_devbar (شريط المطوّر مفعّل، واسأل لم يُفتح
    في الجولة بعد، فيظهر طلب الإذن الأول — الحالة 8).
  - السائق: عيّنة الموضع المشترك بعد enter_role («عمر الزعبي»).
  - المراجع: عيّنة AdminScreens بعد enter_role («مراجعة المنصة»).

بلمس حقيقي (tap/long_press بhasTouch+isMobile) على 390×844 كما في
touch_audit.py نفسه، والخلاصة تُكتب في audit-voice-<engine>.json.

Usage: uv run python touch_audit_voice.py [chromium|webkit]
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import sim_server
import touch_audit as ta
from playwright.sync_api import sync_playwright

DIST = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "dist"))


def main():
    engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    if engine == "webkit":
        ta.apply_webkit_env()
    os.makedirs(ta.SHOT_DIR, exist_ok=True)
    sim_server.serve(DIST, 5077)

    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        browser = bt.launch(**({"args": ["--force-device-scale-factor=3"]} if engine == "chromium" else {}))
        ctx = browser.new_context(viewport=ta.VIEW, has_touch=True, is_mobile=True,
                                  device_scale_factor=3, locale="ar")
        page = ctx.new_page()
        console_errors = []
        page.on("pageerror", lambda e: console_errors.append(str(e)))
        page.goto(ta.URL, wait_until="networkidle")
        # تنظيف service worker كما في الجولة الكاملة: SW قديم يخدم بناءً قديمًا.
        page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
        page.reload(wait_until="networkidle")
        a = ta.Audit(page, engine)

        # ═══ المالك — الجولة الكاملة للصوت (ص12 فيها) ═══
        ta.enter_owner_with_devbar(page)
        ta.audit_voice_long_press(a, page, "اليوم", full=True)

        # ═══ السائق — عيّنة الموضع المشترك ═══
        ta.enter_role(page, "عمر الزعبي")
        ta.audit_voice_long_press(a, page, "السائق")

        # ═══ المراجع — عيّنة AdminScreens ═══
        ta.enter_role(page, "مراجعة المنصة")
        ta.audit_voice_long_press(a, page, "المراجع")

        a.record("عام", "أخطاء وحدة التحكم", f"{len(console_errors)} خطأ صفحة", len(console_errors) == 0)
        ok = a.summary()
        out = os.path.join(ta.SHOT_DIR, f"audit-voice-{engine}.json")
        with open(out, "w") as f:
            json.dump({"engine": engine, "rows": a.rows, "console_errors": console_errors},
                      f, ensure_ascii=False, indent=1)
        browser.close()
        sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
