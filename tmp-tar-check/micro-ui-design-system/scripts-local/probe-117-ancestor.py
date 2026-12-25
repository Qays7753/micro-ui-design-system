#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-117-ancestor.py — من هو الحاوي الذي جعل اللوحة 517؟
يمشي من .mds-sheet-panel صعوداً إلى html ويطبع لكل سلف: العرض، الموضع،
transform، وoverflow — لتحديد من صنع عرض 517 ومن صار containing block
للثابت (.mds-sheet)."""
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

REPORT = ROOT / "reports" / "ds-a14" / "probe-117-ancestor.json"
SIM_DIST = Path(os.environ.get("PROBE_SIM_DIST", ROOT / "ds" / "sim" / "dist"))

ANCESTORS_JS = """() => {
  const vw = document.documentElement.clientWidth;
  const out = [];
  let el = document.querySelector('.mds-sheet-panel');
  let guard = 0;
  while (el && guard++ < 40) {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    out.push({cls: (el.className || el.tagName).toString().slice(0, 90),
              x: Math.round(r.x), right: Math.round(r.right), w: Math.round(r.width),
              pos: cs.position, transform: cs.transform !== 'none' ? cs.transform.slice(0, 40) : 'none',
              overflow: cs.overflow, minw: cs.minWidth, maxw: cs.maxWidth,
              display: cs.display});
    el = el.parentElement;
  }
  return {vw, ancestors: out};
}"""


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="ds-probe-serve-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink(SIM_DIST.resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = base + "/micro-ui-design-system/"
    out = {}
    label = os.environ.get("PROBE_LABEL", "current")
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
            out["f200"] = page.evaluate(ANCESTORS_JS)
            out["fix_suggest"] = page.evaluate("""() => {
              // ماذا لو ضبطنا min-inline-size:0 على .mds-ask-panel-header وmds-ask-panel وmds-sheet-body؟
              const sheet = document.querySelector('.mds-sheet');
              const panel = document.querySelector('.mds-sheet-panel');
              return {sheetW: Math.round(sheet.getBoundingClientRect().width),
                      sheetPos: getComputedStyle(sheet).position,
                      sheetParentCls: (sheet.parentElement.className||sheet.parentElement.tagName).toString().slice(0,90),
                      sheetParentW: Math.round(sheet.parentElement.getBoundingClientRect().width),
                      sheetParentPos: getComputedStyle(sheet.parentElement).position,
                      sheetParentTransform: getComputedStyle(sheet.parentElement).transform,
                      panelMinW: getComputedStyle(panel).minWidth,
                      panelOverflow: getComputedStyle(panel).overflow,
                      };
            }""")
    finally:
        server.stop()
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    out_path = REPORT if label == "current" else Path(str(REPORT).replace(".json", f"-{label}.json"))
    out_path.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(out, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
