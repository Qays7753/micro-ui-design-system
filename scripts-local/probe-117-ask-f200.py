#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-117-ask-f200.py — لماذا يفشل 13.1 على كروميوم عند f200 (supplier:ask)?
يعيد خطوات الأداة نفسها (الخدمة المحلية + enter_role + _goto_screen)، ثم
يقيس سلسلة الرأس وكل ما يتجاوز الصفحة داخل نطاق اللوحة.
"""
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

REPORT = ROOT / "reports" / "ds-a14" / "probe-117-ask-f200.json"
SIM_DIST = ROOT / "ds" / "sim" / "dist"

MEASURE_JS = """(scopeSel) => {
  const vw = document.documentElement.clientWidth;
  const pick = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return {sel: el.tagName.toLowerCase() + '.' + (el.className||'').toString().split(/\\s+/).slice(0,2).join('.'),
            x: Math.round(r.x), right: Math.round(r.right), w: Math.round(r.width),
            maxw: cs.maxWidth, minw: cs.minWidth, scrollW: el.scrollWidth};
  };
  const chain = ['.mds-sheet-panel', '.mds-sheet-scrim', '.mds-ask-panel',
                  '.mds-ask-panel-header', '.mds-ask-panel-header-lead',
                  '.mds-ask-panel-symbol', '.mds-ask-context-chip',
                  '.mds-ask-context-chip-text', '.mds-ask-panel-header-trail',
                  '.mds-ask-panel-box']
    .map((s) => { const el = document.querySelector(s); return el ? pick(el) : {sel: s, missing: true}; });
  const scope = document.querySelector(scopeSel) || document;
  const bad = [];
  for (const el of scope.querySelectorAll('*')) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && (r.x < -0.6 || r.right > vw + 0.6)) {
      bad.push(pick(el));
    }
  }
  return {vw, dir: document.dir, chain, overflows: bad.slice(0, 14)};
}"""


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="ds-probe-serve-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink(SIM_DIST.resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = base + "/micro-ui-design-system/"
    out = {"engine": "chromium"}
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
            ok = dsc._goto_screen(page, "supplier", "ask")
            out["goto_ok"] = ok
            page.wait_for_timeout(700)
            out["measure_f200"] = page.evaluate(MEASURE_JS, "[data-ds-check=\"ask-panel\"]")
            # نفس الحالة عند 100% للمقارنة
            page.evaluate("() => { document.documentElement.style.fontSize = '100%'; }")
            page.wait_for_timeout(400)
            out["measure_f100"] = page.evaluate(MEASURE_JS, "[data-ds-check=\"ask-panel\"]")
    finally:
        server.stop()
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(out, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
