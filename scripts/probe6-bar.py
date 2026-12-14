#!/usr/bin/env python3
"""Probe6: screenshot + full measurement of the decision-card ActionBar buttons at f200."""
import asyncio
import json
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
        await pg.wait_for_timeout(1500)
        await pg.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
        await pg.wait_for_timeout(800)
        await pg.evaluate("() => { const s = document.querySelector('#decision-card'); if (s) s.scrollIntoView(); }")
        await pg.wait_for_timeout(500)
        data = await pg.evaluate("""() => {
            const bar = document.querySelector('#decision-card .mds-action-bar');
            const cs = getComputedStyle(bar);
            const kids = [...bar.children].map((k) => {
                const kcs = getComputedStyle(k);
                const r = k.getBoundingClientRect();
                const label = k.querySelector('.mds-button-label');
                const lr = label ? label.getBoundingClientRect() : null;
                return {
                    cls: k.className.slice(0, 50),
                    w: Math.round(r.width), h: Math.round(r.height),
                    l: Math.round(r.left), r: Math.round(r.right),
                    flex: kcs.flex, flexShrink: kcs.flexShrink, minW: kcs.minWidth,
                    scrollW: k.scrollWidth, clientW: k.clientWidth,
                    labelW: lr ? Math.round(lr.width) : null,
                    labelH: lr ? Math.round(lr.height) : null,
                    labelWS: label ? getComputedStyle(label).whiteSpace : null,
                    labelShrink: label ? getComputedStyle(label).flexShrink : null,
                    labelLines: lr && label ? Math.round(lr.height / parseFloat(getComputedStyle(label).lineHeight)) : null,
                };
            });
            return { barW: Math.round(bar.getBoundingClientRect().width), dir: cs.direction, gap: cs.gap, kids };
        }""")
        print(json.dumps(data, ensure_ascii=False, indent=1))
        sec = await pg.query_selector('#decision-card .lab-sheet-stage')
        await sec.screenshot(path='/home/z/my-project/scripts/decision-f200.png')
        await b.close()

asyncio.run(main())
