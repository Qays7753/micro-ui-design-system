#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Element-tight shots for the DIAGNOSIS-PHONE #13/#14 unit review: the
long-caption row and the five-tab bar, at 100% and 200%."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

from common import browser_session, DEFAULT_CONTEXT, LocalServer, wait_lab_ready  # noqa: E402

OUT = Path("/tmp/render/diag13-14")
OUT.mkdir(parents=True, exist_ok=True)


def el_shot(page, selector, name):
    el = page.query_selector(selector)
    if el is None:
        print("NOT FOUND:", selector)
        return
    el.scroll_into_view_if_needed()
    page.wait_for_timeout(250)
    el.screenshot(path=str(OUT / name))
    print("shot", name)


srv = LocalServer(ROOT / "previews" / "ds-lab")
base = srv.start()
try:
    with browser_session("chromium") as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(base + "/standalone.html?view=catalog&tools=1", wait_until="load", timeout=30000)
        wait_lab_ready(page)
        page.wait_for_timeout(300)
        # the long-caption specimen: the ObjectRow whose caption mentions 1178
        el_shot(page, "#object-row .lab-row--full:has-text('1178')", "row-long-100.png")
        el_shot(page, "#tab-bar .lab-bar-stage", "tab-bar-100.png")
        page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
        page.wait_for_timeout(400)
        el_shot(page, "#object-row .lab-row--full:has-text('1178')", "row-long-200.png")
        el_shot(page, "#tab-bar .lab-bar-stage", "tab-bar-200.png")
finally:
    srv.stop()
print("done ->", OUT)
