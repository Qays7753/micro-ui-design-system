#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار هـ.1 — عمق قطع الرقاقة الحدية عبر العروض والخطوط.
هل القطع الطبيعي < 24 دائماً أم حظ؟"""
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

MEASURE = """(args) => {
  const row = document.querySelector('.mds-filter-chips--links');
  if (!row) return { row: false };
  const r = row.getBoundingClientRect();
  const chips = [...row.querySelectorAll('.mds-filter-chip')].map((c) => {
    const ri = c.getBoundingClientRect();
    return { label: c.textContent, left: Math.round(ri.left), right: Math.round(ri.right) };
  });
  const cut = chips.filter((c) => c.left < r.left - 1 && c.right > r.left)
                   .map((c) => Math.round(c.right - r.left));
  const cutR = chips.filter((c) => c.right > r.right + 1 && c.left < r.right)
                    .map((c) => Math.round(r.right - c.left));
  return { vw: args.vw, font: args.font, over: row.scrollWidth - row.clientWidth,
           rowLeft: Math.round(r.left), cutLeft: cut[0] ?? null, cutRight: cutR[0] ?? null };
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
    serve_root = Path(tempfile.mkdtemp(prefix="probe-links2-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink((REPO / "ds/sim/dist").resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    try:
        with browser_session("chromium") as s:
            for vw in (390, 384, 360, 320, 430):
                page = s.page(viewport={"width": vw, "height": 844},
                              device_scale_factor=2, has_touch=True, is_mobile=True)
                for font in (100, 130, 200):
                    page.goto(url, wait_until="load")
                    page.evaluate(SET_FONT, simver(font))
                    page.reload(wait_until="networkidle")
                    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
                    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
                    time.sleep(1.4)
                    page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
                    time.sleep(1.2)
                    print(json.dumps(page.evaluate(MEASURE, {"vw": vw, "font": font}), ensure_ascii=False))
                page.close()
    finally:
        server.stop()


if __name__ == "__main__":
    main()
