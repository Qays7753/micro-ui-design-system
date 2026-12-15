#!/usr/bin/env python3
"""probe-stripe-1334.py — يفحص فشل الفحص 34 الجديد على شاشة الطلبات:
أي عنصر بلون التراكوتا داخل ObjectRow واحد (يحمل 4)."""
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
  const out = [];
  for (const row of [...document.querySelectorAll('.mds-object-row')]) {
    const sig = [];
    for (const el of row.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const cols = [cs.color, cs.backgroundColor, cs.borderTopColor, cs.borderBottomColor];
      const terr = cols.some((c) => {
        const m = /rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)/.exec(c || '');
        if (!m) return false;
        const [rr, gg, bb] = [+m[1], +m[2], +m[3]];
        return rr > 150 && gg < 130 && bb < 120 && rr - gg > 40;
      });
      if (terr) sig.push(el.className.toString().slice(0, 60) + ' | ' + (el.textContent || '').trim().slice(0, 24) + ' | ' + cs.color + '/' + cs.backgroundColor);
    }
    if (sig.length > 1) out.push({ row: row.className.toString().slice(0, 70), label: (row.querySelector('.mds-object-row-label')?.textContent || '').trim().slice(0, 40), count: sig.length, sig });
  }
  return out;
}"""

with browser_session("chromium") as session:
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    dsc.enter_role(page, "owner", 100)
    dsc._goto_screen(page, "owner", "orders")
    page.wait_for_timeout(800)
    for r in page.evaluate(JS):
        print("ROW:", r["row"], "| label:", r["label"])
        for s in r["sig"]:
            print("   ", s)
server.stop()
