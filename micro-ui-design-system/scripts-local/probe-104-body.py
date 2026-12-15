#!/usr/bin/env python3
"""probe-104-body.py — هندسة body/html وأوسع محتوى في سجل السائق f200."""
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
  const b = document.body, h = document.documentElement;
  const info = {
    vw, scrollX: window.scrollX,
    htmlSW: h.scrollWidth, bodySW: b.scrollWidth,
    bodyL: Math.round(b.getBoundingClientRect().left),
    rootKids: [...b.children].map((k) => {
      const r = k.getBoundingClientRect();
      return { tag: k.tagName + '.' + String(k.className).split(' ')[0], l: Math.round(r.left), rgt: Math.round(r.right), sw: k.scrollWidth };
    }),
  };
  // كل عنصر يمتد يمين vw+1 أو يسار -1 (بلا استثناء scroller)
  const wide = [];
  for (const el of document.querySelectorAll('.mds-context-bar, .mds-context-bar *')) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && (r.left < -1 || r.right > vw + 1)) {
      wide.push({ l: Math.round(r.left), rgt: Math.round(r.right), w: Math.round(r.width), ovx: cs.overflowX, tag: el.tagName + '.' + String(el.className).split(' ')[0], text: (el.textContent || '').trim().slice(0, 24) });
    }
  }
  info.wideCount = wide.length;
  info.wide = wide.slice(0, 10);
  return info;
}"""

with browser_session("chromium") as session:
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    dsc.enter_role(page, "reviewer", 200)
    dsc._goto_screen(page, "reviewer", "adminDriverRecord")
    page.wait_for_timeout(900)
    import json
    print(json.dumps(page.evaluate(JS), ensure_ascii=False, indent=1)[:2400])
server.stop()
