#!/usr/bin/env python3
"""shot-a6.py — لقطة خلايا فلاتر دليل السائقين على 390 لرؤية ما رآه المراجع."""
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

SIM_DIST = Path(__file__).resolve().parent.parent / "ds" / "sim" / "dist"
import tempfile
serve_root = Path(tempfile.mkdtemp(prefix="a6-shot-"))
link = serve_root / "micro-ui-design-system"
link.symlink_to(SIM_DIST.resolve())
server = LocalServer(serve_root)
url = f"{server.start()}/micro-ui-design-system/"
try:
    with browser_session("chromium") as session:
        page = session.page(viewport={"width": 390, "height": 844}, device_scale_factor=2,
                            has_touch=True, is_mobile=True)
        page.goto(url, wait_until="load")
        page.wait_for_selector("[data-sim-role-screen]", timeout=8000)
        page.locator("[data-sim-role-screen] .mds-object-row", has_text="ورشة الياسمين").first.tap()
        time.sleep(1.2)
        tab = page.locator('[role="tab"]', has_text="التوصيل").first
        tab.wait_for(state="visible", timeout=8000)
        tab.tap()
        time.sleep(1.2)
        tile = page.locator('.mds-quick-actions-tile-label', has_text="دليل السائقين").first
        tile.wait_for(state="visible", timeout=8000)
        tile.tap()
        time.sleep(1.5)
        page.locator(".sim-delivery-cells").screenshot(path="logs/a6-filters.png")
        print("saved logs/a6-filters.png")
finally:
    server.stop()
