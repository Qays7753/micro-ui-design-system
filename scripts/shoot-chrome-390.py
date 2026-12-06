#!/usr/bin/env python3
"""Shoot a few catalog sections on chromium 390x844 dpr3 with el.screenshot()
(same method as webkit-iphone-shots.py) to compare edge behavior."""
import os
import pathlib
import sys

os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
os.environ.setdefault('EGL_PLATFORM', 'surfaceless')
os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE', '1')
os.environ.setdefault('GALLIUM_DRIVER', 'llvmpipe')
from playwright.sync_api import sync_playwright

LAB = pathlib.Path('/home/z/my-project/mb5b/previews/ds-lab/standalone.html').as_uri() + '?view=catalog&tools=1'
OUT = pathlib.Path(sys.argv[1])
SECS = sys.argv[2].split(',')

OUT.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=3,
                       reduced_motion='reduce').new_page()
    pg.goto(LAB, wait_until='load')
    pg.wait_for_timeout(600)
    for sec in SECS:
        el = pg.locator(f'#{sec}')
        el.scroll_into_view_if_needed()
        pg.wait_for_timeout(200)
        el.screenshot(path=f'{OUT}/{sec}.png')
        print(sec, 'ok')
    b.close()
