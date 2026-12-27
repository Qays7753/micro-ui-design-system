#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-94c-ask727.py — the one surviving «أغلق Ask Micro» violation:
who is DIV.mds-context-bar rect=[309,413], and why does it sit at the
close button's center? Dumps the button's own rect, the covering bar's
full geometry + section + whether the button lives inside a stage."""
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
        page.wait_for_timeout(200)
        # collect exactly like BASE_JS: all «أغلق Ask Micro» buttons
        btns = page.evaluate("""() => {
          const out = [];
          document.querySelectorAll('button').forEach((b, i) => {
            if ((b.getAttribute('aria-label') || '') === 'أغلق Ask Micro') {
              const sec = b.closest('section[id]');
              out.push({ i, sec: sec ? sec.id : null,
                stage: b.closest('.lab-sheet-stage') ? 'sheet-stage' : (b.closest('.lab-bar-stage') ? 'bar-stage' : 'none'),
                cls: String(b.className).slice(0, 40) });
            }
          });
          return out;
        }""")
        for b in btns:
            print('BTN', b)
        # press each in order like the gate, dumping cover each time
        for b in btns:
            info = page.evaluate("""(bi) => {
              const b = [...document.querySelectorAll('button')].filter(x => (x.getAttribute('aria-label')||'') === 'أغلق Ask Micro')[bi];
              if (!b) return null;
              b.scrollIntoView({ block: 'center' });
              return true;
            }""", b['i'])
            page.wait_for_timeout(500)
            cover = page.evaluate("""(bi) => {
              const b = [...document.querySelectorAll('button')].filter(x => (x.getAttribute('aria-label')||'') === 'أغلق Ask Micro')[bi];
              if (!b) return 'gone';
              const r = b.getBoundingClientRect();
              const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
              const t = document.elementFromPoint(cx, cy);
              if (!t) return 'null-top btn=' + Math.round(r.top) + '..' + Math.round(r.bottom);
              const tr = t.getBoundingClientRect();
              const bar = t.closest('.mds-context-bar');
              const barSec = bar ? (bar.closest('section[id]') || {}).id : null;
              return 'btn=' + Math.round(r.top) + '..' + Math.round(r.bottom)
                + ' top=' + t.tagName + '.' + String(t.className).slice(0, 36)
                + ' topRect=' + Math.round(tr.top) + '..' + Math.round(tr.bottom)
                + ' same=' + (t === b || b.contains(t))
                + ' barSec=' + barSec;
            }""", b['i'])
            print('COVER[' + str(b['i']) + ']', cover)
finally:
    server.stop()
