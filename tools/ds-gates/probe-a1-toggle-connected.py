#!/usr/bin/env python3
"""probe-a1-toggle-connected.py — measure the connected Toggle rows in the
lab standalone: row height, label column width, track box (chromium).
Serves the standalone over http like the gates do (file:// will not mount)."""
import asyncio
from playwright.async_api import async_playwright

async def main():
    import threading, http.server, functools, socketserver, sys
    from pathlib import Path
    async with async_playwright() as p:
        b = await p.chromium.launch()
        page = await b.new_page(viewport={"width": 360, "height": 780})
        class Quiet(http.server.SimpleHTTPRequestHandler):
            def log_message(self, *a): pass
        handler = functools.partial(Quiet, directory=str(__import__("pathlib").Path(__file__).resolve().parents[2] / "previews" / "ds-lab"))
        socketserver.TCPServer.allow_reuse_address = True
        srv = socketserver.TCPServer(("127.0.0.1", 8823), handler)
        srv.daemon_threads = True
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        await page.goto("http://127.0.0.1:8823/standalone.html?view=catalog&tools=1", wait_until="load")
        await page.wait_for_selector('[data-ds-check="toggle"]', timeout=20000)
        await page.wait_for_timeout(600)
        rows = await page.evaluate("""() => {
          const out = [];
          document.querySelectorAll('[data-ds-check="toggle"]').forEach((row, i) => {
            const r = row.getBoundingClientRect();
            const label = row.querySelector('.mds-toggle-text');
            const track = row.querySelector('.mds-switch-track');
            const input = row.querySelector('input');
            const lr = label ? label.getBoundingClientRect() : null;
            const tr = track ? track.getBoundingClientRect() : null;
            out.push({
              i, text: (label?.textContent || '').slice(0, 28),
              rowH: r.height, rowW: r.width,
              labelH: lr ? lr.height : null, labelW: lr ? lr.width : null,
              trackH: tr ? tr.height : null, trackW: tr ? tr.width : null,
              inputClass: input ? input.className : null,
              display: getComputedStyle(row).display,
              gap: getComputedStyle(row).gap,
              alignItems: getComputedStyle(row).alignItems,
              minH: getComputedStyle(row).minHeight,
              padB: getComputedStyle(row).paddingBlock,
              labelFlex: label ? getComputedStyle(label).flex : null,
              trackInRow: !!row.contains(track),
            });
          });
          return out;
        }""")
        for r in rows[:14]:
            print(r)
        await b.close()
        srv.shutdown()

try:
    asyncio.run(main())
except Exception as exc:
    print(f"PROBE FAILED: {exc}")
