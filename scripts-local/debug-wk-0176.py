#!/usr/bin/env python3
"""debug-wk-0176.py — تشخيص: ماذا يظهر على المرآة في ويبكِت بعد التحميل؟"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

url = sys.argv[1]

with browser_session("webkit") as session:
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
    errors = []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(url, wait_until="load")
    print("after load, url:", page.url)
    page.wait_for_timeout(2500)
    state = page.evaluate(
        """() => ({
          title: document.title,
          bodyLen: (document.body.textContent || '').length,
          bodyHead: (document.body.textContent || '').trim().slice(0, 120),
          version: document.querySelector('.sim-version')?.textContent ?? null,
          roleScreen: Boolean(document.querySelector('[data-sim-role-screen]')),
          splash: Boolean(document.querySelector('[data-sim-splash]')),
          appRoot: Boolean(document.querySelector('.sim-app')),
          rootChildren: document.body.children.length,
          scripts: [...document.querySelectorAll('script')].map(s => s.src.split('/').slice(-1)[0]),
        })""")
    print("STATE:", state)
    print("ERRORS:", errors[:8])
