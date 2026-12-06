#!/usr/bin/env python3
"""Combined truth probe: rects + screenshot of the same section in one session.

Answers: is the element-screenshot clip aligned with the live bounding boxes?
Loads the catalog, scrolls to #button, prints #button + children rects,
takes el.screenshot(), then re-measures after screenshot.
"""
import os
import pathlib
import sys

os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
os.environ.setdefault('EGL_PLATFORM', 'surfaceless')
os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE', '1')
os.environ.setdefault('GALLIUM_DRIVER', 'llvmpipe')
from playwright.sync_api import sync_playwright

LAB = pathlib.Path('/home/z/my-project/mb5b/previews/ds-lab/standalone.html').as_uri() + '?view=catalog&tools=1'
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/render'
ENGINE = sys.argv[2] if len(sys.argv) > 2 else 'chromium'

RECTS = r"""() => {
  const sec = document.querySelector('#button');
  const sr = sec.getBoundingClientRect();
  const rows = [];
  sec.querySelectorAll('.lab-row').forEach((row, i) => {
    const r = row.getBoundingClientRect();
    rows.push({i, left: +r.left.toFixed(1), right: +r.right.toFixed(1), w: +r.width.toFixed(1),
               cls: row.className.toString().slice(0, 30)});
  });
  const btn = sec.querySelector('button');
  const br = btn ? btn.getBoundingClientRect() : null;
  const doc = document.documentElement;
  return {sec: {left: +sr.left.toFixed(1), right: +sr.right.toFixed(1), w: +sr.width.toFixed(1)},
          rows: rows.slice(0, 3),
          btn: br ? {left: +br.left.toFixed(1), right: +br.right.toFixed(1), w: +br.width.toFixed(1)} : null,
          scrollX: window.scrollX, scrollY: window.scrollY,
          vw: doc.clientWidth, docW: doc.scrollWidth,
          dpr: window.devicePixelRatio};
}"""

with sync_playwright() as p:
    launcher = p.chromium if ENGINE == 'chromium' else p.webkit
    b = launcher.launch()
    pg = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=3,
                       reduced_motion='reduce').new_page()
    pg.goto(LAB, wait_until='load')
    pg.wait_for_timeout(800)
    el = pg.locator('#button')
    el.scroll_into_view_if_needed()
    pg.wait_for_timeout(300)
    r1 = pg.evaluate(RECTS)
    print('BEFORE:', r1)
    el.screenshot(path=f'{OUT}/combined-{ENGINE}.png')
    r2 = pg.evaluate(RECTS)
    print('AFTER :', r2)
    b.close()
