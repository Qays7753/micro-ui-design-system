#!/usr/bin/env python3
"""Probe4 (definitive): scrolled-into-view walk of every descendant of the decision-card inner body."""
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
            const sec = document.querySelector('#decision-card');
            const bodies = [...sec.querySelectorAll('.mds-sheet-body')];
            const out = [];
            for (const body of bodies) {
                const br = body.getBoundingClientRect();
                const info = { bodyL: Math.round(br.left), bodyR: Math.round(br.right), scrollW: body.scrollWidth, clientW: body.clientWidth, out: [] };
                for (const k of body.querySelectorAll('*')) {
                    const r = k.getBoundingClientRect();
                    if (r.right > br.right + 1 || r.left < br.left - 1) {
                        const cs = getComputedStyle(k);
                        info.out.push({
                            cls: (k.className || k.tagName).slice(0, 70),
                            l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width),
                            pos: cs.position, tf: cs.transform === 'none' ? 'none' : cs.transform.slice(0, 30),
                            vis: cs.visibility, disp: cs.display,
                            text: (k.textContent || '').replace(/\\s+/g, ' ').slice(0, 40),
                        });
                    }
                }
                out.push(info);
            }
            return out;
        }""")
        print(json.dumps(data, ensure_ascii=False, indent=1)[:2000])
        await b.close()

asyncio.run(main())
