#!/usr/bin/env python3
"""Probe5: ancestor chain of the stray action-bar-primary button at f200."""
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
            const btns = [...document.querySelectorAll('#decision-card .mds-action-bar-primary')];
            return btns.map((btn) => {
                const chain = [];
                let n = btn;
                for (let i = 0; i < 8 && n; i++) {
                    const cs = getComputedStyle(n);
                    const r = n.getBoundingClientRect();
                    chain.push({
                        cls: (n.className || n.tagName).slice(0, 55),
                        l: Math.round(r.left), w: Math.round(r.width),
                        pos: cs.position, minw: cs.minWidth, flexB: cs.flexBasis,
                    });
                    n = n.parentElement;
                }
                return chain;
            });
        }""")
        print(json.dumps(data, ensure_ascii=False, indent=1))
        await b.close()

asyncio.run(main())
