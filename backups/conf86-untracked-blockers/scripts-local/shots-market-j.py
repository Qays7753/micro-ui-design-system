#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — المرحلة ج (القرار 75هـ): لقطات كل بند.
هـ.5: شبكة أقسام M-01 بالدوائر التركوازية (75ز) بخط 100 و200%.
Usage: .venv/bin/python scripts-local/shots-market-j.py he5
"""
import sys
import os
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

OUT = REPO / "reports" / "market-j-r4"


def _sim_version_args(font):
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
    which = sys.argv[1] if len(sys.argv) > 1 else "he5"
    serve_root = Path(tempfile.mkdtemp(prefix="shots-j-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink((REPO / "ds" / "sim" / "dist").resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    try:
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 390, "height": 844},
                                device_scale_factor=2, has_touch=True, is_mobile=True)
            if which == "he5":
                for font in (100, 200):
                    # المالك ← تبويب السوق ← شبكة الأقسام (دوائر 75ز)
                    fresh(page, url, font)
                    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
                    time.sleep(1.6)
                    page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
                    time.sleep(1.4)
                    page.locator('.mds-quick-actions-grid--rows-2').first.scroll_into_view_if_needed()
                    time.sleep(0.6)
                    shot(page, f"j-he5-categories-f{font}-390")
            if which == "he1":
                for font in (100, 200):
                    # المالك ← تبويب السوق ← شريط الفلاتر السريعة (75و)
                    fresh(page, url, font)
                    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
                    time.sleep(1.6)
                    page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
                    time.sleep(1.4)
                    page.locator('.mds-filter-chips--links').first.scroll_into_view_if_needed()
                    time.sleep(0.6)
                    shot(page, f"j-he1-quicklinks-f{font}-390")
            if which == "he2":
                for font in (100, 200):
                    # المالك ← السوق ← «أحدث الإعلانات» — بطاقات هـ.2
                    # (4:3 وعنوان وسعر وسطر ميتا واحد بشارة موثّق وحدها)
                    fresh(page, url, font)
                    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
                    time.sleep(1.6)
                    page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
                    time.sleep(1.4)
                    page.locator('.sim-market-grid2').first.scroll_into_view_if_needed()
                    page.locator('.sim-market-grid2 .mds-listing-card').first.wait_for(
                        state="visible", timeout=8000)
                    time.sleep(0.8)
                    shot(page, f"j-he2-cards-f{font}-390")
        print("done")
    finally:
        server.stop()


if __name__ == "__main__":
    main()
