#!/usr/bin/env python3
"""probe-104-timing.py — يقيس إزاحة شاشة سجل السائق عند f200 بتوقيتات متعددة بعد الوصول."""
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
  const host = document.querySelector('.sim-screen-host');
  const layer = document.querySelector('.sim-screen-layer:not(.sim-screen-layer--leaving)');
  const all = [...document.querySelectorAll('.sim-screen-host, .sim-screen-host *')];
  const bad = [];
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && (r.left < -1 || r.right > vw + 1)) {
      const cs = getComputedStyle(el);
      bad.push({ tag: el.tagName + '.' + String(el.className).split(' ')[0], left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), transform: cs.transform !== 'none' ? cs.transform.slice(0, 40) : null, text: (el.textContent || '').trim().slice(0, 30) });
    }
  }
  return { vw, host: host ? Math.round(host.getBoundingClientRect().left) + '..' + Math.round(host.getBoundingClientRect().right) : null, layerT: layer ? getComputedStyle(layer).transform.slice(0, 50) : null, bad: bad.slice(0, 8) };
}"""

with browser_session("chromium") as session:
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    dsc.enter_role(page, "reviewer", 200)
    ok = dsc._goto_screen(page, "reviewer", "adminDriverRecord")
    print("goto:", ok)
    for ms in (50, 300, 700, 1200, 2000, 3000):
        page.wait_for_timeout(ms if ms == 50 else ms - prev if False else 0)
        r = page.evaluate(JS)
        print(f"t+{ms}ms: vw={r['vw']} host={r['host']} layerT={r['layerT']} bad={len(r['bad'])}")
        for b in r["bad"][:4]:
            print("    ", b)
        page.wait_for_timeout(0)
        prev = ms
server.stop()
