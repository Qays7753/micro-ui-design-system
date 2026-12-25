#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""conf75-a2-cell.py — فحص DOM خلية P3: من أين يأتي الرقم الشارد بعد «د»."""
import json, os, sys, tempfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
os.chdir(ROOT)
import importlib.util
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from playwright.sync_api import sync_playwright

DIST = (ROOT / "ds/sim/dist").resolve()
tmp = Path(tempfile.mkdtemp(prefix="cell-"))
link = tmp / "micro-ui-design-system"
os.symlink(DIST, link)
from common import LocalServer
server = LocalServer(tmp)
base = server.start()
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    dsc.enter_role(page, "owner", 100)
    dsc.tap(page, '.mds-tab-bar button:has-text("المالية")', "المالية")
    page.wait_for_timeout(1300)
    print(page.evaluate("() => document.querySelector('.sim-p3-cells .mds-metric')?.outerHTML?.slice(0, 1400)"))
    b.close()
server.stop()
