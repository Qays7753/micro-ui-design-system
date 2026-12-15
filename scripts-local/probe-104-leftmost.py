#!/usr/bin/env python3
"""probe-104-leftmost.py — أصغر عنصر يساراً في سجل السائق f200 (مصدر الدفع اليساري)."""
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
  // أعِد التمرير إلى أقصى اليمين (صفر منطقي) ثم اجمع أصغر الحواف اليسرى
  try { document.documentElement.scrollLeft = 0; document.body.scrollLeft = 0; } catch {}
  const all = [...document.querySelectorAll('body *')];
  const rows = [];
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.width <= 0) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    rows.push({ l: Math.round(r.left * 10) / 10, rgt: Math.round(r.right), w: Math.round(r.width), tag: el.tagName + '.' + String(el.className).split(' ')[0], text: (el.textContent || '').trim().slice(0, 26) });
  }
  rows.sort((a, b) => a.l - b.l);
  return { scrollX: window.scrollX, leftmost: rows.slice(0, 8) };
}"""

with browser_session("chromium") as session:
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    dsc.enter_role(page, "reviewer", 200)
    dsc._goto_screen(page, "reviewer", "adminDriverRecord")
    page.wait_for_timeout(800)
    r = page.evaluate(JS)
    print("scrollX after reset:", r["scrollX"])
    for x in r["leftmost"]:
        print(f"  left={x['l']} right={x['rgt']} w={x['w']} {x['tag']} «{x['text']}»")
server.stop()
