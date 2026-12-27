#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — MARKET-POLISH-R4 الجزء 3ب: لقطات تقرير السوق.

لقطات 390×844 لكل موضع يذكره التقرير: M-01 (روابط الفلاتر صفين — تعارض
قرار 65 مع طلب المالك)، وM-03 القسم، وM-04 النتائج، وM-09 صفحة الإعلان
(البطاقة نصاً في الشبكة)، وM-10 العارض، وM-11 المحفوظة، وS-01 إعلاناتي
(تبويبات الخمسة وصفوفها).
Usage: .venv/bin/python scripts-local/shots-market-r4.py
"""
import json
import os
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

SIM_DIST = REPO / "ds" / "sim" / "dist"
OUT = REPO / "reports" / "market-polish-r4"

JOURNEY = [
    # (اسم الملف، جملة التنقل بلمس، أو None للقطة فقط)
    ("s01-market-owner-390", "owner"),
    ("s02-market-category-390", "cat"),
    ("s03-market-results-390", "filter:verified"),
    ("s04-listing-detail-390", "card"),
    ("s05-gallery-viewer-390", "viewer"),
    ("s06-saved-390", "saved"),
    ("s07-mine-supplier-390", "supplier"),
    ("s08-market-guest-390", "guest"),
]


def shoot(page, name):
    OUT.mkdir(parents=True, exist_ok=True)
    page.screenshot(path=str(OUT / f"{name}.png"))
    print(f"shot: {name}")


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="shots-r4-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink(SIM_DIST.resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    log = []
    try:
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 390, "height": 844},
                                device_scale_factor=2, has_touch=True, is_mobile=True)
            page.goto(url, wait_until="load")
            page.evaluate(
                "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                " for (const r of regs) await r.unregister();"
                " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
            page.evaluate("() => window.localStorage.clear()")
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
            time.sleep(0.4)

            # المالك: M-01 ثم القسم ثم النتائج ثم التفاصيل ثم العارض
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
            time.sleep(1.8)
            page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
            time.sleep(1.2)
            shoot(page, "s01-market-owner-390")
            page.locator('.mds-quick-actions-tile:has-text("التغليف")').first.tap()
            time.sleep(1.2)
            shoot(page, "s02-market-category-390")
            page.locator('[aria-label="رجوع إلى السوق"]').first.tap()
            time.sleep(0.9)
            page.locator('[data-market-quick] .mds-filter-chip:has-text("موثّق")').first.tap()
            time.sleep(1.2)
            shoot(page, "s03-market-results-390")
            # التفاصيل من نتائج موثّق
            page.locator(".sim-market-grid2 .mds-listing-card").first.tap()
            time.sleep(1.4)
            shoot(page, "s04-listing-detail-390")
            page.locator(".sim-market-gallery").first.tap()
            time.sleep(1.0)
            shoot(page, "s05-gallery-viewer-390")
            page.locator('.mds-gallery-viewer [aria-label="أغلق الصور"]').first.tap()
            time.sleep(0.8)
            # المحفوظة من أفعال المالك — رجوعان: من M-09 إلى M-04 ثم إلى M-01
            page.locator('[aria-label="رجوع إلى السوق"]').first.tap()
            time.sleep(0.9)
            page.locator('[aria-label="رجوع إلى السوق"]').first.tap()
            time.sleep(0.9)
            page.locator('.mds-quick-actions-tile:has-text("المحفوظة")').first.tap()
            time.sleep(1.2)
            shoot(page, "s06-saved-390")

            # المورد: إعلاناتي (S-01)
            page.goto(url, wait_until="networkidle")
            page.evaluate("() => window.localStorage.clear()")
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
            time.sleep(0.4)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("مخبز الأصيل")').first.tap()
            time.sleep(1.8)
            page.locator('.mds-tab-bar .mds-tab:has-text("إعلاناتي")').first.tap()
            time.sleep(1.2)
            shoot(page, "s07-mine-supplier-390")

            # الزائر: سوقه
            page.goto(url, wait_until="networkidle")
            page.evaluate("() => window.localStorage.clear()")
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
            time.sleep(0.4)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("بلا حساب")').first.tap()
            time.sleep(1.8)
            shoot(page, "s08-market-guest-390")
    finally:
        server.stop()
    (OUT / "shots-manifest.json").write_text(
        json.dumps([n for n, _ in JOURNEY], ensure_ascii=False, indent=1), encoding="utf-8")
    print("done")


if __name__ == "__main__":
    main()
