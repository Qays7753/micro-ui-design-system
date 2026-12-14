#!/usr/bin/env python3
"""Probe3: full computed-style dump of the decision-card ActionBar and bodies at f200."""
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
        # scroll the decision-card section into view like the tool does
        await pg.evaluate("() => { const s = document.querySelector('#decision-card'); if (s) s.scrollIntoView(); }")
        await pg.wait_for_timeout(400)
        data = await pg.evaluate("""() => {
            const sec = document.querySelector('#decision-card');
            const bars = [...sec.querySelectorAll('.mds-action-bar')];
            const barDump = bars.map((bar) => {
                const cs = getComputedStyle(bar);
                const r = bar.getBoundingClientRect();
                const b = bar.closest('.mds-sheet-body');
                const br = b.getBoundingClientRect();
                return {
                    cls: bar.className, tag: bar.tagName,
                    rect: { l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width) },
                    bodyRect: { l: Math.round(br.left), r: Math.round(br.right), w: Math.round(br.width) },
                    pos: cs.position, insetInline: cs.insetInline, left: cs.left, width: cs.width,
                    marginLeft: cs.marginLeft, transform: cs.transform, dir: cs.direction,
                    bodyOverflowX: getComputedStyle(b).overflowX,
                    bodyScrollW: b.scrollWidth, bodyClientW: b.clientWidth,
                    bodyRectL: Math.round(br.left),
                    visible: !!(bar.offsetWidth || bar.offsetHeight),
                };
            });
            const bodies = [...sec.querySelectorAll('.mds-sheet-body')].map((b) => ({
                clientW: b.clientWidth, scrollW: b.scrollWidth,
                rect: { l: Math.round(b.getBoundingClientRect().left), r: Math.round(b.getBoundingClientRect().right) },
            }));
            return { bars: barDump, bodies };
        }""")
        print(json.dumps(data, ensure_ascii=False, indent=1))
        await b.close()

asyncio.run(main())
