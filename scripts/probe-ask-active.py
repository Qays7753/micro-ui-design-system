#!/usr/bin/env python3
"""Measure :active on every «اسأل Micro» specimen like the gate does:
mouse down at center, hold, sample the root's 5 props mid-press."""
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
    page.wait_for_selector(".mds-ask-button", timeout=30000)

    btns = page.locator('[data-ds-check="ask-button"]')
    n = btns.count()
    print("ask-button specimens:", n)
    bad = []
    for i in range(n):
        el = btns.nth(i)
        try:
            el.scroll_into_view_if_needed(timeout=3000)
        except Exception:
            continue
        box = el.bounding_box()
        if not box:
            continue
        name = el.get_attribute("aria-label")
        section = page.evaluate(
            "(el) => (el.closest('section') || {}).id || null",
            el.element_handle(),
        )
        before = page.evaluate(
            """(el) => {
              const P = ['backgroundColor', 'color', 'borderTopColor', 'opacity', 'transform'];
              const o = {};
              for (const p of P) o[p] = getComputedStyle(el)[p];
              return o;
            }""",
            el.element_handle(),
        )
        # press and HOLD
        page.mouse.move(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        page.mouse.down()
        time.sleep(0.25)
        during = page.evaluate(
            """(el) => {
              const P = ['backgroundColor', 'color', 'borderTopColor', 'opacity', 'transform'];
              const o = {};
              for (const p of P) o[p] = getComputedStyle(el)[p];
              return o;
            }""",
            el.element_handle(),
        )
        page.mouse.up()
        time.sleep(0.2)
        changed = [p for p in before if before[p] != during[p]]
        tag = "VIOLATION" if not changed else "ok"
        print(f"[{tag}] {i} «{name}» section={section} changed={changed}")
        if not changed:
            bad.append((i, name, section))
        # close whatever the press opened (AskPanel in the lab)
        page.keyboard.press("Escape")
        time.sleep(0.5)
        page.evaluate(
            "() => { const s = document.querySelector('.mds-sheet'); if (s) s.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }"
        )
        time.sleep(0.3)
    print("violations:", bad)
    b.close()

srv.shutdown()
