#!/usr/bin/env python3
"""probe-a1-toggle-webkit.py — the connected Toggle's composed-garden height
on webkit (the gates' own env): verifies which of the accepted heights the
webkit engine produces after the Switch connection."""
import sys
sys.path.insert(0, str(__import__('pathlib').Path(__file__).resolve().parent))
import common as cmn  # noqa: E402  (applies the webkit fallback env like the gates)

import asyncio
import functools
import http.server
import socketserver
import threading
from playwright.async_api import async_playwright


async def main():
    applied = cmn.apply_webkit_env()
    print("webkit env applied:", applied)
    async with async_playwright() as p:
        b = await p.webkit.launch()
        page = await b.new_page(viewport={"width": 360, "height": 780})

        class Q(http.server.SimpleHTTPRequestHandler):
            def log_message(self, *a):
                pass

        socketserver.TCPServer.allow_reuse_address = True
        srv = socketserver.TCPServer(("127.0.0.1", 8961),
                                     functools.partial(Q, directory=str(__import__("pathlib").Path(__file__).resolve().parents[2] / "previews" / "ds-lab")))
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        await page.goto("http://127.0.0.1:8961/standalone.html?view=catalog&tools=1",
                        wait_until="load")
        await page.wait_for_selector('[data-ds-check="toggle"]', timeout=20000)
        await page.wait_for_timeout(800)
        rows = await page.evaluate("""() => {
          const out = [];
          document.querySelectorAll('[data-ds-check="toggle"]').forEach((row, i) => {
            if (i > 3) return;
            const r = row.getBoundingClientRect();
            const label = row.querySelector('.mds-toggle-text');
            const track = row.querySelector('.mds-switch-track');
            out.push({i, rowH: r.height,
                      labelW: label ? label.getBoundingClientRect().width : null,
                      labelH: label ? label.getBoundingClientRect().height : null,
                      trackW: track ? track.getBoundingClientRect().width : null});
          });
          return out;
        }""")
        for r in rows:
            print(r)
        await b.close()
        srv.shutdown()


asyncio.run(main())
