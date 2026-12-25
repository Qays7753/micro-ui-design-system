#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — MARKET-POLISH-R4 الجزء 4: لقطات التحقق بعد الصور.

1) الرئيسية والقسم وصفحة الإعلان والمعرض و«إعلاناتي» والزائر — 390×844،
   بخط 100% و130% (fontScale في هوية التخزين).
2) حالة التحميل: لقطة قبل اكتمال أول صور (throttle).
3) الصورة المعطوبة: منع ملفات market/*.webp فتظهر بدائل أقسام البطاقات
   و«لم تُحمَّل الصورة» في العارض.
Usage: .venv/bin/python scripts-local/shots-market-r4-images.py
"""
import os
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

OUT = REPO / "reports" / "market-polish-r4"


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


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="shots-img-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink((REPO / "ds" / "sim" / "dist").resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    try:
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 390, "height": 844},
                                device_scale_factor=2, has_touch=True, is_mobile=True)
            for font in (100, 130):
                # المالك: الرئيسية ← قسم ← تفاصيل ← معرض
                fresh(page, url, font)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
                time.sleep(1.8)
                page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
                time.sleep(1.2)
                shot(page, f"p4-market-owner-f{font}-390")
                page.locator('.mds-quick-actions-tile:has-text("التغليف")').first.tap()
                time.sleep(1.2)
                shot(page, f"p4-category-f{font}-390")
                page.locator('[aria-label="رجوع إلى السوق"]').first.tap()
                time.sleep(0.9)
                page.locator(".sim-market-grid2 .mds-listing-card").first.tap()
                time.sleep(1.6)
                shot(page, f"p4-detail-f{font}-390")
                page.locator(".sim-market-gallery").first.tap()
                time.sleep(1.0)
                shot(page, f"p4-viewer-f{font}-390")
                page.locator('.mds-gallery-viewer [aria-label="أغلق الصور"]').first.tap()
                time.sleep(0.8)

                # المورد: إعلاناتي (الأغلفة الحقيقية)
                fresh(page, url, font)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("مخبز الأصيل")').first.tap()
                time.sleep(1.8)
                page.locator('.mds-tab-bar .mds-tab:has-text("إعلاناتي")').first.tap()
                time.sleep(1.2)
                shot(page, f"p4-mine-supplier-f{font}-390")

                # الزائر: سوقه بصوره
                fresh(page, url, font)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("بلا حساب")').first.tap()
                time.sleep(1.8)
                shot(page, f"p4-market-guest-f{font}-390")

            # حالة التحميل: throttling قاسٍ قبل اكتمال الصور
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
            time.sleep(1.4)
            page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
            time.sleep(0.7)
            shot(page, "p4-loading-state-390")
            client.send("Network.emulateNetworkConditions",
                        {"offline": False, "downloadThroughput": -1, "uploadThroughput": -1, "latency": 0})

            # الصورة المعطوبة: منع ملفات السوق فتظهر البدائل
            def block_market(route):
                route.abort()
            page.route("**/market/*.webp", block_market)
            fresh(page, url, 100)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
            time.sleep(1.8)
            page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
            time.sleep(1.4)
            shot(page, "p4-broken-grid-390")
            page.locator(".sim-market-grid2 .mds-listing-card").first.tap()
            time.sleep(1.4)
            shot(page, "p4-broken-detail-390")
            page.locator(".sim-market-gallery").first.tap()
            time.sleep(1.2)
            shot(page, "p4-broken-viewer-390")
            page.unroute("**/market/*.webp", block_market)
    finally:
        server.stop()
    print("done")


if __name__ == "__main__":
    main()
