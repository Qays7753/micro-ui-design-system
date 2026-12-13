#!/usr/bin/env python3
"""Identify the three ds-states violations: walk the buttons whose
accessible name matches, disable each, measure the 5 style props, and
print the failing ones with their DOM context (nearest [data-ds-check]
and section id)."""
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
    page.wait_for_selector(".mds-context-bar", timeout=30000)

    out = page.evaluate(
        """(() => {
          const NAMES = ['الطلبات', 'اسأل Micro', 'المزيد'];
          const PROPS = ['backgroundColor', 'color', 'borderTopColor', 'opacity', 'transform'];
          const nameOf = (el) => el.getAttribute('aria-label') || el.textContent.trim();
          const results = [];
          for (const el of document.querySelectorAll('button')) {
            const nm = nameOf(el);
            if (!NAMES.includes(nm)) continue;
            const r = el.getBoundingClientRect();
            if (r.width < 2 || r.height < 2) continue;
            let ctx = el.closest('[data-ds-check]');
            let section = el.closest('section');
            const before = {};
            for (const p of PROPS) before[p] = getComputedStyle(el)[p];
            el.disabled = true;
            const after = {};
            let changed = false;
            for (const p of PROPS) {
              after[p] = getComputedStyle(el)[p];
              if (before[p] !== after[p]) changed = true;
            }
            el.disabled = false;
            results.push({
              name: nm,
              check: ctx ? ctx.getAttribute('data-ds-check') : null,
              section: section ? section.id : null,
              cls: el.className.slice(0, 70),
              y: Math.round(r.top + scrollY),
              disabledChanged: changed,
            });
          }
          return results;
        })()"""
    )
    for r in out:
        flag = "VIOLATION" if not r["disabledChanged"] else "ok"
        print(f"[{flag}] «{r['name']}» check={r['check']} section={r['section']} y={r['y']} cls={r['cls']}")
    b.close()

srv.shutdown()
