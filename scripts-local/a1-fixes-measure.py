#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار قياسات إصلاحات 0.20.0 (الجزء 1) — القياسات الحية مع الصور.

Usage: uv run python scripts-local/a1-fixes-measure.py <before|after>
Prints measured evidence for ع9 / ع10 / ع12 on the lab build at 360 (and the
hostile-host proof for ع9: a page that sets h1 { font-size: 2em } with no
reset, built from the same dist CSS).
"""
import json
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project/micro-ui-main')
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))
from common import LocalServer, browser_session  # noqa: E402

LAB_MEASURE = """
() => {
  const out = { ع9: [], ع10: [], ع12: [] };
  // ع9 — every ContextBar bare title: the name's own type + clip
  for (const bar of document.querySelectorAll('.mds-context-bar')) {
    const name = bar.querySelector('.mds-context-bar-name');
    if (!name || !name.classList.contains('mds-context-bar-name--bare')) continue;
    const cs = getComputedStyle(name);
    out['ع9'].push({
      text: (name.textContent || '').trim().slice(0, 18),
      fontSize: cs.fontSize, lineHeight: cs.lineHeight, fontWeight: cs.fontWeight,
      clippedPx: name.scrollHeight - name.clientHeight,
    });
  }
  // ع10 — Money inside buttons (the ConfirmSheet non-destructive sample)
  for (const btn of document.querySelectorAll('.mds-button')) {
    const money = btn.querySelector('.mds-money');
    if (!money) continue;
    const bcs = getComputedStyle(btn);
    const mcs = getComputedStyle(money);
    const frac = money.querySelector('.mds-money-fraction');
    const unit = money.querySelector('.mds-money-unit');
    out['ع10'].push({
      button: (btn.className || '').toString().replace('mds-button ', '').slice(0, 40),
      buttonColor: bcs.color, moneyColor: mcs.color,
      fractionColor: frac ? getComputedStyle(frac).color : null,
      unitColor: unit ? getComputedStyle(unit).color : null,
      sameAsButton: mcs.color === bcs.color,
    });
  }
  // ع12 — ChartCompare: label position vs the bars area
  const plot = document.querySelector('.mds-chart-compare-plot');
  if (plot) {
    const slot = plot.querySelector('.mds-chart-compare-slot');
    const label = plot.querySelector('.mds-chart-compare-label');
    const bar = plot.querySelector('.mds-chart-compare-bar');
    if (slot && label && bar) {
      const s = slot.getBoundingClientRect(), l = label.getBoundingClientRect(), b = bar.getBoundingClientRect();
      out['ع12'] = {
        slotBottom: Math.round(s.bottom), barBottom: Math.round(b.bottom),
        labelTop: Math.round(l.top), labelBottom: Math.round(l.bottom),
        labelBelowBars: l.top >= b.bottom - 1,
        labelOverlapsBars: l.top < b.bottom - 1 && l.bottom > b.top + 1,
      };
    }
  }
  return out;
}
"""

HOSTILE_PAGE = """<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ع9 — hostile host</title>
<link rel="stylesheet" href="/ds/dist/styles.css">
<style>
  /* The hostile host: h1 at 2em with NO reset anywhere. */
  h1 { font-size: 2em; font-weight: 700; }
  body { margin: 0; }
</style></head>
<body>
<div class="mds-context-bar" role="banner" data-ds-check="context-bar">
  <div class="mds-context-bar-start"></div>
  <div class="mds-context-bar-center">
    <h1 class="mds-context-bar-h1"><span class="mds-context-bar-name mds-context-bar-name--bare">كل الأقسام</span></h1>
  </div>
  <div class="mds-context-bar-end"></div>
</div>
</body></html>
"""

HOSTILE_MEASURE = """
() => {
  const name = document.querySelector('.mds-context-bar-name');
  const h1 = document.querySelector('h1');
  const cs = getComputedStyle(name);
  return {
    hostileRule: getComputedStyle(h1).fontSize,
    nameSize: cs.fontSize, nameLine: cs.lineHeight, nameWeight: cs.fontWeight,
    clippedPx: name.scrollHeight - name.clientHeight,
  };
}
"""


def main(kind: str):
    result = {}
    srv = LocalServer(ROOT)
    base = srv.start()
    try:
        with browser_session('chromium') as session:
            for w in (360, 320):
                page = session.page(viewport={'width': w, 'height': 640})
                page.goto(base + '/previews/ds-lab/standalone.html?view=catalog', wait_until='load', timeout=30000)
                page.wait_for_timeout(2500)
                result[f'lab-{w}'] = page.evaluate(LAB_MEASURE)
            # ع9 hostile-host proof (from the same built CSS)
            hostile = ROOT / 'previews' / 'ds-lab' / 'a1-hostile-contextbar.html'
            hostile.write_text(HOSTILE_PAGE, encoding='utf-8')
            try:
                page = session.page(viewport={'width': 360, 'height': 640})
                page.goto(base + '/previews/ds-lab/a1-hostile-contextbar.html', wait_until='load', timeout=20000)
                page.wait_for_timeout(800)
                result['hostile-360'] = page.evaluate(HOSTILE_MEASURE)
            finally:
                hostile.unlink(missing_ok=True)
    finally:
        srv.stop()
    print(json.dumps(result, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    kind = sys.argv[1] if len(sys.argv) > 1 else 'before'
    main(kind)
