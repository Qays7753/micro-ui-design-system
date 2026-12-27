#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Extract every ChartTanks instance (with its data) from the model demo page."""
import sys, json
from pathlib import Path

REPO = Path("/home/z/my-project")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

MODEL = (REPO / "docs" / "design-system" / "micro-r5" / "1-components" / "MICRO-R5-demo.html").resolve().as_uri()

JS = r"""
() => {
  const cards = [...document.querySelectorAll('.mds-chart-tanks')];
  return cards.map((card, i) => {
    const title = card.querySelector('.mds-chart-kit-title')?.textContent;
    const items = [...card.querySelectorAll('.mds-chart-tanks-item')].map((it) => {
      const btn = it.querySelector('.mds-chart-tanks-button');
      const box = it.querySelector('.mds-chart-tanks-box');
      const liquid = it.querySelector('.mds-chart-tanks-liquid');
      const detail = it.querySelector('.mds-chart-tanks-detail');
      const level = it.style.getPropertyValue('--mds-chart-tanks-level');
      const color = it.style.getPropertyValue('--mds-chart-tanks-color') || null;
      const edge = it.style.getPropertyValue('--mds-chart-tanks-edge') || null;
      const bs = box ? getComputedStyle(box) : null;
      const ls = liquid ? getComputedStyle(liquid) : null;
      return {
        name: it.querySelector('.mds-chart-tanks-name')?.textContent,
        value: it.querySelector('.mds-chart-tanks-value')?.textContent?.trim(),
        level, color, edge,
        box: bs ? { w: bs.width, h: bs.height, bg: bs.backgroundColor, shadow: bs.boxShadow.slice(0, 60) } : null,
        liquid: ls ? { bg: ls.backgroundColor } : null,
        hasDetail: !!detail,
        expanded: btn?.getAttribute('aria-expanded'),
      };
    });
    const r = card.getBoundingClientRect();
    return { i, title, items, w: r.width, h: r.height, cls: card.className };
  });
}
"""

with browser_session("chromium") as session:
    pg = session.page(viewport={"width": 360, "height": 780})
    pg.goto(MODEL, wait_until="load")
    pg.wait_for_timeout(2500)
    pg.evaluate("() => { document.querySelector('.mds-chart-tanks')?.scrollIntoView({ block: 'start' }); }")
    pg.wait_for_timeout(1000)
    data = pg.evaluate(JS)
    print(json.dumps(data, ensure_ascii=False, indent=1))
