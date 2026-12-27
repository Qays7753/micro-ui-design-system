#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يقصّ منطقة شبكة الصناديق من لقطتي أ.1 (100/200) بتحديد موضع #finance-funds
من DOM مباشرة، ثم يتحقق بصرياً عبر VLM."""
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
from PIL import Image

DIST = (ROOT / "ds/sim/dist").resolve()
OUT = ROOT / "reports" / "conf75-a1-shots"
tmp = Path(tempfile.mkdtemp(prefix="a1c-serve-"))
link = tmp / "micro-ui-design-system"
os.symlink(DIST, link)
from common import LocalServer

server = LocalServer(tmp)
base = server.start()
url = base + "/micro-ui-design-system/"
crops = {}
with sync_playwright() as p:
    browser = p.chromium.launch()
    for font in (100, 200):
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        page.goto(url, wait_until="load")
        dsc.enter_role(page, "owner", font)
        dsc.tap(page, '.mds-tab-bar button:has-text("المالية")', "تبويب المالية")
        page.wait_for_timeout(1200)
        box = page.evaluate(
            "() => { const el = document.querySelector('#finance-funds');"
            " if (!el) return null; const r = el.getBoundingClientRect();"
            " const y = window.scrollY; return { top: Math.max(0, Math.floor(r.top + y - 8)), bottom: Math.ceil(r.bottom + y + 8) }; }")
        full = OUT / f"a1-finance-f{font}.png"
        im = Image.open(full)
        crop = im.crop((0, box["top"], 390, min(box["bottom"], im.size[1])))
        path = OUT / f"a1-funds-only-f{font}.png"
        crop.save(path)
        crops[font] = {"box": box, "path": str(path), "size": crop.size}
        ctx.close()
    browser.close()
server.stop()
print(json.dumps(crops, ensure_ascii=False))
