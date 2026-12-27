#!/usr/bin/env python3
"""probe-104-driverswide.py — يبحث عن عنصر أعرض من 360 في شاشة السائقين f200 (مصدر scrollWidth 373)."""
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
  const docW = document.documentElement.scrollWidth;
  const hits = [];
  const depth = (el) => { let d = 0, p = el; while (p.parentElement) { d++; p = p.parentElement; } return d; };
  for (const el of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    let hit = null;
    if (r.width > 0 && (r.left < -1 || r.right > vw + 1)) {
      hit = { l: Math.round(r.left), rgt: Math.round(r.right), w: Math.round(r.width), sw: el.scrollWidth, tag: el.tagName + '.' + String(el.className).split(' ')[0], text: (el.textContent || '').trim().slice(0, 30) };
    } else if (el.scrollWidth > Math.round(r.width) + 1 && r.width > 0) {
      hit = { l: Math.round(r.left), rgt: Math.round(r.right), w: Math.round(r.width), sw: el.scrollWidth, scrollOf: true, tag: el.tagName + '.' + String(el.className).split(' ')[0], text: (el.textContent || '').trim().slice(0, 30) };
    }
    if (hit) { hit.d = depth(el); hits.push(hit); }
  }
  hits.sort((a, b) => b.d - a.d);
  return { vw, docW, scrollX: window.scrollX, out: hits.slice(0, 12) };
}"""

with browser_session("chromium") as session:
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    dsc.enter_role(page, "reviewer", 200)
    dsc._goto_screen(page, "reviewer", "adminDriverRecord")
    page.wait_for_timeout(800)
    r = page.evaluate(JS)
    print(f"vw={r['vw']} docW={r['docW']} scrollX={r['scrollX']}")
    for x in r["out"]:
        print(" ", x)
server.stop()
