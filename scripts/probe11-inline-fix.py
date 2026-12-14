#!/usr/bin/env python3
"""Probe11: test the inline-display fix for chart-stacked-value innerText on chromium."""
import asyncio
import sys

sys.path.insert(0, '/home/z/my-project/micro-ui-design-system/tools')
from browser_support import chromium_launch_options  # noqa: E402

async def main():
    from playwright.async_api import async_playwright
    url = 'file:///home/z/my-project/micro-ui-design-system/previews/ds-lab/standalone.html?view=catalog&tools=1'
    async with async_playwright() as p:
        b = await p.chromium.launch(**chromium_launch_options())
        pg = await b.new_page(viewport={'width': 360, 'height': 780})
        await pg.goto(url)
        await pg.wait_for_timeout(2000)
        before = await pg.evaluate("""() => {
            const sc = document.querySelector('[data-ds-check="charts-compose"]');
            const v = sc.querySelector('.mds-chart-stacked-value');
            return { lines: (v.innerText || '').split('\\n').map(l => l.trim()).filter(Boolean), w: Math.round(v.getBoundingClientRect().width) };
        }""")
        print('BEFORE:', before)
        # inject the candidate fix
        await pg.add_style_tag(content="""
            .mds-chart-stacked-value .mds-money,
            .mds-chart-stacked-value .mds-money-visual { display: inline; }
        """)
        await pg.wait_for_timeout(300)
        after = await pg.evaluate("""() => {
            const sc = document.querySelector('[data-ds-check="charts-compose"]');
            const v = sc.querySelector('.mds-chart-stacked-value');
            const sr = getComputedStyle(v);
            return { lines: (v.innerText || '').split('\\n').map(l => l.trim()).filter(Boolean), w: Math.round(v.getBoundingClientRect().width), ws: sr.whiteSpace };
        }""")
        print('AFTER:', after)
        await b.close()

asyncio.run(main())
