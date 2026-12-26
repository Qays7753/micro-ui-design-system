#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a5-1226-ask-states-locate2.py — تحديد أدق لفهارس شريحة الخامس في جمع
ds-states: كل زر داخل أقسام اسأل (ask-*) وحديقة مربع البحث، مع سبب الغياب
(مخفي بلا offsetParent أم موجود)، بغض النظر عن أقرب مضيف data-ds-check.
"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

BUILD = (REPO / "previews" / "ds-lab" / "standalone.html").resolve().as_uri() + "?view=catalog"

COLLECT = r"""
() => {
  const inSection = (el, sel) => el.closest(sel) !== null;
  const sels = {
    'section#ask-answer': 'section#ask-answer',
    'section#ask-thinking': 'section#ask-thinking',
    'section#ask-compose': 'section#ask-compose',
    'ctx-search-idle': '[data-ds-check="context-bar-search-idle"]',
    'ctx-search (الحديقة)': 'section#context-bar',
    'ask-button-garden': 'section#ask-button',
  };
  const all = Array.from(document.querySelectorAll('button, [role="button"]'));
  const visible = all.filter(el => el.offsetParent !== null);
  const out = { totalAll: all.length, totalVisible: visible.length, groups: {} };
  for (const [name, sel] of Object.entries(sels)) {
    const host = document.querySelector(sel);
    const hiddenAll = all.filter(el => inSection(el, sel));
    const vis = visible.filter(el => inSection(el, sel));
    out.groups[name] = {
      hostExists: !!host,
      hostDisplayed: host ? getComputedStyle(host).display !== 'none' : false,
      allCount: hiddenAll.length,
      visibleIdx: visible.map((el, i) => inSection(el, sel) ? i : -1).filter(i => i >= 0),
    };
  }
  return out;
}
"""

with browser_session("chromium") as session:
    pg = session.page(**{"viewport": {"width": 360, "height": 780}})
    pg.goto(BUILD, wait_until="load")
    pg.wait_for_timeout(2500)
    data = pg.evaluate(COLLECT)
    print("total buttons all/visible:", data["totalAll"], "/", data["totalVisible"])
    for name, g in data["groups"].items():
        idx = g["visibleIdx"]
        rng = f"{idx[0]}:{idx[-1] + 1}" if idx else "-"
        print(f"{name}: exists={g['hostExists']} display!=none={g['hostDisplayed']} inSection(All)={g['allCount']} visibleIdx count={len(idx)} range={rng}")
