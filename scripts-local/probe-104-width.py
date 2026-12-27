#!/usr/bin/env python3
"""probe-104-width.py — يقيس عرض عمود caption للصفوف الملتفة على شاشة التوصيل f200."""
import importlib.util
import os
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import LocalServer, browser_session  # noqa: E402

serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
os.symlink((ROOT / "ds" / "sim" / "dist").resolve(), serve_root / "micro-ui-design-system")
server = LocalServer(serve_root)
base = server.start()

JS = """() => {
  const rows = [...document.querySelectorAll('.sim-needs-row .mds-object-row')].slice(0, 4);
  return rows.map((row) => {
    const cap = row.querySelector('.mds-object-row-caption');
    const text = row.querySelector('.mds-object-row-text');
    const end = row.querySelector('.mds-object-row-end');
    const rr = row.getBoundingClientRect();
    return {
      rowW: Math.round(rr.width),
      capW: cap ? Math.round(cap.getBoundingClientRect().width) : null,
      textW: text ? Math.round(text.getBoundingClientRect().width) : null,
      endW: end ? Math.round(end.getBoundingClientRect().width) : null,
      capText: cap ? cap.textContent.trim().slice(0, 34) : null,
      ow: cap ? getComputedStyle(cap).overflowWrap : null,
    };
  });
}"""

with browser_session("chromium") as session:
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    dsc.enter_role(page, "owner", 200)
    dsc._goto_screen(page, "owner", "delivery")
    page.wait_for_timeout(600)
    for r in page.evaluate(JS):
        print(r)
server.stop()
