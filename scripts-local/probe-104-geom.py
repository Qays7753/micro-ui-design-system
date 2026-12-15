#!/usr/bin/env python3
"""probe-104-geom.py — هندسة سلسلة الشاشة في سجل السائق f200 + مقارنة بشاشة السائقين."""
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
  const vw = document.documentElement.clientWidth;
  const chain = [];
  let el = document.querySelector('.sim-screen-host');
  for (let i = 0; i < 5 && el; i++, el = el.parentElement) {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    chain.push({ tag: el.tagName + '.' + String(el.className).split(' ')[0], l: Math.round(r.left), rgt: Math.round(r.right), w: Math.round(r.width), scrollW: el.scrollWidth, ovx: cs.overflowX, ml: cs.marginLeft, mr: cs.marginRight, pad: cs.padding });
  }
  const layers = [...document.querySelectorAll('.sim-screen-host > *')].map((x) => {
    const r = x.getBoundingClientRect();
    return { tag: x.tagName + '.' + String(x.className).split(' ')[0], l: Math.round(r.left), rgt: Math.round(r.right), w: Math.round(r.width) };
  });
  return { vw, scrollX: window.scrollX, chain, layers };
}"""

with browser_session("chromium") as session:
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    dsc.enter_role(page, "reviewer", 200)
    for screen in ("drivers", "adminDriverRecord"):
        dsc._goto_screen(page, "reviewer", screen)
        page.wait_for_timeout(800)
        r = page.evaluate(JS)
        root_font = page.evaluate("() => document.documentElement.style.fontSize || getComputedStyle(document.documentElement).fontSize")
        print(f"=== {screen} === scrollX={r['scrollX']} rootFont={root_font}")
        for c in r["chain"]:
            print("  chain:", c)
        for l in r["layers"]:
            print("  layer:", l)
server.stop()
