#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تدقيق هندسي نهائي للمطالبات البصرية — قياس حقيقي في DOM بلا اجتهاد بصري."""
import json
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project/ds-work')
OUT = ROOT / 'reports' / 'ds-big-merge' / 'visual' / 'geometry.json'
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import browser_session, DEFAULT_CONTEXT, LocalServer, wait_lab_ready  # noqa: E402

PROBE = """
() => {
  const res = {};
  // 1) ReviewCard's choice chips: any text clipped (scrollHeight >
  //    clientHeight) or word broken over 3 lines?
  const chips = [...document.querySelectorAll('#manage-compose .mds-review-card button, #manage-compose .mds-review-card [role="button"]')];
  res.reviewCardChips = chips.map((c) => {
    const cs = getComputedStyle(c);
    return {
      text: (c.textContent || '').trim(),
      clipped: c.scrollHeight - c.clientHeight,
      wraps: (c.clientHeight > parseFloat(cs.lineHeight) * 1.9) || null,
      h: c.clientHeight,
      w: c.clientWidth,
    };
  });
  // 2) the sheet section's first specimen: the actual DOM text of every
  //    string containing «الكاش» plus any horizontal overflow.
  const sheetStage = document.querySelector('#sheet .lab-sheet-stage');
  res.sheetFirst = { texts: [], clippedChildren: [] };
  if (sheetStage) {
    sheetStage.querySelectorAll('*').forEach((el) => {
      const t = (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3)
        ? el.textContent.trim() : '';
      if (t.includes('الكاش') || t.includes('درج')) res.sheetFirst.texts.push(t);
      if (el.scrollHeight - el.clientHeight > 2 || el.scrollWidth - el.clientWidth > 2) {
        res.sheetFirst.clippedChildren.push({
          cls: (el.className || el.tagName).toString().slice(0, 60),
          dy: el.scrollHeight - el.clientHeight,
          dx: el.scrollWidth - el.clientWidth,
        });
      }
    });
    res.sheetFirst.clippedChildren = res.sheetFirst.clippedChildren.slice(0, 12);
  }
  // 3) InsightCard's sentence: does the Money value box overlap any text
  //    sibling (rect intersection over 2px)?
  const card = document.querySelector('#manage-compose .mds-insight-card, #manage-compose [class*="insight"]');
  res.insight = { checked: !!card, overlaps: [] };
  if (card) {
    const money = [...card.querySelectorAll('[class*="money"], [data-amount]')];
    const texts = [...card.querySelectorAll('span, p, div')].filter((el) => el.children.length === 0);
    for (const m of money) {
      const r = m.getBoundingClientRect();
      for (const tEl of texts) {
        if (tEl === m || m.contains(tEl) || tEl.contains(m)) continue;
        const r2 = tEl.getBoundingClientRect();
        const ox = Math.min(r.right, r2.right) - Math.max(r.left, r2.left);
        const oy = Math.min(r.bottom, r2.bottom) - Math.max(r.top, r2.top);
        if (ox > 2 && oy > 2) {
          res.insight.overlaps.push({ money: (m.textContent || '').trim().slice(0, 20), text: (tEl.textContent || '').trim().slice(0, 24), ox: +ox.toFixed(1), oy: +oy.toFixed(1) });
        }
      }
    }
    res.insight.sentenceText = (card.querySelector('[class*="sentence"]')?.textContent || '').slice(0, 80);
  }
  return res;
}
"""

RESULTS = {}
srv = LocalServer(ROOT / 'previews' / 'ds-lab')
base = srv.start()
try:
    for eng in ('chromium', 'webkit'):
        with browser_session(eng) as session:
            page = session.page(**DEFAULT_CONTEXT)
            page.goto(base + '/standalone.html?view=catalog', wait_until='load', timeout=30000)
            wait_lab_ready(page)
            page.evaluate("() => document.querySelector('#manage-compose')?.scrollIntoView()")
            page.wait_for_timeout(400)
            page.evaluate("() => document.querySelector('#sheet')?.scrollIntoView()")
            page.wait_for_timeout(400)
            RESULTS[eng] = page.evaluate(PROBE)
finally:
    srv.stop()

OUT.write_text(json.dumps(RESULTS, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(RESULTS, ensure_ascii=False, indent=2)[:3000])
