#!/usr/bin/env python3
"""A11 ش1 before/after shots: the sm-bearing gardens (Button, action row,
InlineBanner actions) from the OLD standalone (origin) vs the NEW one —
360 and 320, 100% and 200%, saved to reports/ds-repair-1/a11/."""
import http.server
import os
import socketserver
import threading
import time

AFTER_DIR = "/home/z/my-project/micro-ui-design-system/previews/ds-lab"
OUT = "/home/z/my-project/micro-ui-design-system/reports/ds-repair-1/a11"
os.makedirs(OUT, exist_ok=True)


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory="/tmp", **kw)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *a):
        pass


socketserver.TCPServer.allow_reuse_address = True
srv = socketserver.TCPServer(("127.0.0.1", 5083), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
print("serving /tmp on :5083", flush=True)

from playwright.sync_api import sync_playwright

SECTIONS = {
    "button": "#button",
    "action-row": "#action-row",
    "inline-banner": "#inline-banner",
}


def shoot(page, url, tag, section_sel, name, font=100, width=360):
    page.goto(url, wait_until="load", timeout=60000)
    if font != 100:
        page.evaluate("document.documentElement.style.fontSize = '32px'")
        time.sleep(0.3)
    el = page.locator(section_sel).first
    el.scroll_into_view_if_needed(timeout=15000)
    time.sleep(0.3)
    el.screenshot(path=f"{OUT}/{name}.png", timeout=20000)
    print("shot", f"{name}.png", flush=True)


with sync_playwright() as pw:
    b = pw.chromium.launch()
    for width in (360, 320):
        ctx = b.new_context(viewport={"width": width, "height": 780})
        page = ctx.new_page()
        for key, sel in SECTIONS.items():
            shoot(page, "http://127.0.0.1:5083/lab-before.html?view=catalog&tools=1", "before", sel,
                  f"{key}-before-{width}", 100, width)
            shoot(page, "http://127.0.0.1:5083/after.html?view=catalog&tools=1", "after", sel,
                  f"{key}-after-{width}", 100, width)
        # the 200% action row (ش1's own check list)
        shoot(page, "http://127.0.0.1:5083/lab-before.html?view=catalog&tools=1", "before", SECTIONS["action-row"],
              "action-row-before-320-f200", 200, 320)
        shoot(page, "http://127.0.0.1:5083/after.html?view=catalog&tools=1", "after", SECTIONS["action-row"],
              "action-row-after-320-f200", 200, 320)
        ctx.close()
    b.close()

srv.shutdown()
print("done →", OUT)
