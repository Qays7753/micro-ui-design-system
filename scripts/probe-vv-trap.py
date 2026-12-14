#!/usr/bin/env python3
"""Probe #38 — sample visualViewport + innerHeight at rAF frequency while
navigating into «الحركات» (a screen-level ActionBar mounting inside a real
screen transition), and dump the ActionBar's live style/rect.

Goal: capture the EXACT poisoned reading that yields keyboardHeight=844
(y=-77) despite the 2fe21645 normalization (keyboardHeight>=innerHeight→0).
"""
import json
import os
import sys
import time

SIM = "/home/z/my-project/micro-ui-design-system/ds/sim"
sys.path.insert(0, os.path.join(SIM, "tools"))

import sim_server

ENGINE = sys.argv[1] if len(sys.argv) > 1 else "chromium"
OUT = f"/home/z/my-project/micro-ui-design-system/reports/ds-repair-1/vv-trap-movements-after-{ENGINE}.json"
if ENGINE == "webkit":
    os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
    os.environ.setdefault("EGL_PLATFORM", "surfaceless")
    os.environ.setdefault("LIBGL_ALWAYS_SOFTWARE", "1")
    os.environ.setdefault("LIBGL_ALWAYS_INDIRECT", "0")
    sysdir = os.path.expanduser("~/.cache/ms-playwright/webkit-*/minibrowser-wpe/sys")
    import glob as _g
    for d in _g.glob(sysdir):
        os.environ.setdefault("__EGL_VENDOR_LIBRARY_DIRS", os.path.join(d, "egl_vendor"))
        os.environ.setdefault("LIBGL_DRIVERS_PATH", os.path.join(d, "lib", "dri"))

srv = sim_server.Serve = sim_server.serve(os.path.join(SIM, "dist"), 5077)
print("serving", sim_server.SIM_URL, flush=True)

from playwright.sync_api import sync_playwright

INIT = """
window.__vvLog = [];
window.__barLog = [];
(function () {
  const sample = (tag) => {
    const vv = window.visualViewport;
    window.__vvLog.push({
      t: performance.now(),
      tag: tag,
      ih: window.innerHeight,
      iw: window.innerWidth,
      vh: vv ? vv.height : null,
      vo: vv ? vv.offsetTop : null,
      vs: vv ? vv.scale : null,
    });
  };
  // high-frequency sampling via rAF
  const loop = () => { sample('raf'); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  const vv = window.visualViewport;
  if (vv) {
    vv.addEventListener('resize', () => sample('vv-resize'));
    vv.addEventListener('scroll', () => sample('vv-scroll'));
  }
  window.addEventListener('resize', () => sample('win-resize'));
  // watch every ActionBar in the DOM continuously (style + rect)
  setInterval(() => {
    for (const bar of document.querySelectorAll('.mds-action-bar')) {
      const r = bar.getBoundingClientRect();
      window.__barLog.push({
        t: performance.now(),
        bottom: bar.style.bottom || null,
        rect: { x: r.x, y: r.y, w: r.width, h: r.height },
      });
      if (window.__barLog.length > 4000) window.__barLog.splice(0, 2000);
    }
  }, 30);
})();
"""

with sync_playwright() as pw:
    bt = pw.chromium if ENGINE == "chromium" else pw.webkit
    b = bt.launch(**({"args": ["--force-device-scale-factor=3"]} if ENGINE == "chromium" else {}))
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True,
                        is_mobile=True, device_scale_factor=3, locale="ar")
    page = ctx.new_page()
    page.add_init_script(INIT)
    page.goto(sim_server.SIM_URL, wait_until="networkidle")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await regs.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until="networkidle")

    page.locator('.mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
    time.sleep(1.2)
    page.evaluate("window.__vvLog.length = 0; window.__barLog.length = 0;")
    # clear marker so the log shows only the transition
    t0 = page.evaluate("performance.now()")

    # المالية ← الحركات (forward nav, screen-level ActionBar «عملية جديدة»)
    page.locator('.mds-tab-bar button:has-text("المالية")').first.tap()
    time.sleep(0.8)
    page.locator('.mds-section:has-text("الحركات") .mds-section-see-all').first.tap()
    time.sleep(2.0)

    data = page.evaluate("(() => ({ vv: window.__vvLog, bars: window.__barLog, body: document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body') }))()")
    out = OUT
    with open(out, "w") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    print("body:", data["body"], "| vv samples:", len(data["vv"]), "| bar samples:", len(data["bars"]))

    # summarize: any sample where the heuristic would read keyboard>0?
    pois = [s for s in data["vv"] if s["ih"] - (s["vh"] or 0) - (s["vo"] or 0) > 4]
    print("samples with keyboard>4px:", len(pois))
    for s in pois[:20]:
        print("  ", s)
    # last bar state
    if data["bars"]:
        last = data["bars"][-1]
        print("last bar:", json.dumps(last, ensure_ascii=False))
        bad = [x for x in data["bars"] if x["rect"]["y"] < 0]
        print("bar samples off-screen (y<0):", len(bad))
        for x in bad[:5]:
            print("  ", json.dumps(x))
    b.close()

srv.shutdown()
