#!/usr/bin/env python3
"""probe-s3-guest-supplier.py — فحب الزائر والمورد في السوق (S3): الزائر
يحتفظ بSearchField تحت GuestShell (القرار 40)، والمورد بلا بحث (21.1)."""
import importlib.util
import os
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import LocalServer, browser_session  # noqa: E402

serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
os.symlink((ROOT / "ds" / "sim" / "dist").resolve(), serve_root / "micro-ui-design-system")
server = LocalServer(serve_root)
base = server.start()

errors = []
with browser_session("chromium") as session:
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    dsc.enter_role(page, "guest", 100)
    page.wait_for_timeout(700)
    guest = page.evaluate("""() => ({
      searchField: !!document.querySelector('.mds-search-field'),
      searchVisible: (() => { const f = document.querySelector('.mds-search-field'); return f ? !!f.offsetParent : false; })(),
      box: !!document.querySelector('.mds-context-bar-box'),
      cards: document.querySelectorAll('.mds-listing-card').length,
    })""")
    print("GUEST_MARKET:", guest)

    dsc.enter_role(page, "supplier", 100)
    page.wait_for_timeout(700)
    supplier = page.evaluate("""() => ({
      searchField: !!document.querySelector('.mds-search-field'),
      box: !!document.querySelector('.mds-context-bar-box'),
      cards: document.querySelectorAll('.mds-listing-card').length,
    })""")
    print("SUPPLIER_MARKET:", supplier)
    print("CONSOLE_ERRORS:", len(errors))
server.stop()
