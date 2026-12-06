#!/usr/bin/env python3
"""Fix 2: find the button with the EMPTY accessible name in the built lab."""
import os
import sys

os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
sys.path.insert(0, '/home/z/my-project/mb5b/tools/ds-gates')
from common import browser_session, DEFAULT_CONTEXT, LocalServer, resolve_page_target  # noqa: E402

name_js = """
(el) => {
  const parts = [];
  let node = el;
  while (node && node.nodeType === 1 && node !== document.body) {
    if (node.id) { parts.unshift('#' + node.id); break; }
    let sel = node.tagName.toLowerCase();
    const parent = node.parentElement;
    if (parent) {
      const sibs = Array.from(parent.children).filter(c => c.tagName === node.tagName);
      if (sibs.length > 1) sel += ':nth-of-type(' + (sibs.indexOf(node) + 1) + ')';
    }
    parts.unshift(sel);
    node = parent;
  }
  return parts.join(' > ');
}
"""

srv = LocalServer('/home/z/my-project/mb5b/previews/ds-lab')
srv_target = srv.start() + '/standalone.html?view=catalog'
with browser_session('chromium') as session:
    ctx = dict(DEFAULT_CONTEXT)
    ctx['viewport'] = {'width': 360, 'height': 900}
    pg = session.page(**ctx)
    pg.goto(srv_target, wait_until='load')
    pg.wait_for_timeout(1200)
    # expand every lab section (the catalog renders on demand?) — scan as-is
    empties = pg.evaluate("""
    () => Array.from(document.querySelectorAll('button, [role="button"]'))
      .filter(el => el.offsetParent !== null)
      .map(el => {
        const text = (el.textContent || '').replace(/\\s+/g, ' ').trim();
        const aria = el.getAttribute('aria-label') || '';
        return { text: text.slice(0, 40), aria: aria.slice(0, 40), path: null, sec: null };
      })
      .filter(x => !x.text && !x.aria)
    """)
    for x in empties:
        pass
    # resolve paths for the empties
    details = pg.evaluate("""
    () => {
      const out = [];
      for (const el of document.querySelectorAll('button, [role="button"]')) {
        if (el.offsetParent === null) continue;
        const text = (el.textContent || '').replace(/\\s+/g, ' ').trim();
        const aria = el.getAttribute('aria-label') || '';
        if (text || aria) continue;
        const parts = [];
        let node = el;
        while (node && node.nodeType === 1 && node !== document.body) {
          if (node.id) { parts.unshift('#' + node.id); break; }
          let sel = node.tagName.toLowerCase();
          const parent = node.parentElement;
          if (parent) {
            const sibs = Array.from(parent.children).filter(c => c.tagName === node.tagName);
            if (sibs.length > 1) sel += ':nth-of-type(' + (sibs.indexOf(node) + 1) + ')';
          }
          parts.unshift(sel);
          node = parent;
        }
        let sec = '';
        let anc = el;
        while (anc && anc !== document.body) {
          if (anc.dataset && anc.dataset.section) { sec = anc.dataset.section; break; }
          const h = anc.querySelector ? anc.querySelector('[data-section]') : null;
          if (h) { sec = h.dataset.section; break; }
          anc = anc.parentElement;
        }
        out.push({ path: parts.join(' > '), sec, html: el.outerHTML.slice(0, 140) });
      }
      return out;
    }
    """)
    for d in details:
        print(d['sec'], '|', d['path'], '|', d['html'])
    pg.close()
