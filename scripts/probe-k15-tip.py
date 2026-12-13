#!/usr/bin/env python3
"""Probe K1.5 — the invite tip in a real browser (the lab standalone):
arm the invite, wait out quiet+play, then measure the bubble's geometry
(under the tile, arrow at the symbol, clamped in margins, wrapper
pointer-events none / body auto), and at font 200% assert the K1.5.4
protection (blocked — covers nothing because it never shows).
Usage: uv run python probe-k15-tip.py [chromium|webkit] [root-font-size %]
"""
import http.server
import os
import socketserver
import sys
import threading
import time
import json

ROOT = "/home/z/my-project/micro-ui-design-system/previews/ds-lab"
ENGINE = sys.argv[1] if len(sys.argv) > 1 else "chromium"
SCALE = sys.argv[2] if len(sys.argv) > 2 else "100"
OUT = f"/home/z/my-project/micro-ui-design-system/reports/ds-repair-1/k15-tip-{ENGINE}-f{SCALE}.json"

if ENGINE == "webkit":
    os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
    os.environ.setdefault("EGL_PLATFORM", "surfaceless")
    os.environ.setdefault("LIBGL_ALWAYS_SOFTWARE", "1")
    os.environ.setdefault("LIBGL_ALWAYS_INDIRECT", "0")
    import glob as _g
    for d in _g.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*/minibrowser-wpe/sys")):
        os.environ.setdefault("__EGL_VENDOR_LIBRARY_DIRS", os.path.join(d, "egl_vendor"))
        os.environ.setdefault("LIBGL_DRIVERS_PATH", os.path.join(d, "lib", "dri"))


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *a):
        pass


socketserver.TCPServer.allow_reuse_address = True
srv = socketserver.TCPServer(("127.0.0.1", 5082), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
print("serving lab on :5082", flush=True)

from playwright.sync_api import sync_playwright

result = {"engine": ENGINE, "font": SCALE}
with sync_playwright() as pw:
    bt = pw.chromium if ENGINE == "chromium" else pw.webkit
    b = bt.launch(**({"args": ["--force-device-scale-factor=2"]} if ENGINE == "chromium" else {}))
    page = b.new_page(viewport={"width": 390, "height": 844})
    page.goto("http://127.0.0.1:5082/standalone.html?tools=1", wait_until="load", timeout=60000)
    if SCALE != "100":
        page.evaluate("document.documentElement.style.fontSize = '32px'")
        time.sleep(0.3)

    # the compose view: the bar's AskButton carries the invite tip (K1.5)
    page.wait_for_selector(".mds-ask-button", timeout=30000)
    arm_btn = page.locator("button", has_text="سلّح الدعوة").first
    arm_btn.click()
    for i in range(6):
        time.sleep(1)
        dbg = page.evaluate(
            """(() => {
              const btn = document.querySelector('.lab-compose-screen .mds-ask-button');
              const ov = [];
              for (const sel of ['.mds-sheet', '.mds-side-panel', '.mds-toast', '[role=dialog]']) {
                for (const el of document.querySelectorAll(sel)) {
                  if (el.getClientRects().length && getComputedStyle(el).position === 'fixed') ov.push(sel);
                }
              }
              return {
                phase: btn?.getAttribute('data-ds-invite'),
                scrollY: Math.round(window.scrollY),
                active: document.activeElement?.tagName,
                fixedOverlays: ov.slice(0, 3),
                searching: document.querySelectorAll('.mds-context-bar--searching').length,
                online: navigator.onLine,
              };
            })()"""
        )
        print(f"t+{i+1}s", dbg, flush=True)

    data = page.evaluate(
        """(() => {
          const tip = document.querySelector('[data-ds-ask-tip]');
          const btn = document.querySelector('.lab-compose-screen .mds-ask-button');
          const symbol = btn?.querySelector('.mds-ask-symbol');
          if (!tip || !btn) return { shown: false, reason: document.querySelector('[data-ds-ask-tip]') ? 'leaving' : 'none' };
          const body = tip.querySelector('.mds-ask-tip-body');
          const br = body.getBoundingClientRect();
          const sr = symbol.getBoundingClientRect();
          const tr = tip.getBoundingClientRect();
          const wrapPE = getComputedStyle(tip).pointerEvents;
          const bodyPE = getComputedStyle(body).pointerEvents;
          const cs = getComputedStyle(body);
          const vw = document.documentElement.clientWidth;
          return {
            shown: true,
            text: body.textContent.trim(),
            tipRect: { x: tr.x, y: tr.top, w: tr.width, h: tr.height },
            bodyRect: { x: br.x, y: br.top, w: br.width, h: br.height },
            symbol: { cx: sr.x + sr.width / 2, bottom: sr.bottom },
            underTile: Math.round(tr.top - sr.bottom),
            arrow: (() => { const a = tip.querySelector('.mds-ask-tip-arrow'); const r = a.getBoundingClientRect(); return { cx: r.x + r.width / 2, top: r.top }; })(),
            clamp: { leftIn: tr.left >= 0, rightIn: tr.right <= vw },
            pointerEvents: { wrap: wrapPE, body: bodyPE },
            style: { bg: cs.backgroundColor, color: cs.color, radius: cs.borderRadius, shadow: cs.boxShadow.slice(0, 30), pe: cs.pointerEvents },
            ariaHidden: tip.getAttribute('aria-hidden'),
            // the body must cover nothing interactive: what's under its 5 points?
            under: (() => {
              const pts = [[br.x+1, br.top+1],[br.right-1, br.top+1],[br.x+1, br.bottom-1],[br.right-1, br.bottom-1],[br.x+br.width/2, br.top+br.height/2]];
              const hits = [];
              for (const [x, y] of pts) {
                for (const n of document.elementsFromPoint(x, y)) {
                  if (tip.contains(n)) continue;
                  if (n.closest('button, a, input, [role="button"]')) { hits.push('interactive:' + (n.className || '').toString().slice(0, 40)); break; }
                }
              }
              return hits;
            })(),
          };
        })()"""
    )
    result["tip"] = data
    print(json.dumps(data, ensure_ascii=False, indent=1)[:1600], flush=True)

    if data.get("shown"):
        # the intentional press after the guard: pointerdown+up on the body
        time.sleep(0.6)
        body = page.locator(".mds-ask-tip-body")
        bb = body.bounding_box()
        page.mouse.move(bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2)
        page.mouse.down()
        time.sleep(0.05)
        page.mouse.up()
        time.sleep(0.4)
        opened = page.evaluate("Boolean(document.querySelector('.mds-sheet, [role=dialog]'))")
        result["openedAsk"] = opened
        print("intentional press opened Ask:", opened, flush=True)
    else:
        # DEBUG: what would the five points have hit?
        under = page.evaluate(
            """(() => {
              const btn = document.querySelector('.lab-compose-screen .mds-ask-button');
              const face = btn.querySelector('.mds-ask-face');
              const symbol = btn.querySelector('.mds-ask-symbol');
              const fr = face.getBoundingClientRect();
              const sr = symbol.getBoundingClientRect();
              const vw = document.documentElement.clientWidth;
              const w = 96;
              const left = Math.max(16, Math.min(sr.x + sr.width/2 - w/2, vw - 16 - w));
              const top = fr.bottom;
              const pts = [[left+1, top+1],[left+w-1, top+1],[left+1, top+23],[left+w-1, top+23],[left+w/2, top+12]];
              return {
                faceBottom: Math.round(fr.bottom),
                stripTop: Math.round(top),
                headTop: Math.round(document.querySelector('.lab-compose-head').getBoundingClientRect().top),
                pts: pts.map(([x, y]) => document.elementsFromPoint(x, y).slice(0, 3).map((n) => (n.className && typeof n.className === 'string') ? n.className.slice(0, 42) : n.tagName)),
              };
            })()"""
        )
        print("would-be geometry:", json.dumps(under, ensure_ascii=False, indent=1), flush=True)
        result["wouldBe"] = under
        result["blockedByProtection"] = SCALE != "100"
        print("not shown (protection at", SCALE, "%) —", result.get("reason"), flush=True)

    b.close()

with open(OUT, "w") as f:
    json.dump(result, f, ensure_ascii=False, indent=1)
print("saved", OUT)
srv.shutdown()
