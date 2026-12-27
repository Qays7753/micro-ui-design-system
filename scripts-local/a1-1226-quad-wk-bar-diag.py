#!/usr/bin/env python3
import sys
from pathlib import Path
sys.path.insert(0, 'tools/ds-gates')
from common import browser_session

MODEL = (Path('docs/design-system/micro-r5/1-components/MICRO-R5-demo.html')).resolve().as_uri()
BUILD = (Path('previews/ds-lab/standalone.html')).resolve().as_uri() + "?view=catalog"

JS = r"""
() => {
  const card = document.querySelector('.mds-chart-quad');
  const cell = card.querySelectorAll('.mds-chart-quad-cell')[0];
  const bar = cell.querySelector('.mds-chart-quad-bar');
  const bs = getComputedStyle(bar);
  return {
    barInline: bs.inlineSize, barBlock: bs.blockSize, barRadius: bs.borderRadius,
    barRectW: +bar.getBoundingClientRect().width.toFixed(2),
    barRectH: +bar.getBoundingClientRect().height.toFixed(2),
    cellW: +cell.getBoundingClientRect().width.toFixed(2),
    cellPadStart: getComputedStyle(cell).paddingInlineStart,
    animName: bs.animationName,
    barCls: bar.className,
  };
}
"""

for name, url in (('MODEL', MODEL), ('BUILD', BUILD)):
    with browser_session('webkit') as session:
        pg = session.page(viewport={'width': 360, 'height': 780})
        pg.goto(url, wait_until='load')
        pg.wait_for_timeout(1600)
        pg.evaluate("() => { document.querySelector('.mds-chart-quad').scrollIntoView({ block: 'start' }); }")
        pg.wait_for_timeout(900)
        pg.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
        pg.wait_for_timeout(800)
        print(f"[{name}]", pg.evaluate(JS))
        pg.close()
