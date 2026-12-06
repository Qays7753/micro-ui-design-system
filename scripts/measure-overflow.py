#!/usr/bin/env python3
"""Measure real layout overflow in given lab sections at 320 and 200%.
An element counts only if it paints beyond its section WITHOUT a clipping
ancestor (overflow hidden/auto/scroll/contain). Prints JSON."""
import json
import os
import pathlib
import sys
os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
os.environ.setdefault('EGL_PLATFORM', 'surfaceless')
os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE', '1')
os.environ.setdefault('GALLIUM_DRIVER', 'llvmpipe')
from playwright.sync_api import sync_playwright

LAB = pathlib.Path('/home/z/my-project/micro-ui-fix/previews/ds-lab/standalone.html').as_uri() + '?view=catalog&tools=1'
SECTIONS = sys.argv[1].split(',')
W = int(sys.argv[2]) if len(sys.argv) > 2 else 320
SCALE = sys.argv[3] if len(sys.argv) > 3 else '100'

JS = """
(secId) => {
  const s = document.querySelector('#' + secId);
  if (!s) return null;
  const sr = s.getBoundingClientRect();
  const out = { secBox: [Math.round(sr.left), Math.round(sr.right)],
                secScroll: s.scrollWidth - s.clientWidth, bad: [] };
  const clipped = (el) => {
    for (let a = el.parentElement; a && a !== s.parentElement; a = a.parentElement) {
      const st = getComputedStyle(a);
      if (['hidden', 'auto', 'scroll', 'clip'].includes(st.overflowX) || st.contain.includes('layout')) return true;
    }
    return false;
  };
  for (const el of s.querySelectorAll('*')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if ((r.right > sr.right + 2 || r.left < sr.left - 2) && !clipped(el)) {
      out.bad.push({ el: el.tagName.toLowerCase() + '.' + (typeof el.className === 'string' ? el.className.split(/\\s+/).filter(c => c.startsWith('mds-')).slice(0, 2).join('.') : ''),
        text: (el.textContent || '').trim().slice(0, 14),
        rect: [Math.round(r.left), Math.round(r.right), Math.round(r.width)] });
    }
  }
  // clipped text leaves (200% case)
  out.clipped = [];
  for (const el of s.querySelectorAll('*')) {
    if (el.children.length === 0 && (el.textContent || '').trim().length > 3) {
      const st = getComputedStyle(el);
      const inClip = clipped(el);
      if (!inClip && el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0) {
        const r = el.getBoundingClientRect();
        out.clipped.push({ el: el.tagName.toLowerCase() + '.' + (typeof el.className === 'string' ? el.className.split(/\\s+/).filter(c => c.startsWith('mds-')).slice(0, 2).join('.') : ''),
          text: (el.textContent || '').trim().slice(0, 20), by: el.scrollWidth - el.clientWidth,
          rect: [Math.round(r.left), Math.round(r.right)] });
      }
    }
  }
  out.bad = out.bad.slice(0, 10); out.clipped = out.clipped.slice(0, 10);
  return out;
}
"""

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_context(viewport={'width': W, 'height': 780}, device_scale_factor=2).new_page()
    pg.goto(LAB, wait_until='load')
    pg.wait_for_timeout(400)
    if SCALE != '100':
        pg.evaluate("document.documentElement.style.fontSize = '200%'")
        pg.wait_for_timeout(250)
    print('doc scrollWidth:', pg.evaluate('document.documentElement.scrollWidth'), 'at', W, 'scale', SCALE)
    for sec in SECTIONS:
        pg.evaluate(f"document.querySelector('#{sec}').scrollIntoView()")
        pg.wait_for_timeout(200)
        print(sec, json.dumps(pg.evaluate(JS, sec), ensure_ascii=False))
    b.close()
