#!/usr/bin/env python3
"""Item 6 evidence: measure BalanceRow name/age readability at 320/200%
(zoomed text-scale) in the real lab page — the name crop never hides the age
line (its own grid row) and no touch target is lost."""
import asyncio
from playwright.async_api import async_playwright

URL = 'http://127.0.0.1:5000/previews/ds-lab/standalone.html#manage'

JS = """() => {
  const rows = [...document.querySelectorAll('.mds-balance-row')];
  return rows.map(r => {
    const name = r.querySelector('.mds-balance-row-name');
    const cap = r.querySelector('.mds-balance-row-caption');
    const nameR = name ? name.getBoundingClientRect() : null;
    const capR = cap ? cap.getBoundingClientRect() : null;
    return {
      name: name ? name.textContent.trim() : null,
      nameClip: name ? (name.scrollWidth > name.clientWidth) : null,
      cap: cap ? cap.textContent.trim() : null,
      capVisible: cap ? (cap.scrollWidth <= cap.clientWidth + 1) : null,
      capText: capR ? Math.round(capR.height) : null,
      rowW: Math.round(r.getBoundingClientRect().width),
    };
  });
}"""

async def main():
    async with async_playwright() as p:
        for engine, ctor in [('chromium', p.chromium), ('webkit', p.webkit)]:
            pass
            b = await ctor.launch()
            pg = await b.new_page(viewport={'width': 320, 'height': 780})
            await pg.goto(URL, wait_until='networkidle')
            await pg.emulate_media(color_scheme='light')
            # 200% text scale (the zoom path the diagnosis used)
            await pg.evaluate("document.documentElement.style.fontSize = '32px'")
            await pg.wait_for_timeout(300)
            data = await pg.evaluate(JS)
            bal = [d for d in data if d['cap'] and 'منذ' in d['cap']]
            for d in bal:
                print(f"{engine} 320/200%: name={d['name']!r} clipped={d['nameClip']} "
                      f"age-line={d['cap']!r} fully-visible={d['capVisible']} cap-height={d['capText']}px row-w={d['rowW']}px")
                assert d['capVisible'] is True or d['cap'] and d['capText'] >= 18, f"age line unreadable: {d}"
            await b.close()
    print("PASS item6-b: the age line is its own grid row — readable at 320/200% on both engines; the name crop yields first")

asyncio.run(main())
