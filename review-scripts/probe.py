#!/usr/bin/env python3
"""Measure: is the element screenshot geometry trustworthy? Compare the
section box vs the page box vs the row card boxes on manage sections."""
import os
import pathlib
os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
from playwright.sync_api import sync_playwright

LAB = pathlib.Path('/home/z/my-project/micro-ui-review/previews/ds-lab/standalone.html').as_uri() + '?view=catalog&tools=1'
SECS = ['order-row', 'ledger-row', 'balance-row', 'manage-compose', 'chart-line']

with sync_playwright() as p:
    b = p.chromium.launch()
    page = b.new_context(viewport={'width': 360, 'height': 780}, device_scale_factor=2).new_page()
    page.goto(LAB, wait_until='load')
    page.wait_for_timeout(400)
    print('doc scrollWidth:', page.evaluate('document.documentElement.scrollWidth'))
    for sec in SECS:
        data = page.evaluate(f"""() => {{
          const s = document.querySelector('#{sec}');
          const r = s.getBoundingClientRect();
          const first = s.querySelector('.mds-order-row, .mds-ledger-row, .mds-balance-row, .mds-card, .mds-surface, section > *');
          const fr = first ? first.getBoundingClientRect() : null;
          return {{ sec: [r.x, r.width], first: fr ? [fr.x, fr.width] : null,
                   secScroll: [s.scrollWidth, s.clientWidth] }};
        }}""")
        print(sec, data)
        el = page.locator(f'#{sec}')
        el.scroll_into_view_if_needed()
        path = f'/home/z/my-project/review-shots/probe-{sec}.png'
        el.screenshot(path=path)
        from PIL import Image
        im = Image.open(path)
        print('  png size:', im.size)
    b.close()
