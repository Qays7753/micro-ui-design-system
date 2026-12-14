#!/usr/bin/env python3
"""Probe10: dump every element in charts-compose containing '60%' with its innerText lines and styles."""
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
        await pg.wait_for_timeout(2000)
        data = await pg.evaluate("""() => {
            const sc = document.querySelector('[data-ds-check="charts-compose"]');
            const out = [];
            for (const el of sc.querySelectorAll('*')) {
                const t = (el.textContent || '');
                if (!t.includes('60%')) continue;
                const cs = getComputedStyle(el);
                const r = el.getBoundingClientRect();
                const lines = (el.innerText || '').split('\\n').map(l => l.trim()).filter(Boolean);
                out.push({
                    cls: (el.className || el.tagName).slice(0, 55), tag: el.tagName,
                    ws: cs.whiteSpace, disp: cs.display,
                    w: Math.round(r.width),
                    lines: lines.slice(0, 4),
                });
            }
            return out;
        }""")
        for row in data:
            print(json.dumps(row, ensure_ascii=False))
        await b.close()

asyncio.run(main())
