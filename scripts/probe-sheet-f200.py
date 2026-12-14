#!/usr/bin/env python3
"""Probe: find which .mds-sheet-body overflows horizontally at f200 in the lab catalog."""
import asyncio
import json
import os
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
        # apply font-scale 200 like the tool does (identity.fontScale=200)
        await pg.evaluate("""() => {
            document.documentElement.style.fontSize = '200%';
        }""")
        await pg.wait_for_timeout(600)
        data = await pg.evaluate("""() => {
            const out = [];
            for (const body of document.querySelectorAll('.mds-sheet-body')) {
                const sw = body.scrollWidth, cw = body.clientWidth;
                if (sw > cw + 2) {
                    // find the widest children
                    const kids = [];
                    for (const k of body.querySelectorAll('*')) {
                        const r = k.getBoundingClientRect();
                        const pr = body.getBoundingClientRect();
                        if (r.width > cw && k.children.length === 0) {
                            kids.push({cls: k.className, tag: k.tagName, w: Math.round(r.width), text: (k.textContent||'').slice(0,40)});
                        }
                    }
                    const stage = body.closest('[class*="lab-"]');
                    out.push({
                        scrollW: sw, clientW: cw,
                        section: body.closest('section, [id]')?.id || body.closest('section')?.getAttribute('aria-label') || '?',
                        stageCls: stage ? stage.className : null,
                        wideKids: kids.slice(0, 6),
                    });
                }
            }
            return out;
        }""")
        print(json.dumps(data, ensure_ascii=False, indent=1)[:3000])
        await b.close()

asyncio.run(main())
