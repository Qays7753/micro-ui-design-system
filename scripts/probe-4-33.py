"""probe-4-33.py — numeric verification of the GuestShell garden.

Measures on BOTH engines (360x780 and the 320 pass):
- the bar: 56 min-height, canvas bg, the mark 28 at the start, the
  Google bar slot at the end, the hairline appearing on content scroll
- criterion 1: no TabBar / AskButton / NotificationsButton anywhere
  inside the shell
- the mark's paths match the delivered favicon.svg (criterion 2 lives
  in the unit test; here we count the four modules)
- 320: the mark + the slot's 200 skeleton + gutters fit (no overflow)
"""
import json
import pathlib
import re
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
OUT = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'

JS = """
() => {
  const shell = document.querySelector('.mds-guest-shell');
  const bar = shell?.querySelector('.mds-guest-bar');
  const content = shell?.querySelector('.mds-guest-content');
  const out = {};
  if (bar) {
    const r = bar.getBoundingClientRect();
    const cs = getComputedStyle(bar);
    out.bar = { h: Math.round(r.height), bg: cs.backgroundColor,
                border: cs.borderBottomWidth + ' ' + cs.borderBottomColor,
                padTop: cs.paddingTop };
    const mark = bar.querySelector('.mds-guest-mark');
    if (mark) {
      const m = mark.getBoundingClientRect();
      out.mark = { w: Math.round(m.width), h: Math.round(m.height),
                   x: Math.round(m.x), role: mark.getAttribute('role'),
                   name: mark.getAttribute('aria-label'),
                   paths: mark.querySelectorAll('path').length };
    }
    const slot = bar.querySelector('.mds-google-slot--sm');
    if (slot) {
      const sr = slot.getBoundingClientRect();
      out.slot = { w: Math.round(sr.width), h: Math.round(sr.height),
                   right: Math.round(sr.right), last: bar.lastElementChild === slot };
    }
  }
  out.content = content ? { scrollable: getComputedStyle(content).overflowY,
                            scrollTop: Math.round(content.scrollTop) } : null;
  out.forbidden = {
    tabBar: !!shell.querySelector('.mds-tab-bar'),
    ask: !!shell.querySelector('.mds-ask-button'),
    bell: !!shell.querySelector('.mds-notifications-button'),
  };
  out.scrolledClass = bar?.className.includes('--scrolled');
  return out;
}
"""

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        sec = page.locator('#guest-shell')
        sec.scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        rest = page.evaluate(JS)
        # Scroll the content to raise the hairline.
        page.evaluate("() => { const c = document.querySelector('.mds-guest-content'); c.scrollTop = 40; }")
        page.wait_for_timeout(250)
        scrolled = page.evaluate(JS)
        # The shot.
        page.locator('.lab-guest-stage').screenshot(path=str(OUT / f'4-33-shell-{engine}.png'))
        # The 320 pass.
        page.set_viewport_size({'width': 320, 'height': 780})
        page.wait_for_timeout(300)
        small = page.evaluate(JS)
        print(f'=== {engine} ===')
        print(json.dumps({'rest': rest, 'scrolled': {k: scrolled[k] for k in ('bar', 'scrolledClass')},
                          'at320': {k: small[k] for k in ('bar', 'mark', 'slot', 'forbidden')}}, ensure_ascii=False, indent=1))
