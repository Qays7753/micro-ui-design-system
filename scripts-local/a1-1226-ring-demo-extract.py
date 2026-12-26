#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Extract every ChartRing instance (with its data) from the model demo page."""
import sys, json
from pathlib import Path

REPO = Path("/home/z/my-project")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

MODEL = (REPO / "docs" / "design-system" / "micro-r5" / "1-components" / "MICRO-R5-demo.html").resolve().as_uri()

JS = r"""
() => {
  const cards = [...document.querySelectorAll('.mds-chart-ring')];
  return cards.map((card, i) => {
    const title = card.querySelector('.mds-chart-kit-title')?.textContent;
    const centerNum = card.querySelector('.mds-chart-ring-total')?.textContent?.trim();
    const centerLabel = card.querySelector('.mds-chart-ring-label')?.textContent;
    const hidden = centerNum && /^\u2022/.test(card.querySelector('.mds-chart-ring-total')?.textContent || '') ? true : false;
    const rows = [...card.querySelectorAll('.mds-chart-ring-row')].map((row) => {
      const swatch = row.querySelector('.mds-chart-ring-swatch');
      const change = row.querySelector('.mds-chart-ring-change');
      return {
        name: row.querySelector('.mds-chart-ring-name')?.textContent,
        amount: row.querySelector('.mds-chart-ring-amount')?.textContent?.trim(),
        swatch: swatch ? getComputedStyle(swatch).backgroundColor : null,
        pressed: row.getAttribute('aria-pressed'),
        change: change ? {
          cls: change.className.replace('mds-chart-ring-change mds-chart-ring-change--', ''),
          text: change.querySelector('bdi')?.textContent,
          label: change.querySelector('.mds-chart-kit-reader')?.textContent,
        } : null,
      };
    });
    // geometry: slices as paths (d) or whole circles
    const slices = [...card.querySelectorAll('.mds-chart-ring-slice')].map((s) => ({
      d: s.getAttribute('d')?.slice(0, 40),
      fill: getComputedStyle(s).fill,
      stroke: getComputedStyle(s).stroke,
      faded: s.className.baseVal?.includes?.('faded') || String(s.className).includes('faded'),
    }));
    const empty = !!card.querySelector('.mds-chart-ring-empty');
    const r = card.getBoundingClientRect();
    const cs = getComputedStyle(card);
    return { i, title, centerNum, centerLabel, rows, slices: slices.length, sliceSample: slices[0], empty,
      hiddenLooks: hidden, w: r.width, h: r.height, bg: cs.backgroundColor,
      cls: card.className };
  });
}
"""

with browser_session("chromium") as session:
    pg = session.page(viewport={"width": 360, "height": 780})
    pg.goto(MODEL, wait_until="load")
    pg.wait_for_timeout(2500)
    data = pg.evaluate(JS)
    print(json.dumps(data, ensure_ascii=False, indent=1))
