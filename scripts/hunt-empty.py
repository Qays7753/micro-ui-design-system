#!/usr/bin/env python3
"""Walk the catalog like ds-states does (press every interactive element,
scan after each press) and report every EMPTY-name button with its path,
section and the element whose press revealed it."""
import os
import sys

os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
sys.path.insert(0, '/home/z/my-project/mb5b/tools/ds-gates')
from common import browser_session, DEFAULT_CONTEXT, LocalServer  # noqa: E402

srv = LocalServer('/home/z/my-project/mb5b/previews/ds-lab')
base = srv.start()
with browser_session('chromium') as session:
    ctx = dict(DEFAULT_CONTEXT)
    ctx['viewport'] = {'width': 360, 'height': 900}
    pg = session.page(**ctx)
    pg.goto(base + '/standalone.html?view=catalog', wait_until='load')
    pg.wait_for_timeout(1200)
    n = pg.evaluate("() => Array.from(document.querySelectorAll('button, [role=\"button\"]')).filter(el => el.offsetParent !== null).length")
    print('initial visible interactive:', n)
    # press each element (pointer down/up), scan for empty-name buttons after each
    found = pg.evaluate("""
    async () => {
      const out = [];
      const seen = new Set();
      const emptyScan = (trigger) => {
        for (const el of document.querySelectorAll('button, [role="button"]')) {
          if (el.offsetParent === null) continue;
          const text = (el.textContent || '').replace(/\\s+/g, ' ').trim();
          const aria = el.getAttribute('aria-label') || '';
          const label = el.getAttribute('aria-labelledby') || '';
          if (text || aria || label) continue;
          let sec = '?';
          let n = el;
          while (n && n !== document.body) { const ds = n.getAttribute && n.getAttribute('data-ds-check'); if (ds) { sec = ds; break; } n = n.parentElement; }
          let anc = el;
          while (anc && anc !== document.body) { const ds = anc.getAttribute && anc.getAttribute('data-ds-check'); if (ds) { sec = anc.getAttribute('data-ds-check'); break; } anc = anc.parentElement; }
          const key = sec + '|' + el.tagName + '|' + (el.className || '').toString().slice(0, 40);
          if (!seen.has(key)) {
            seen.add(key);
            out.push({ key, trigger: (trigger.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 20),
                       html: el.outerHTML.slice(0, 120) });
          }
        }
      };
      const els = Array.from(document.querySelectorAll('button, [role=\"button\"]')).filter(el => el.offsetParent !== null);
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.width === 0) continue;
        try {
          // press via events, not coordinates (no scrolling needed)
          el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 9, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 }));
          el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 9, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 }));
          el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        } catch (e) { /* ignore */ }
        await new Promise((res) => setTimeout(res, 90));
        emptyScan(el);
        // close any opened sheet/dialog the honest way
        const dialog = document.querySelector('.mds-sheet, [role="dialog"]');
        if (dialog) {
          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
          await new Promise((res) => setTimeout(res, 250));
        }
      }
      return out;
    }""")
    for x in found:
        print('EMPTY |', x['key'], '| revealed by:', x['trigger'], '|', x['html'])
    print('total empty-name findings:', len(found))
    pg.close()
srv.stop()
