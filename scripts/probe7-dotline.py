#!/usr/bin/env python3
"""Probe7: find elements with a line box starting with '·' in charts-compose on chromium (replicating check 9's detection)."""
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
        # navigate to charts-compose screen if the compose view needs a click
        data = await pg.evaluate("""() => {
            const out = [];
            const scope = document.querySelector('[data-ds-check="charts-compose"]') || document.body;
            const walk = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
            let node;
            while ((node = walk.nextNode())) {
                const t = node.textContent;
                if (!t || !t.includes('·') || t.includes('،')) continue;
                const el = node.parentElement;
                if (!el) continue;
                const range = document.createRange();
                range.selectNodeContents(node);
                const rects = [...range.getClientRects()];
                // find line boxes: check if any rect STARTS right at a '·' char position:
                // cheaper: use per-rect text extraction via characterPosition
                for (let ci = 0; ci < t.length; ci++) {
                    if (t[ci] !== '·') continue;
                    const r1 = document.createRange();
                    r1.setStart(node, ci); r1.setEnd(node, ci + 1);
                    const dotRect = r1.getBoundingClientRect();
                    // line box containing the dot:
                    const line = rects.find((rr) => dotRect.left >= rr.left - 1 && dotRect.right <= rr.right + 1 && dotRect.top >= rr.top - 2 && dotRect.bottom <= rr.bottom + 2);
                    if (!line) continue;
                    const distFromLineStart = dotRect.left - line.left;   // RTL handled below
                    const distFromLineEnd = line.right - dotRect.right;
                    const lineW = line.width;
                    // in RTL, a line STARTS at the right edge; the dot starts a line if it's near the RIGHT edge
                    const dir = getComputedStyle(el).direction;
                    const startsLine = dir === 'rtl' ? distFromLineEnd < 3 : distFromLineStart < 3;
                    if (startsLine) {
                        out.push({ text: t.slice(Math.max(0, ci - 12), ci + 6).replace(/\\s+/g, ' '), cls: (el.className || el.tagName).slice(0, 60), startsLine, lineW: Math.round(lineW) });
                        break;
                    }
                }
            }
            return out.slice(0, 12);
        }""")
        print(json.dumps(data, ensure_ascii=False, indent=1))
        await b.close()

asyncio.run(main())
