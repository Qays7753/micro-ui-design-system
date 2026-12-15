#!/usr/bin/env python3
"""probe-104-capcols.py — يقيس عرض عمود caption للمواضع الباقية + عرض أوسع وحدة ملحومة."""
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

JS = """(sel) => {
  const out = [];
  for (const cap of [...document.querySelectorAll(sel)].slice(0, 4)) {
    const r = cap.getBoundingClientRect();
    // أوسع سطر مرسوم: أكبر rect للعقد النصية داخلها
    let maxLine = 0;
    const walker = document.createTreeWalker(cap, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      const rg = document.createRange();
      rg.selectNodeContents(n);
      for (const x of rg.getClientRects()) if (x.width > maxLine) maxLine = x.width;
    }
    out.push({ w: Math.round(r.width), sw: cap.scrollWidth, maxLine: Math.round(maxLine), text: cap.textContent.trim().slice(0, 32) });
  }
  return out;
}"""

with browser_session("chromium") as session:
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    dsc.enter_role(page, "reviewer", 200)
    for screen, sel in [
        ("adminDriverRecord", ".sim-rows .mds-object-row-caption"),
        ("adminHoldings", ".sim-rows .mds-object-row-caption"),
        ("adminDriverRequests", ".sim-rows .mds-object-row-caption"),
        ("adminDocs", ".sim-rows .mds-object-row-label, .sim-rows .mds-object-row-caption"),
    ]:
        dsc._goto_screen(page, "reviewer", screen)
        page.wait_for_timeout(700)
        print(f"=== {screen} ===")
        for r in page.evaluate(JS, sel):
            print("  ", r)
    dsc.enter_role(page, "owner", 200)
    for screen, sel in [
        ("driverFile", ".sim-rows .mds-object-row-caption"),
        ("movements", ".mds-object-row-time"),
    ]:
        dsc._goto_screen(page, "owner", screen)
        page.wait_for_timeout(700)
        print(f"=== {screen} ===")
        for r in page.evaluate(JS, sel):
            print("  ", r)
server.stop()
