#!/usr/bin/env python3
"""Probe9: find the elements producing bad innerText lines in charts/delivery/finance compose scopes."""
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
            const targets = ['· 60%', '· 25%', '· 15%', '· الحجز 20931', '، 1', '· 20931', '· الإعلان 20931', '· اليوم', '· بقي'];
            const out = [];
            for (const sc of document.querySelectorAll('[data-ds-check$="-compose"]')) {
                const name = sc.getAttribute('data-ds-check');
                const scopeLines = (sc.innerText || '').split('\\n').map(l => l.trim());
                // walk every element; find elements whose OWN innerText lines are bad
                for (const el of sc.querySelectorAll('*')) {
                    const ownText = el.childNodes ? [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('') : '';
                    if (!ownText) continue;
                    // build the element's rendered line: the element's innerText includes descendants; check the element itself by
                    // looking at whether any of its direct text nodes produce a bad line — approximate: element with inline display
                    const cs = getComputedStyle(el);
                    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
                    const et = (el.innerText || '').trim();
                    for (const t of targets) {
                        // find the element whose innerText line EXACTLY matches the bad line and whose parent does NOT
                        const lines = (el.innerText || '').split('\\n').map(l => l.trim()).filter(Boolean);
                        if (lines.length === 1 && lines[0] === t) {
                            const parentLines = (el.parentElement ? el.parentElement.innerText || '' : '').split('\\n').map(l => l.trim());
                            if (parentLines.includes(t) && lines[0] === t) {
                                out.push({ scope: name, target: t, cls: (el.className || el.tagName).slice(0, 70), tag: el.tagName,
                                           disp: cs.display, directText: ownText.slice(0, 30) });
                            }
                        }
                    }
                }
            }
            return out;
        }""")
        seen = set()
        for row in data:
            key = (row['scope'], row['target'], row['cls'][:40])
            if key not in seen:
                seen.add(key)
                print(json.dumps(row, ensure_ascii=False))
        await b.close()

asyncio.run(main())
