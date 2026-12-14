#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-94b-gallery-cover.py — the m09-detail save button under the
photo's stacking context: elementFromPoint at the button's center BEFORE
and AFTER the z-index fix. The ds-states DBG caught IMG.mds-gallery-photo
covering the «احفظ الإعلان» button (rect=[362,608])."""
import sys
from pathlib import Path
sys.path.insert(0, 'tools/ds-gates')
from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

server = LocalServer(Path('previews/ds-lab'))
url = server.start() + "/standalone.html?view=catalog"
try:
    with browser_session('chromium') as s:
        page = s._browser.new_context(viewport={"width": 360, "height": 780}).new_page()
        page.goto(url, wait_until="load", timeout=30000)
        wait_lab_ready(page)
        out = page.evaluate("""() => {
          const stage = document.querySelector('[data-ds-check="m09-detail"]');
          if (!stage) return ['no-stage'];
          const btn = [...stage.querySelectorAll('button')].find((b) => (b.getAttribute('aria-label')||'').startsWith('احفظ الإعلان'));
          if (!btn) return ['no-btn'];
          btn.scrollIntoView({ block: 'center' });
          return [btn];
        }""")
        page.wait_for_timeout(400)
        print('CHROMIUM:', page.evaluate("""() => {
          const stage = document.querySelector('[data-ds-check="m09-detail"]');
          const btn = [...stage.querySelectorAll('button')].find((b) => (b.getAttribute('aria-label')||'').startsWith('احفظ الإعلان'));
          if (!btn) return 'no-btn';
          const r = btn.getBoundingClientRect();
          const top = document.elementFromPoint(r.x + r.width/2, r.y + r.height/2);
          if (!top) return 'null';
          return 'cover=' + top.tagName + '.' + String(top.className).slice(0, 40)
            + ' | btn-rect=' + Math.round(r.top) + '..' + Math.round(r.bottom)
            + ' | sameNode=' + (top === btn || btn.contains(top));
        }"""))
finally:
    server.stop()
