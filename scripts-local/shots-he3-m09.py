#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — هـ.3: لقطات M-09 كاملة بالتمرير (صفحة كاملة) لمنتج
بشرائح وخيارات (تمر مجهول ممتاز — تسعير حسب الكمية وخياران) بخطي
100 و200% محركين.
Usage: .venv/bin/python scripts-local/shots-he3-m09.py
"""
import os
import re
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

OUT = REPO / "reports" / "market-j-r4"


def _sim_version_args(font):
    v = 2
    try:
        src = REPO / "ds" / "sim" / "src" / "state" / "storage.ts"
        m = re.search(r"DATA_VERSION\s*=\s*(\d+)", src.read_text(encoding="utf-8"))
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
    serve_root = Path(tempfile.mkdtemp(prefix="shots-he3-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink((REPO / "ds" / "sim" / "dist").resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                page = session.page(viewport={"width": 390, "height": 844},
                                    device_scale_factor=2, has_touch=True, is_mobile=True)
                for font in (100, 200):
                    fresh(page, url, font)
                    # المالك ← تبويب السوق ← إعلان بشرائح وخيارات (20945).
                    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
                    time.sleep(1.6)
                    page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
                    time.sleep(1.4)
                    card = page.locator('.mds-listing-card:has-text("تمر مجهول ممتاز")').first
                    card.scroll_into_view_if_needed()
                    time.sleep(0.4)
                    card.tap()
                    page.wait_for_selector('[data-sim-screen-body="marketListing"]', timeout=15000)
                    time.sleep(1.0)
                    OUT.mkdir(parents=True, exist_ok=True)
                    name = f"j-he3-m09-f{font}-390" if engine == "chromium" else f"j-he3-m09-f{font}-390-{engine}"
                    page.screenshot(path=str(OUT / f"{name}.png"), full_page=True)
                    print(f"shot: {name}", flush=True)
        print("done")
    finally:
        server.stop()


if __name__ == "__main__":
    main()
