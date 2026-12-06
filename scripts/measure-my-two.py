#!/usr/bin/env python3
"""The probe's exact disabled-diff on my two remaining elements:
EvidenceSlot's take-photo tile and ReviewCard's «أُلغي» choice."""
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
    ctx['viewport'] = {'width': 360, 'height': 3000}
    pg = session.page(**ctx)
    pg.goto(base + '/standalone.html?view=catalog', wait_until='load')
    pg.wait_for_timeout(1200)
    res = pg.evaluate("""
    (props) => {
      const out = [];
      const snap = (el) => { const cs = getComputedStyle(el); const o = {}; for (const p of props) o[p] = cs[p]; return o; };
      const diff = (a, b) => props.filter(p => a[p] !== b[p]);
      const secOf = (el) => { let n = el; while (n && n !== document.body) { const ds = n.getAttribute && n.getAttribute('data-section'); if (ds) return ds; n = n.parentElement; } return '?'; };
      // every visible take-photo tile and every review choice button
      for (const el of document.querySelectorAll('button')) {
        if (el.offsetParent === null) continue;
        const text = (el.textContent || '').replace(/\\s+/g, ' ').trim();
        const isTile = el.className.includes('evidence-slot-tile');
        const isChoice = text === 'أُلغي' || text === 'ملغى';
        if (!isTile && !isChoice) continue;
        const was = el.disabled;
        const base = snap(el);
        el.disabled = true;
        const dis = snap(el);
        el.disabled = was;
        out.push({ kind: isTile ? 'tile' : 'choice', text: text.slice(0, 16), sec: secOf(el),
                   restDisabled: was, diff: diff(base, dis),
                   baseBg: base.backgroundColor, disBg: dis.backgroundColor,
                   baseFg: base.color, disFg: dis.color });
      }
      return out;
    }""", PROPS)
    for x in res:
        print(x['kind'], '|', x['sec'], '|', x['text'], '| restDisabled:', x['restDisabled'], '| diff:', x['diff'], '| bg', x['baseBg'], '->', x['disBg'], '| fg', x['baseFg'], '->', x['disFg'])
    pg.close()
srv.stop()
