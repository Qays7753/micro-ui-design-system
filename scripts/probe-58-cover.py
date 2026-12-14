#!/usr/bin/env python3
"""Probe #58 — reproduce the gate's CENTER_JS scroll for the «المنتجات»
specimen and measure who covers whom: the sticky ContactBar stage's rect,
the bar's rect, the button's rect, and elementFromPoint at the center."""
import http.server
import socketserver
import threading
import time

ROOT = "/home/z/my-project/micro-ui-design-system/previews/ds-lab"


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *a):
        pass


socketserver.TCPServer.allow_reuse_address = True
srv = socketserver.TCPServer(("127.0.0.1", 5081), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()

from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch()
    page = b.new_page(viewport={"width": 390, "height": 844})
    page.goto("http://127.0.0.1:5081/standalone.html?view=catalog&tools=1", wait_until="load", timeout=60000)
    page.wait_for_selector(".mds-contact-bar--sticky", timeout=30000)

    btn = page.locator(".lab-action-row__second").first
    btn.scroll_into_view_if_needed()
    # the gate's CENTER_JS: center the element in the viewport
    page.evaluate(
        "(el) => { const r = el.getBoundingClientRect(); window.scrollBy(0, r.top - (innerHeight - r.height) / 2); }",
        btn.element_handle(),
    )
    time.sleep(0.3)

    data = page.evaluate(
        """(() => {
          const btn = document.querySelector('.lab-action-row__second');
          const bar = document.querySelector('.mds-contact-bar--sticky');
          const stage = document.querySelector('.lab-contact-sticky-stage');
          const b = btn.getBoundingClientRect();
          const br = bar ? bar.getBoundingClientRect() : null;
          const sr = stage ? stage.getBoundingClientRect() : null;
          const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
          const hit = document.elementFromPoint(cx, cy);
          const hitChain = document.elementsFromPoint(cx, cy).slice(0, 5).map((el) => el.className && typeof el.className === 'string' ? el.className.slice(0, 50) : el.tagName);
          return {
            btn: { x: b.left, y: b.top, w: b.width, h: b.height, cx: Math.round(cx), cy: Math.round(cy) },
            bar: br ? { x: br.left, y: br.top, w: br.width, h: br.height } : null,
            stage: sr ? { x: sr.left, y: sr.top, w: sr.width, h: sr.height } : null,
            hit: hit ? (hit.className || hit.tagName || 'text') : null,
            hitChain,
            scrollY: Math.round(window.scrollY),
          };
        })()"""
    )
    print(data)
    b.close()

srv.shutdown()
