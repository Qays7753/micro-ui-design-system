#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-corridor-geometry — قياس هندسة ممرات الفحص 38 على 320/360 (البند 66 وقرارا 2026-12-14)."""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

JS = r"""
(sel) => {
  const out = [];
  for (const el of document.querySelectorAll(sel)) {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const items = [...el.children].filter((c) => {
      const cr = c.getBoundingClientRect();
      return cr.width > 0 && cr.height > 0;
    });
    const widths = items.map((c) => Math.round(c.getBoundingClientRect().width));
    const gaps = [];
    for (let i = 0; i + 1 < items.length; i++) {
      const a = items[i].getBoundingClientRect(), b = items[i+1].getBoundingClientRect();
      gaps.push(Math.round(Math.min(a.left, b.left) < 0 ? 0 : Math.abs(a.right - b.left) < Math.abs(b.right - a.left) ? Math.abs(a.right - b.left) : Math.abs(a.left - b.right)));
    }
    // peek: عنصر مقصوص عند حافة الممر بجزء >= 24
    const PEEK = 24;
    const peek = items.some((it) => {
      const ri = it.getBoundingClientRect();
      const cutLeft = ri.left < r.left - 1 && (ri.right - r.left) >= PEEK;
      const cutRight = (r.right - ri.left) >= PEEK && ri.right > r.right + 1;
      return cutLeft || cutRight;
    });
    const sumW = widths.reduce((a, b) => a + b, 0);
    out.push({
      cls: el.className.split(' ').slice(0, 2).join('.'),
      clientW: Math.round(el.clientWidth), scrollW: Math.round(el.scrollWidth),
      rectW: Math.round(r.width), rectLeft: Math.round(r.left), rectRight: Math.round(r.right),
      overflowX: cs.overflowX, snap: cs.scrollSnapType, padL: cs.scrollPaddingLeft,
      itemW: widths, sumItemW: sumW, gaps: gaps, count: items.length,
      vw: document.documentElement.clientWidth,
      peek,
      firstItemW: widths[0] || null, xcount: widths.length ? widths[0] * widths.length : 0,
      fill: sumW + (gaps.reduce((a,b)=>a+b,0) || 0),
    });
  }
  return out;
}
"""

REPORTS = REPO / "reports" / "ds-a14"


def main():
    root = REPO / "previews" / "ds-lab"
    server = LocalServer(root)
    base = server.start()
    results = {}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
                for width, view in ((320, "catalog"), (360, "catalog"), (320, "compose"), (360, "compose")):
                    page.set_viewport_size({"width": width, "height": 780})
                    page.goto(f"{base}/standalone.html?view={view}&tools=1", wait_until="load")
                    wait_lab_ready(page)
                    key = f"{engine}@{view}-{width}"
                    results[key] = page.evaluate(
                        JS, ".mds-gallery-strip, .mds-fund-card-list, .mds-quick-actions-scroller, .mds-week-strip, .mds-data-table-scroll, .mds-linked-scroll"
                    )
    finally:
        server.stop()
    REPORTS.mkdir(parents=True, exist_ok=True)
    (REPORTS / "probe-corridor-geometry.json").write_text(
        json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
    for key, rows in results.items():
        print(f"=== {key} ===")
        for row in rows:
            print(f"  {row['cls']}: client={row['clientW']} scroll={row['scrollW']} items={row['itemW']}"
                  f" sum={row['sumItemW']} fill={row['fill']} gaps={row['gaps']} snap={row['snap']}"
                  f" padL={row['padL']} peek={row['peek']} vw={row['vw']}")


if __name__ == "__main__":
    main()
