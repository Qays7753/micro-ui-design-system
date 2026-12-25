#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Debug 13.49 readings collection on the bad fixture — prints families."""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

FIX = REPO / "tools/ds-gates/fixtures/design-standard-check/clean"

JS = """() => {
  const scope = document.querySelector('[data-ds-check="fixture-screen"]') || document.body;
  const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const out = { heroes: [], metrics: [], strips: [] };
  for (const row of scope.querySelectorAll('.mds-filter-chips')) {
    const cs = getComputedStyle(row);
    out.strips.push({ over: row.scrollWidth - row.clientWidth, ox: cs.overflowX,
      chips: [...row.querySelectorAll('.mds-filter-chip')].map((c) => Math.round(c.getBoundingClientRect().width)) });
  }
  for (const hero of scope.querySelectorAll('.mds-hero-surface')) {
    out.heroes.push({ vis: vis(hero), text: (hero.textContent || '').slice(0, 30),
      label: hero.querySelector('.mds-hero-label')?.textContent ?? null });
  }
  for (const met of scope.querySelectorAll('.mds-metric-small')) {
    out.metrics.push({ vis: vis(met), text: (met.textContent || '').slice(0, 30),
      label: met.querySelector('.mds-metric-label')?.textContent ?? null,
      amount: met.querySelector('.mds-metric-amount')?.textContent ?? null });
  }
  return out;
}"""

from common import LocalServer
server = LocalServer(FIX)
server.start()
url = server.url()
try:
    for engine in ("chromium",):
        with browser_session(engine) as session:
            page = session.page(viewport={"width": 360, "height": 780})
            page.goto(url.rstrip('/') + '/page.html')
            page.wait_for_timeout(300)
            print(engine, page.evaluate(JS))
finally:
    server.stop()
