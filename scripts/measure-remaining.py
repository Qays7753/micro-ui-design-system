#!/usr/bin/env python3
"""Measure the four remaining ds-states elements with the probe's exact
method: snapshot the five props, toggle the attribute, diff, restore."""
import os
import sys

os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
sys.path.insert(0, '/home/z/my-project/mb5b/tools/ds-gates')
from common import browser_session, DEFAULT_CONTEXT, LocalServer  # noqa: E402

PROPS = ['backgroundColor', 'color', 'borderTopColor', 'opacity', 'transform']
srv = LocalServer('/home/z/my-project/mb5b/previews/ds-lab')
base = srv.start()
with browser_session('chromium') as session:
    ctx = dict(DEFAULT_CONTEXT)
    ctx['viewport'] = {'width': 360, 'height': 900}
    pg = session.page(**ctx)
    pg.goto(base + '/standalone.html', wait_until='load')
    pg.wait_for_timeout(1200)
    # every section renders in the catalog; find the targets and their sections
    info = pg.evaluate("""
    (texts) => {
      const out = [];
      for (const el of document.querySelectorAll('button, [role="button"]')) {
        if (el.offsetParent === null) continue;
        const text = (el.textContent || '').replace(/\\s+/g, ' ').trim();
        if (!texts.some(t => text.startsWith(t))) continue;
        let sec = '';
        let anc = el;
        while (anc && anc !== document.body) {
          const ds = anc.getAttribute && anc.getAttribute('data-section');
          if (ds) { sec = ds; break; }
          anc = anc.parentElement;
        }
        out.push({ text: text.slice(0, 24), sec, disabledAtRest: !!el.disabled,
                   cls: (el.className || '').toString().slice(0, 60) });
      }
      return out;
    }""", ['التقط صورة', 'سسلمى', 'أأبو محمد', 'أُلغي', 'رجوع', 'حفظ'])
    for x in info:
        print('FOUND |', x['sec'], '|', x['text'], '| restDisabled:', x['disabledAtRest'], '|', x['cls'])
    pg.close()
srv.stop()
