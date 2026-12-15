#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-s5-fails.py — inspect the two part-13 failures on the sim orders
screen: (21) the selected-day Section title «27/11» rendered without LTR
isolation, and (34/10) some operational row still carrying an entity mark
on the orders screen. Dumps the offending nodes (or the stuck screen)."""
import sys
import time as _t

sys.path.insert(0, '/home/z/my-project/tools/ds-gates')
from common import browser_session  # noqa: E402


def main():
    import os
    import tempfile
    from pathlib import Path
    from common import LocalServer
    serve_root = Path(tempfile.mkdtemp(prefix='ds-sim-serve-'))
    link = serve_root / 'micro-ui-design-system'
    os.symlink(Path('/home/z/my-project/ds/sim/dist').resolve(), link)
    server = LocalServer(serve_root)
    url = server.start() + '/micro-ui-design-system/'
    try:
        with browser_session('chromium') as s:
            page = s._browser.new_context(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True).new_page()
            page.goto(url, wait_until='load', timeout=30000)
            # enter_role EXACTLY like the tool (see design-standard-check.py)
            page.evaluate('() => window.localStorage.clear()')
            page.reload(wait_until='load')
            page.wait_for_selector('[data-sim-role-screen]', timeout=15000)
            page.wait_for_timeout(600)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
            page.wait_for_selector('[data-sim-screen]', timeout=10000)
            t0 = _t.time()
            while _t.time() - t0 < 12:
                if not page.evaluate("() => Boolean(document.querySelector('[data-sim-splash]'))"):
                    break
                page.wait_for_timeout(200)
            page.wait_for_timeout(3500)
            if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
                page.evaluate("""() => { const s = document.querySelector('.mds-sheet');
                  const b = s && (s.querySelector('.mds-sheet-close button') || s.querySelector('button[aria-label]'));
                  if (b) b.click(); }""")
            # navigate to the ORDERS tab
            page.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap()
            page.wait_for_timeout(1800)
            out = page.evaluate("""() => {
              const res = { marks: [], titles: [], screen: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen') || 'none' };
              const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
              // check 10's own selector: operational rows, visible only
              const OP = '.mds-movement-row,.mds-transfer-row,.mds-balance-row,.mds-ledger-row,.mds-order-row,.mds-line-item-row,.mds-object-row,.mds-review-card-row';
              document.querySelectorAll(OP).forEach((r) => {
                if (!vis(r)) return;
                r.querySelectorAll('.mds-entity-mark').forEach((m) => {
                  if (!m.querySelector('.mds-entity-mark-image')) {
                    res.marks.push('ROW[' + r.className.slice(0, 40) + ']: ' + r.textContent.trim().slice(0, 50) + ' <<MARK ' + m.outerHTML.slice(0, 200));
                  }
                });
              });
              // wider net: EVERY entity mark in the whole screen document,
              // visible or not, with its row-ish ancestor chain
              document.querySelectorAll('.mds-entity-mark').forEach((m) => {
                const row = m.closest('.mds-object-row,.mds-order-row,.mds-surface,[data-sim-screen]');
                res.marks.push('ALL: mark=' + m.className + ' size=' + (m.querySelector('.mds-entity-mark-image') ? 'IMG' : 'LETTER')
                  + ' in=' + (row ? row.className.slice(0, 40) : 'screen-root')
                  + ' text=' + (m.parentElement?.textContent || '').trim().slice(0, 40));
              });
              document.querySelectorAll('h2.mds-section-title').forEach((t) => {
                if (/\\d/.test(t.textContent)) res.titles.push(t.outerHTML.slice(0, 200));
              });
              return res;
            }""")
            print('SCREEN:', out['screen'])
            print('MARKS IN OBJECT ROWS:')
            for m in out['marks']:
                print('  ', m)
            print('SECTION TITLES WITH DIGITS:')
            for t in out['titles']:
                print('  ', t)
    finally:
        server.stop()


if __name__ == '__main__':
    main()
