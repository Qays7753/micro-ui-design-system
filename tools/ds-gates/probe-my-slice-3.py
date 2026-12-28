#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-my-slice-3 — فهرس أزرار شريحات الوكيل الثالث (movement-row و
transfer-row وbalance-row) في مختبر ds، محركين، لأجل تشغيل ds-states
بشريحته وحدها (القرار 82)."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready

LIST_JS = """
() => {
  const vis = (el) => el.getClientRects().length > 0;
  const out = [];
  Array.from(document.querySelectorAll('button, [role="button"]'))
  .filter(el => el.offsetParent !== null)
  .filter(el => !el.closest('[data-ds-exempt~="view-toggle"]'))
  .forEach((el, i) => {
    const sec = el.closest('section[id]');
    out.push({i, sec: sec ? sec.id : '-', label: (el.getAttribute('aria-label') || el.textContent.trim().slice(0, 26))});
  });
  return out;
}
"""

MINE = ['movement-row', 'transfer-row', 'balance-row']

for engine in ('chromium', 'webkit'):
    kind, val = resolve_page_target(None)
    server, url = val
    url = url + ("&" if "?" in url else "?") + "view=catalog&tools=1"
    try:
        with browser_session(engine) as session:
            page = session.page(**DEFAULT_CONTEXT)
            page.goto(url, wait_until="load", timeout=30000)
            wait_lab_ready(page)
            page.wait_for_timeout(400)
            items = page.evaluate(LIST_JS)
            idx = [x for x in items if x['sec'] in MINE]
            print(f'[{engine}] total buttons: {len(items)}; mine: {len(idx)}')
            if idx:
                lo = min(x['i'] for x in idx); hi = max(x['i'] for x in idx)
                print(f'[{engine}] slice range: {lo}:{hi}')
                groups = {}
                for x in idx:
                    groups.setdefault(x['sec'], []).append(x['i'])
                for sec, ids in groups.items():
                    contiguous = sorted(ids) == list(range(min(ids), max(ids)+1))
                    print(f'[{engine}] {sec} range {min(ids)}:{max(ids)+1} contig={contiguous}')
    finally:
        server.stop()
