#!/usr/bin/env python3
"""probe-104-overflow.py — يجد أوسع عنصر في adminDriverRecord عند f200 (مصدر فيض 373px)."""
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
  const host = document.querySelector('.sim-screen-host');
  const out = { hostW: host ? Math.round(host.getBoundingClientRect().width) : null, wide: [] };
  const all = [...document.querySelectorAll('.sim-screen *')];
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.width > 340) {
      const chain = [];
      let p = el;
      for (let i = 0; i < 4 && p; i++, p = p.parentElement) chain.push(p.className ? p.tagName + '.' + String(p.className).split(' ')[0] : p.tagName);
      out.wide.push({ w: Math.round(r.width), text: (el.textContent || '').trim().slice(0, 40), el: chain.join(' < ') });
    }
  }
  out.wide.sort((a, b) => b.w - a.w);
  return out;
}"""

with browser_session("chromium") as session:
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    dsc.enter_role(page, "reviewer", 200)
    dsc._goto_screen(page, "reviewer", "adminDriverRecord")
    page.wait_for_timeout(600)
    r = page.evaluate(JS)
    print("hostW:", r["hostW"])
    for w in r["wide"][:12]:
        print(f"  {w['w']}px «{w['text']}» | {w['el'][:100]}")
server.stop()
