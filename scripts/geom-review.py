#!/usr/bin/env python3
"""Geometric review of every catalog section — measured, not eyeballed.

Focus: real page-level problems (not lab-chrome cosmetics):
- elements extending past the VIEWPORT (true horizontal overflow)
- elements extending past their SECTION box > 1.5px (gets cut in element shots)
- clipped text blocks
- interactive touch targets < 44px (outside dense/keypad contexts)
Runs on chromium AND webkit at the same viewport as the shot script.
"""
import os
import sys

os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
sys.path.insert(0, '/home/z/my-project/mb5b/tools/ds-gates')
from common import browser_session, LocalServer, wait_lab_ready  # noqa: E402

PROBE = r"""() => {
  const out = [];
  const vw = document.documentElement.clientWidth;
  const secs = Array.from(document.querySelectorAll('section[id]'));
  for (const sec of secs) {
    const secRect = sec.getBoundingClientRect();
    const beyondSec = [];
    const beyondVp = [];
    const clipped = [];
    const touch = [];
    sec.querySelectorAll('*').forEach(el => {
      const st = getComputedStyle(el);
      if (st.position === 'fixed') return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      if (r.right > vw + 0.5 || r.left < -0.5) {
        beyondVp.push({cls: (el.className.baseVal !== undefined ? el.className.baseVal : el.className || '').toString().slice(0, 36),
                       right: +r.right.toFixed(1), left: +r.left.toFixed(1)});
      } else if (r.right > secRect.right + 1.5 || r.left < secRect.left - 1.5) {
        beyondSec.push({cls: (el.className.baseVal !== undefined ? el.className.baseVal : el.className || '').toString().slice(0, 36),
                        dR: +(r.right - secRect.right).toFixed(1), dL: +(secRect.left - r.left).toFixed(1),
                        tag: el.tagName.toLowerCase()});
      }
    });
    sec.querySelectorAll('p, span, div, h1, h2, h3, h4, td, th, li').forEach(el => {
      if (el.children.length > 0) return;
      if (el.scrollHeight > el.clientHeight + 2 && el.clientHeight > 0) {
        const st = getComputedStyle(el);
        if (st.overflow === 'visible' && st.overflowY === 'visible') return;
        clipped.push({text: (el.textContent || '').trim().slice(0, 24)});
      }
    });
    sec.querySelectorAll('button, [role="button"], a[href], input, select, textarea').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      const dense = el.closest('[data-density="dense"], .mds-keypad');
      if (!dense && (r.height < 43.2 || r.width < 43.2)) {
        touch.push({t: el.tagName.toLowerCase(), h: +r.height.toFixed(1), w: +r.width.toFixed(1),
                    label: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 22)});
      }
    });
    if (beyondSec.length || beyondVp.length || clipped.length || touch.length) {
      out.push({sec: sec.id, beyondSec: beyondSec.slice(0, 6), nBS: beyondSec.length,
                beyondVp: beyondVp.slice(0, 4), nBV: beyondVp.length,
                clipped: clipped.slice(0, 4), nCL: clipped.length,
                touch: touch.slice(0, 4), nT: touch.length});
    }
  }
  return {vw, docW: document.documentElement.scrollWidth, out};
}
"""


def run(engine):
    srv = LocalServer('/home/z/my-project/mb5b/previews/ds-lab')
    base = srv.start()
    with browser_session(engine) as session:
        pg = session.page(viewport={'width': 390, 'height': 844}, device_scale_factor=3)
        pg.goto(base + '/standalone.html?view=catalog&tools=1', wait_until='load')
        wait_lab_ready(pg)
        pg.wait_for_timeout(500)
        res = pg.evaluate(PROBE)
        print(f"== {engine}: viewport {res['vw']} docW {res['docW']}")
        for r in res['out']:
            parts = []
            if r['nBV']:
                parts.append(f"VP-OVERFLOW x{r['nBV']}")
            if r['nBS']:
                parts.append(f"sec-bleed x{r['nBS']}")
            if r['nCL']:
                parts.append(f"clipped-text x{r['nCL']}")
            if r['nT']:
                parts.append(f"small-target x{r['nT']}")
            print(f"SEC {r['sec']}: {' '.join(parts)}")
            for b in r['beyondVp'][:3]:
                print(f"   viewport-overflow {b}")
            for b in r['beyondSec'][:4]:
                print(f"   beyond-section {b}")
            for c in r['clipped'][:3]:
                print(f"   clipped «{c['text']}»")
            for t in r['touch'][:3]:
                print(f"   small-target {t['t']} {t['w']}x{t['h']} «{t['label']}»")
        pg.close()
    srv.stop()


if __name__ == '__main__':
    engines = sys.argv[1].split(',') if len(sys.argv) > 1 else ['chromium', 'webkit']
    for e in engines:
        run(e)
