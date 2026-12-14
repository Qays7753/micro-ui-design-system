#!/usr/bin/env python3
"""Probe K1.4 — real-layout clip-path expansion: a global rAF sampler
(installed before load) records the field's clip-path/rect from BEFORE the
press, through the from frame, the open ease, the Escape, and the closing
reversal. Non-zero insets prove the mechanism jsdom cannot."""
import http.server
import os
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
print("serving lab standalone on :5081", flush=True)

INIT = """
window.__clip = { on: false, rows: [] };
window.__startClip = () => {
  window.__clip.on = true;
  const t0 = performance.now();
  const sample = () => {
    const el = document.querySelector('[data-ds-check="context-bar-search"] .mds-context-bar-field');
    if (el) {
      const r = el.getBoundingClientRect();
      window.__clip.rows.push({ t: Math.round(performance.now() - t0), cls: el.className.replace('mds-context-bar-field','').trim() || null, clip: getComputedStyle(el).clipPath || null, x: Math.round(r.left), w: Math.round(r.width) });
    }
    if (window.__clip.on && performance.now() - t0 < 3000) requestAnimationFrame(sample);
  };
  requestAnimationFrame(sample);
};
"""

from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch()
    ctx = b.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.add_init_script(INIT)
    page.goto("http://127.0.0.1:5081/standalone.html?view=catalog&tools=1", wait_until="load", timeout=60000)
    page.wait_for_selector('[data-ds-check="context-bar-search"] .mds-context-bar-box--search', timeout=30000)
    box = page.locator('[data-ds-check="context-bar-search"] .mds-context-bar-box--search').first
    box.scroll_into_view_if_needed()
    time.sleep(0.4)

    box_rect = box.bounding_box()
    bar_inner = page.evaluate(
        """(() => {
          const bar = document.querySelector('[data-ds-check="context-bar-search"] .mds-context-bar');
          const bs = getComputedStyle(bar);
          const br = bar.getBoundingClientRect();
          return { left: br.left + parseFloat(bs.paddingLeft), right: br.right - parseFloat(bs.paddingRight) };
        })()"""
    )
    print("box rect:", box_rect, "| bar inner:", bar_inner)

    page.evaluate("window.__startClip()")
    box.click()
    time.sleep(0.9)

    rows = page.evaluate("window.__clip.rows")
    frames_with_clip = [r for r in rows if r["clip"]]
    print("frames:", len(rows), "| with clip:", len(frames_with_clip))
    for r in frames_with_clip[:8]:
        print("  ", r)
    tail = [r for r in rows if not r["clip"]][-2:]
    print("  end:", tail)

    end_state = page.evaluate(
        """(() => { const el = document.querySelector('[data-ds-check="context-bar-search"] .mds-context-bar-field');
          const r = el.getBoundingClientRect();
          return { x: r.left, w: r.width, cls: el.className, clip: el.style.clipPath }; })()"""
    )
    print("end state:", end_state)
    full_row = end_state["x"] <= bar_inner["left"] + 1 and end_state["x"] + end_state["w"] >= bar_inner["right"] - 1
    nonzero_from = any(r["clip"] and r["clip"] != "inset(0px 0px 0px 0px)" and "closing" not in (r["cls"] or "") for r in frames_with_clip)

    # Escape — closing reversal
    page.evaluate("window.__startClip()")
    page.keyboard.press("Escape")
    time.sleep(0.6)
    rows2 = page.evaluate("window.__clip.rows")
    closing_frames = [r for r in rows2 if r["cls"] and "closing" in r["cls"]]
    print("closing frames:", len(closing_frames), "| first:", closing_frames[0] if closing_frames else None)
    after = page.evaluate(
        """(() => ({ field: Boolean(document.querySelector('[data-ds-check="context-bar-search"] .mds-context-bar-field')),
          searching: Boolean(document.querySelector('.mds-context-bar--searching')),
          box: Boolean(document.querySelector('[data-ds-check="context-bar-search"] .mds-context-bar-box')) }))()"""
    )
    print("after exit:", after)
    print("RESULT: from-frame-with-real-insets:", nonzero_from, "| opened-to-full-row:", full_row, "| closing-reversed:", len(closing_frames) > 0, "| collapsed-back:", after == {"field": False, "searching": False, "box": True})
    b.close()

srv.shutdown()
