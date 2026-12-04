#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MA5 shots: the manage-composition section and the open form sheet."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

from common import browser_session, DEFAULT_CONTEXT, LocalServer, wait_lab_ready  # noqa: E402

OUT = Path("/tmp/render/ma5")
OUT.mkdir(parents=True, exist_ok=True)

srv = LocalServer(ROOT / "previews" / "ds-lab")
base = srv.start()
try:
    with browser_session("chromium") as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(base + "/standalone.html?view=catalog&tools=1", wait_until="load", timeout=30000)
        wait_lab_ready(page)
        page.wait_for_timeout(300)
        page.evaluate("() => document.getElementById('manage-compose').scrollIntoView({ block: 'start' })")
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / "ma5-section.png"), clip={"x": 0, "y": 0, "width": 360, "height": 780})
        # open the form sheet (the first row of the section) — a REAL
        # playwright click (usePress rides pointer events; a synthetic DOM
        # click() never fires them)
        row = page.query_selector("#manage-compose .mds-object-row")
        row.click()
        page.wait_for_timeout(500)
        page.screenshot(path=str(OUT / "ma5-form-sheet.png"), clip={"x": 0, "y": 0, "width": 360, "height": 780})
        # show more revealed
        more = page.query_selector(".mds-sheet button:has-text('إظهار المزيد')")
        if more:
            more.click()
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / "ma5-form-more.png"), clip={"x": 0, "y": 0, "width": 360, "height": 780})
        print("shots done ->", OUT)
finally:
    srv.stop()
