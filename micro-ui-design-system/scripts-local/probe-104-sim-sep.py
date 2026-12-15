#!/usr/bin/env python3
"""probe-104-sim-sep.py — يجد عقد «،» و«·» على أسطرها في شاشة معينة.

يستورد مساعدات الأداة نفسها (لا يعيد اختراع التنقل):
  .venv/bin/python scripts-local/probe-104-sim-sep.py <role> <screen> [100|200]
يطبع كل عقدة نصية تحوي «،» أو «·» مع عدد الجيران قبلها/بعدها على سطرها المرسوم.
b=0 أو a=0 يعني أن الفاصل على حافة سطر مرسوم (فشل الفحص 9).
"""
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

role = sys.argv[1] if len(sys.argv) > 1 else "owner"
screen = sys.argv[2] if len(sys.argv) > 2 else "bookingForm"
font = int(sys.argv[3]) if len(sys.argv) > 3 else 100

JS = r"""
() => {
  const out = [];
  const vis = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const scope = document.querySelector('[data-sim-screen]') || document.body;
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const txt = n.textContent;
    if (!txt || (!txt.includes('،') && !txt.includes('·'))) continue;
    const el = n.parentElement;
    if (!el || !vis(el)) continue;
    const r = document.createRange();
    r.setStart(n, 0); r.setEnd(n, txt.length);
    const rects = [...r.getClientRects()].filter((x) => x.width > 0 && x.height > 0);
    if (!rects.length) continue;
    const band = rects[0];
    let before = 0, after = 0;
    const w2 = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    let m;
    while ((m = w2.nextNode())) {
      if (m === n || !m.textContent.trim()) continue;
      const e2 = m.parentElement;
      if (!e2 || !vis(e2)) continue;
      const r2 = document.createRange();
      r2.setStart(m, 0); r2.setEnd(m, m.textContent.length);
      for (const x of r2.getClientRects()) {
        if (x.width <= 0) continue;
        if (x.top < band.bottom - 1 && band.top < x.bottom - 1) {
          if (x.right > band.right + 1) before++;
          if (x.left < band.left - 1) after++;
        }
      }
    }
    const chain = [];
    let p = el;
    for (let i = 0; i < 4 && p; i++, p = p.parentElement) chain.push(p.className ? p.tagName + '.' + String(p.className).split(' ')[0] : p.tagName);
    out.push({ txt: txt.trim().slice(0, 40), before, after, lines: rects.length, el: chain.join(' < ') });
  }
  return out;
}
"""

serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
link = serve_root / "micro-ui-design-system"
os.symlink((ROOT / "ds" / "sim" / "dist").resolve(), link)
server = LocalServer(serve_root)
base = server.start()
url = base + "/micro-ui-design-system/"

with browser_session("chromium") as session:
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.goto(url, wait_until="load")
    page.evaluate(
        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
        " for (const r of regs) await r.unregister();"
        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    dsc.enter_role(page, role, font)
    ok = dsc._goto_screen(page, role, screen)
    print(f"goto {screen}: {ok}, current={dsc.current_screen(page)}")
    page.wait_for_timeout(600)
    rows = page.evaluate(JS)
    for r in rows:
        mark = " <<<" if (r["before"] == 0 or r["after"] == 0) else ""
        print(f"b={r['before']} a={r['after']} lines={r['lines']} «{r['txt']}» | {r['el'][:110]}{mark}")
server.stop()
