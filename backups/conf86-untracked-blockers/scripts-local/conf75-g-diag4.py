#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""conf75-g-diag2.py — تشخيص حجب زر المصدر بعد التمرير إلى المدى."""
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
tmp = Path(tempfile.mkdtemp(prefix="gdiag2-"))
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
    page.wait_for_timeout(1500)
    out = page.evaluate(
        """() => {
          const de = document.documentElement;
          const wide = [];
          for (const el of document.querySelectorAll('*')) {
            const r = el.getBoundingClientRect();
            if (r.width > 400 || r.right > 400 || r.left < -10) {
              wide.push({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 40), w: Math.round(r.width), left: Math.round(r.left), right: Math.round(r.right) });
            }
          }
          return {
            scrollWidth: de.scrollWidth,
            clientWidth: de.clientWidth,
            innerWidth: window.innerWidth,
            wide: wide.slice(0, 12),
          };
        }""")
    print(json.dumps(out, ensure_ascii=False, indent=1))
    b.close()
server.stop()
