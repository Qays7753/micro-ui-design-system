#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Report the ds-states probe indices for my sections (notification-*,
page-search, toast, filter-chips) so I can run ds-states on my slice."""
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

kind, val = resolve_page_target(None)
server, url = val
url = url + ("&" if "?" in url else "?") + "view=catalog&tools=1"
try:
    with browser_session('chromium') as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(url, wait_until="load", timeout=20000)
        wait_lab_ready(page)
        page.wait_for_timeout(400)
        items = page.evaluate(LIST_JS)
        mine = ['notifications-bell', 'notification-banner', 'notification-row',
                'notifications-page', 'page-search', 'notification-center',
                'toast', 'filter-chips']
        idx = [x for x in items if x['sec'] in mine]
        print('total buttons:', len(items))
        print('my buttons:', len(idx))
        if idx:
            print('slice range: %d:%d' % (min(x['i'] for x in idx), max(x['i'] for x in idx) + 1))
        from collections import Counter
        c = Counter(x['sec'] for x in idx)
        print(dict(c))
        # neighbors around my range
        lo = min(x['i'] for x in idx); hi = max(x['i'] for x in idx)
        for x in items:
            if lo - 3 <= x['i'] <= hi + 3 and x not in idx:
                pass
        print('first mine:', idx[0])
        print('last mine:', idx[-1])
        groups = {}
        for x in idx:
            groups.setdefault(x['sec'], []).append(x['i'])
        for sec, ids in groups.items():
            contiguous = sorted(ids) == list(range(min(ids), max(ids)+1))
            print(sec, 'range %d:%d' % (min(ids), max(ids)+1), 'contig=', contiguous)
finally:
    server.stop()
