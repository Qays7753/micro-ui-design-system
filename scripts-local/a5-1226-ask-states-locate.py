#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a5-1226-ask-states-locate.py — يحدد نطاق فهارس عناصر شريحة الخامس في
قائمة جمع ds-states (زر/[role=button] مرئي) داخل standalone.html بعرض
catalog، ليشغّل بعدها ds-states بشريحة النطاق نفسه على المحركين.
"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

BUILD = (REPO / "previews" / "ds-lab" / "standalone.html").resolve().as_uri() + "?view=catalog"

MARKS = ["ask-answer", "ask-thinking", "ask-compose", "context-bar-search-idle", "ask-button"]

COLLECT = r"""
() => {
  const els = Array.from(document.querySelectorAll('button, [role="button"]'))
    .filter(el => el.offsetParent !== null)
    .filter(el => !el.closest('[data-ds-exempt~="view-toggle"]'));
  const marks = {};
  els.forEach((el, i) => {
    const host = el.closest('[data-ds-check]');
    const key = host ? host.getAttribute('data-ds-check') : '(none)';
    if (!marks[key]) marks[key] = [];
    marks[key].push(i);
  });
  return { total: els.length, marks };
}
"""

with browser_session("chromium") as session:
    pg = session.page(**{"viewport": {"width": 360, "height": 780}})
    pg.goto(BUILD, wait_until="load")
    pg.wait_for_timeout(2000)
    data = pg.evaluate(COLLECT)
    print("total collected:", data["total"])
    for m in MARKS:
        idx = data["marks"].get(m, [])
        print(f"{m}: count={len(idx)} range={idx[0] if idx else '-'}:{(idx[-1] + 1) if idx else '-'}")
