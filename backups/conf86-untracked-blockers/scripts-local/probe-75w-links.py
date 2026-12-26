#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار هـ.1: قياس شريط الاختصارات المتمرر حياً — أين تقع الرقاقات
بالنسبة لحافة الشريط عند فتح الشاشة (scroll = 0)، ولماذا فشل الطرف؟"""
import os
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

MEASURE = """(() => {
  const row = document.querySelector('.mds-filter-chips--links');
  if (!row) return { row: false };
  const r = row.getBoundingClientRect();
  const cs = getComputedStyle(row);
  const chips = [...row.querySelectorAll('.mds-filter-chip')].map((c) => {
    const ri = c.getBoundingClientRect();
    return { label: c.textContent, left: Math.round(ri.left), right: Math.round(ri.right),
             w: Math.round(ri.width) };
  });
  return { row: true, rect: { left: Math.round(r.left), right: Math.round(r.right),
           width: Math.round(r.width) },
           scrollX: row.scrollLeft, scrollWidth: row.scrollWidth, clientWidth: row.clientWidth,
           over: row.scrollWidth - row.clientWidth,
           direction: cs.direction, overflowX: cs.overflowX, wrap: cs.flexWrap,
           chips };
})()"""


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="probe-links-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink((REPO / "ds" / "sim" / "dist").resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    try:
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 390, "height": 844},
                                device_scale_factor=2, has_touch=True, is_mobile=True)
            page.goto(url, wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
            time.sleep(1.6)
            page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
            time.sleep(1.5)
            import json
            print(json.dumps(page.evaluate(MEASURE), ensure_ascii=False, indent=1))
    finally:
        server.stop()


if __name__ == "__main__":
    main()
