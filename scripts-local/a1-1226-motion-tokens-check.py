#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Verify whether chart motion tokens resolve to real times in the build."""
import sys
from pathlib import Path

REPO = Path("/home/z/my-project")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

BUILD = (REPO / "previews" / "ds-lab" / "standalone.html").resolve().as_uri() + "?view=catalog"

JS = r"""
() => {
  const out = {};
  const root = document.querySelector('section#chart-quad .mds-chart-quad-bar');
  if (root) {
    const cs = getComputedStyle(root);
    out.quad = {name: cs.animationName, dur: cs.animationDuration, delay: cs.animationDelay, transDur: cs.transitionDuration};
  }
  const bal = document.querySelector('section#chart-balance .mds-chart-balance-arc--income');
  if (bal) {
    const cs = getComputedStyle(bal);
    out.balance = {transProp: cs.transitionProperty, transDur: cs.transitionDuration};
  }
  const t = getComputedStyle(document.documentElement);
  out.tokens = {
    grow: t.getPropertyValue('--mds-motion-chart-grow'),
    change: t.getPropertyValue('--mds-motion-chart-change'),
    balance: t.getPropertyValue('--mds-motion-chart-balance'),
    step: t.getPropertyValue('--mds-motion-chart-step'),
    appear: t.getPropertyValue('--mds-motion-chart-appear'),
  };
  return out;
}
"""

with browser_session("chromium") as session:
    pg = session.page(viewport={"width": 360, "height": 780})
    pg.goto(BUILD, wait_until="load")
    pg.wait_for_timeout(1500)
    pg.evaluate("() => document.querySelector('section#chart-quad')?.scrollIntoView()")
    pg.wait_for_timeout(800)
    result = pg.evaluate(JS)
    print(result)
