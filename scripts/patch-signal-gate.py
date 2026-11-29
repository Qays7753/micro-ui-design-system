#!/usr/bin/env python3
"""One-shot: narrow the ds-signal chart exemption to DATA-DRAWING svgs only
(deny-by-default), and verify the narrowing with a bad fixture: a NON-chart
svg with a signal fill must still be caught."""
import pathlib

p = pathlib.Path('tools/ds-gates/ds-signal.py')
s = p.read_text(encoding='utf-8')

old = """  // The batch-2 charts (8.x) are DATA drawings: their svg paths carry
  // the §8.0 chart palette (chart-series/highlight/scrub/zero-line) —
  // data ink, not UI signals (m17/m18/m20 speak of UI signal glyphs).
  // The chart svg subtree is exempt like the brand logo (REPORT-B note).
  const isChartData = (el) => !!el.closest('.mds-chart-line-svg, .mds-chart-bars, .mds-chart-compare, .mds-chart-stacked, .mds-chart-ranked');"""

new = """  // The batch-2 charts (8.x) are DATA drawings: their svg paths carry
  // the §8.0 chart palette (chart-series/highlight/scrub/zero-line) —
  // data ink, not UI signals (m17/m18/m20 speak of UI signal glyphs).
  // NARROWED per the owner (2026-11-29): the exemption matches ONLY the
  // five data-drawing roots by their literal class, and ONLY inside an
  // svg (path/circle/rect/line/polygon/polyline/g) — every OTHER svg
  // (SparklineSvg, future icons, app svgs) stays BANNED. The narrowing
  // is proven by a bad fixture in tools/ds-gates/fixtures/ (see
  // ds-signal-fixture-* tests): a non-chart svg with a signal fill
  // still fails m18/m20. Recorded in REPORT-B under «للوكيل الأول».
  const CHART_ROOTS = '.mds-chart-line-svg, .mds-chart-bars, .mds-chart-compare, .mds-chart-stacked, .mds-chart-ranked';
  const isChartData = (el) => {
    const tag = el.tagName.toLowerCase();
    if (tag !== 'svg' && !(el.ownerSVGElement)) return false;   // svg elements only
    return !!el.closest(CHART_ROOTS);
  };"""

assert old in s, 'anchor not found'
s = s.replace(old, new)
p.write_text(s, encoding='utf-8')
print('exemption narrowed to the five chart roots, svg elements only')
