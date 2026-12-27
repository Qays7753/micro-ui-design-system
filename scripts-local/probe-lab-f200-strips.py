#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-lab-f200-strips.py — يقيس أشرطة الفلاتر في كتالوغ المختبر بخط 200%
عند أي شريط تفتقد إطلالة ≥ scroll-peek-min للرقاقة التالية."""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer, wait_lab_ready  # noqa: E402

LAB = REPO / "previews" / "ds-lab"
server = LocalServer(LAB)
server.start()
url = server.url("standalone.html?view=catalog&tools=1")

JS = """() => {
  const out = [];
  for (const row of document.querySelectorAll('.mds-filter-chips')) {
    const over = row.scrollWidth - row.clientWidth;
    if (over <= 1) continue;
    const r = row.getBoundingClientRect();
    const rowInfo = {
      top: Math.round(r.top + window.scrollY),
      label: row.getAttribute('aria-label') || row.parentElement?.querySelector('.lab-label')?.textContent?.slice(0, 40) || '—',
      over,
      cut: [],
      ends: [Math.round(row.computedStyleMap ? 0 : 0), row.scrollLeft],
    };
    rowInfo.ends = [Math.round(r.width), Math.round(row.scrollWidth)];
    for (const c of row.querySelectorAll('.mds-filter-chip')) {
      const ri = c.getBoundingClientRect();
      const visLeft = ri.right - r.left;
      const visRight = r.right - ri.left;
      const insideStart = ri.left >= r.left - 1;
      const insideEnd = ri.right <= r.right + 1;
      if (!insideStart) rowInfo.cut.push({ side: 'start', vis: Math.round(visLeft), text: c.textContent.slice(0, 20) });
      if (!insideEnd) rowInfo.cut.push({ side: 'end', vis: Math.round(visRight), text: c.textContent.slice(0, 20) });
    }
    out.push(rowInfo);
  }
  return out;
}"""

try:
    for engine in ("webkit",):
        with browser_session(engine) as session:
            page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
            # f100 combo first (as the tool does), then f200
            page.goto(url, wait_until='load')
            wait_lab_ready(page)
            page.evaluate("() => { document.documentElement.style.fontSize = '100%'; }")
            page.wait_for_timeout(1500)
            page.goto(url, wait_until='load')
            wait_lab_ready(page)
            page.evaluate("() => { document.documentElement.style.fontSize = '100%'; }")
            page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
            page.wait_for_timeout(1500)
            print(engine, page.evaluate(JS))
finally:
    server.stop()
