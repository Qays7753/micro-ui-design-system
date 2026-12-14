#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""فيض مبلغ LedgerRow داخل «مالية مانج» المركبة — ملاحظة الوكيل الثاني
«للوكيل الأول (عنصران)». قياس هندسي لكل صف LedgerRow في صفحاتهم."""
import json
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project/ds-work')
OUT = ROOT / 'reports' / 'ds-big-merge' / 'visual' / 'ledger-row-probe.json'
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import browser_session, DEFAULT_CONTEXT, LocalServer, wait_lab_ready  # noqa: E402

PROBE = """
() => {
  const rows = [...document.querySelectorAll('.mds-ledger-row, [class*="ledger"]')];
  return rows.map((row) => {
    const r = row.getBoundingClientRect();
    const cells = [...row.querySelectorAll('*')].map((el) => {
      const cs = getComputedStyle(el);
      const cls = (el.className || '').toString();
      const dx = el.scrollWidth - el.clientWidth;
      const dy = el.scrollHeight - el.clientHeight;
      // only report cells that actually clip horizontally (scrollable
      // amounts/labels with hidden overflow)
      if (dx > 2 && cs.overflowX !== 'visible') {
        return { cls: cls.slice(0, 50), text: (el.textContent || '').trim().slice(0, 24), dx, w: el.clientWidth };
      }
      return null;
    }).filter(Boolean);
    const rowDx = row.scrollWidth - row.clientWidth;
    return { text: (row.textContent || '').trim().slice(0, 40), w: Math.round(r.width), rowDx, clippedCells: cells };
  }).filter((x) => x.rowDx > 2 || x.clippedCells.length);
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
            page.wait_for_timeout(500)
            found = page.evaluate(PROBE)
            # also check the finance wing compose page
            page.evaluate("() => document.querySelector('#fund-card')?.scrollIntoView()")
            page.wait_for_timeout(400)
            RESULTS[eng] = {'manage-compose': found, 'finance-wing': page.evaluate(PROBE)}
finally:
    srv.stop()

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(RESULTS, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(RESULTS, ensure_ascii=False, indent=2)[:2500])
