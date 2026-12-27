#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-117-world.py — من الذي فتح وثيقة العرض 517 في الشجرة القديمة؟
يقيس: scrollWidth للوثيقة، وأول عنصر يتجاوز حافة الشاشة (على مسرح الشاشة
تحت الورقة) — قبل فتح اسأل وبعده، على البناء القديم والحالي."""
import json
import os
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

import importlib.util  # noqa: E402
from common import LocalServer, browser_session  # noqa: E402

_spec = importlib.util.spec_from_file_location(
    "dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec)
sys.modules["dsc"] = dsc
_spec.loader.exec_module(dsc)

SIM_DIST = Path(os.environ.get("PROBE_SIM_DIST", ROOT / "ds" / "sim" / "dist"))

WORLD_JS = """() => {
  const vw = document.documentElement.clientWidth;
  const doc = document.documentElement;
  const sl = doc.scrollLeft;
  const bad = [];
  for (const el of doc.querySelectorAll('*')) {
    const r = el.getBoundingClientRect();
    // إحداثيات العالم: ما قبل التمرير (r.x - scrollLeft)
    const wx = r.x + sl;
    const wright = r.right + sl;
    if (r.width > 0 && r.height > 0 && (wx < -0.6 || wright > vw + 0.6)) {
      const cs = getComputedStyle(el);
      bad.push({cls: (el.className || el.tagName).toString().slice(0, 70),
                x: Math.round(wx), right: Math.round(wright), w: Math.round(r.width),
                pos: cs.position, z: cs.zIndex});
    }
  }
  const scr = doc.querySelector('[data-sim-screen]');
  return {vw, scrollW: doc.scrollWidth, clientW: doc.clientWidth,
          scrollL: sl, screen: scr ? scr.getAttribute('data-sim-screen') : null,
          overflows: bad.slice(0, 12)};
}"""


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="ds-probe-serve-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink(SIM_DIST.resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = base + "/micro-ui-design-system/"
    out = {}
    try:
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 360, "height": 780},
                                device_scale_factor=3, has_touch=True, is_mobile=True)
            page.goto(url, wait_until="load")
            page.evaluate(
                "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                " for (const r of regs) await r.unregister();"
                " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
            page.wait_for_timeout(400)
            dsc.enter_role(page, "supplier", 200)
            # مسرح ما قبل اسأل: الشاشة التي هبط عليها المورد
            page.wait_for_timeout(1200)
            out["landing"] = page.evaluate(WORLD_JS)
            ok = dsc._goto_screen(page, "supplier", "ask")
            out["goto_ok"] = ok
            page.wait_for_timeout(700)
            out["ask"] = page.evaluate(WORLD_JS)
    finally:
        server.stop()
    label = os.environ.get("PROBE_LABEL", "world")
    rp = ROOT / "reports" / "ds-a14" / f"probe-117-world-{label}.json"
    rp.parent.mkdir(parents=True, exist_ok=True)
    rp.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(out, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
