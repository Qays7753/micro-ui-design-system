#!/usr/bin/env python3
"""Probe2: identify the exact wide elements inside the decision-card sheet body at f200."""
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
        await pg.wait_for_timeout(600)
        data = await pg.evaluate("""() => {
            const bodies = [...document.querySelectorAll('#decision-card .mds-sheet-body')];
            const out = { bodyCount: bodies.length, bodies: [] };
            for (const body of bodies) {
                const cw = body.clientWidth;
                const info = { clientW: cw, scrollW: body.scrollWidth, wide: [] };
                for (const k of body.querySelectorAll('*')) {
                    const r = k.getBoundingClientRect();
                    const br = body.getBoundingClientRect();
                    if (r.width > cw + 1 || r.right > br.right + 1 || r.left < br.left - 1) {
                        const cs = getComputedStyle(k);
                        info.wide.push({
                            cls: (k.className || k.tagName).slice(0, 60),
                            w: Math.round(r.width), left: Math.round(r.left), right: Math.round(r.right),
                            bodyL: Math.round(br.left), bodyR: Math.round(br.right),
                            minw: cs.minWidth, nowrap: cs.whiteSpace, pos: cs.position, ml: cs.marginLeft, mr: cs.marginRight,
                            text: (k.textContent || '').replace(/\\s+/g, ' ').slice(0, 50),
                            kids: k.children.length,
                        });
                    }
                }
                out.bodies.push(info);
            }
            return out;
        }""")
        print(json.dumps(data, ensure_ascii=False, indent=1)[:2500])
        await b.close()

asyncio.run(main())
