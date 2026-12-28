#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار عيب Tile: جملة «غير معروف. راجع فلوسك» تخرج من البلاطة (M05).

يقيس حديقة المختبر (previews/ds-lab/standalone.html) على العروض
والخطوط المطلوبة: 360/100%، 360/200%، 320/100%، 320/200%.
لكل حالة: صندوق البلاطة وصندوق نص المجهول ونصه، وهل يخرج عن حواف
البلاطة (overflow)، وارتفاع سطر النص.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

CASES = [
    {'name': '360-100', 'width': 360, 'height': 780, 'scale': 1.0},
    {'name': '360-200', 'width': 360, 'height': 780, 'scale': 2.0},
    {'name': '320-100', 'width': 320, 'height': 780, 'scale': 1.0},
    {'name': '320-200', 'width': 320, 'height': 780, 'scale': 2.0},
]

JS = r"""
() => {
  const row = document.querySelector('[data-ds-check="money-tiles-unknown"]');
  if (!row) return { error: 'row not found' };
  const tiles = [...row.querySelectorAll('.mds-tile')];
  return tiles.map((tile) => {
    const tileBox = tile.getBoundingClientRect();
    const unknown = tile.querySelector('.mds-money-unknown-text');
    if (!unknown) return { tile: { w: tileBox.width, h: tileBox.height }, unknown: null };
    const ub = unknown.getBoundingClientRect();
    const cs = getComputedStyle(unknown);
    return {
      tile: { x: tileBox.x, y: tileBox.y, w: tileBox.width, h: tileBox.height },
      unknown: {
        text: unknown.textContent,
        x: ub.x, y: ub.y, w: ub.width, h: ub.height,
        fontSize: cs.fontSize, fontWeight: cs.fontWeight, lineHeight: cs.lineHeight,
        whiteSpace: cs.whiteSpace,
        overflowRight: +(ub.right - tileBox.right).toFixed(2),
        overflowLeft: +(tileBox.left - ub.left).toFixed(2),
        overflowBottom: +(ub.bottom - tileBox.bottom).toFixed(2),
      },
    };
  });
}
"""

out = {'cases': []}
ENGINE = sys.argv[1] if len(sys.argv) > 1 else 'chromium'
srv = LocalServer(ROOT)
srv.start()
try:
    with browser_session(engine=ENGINE) as session:
        page = session.page(viewport={'width': 360, 'height': 780})
        page.goto(srv.url('previews/ds-lab/standalone.html?view=catalog'), wait_until='domcontentloaded', timeout=30000)
        page.wait_for_selector('[data-ds-check="money-tiles-unknown"]', state='attached', timeout=60000)
        page.evaluate("document.querySelector('[data-ds-check=\"money-tiles-unknown\"]').scrollIntoView({block:'center'})")
        page.wait_for_timeout(400)
        for case in CASES:
            page.set_viewport_size({'width': case['width'], 'height': case['height']})
            page.evaluate(f'document.documentElement.style.fontSize = (16 * {case["scale"]}) + "px"')
            page.wait_for_timeout(300)
            res = page.evaluate(JS)
            out['cases'].append({**case, 'result': res})
finally:
    srv.stop()

print(json.dumps(out, ensure_ascii=False, indent=1))
