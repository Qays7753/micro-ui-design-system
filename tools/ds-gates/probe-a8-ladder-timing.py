#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a8-ladder-timing.py — A8's browser evidence: the ladder REALLY landed.

Measures, on a served ds-lab standalone, the computed motion values the F5.6
migration owns:
  - the :root ladder variables (duration.*/exit.*/ease.*/press-scale/…);
  - per-component computed transition/animation durations + curves on real
    catalog elements (the F5.6 rows that changed values).

Run twice by the A8 report: once against the PRE-A8 standalone (the «قبل»
half — old flat tokens) and once against the current tree (the «بعد» half);
the diff IS the before/after capture of the stage.
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import browser_session, DEFAULT_CONTEXT, wait_lab_ready  # noqa: E402

MEASURE_JS = """
() => {
  const root = getComputedStyle(document.documentElement);
  const vars = {};
  const NAMES = [
    '--mds-motion-duration-press', '--mds-motion-duration-press-out',
    '--mds-motion-duration-xs', '--mds-motion-duration-sm',
    '--mds-motion-duration-md', '--mds-motion-duration-lg',
    '--mds-motion-exit-xs', '--mds-motion-exit-sm',
    '--mds-motion-exit-md', '--mds-motion-exit-lg',
    '--mds-motion-ease-micro', '--mds-motion-ease-exit',
    '--mds-motion-ease-move', '--mds-motion-ease-linear',
    '--mds-motion-press-scale-surface', '--mds-motion-press-scale-button',
    '--mds-motion-chart-appear', '--mds-motion-skeleton-pulse',
    '--mds-motion-value-in', '--mds-motion-brand-listen-update',
    '--mds-motion-landed-color',
    // the F5.5 synonyms — their NEW values flow through until A13
    '--mds-motion-quick-ms', '--mds-motion-quick-ease',
    '--mds-motion-standard-ms', '--mds-motion-fade-ms',
    '--mds-motion-emphasized-ms', '--mds-motion-exit-ms',
  ];
  for (const n of NAMES) vars[n] = root.getPropertyValue(n).trim();

  // per-element computed motion: (label, selector) sampled from the catalog
  const probes = [
    ['amount-keypad-key', '.mds-keypad-key'],
    ['checkbox-input', '.mds-checkbox input'],
    ['search-field-input', '.mds-search-field input'],
    ['status-badge', '.mds-status-badge'],
    ['segmented-segment', '.mds-segmented-segment'],
    ['icon-button', '.mds-icon-button'],
    ['month-grid-day', '.mds-month-grid [role="gridcell"] button, .mds-month-grid button'],
    ['radio-input', '.mds-radio input'],
    ['disclosure-caret', '.mds-disclosure button, .mds-disclosure-summary'],
    ['week-strip-chip', '.mds-week-strip button'],
  ];
  const elements = {};
  for (const [label, sel] of probes) {
    const el = document.querySelector(sel);
    if (!el) { elements[label] = null; continue; }
    const st = getComputedStyle(el);
    elements[label] = {
      transitionDuration: st.transitionDuration,
      transitionTimingFunction: st.transitionTimingFunction,
      transitionProperty: st.transitionProperty,
      animationDuration: st.animationDuration,
    };
  }
  return { vars, elements };
}
"""


def main():
    out = {'engine': {}, }
    for engine in ('chromium', 'webkit'):
        with browser_session(engine) as session:
            page = session.page(**DEFAULT_CONTEXT)
            url = sys.argv[1]
            page.goto(url, wait_until='load', timeout=30000)
            wait_lab_ready(page)
            page.wait_for_timeout(400)
            out[engine] = page.evaluate(MEASURE_JS)
    print(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
