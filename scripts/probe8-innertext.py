#!/usr/bin/env python3
"""Probe8: replicate check 9 exactly — innerText lines starting/ending with separators, per compose scope, per width/font."""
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
            const out = {};
            for (const sc of document.querySelectorAll('[data-ds-check$="-compose"]')) {
                const name = sc.getAttribute('data-ds-check');
                const lines = (sc.innerText || '').split('\\n');
                const bad = [];
                for (const raw of lines) {
                    const ln = raw.trim();
                    if (!ln) continue;
                    if (ln.startsWith('·') || ln.endsWith('·') || ln.startsWith('،') || ln.endsWith('،')) {
                        bad.push(ln.slice(0, 28));
                    }
                }
                if (bad.length) out[name] = bad;
            }
            return out;
        }""")
        print(json.dumps(data, ensure_ascii=False, indent=1))
        await b.close()

asyncio.run(main())
