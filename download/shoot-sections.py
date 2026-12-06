#!/usr/bin/env python3
"""Shoot specific lab sections into the repo's visual-review-b folder.
Usage: shoot-sections.py <outdir> <sec1,sec2,...> [scale]"""
import os
import pathlib
import sys
os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
os.environ.setdefault('EGL_PLATFORM', 'surfaceless')
os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE', '1')
os.environ.setdefault('GALLIUM_DRIVER', 'llvmpipe')
from playwright.sync_api import sync_playwright

LAB = pathlib.Path('/home/z/my-project/micro-ui-fix/previews/ds-lab/standalone.html').as_uri() + '?view=catalog&tools=1'
OUT = pathlib.Path(sys.argv[1])
SECS = sys.argv[2].split(',')
SCALE = sys.argv[3] if len(sys.argv) > 3 else '100'

OUT.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_context(viewport={'width': 360, 'height': 780}, device_scale_factor=2,
                       reduced_motion='reduce').new_page()
    pg.goto(LAB, wait_until='load')
    pg.wait_for_timeout(400)
    if SCALE != '100':
        pg.evaluate("document.documentElement.style.fontSize = '200%'")
        pg.wait_for_timeout(250)
    for sec in SECS:
        el = pg.locator(f'#{sec}')
        el.scroll_into_view_if_needed()
        pg.wait_for_timeout(250)
        path = OUT / f'{sec}.png'
        el.screenshot(path=str(path))
        print('shot', path)
    b.close()
