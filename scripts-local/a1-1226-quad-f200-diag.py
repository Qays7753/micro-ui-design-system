#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تشخيص f200: ماذا يحدث في النموذج مقابل البناء عند خط 200% —
أصناف وخصائص وحجم البطاقة والمركز."""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

MODEL = (REPO / "docs" / "design-system" / "micro-r5" / "1-components"
         / "MICRO-R5-demo.html").resolve().as_uri()
BUILD = (REPO / "previews" / "ds-lab" / "standalone.html").resolve().as_uri() + "?view=catalog"

JS = r"""
() => {
  const card = document.querySelector('.mds-chart-quad');
  const grid = card.querySelector('.mds-chart-quad-grid');
  const center = card.querySelector('.mds-chart-quad-center');
  const num = card.querySelector('.mds-chart-quad-center-number');
  const cs = getComputedStyle(num);
  const halov = getComputedStyle(card.querySelector('.mds-chart-quad-halo')).display;
  return {
    cardW: +card.getBoundingClientRect().width.toFixed(1),
    gridCls: grid.className,
    centerCls: center.className,
    centerNumFont: cs.fontSize,
    gridCenterSizeVar: getComputedStyle(grid).getPropertyValue('--mds-chart-quad-center-size').trim(),
    centerSelfVar: getComputedStyle(center).getPropertyValue('--mds-chart-quad-center-size').trim(),
    haloDisplay: halov,
    rootFont: getComputedStyle(document.documentElement).fontSize,
    rem: parseFloat(getComputedStyle(document.documentElement).fontSize),
  };
}
"""

for name, url in (('MODEL', MODEL), ('BUILD', BUILD)):
    with browser_session('chromium') as session:
        pg = session.page(viewport={'width': 360, 'height': 780})
        pg.goto(url, wait_until='load')
        pg.wait_for_timeout(1500)
        pg.evaluate("() => { document.querySelector('.mds-chart-quad').scrollIntoView({ block: 'start' }); }")
        pg.wait_for_timeout(800)
        for scale in (False, True):
            if scale:
                pg.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                pg.wait_for_timeout(700)
            print(f"[{name} {'200%' if scale else '100%'}]", pg.evaluate(JS))
        pg.close()
