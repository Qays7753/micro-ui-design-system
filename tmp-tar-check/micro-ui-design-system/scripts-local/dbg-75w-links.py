#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تشخيص هـ.1: لماذا لم تصل الزحزحة القطع إلى 24؟ يطبع scrollLeft
وفئة الرقاقة الأولى ومواضع الرقاقات كاملة."""
import json
import os
import re
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

MEASURE = """() => {
  const row = document.querySelector('.mds-filter-chips--links');
  if (!row) return { row: false };
  const r = row.getBoundingClientRect();
  const chips = [...row.querySelectorAll('.mds-filter-chip')].map((c) => {
    const ri = c.getBoundingClientRect();
    return { label: c.textContent, left: Math.round(ri.left), right: Math.round(ri.right) };
  });
  const first = row.querySelector('.mds-filter-chip');
  return { scrollLeft: row.scrollLeft, over: row.scrollWidth - row.clientWidth,
           firstClass: first ? first.className : null,
           rowLeft: Math.round(r.left), rowRight: Math.round(r.right), chips };
}"""


def simver(font):
    v = 2
    m = re.search(r"DATA_VERSION\s*=\s*(\d+)", (REPO / "ds/sim/src/state/storage.ts").read_text(encoding="utf-8"))
    if m:
        v = int(m.group(1))
    return {"key": f"micro-sim:v{v}", "version": v, "font": font}


SET_FONT = """(args) => { const key = args.key;
  let env = { version: args.version, state: {} };
  try { env = JSON.parse(localStorage.getItem(key)) || env; } catch { }
  env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: args.font } };
  localStorage.setItem(key, JSON.stringify(env)); }"""


def main():
    vw = int(sys.argv[1]) if len(sys.argv) > 1 else 360
    font = int(sys.argv[2]) if len(sys.argv) > 2 else 130
    serve_root = Path(tempfile.mkdtemp(prefix="dbg-links-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink((REPO / "ds/sim/dist").resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    try:
        with browser_session("chromium") as s:
            page = s.page(viewport={"width": vw, "height": 844},
                          device_scale_factor=2, has_touch=True, is_mobile=True)
            page.goto(url, wait_until="load")
            page.evaluate(SET_FONT, simver(font))
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
            time.sleep(1.5)
            page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
            time.sleep(1.8)
            print(json.dumps(page.evaluate(MEASURE), ensure_ascii=False, indent=1))
    finally:
        server.stop()


if __name__ == "__main__":
    main()
