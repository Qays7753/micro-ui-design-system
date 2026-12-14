#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Quick look: screenshots of the sim main bar at 100/200 on chromium@360."""
import json
import os
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "micro-ui-design-system" / "tools" / "ds-gates"))
from common import ROOT, LocalServer, browser_session  # noqa: E402

OWNER_ROW = "ورشة الياسمين"
SET_FONT_JS = """(font) => { const key = 'micro-sim:v2';
  const raw = localStorage.getItem(key);
  let env = { version: 2, state: {} };
  try { env = JSON.parse(raw) || env; } catch { }
  env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: font } };
  localStorage.setItem(key, JSON.stringify(env)); }"""


def tap(page, selector):
    el = page.locator(selector).first
    try:
        el.scroll_into_view_if_needed(timeout=4000)
        el.tap(timeout=3000)
    except Exception:
        box = el.bounding_box(timeout=4000)
        if not box:
            raise
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    page.wait_for_timeout(400)


def main():
    sim_dist = (ROOT / "ds" / "sim" / "dist").resolve()
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    os.symlink(sim_dist, serve_root / "micro-ui-design-system")
    server = LocalServer(serve_root)
    url = server.start() + "/micro-ui-design-system/"
    outdir = Path("/tmp/pswitch-look")
    outdir.mkdir(exist_ok=True)
    try:
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 360, "height": 780},
                                device_scale_factor=3, has_touch=True, is_mobile=True)
            for font in (100, 200):
                page.goto(url, wait_until="load", timeout=45000)
                page.evaluate(
                    "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                    " for (const r of await regs) await r.unregister();"
                    " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                page.evaluate(SET_FONT_JS, font)
                page.reload(wait_until="load")
                page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
                page.wait_for_timeout(600)
                tap(page, f'[data-sim-role-screen] .mds-object-row:has-text("{OWNER_ROW}")')
                page.wait_for_selector("[data-sim-screen]", timeout=15000)
                import time as _t
                t0 = _t.time()
                while _t.time() - t0 < 12:
                    if not page.evaluate("() => Boolean(document.querySelector('[data-sim-splash]'))"):
                        break
                    page.wait_for_timeout(200)
                page.wait_for_timeout(3500)
                if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
                    page.evaluate(
                        "() => { const s = document.querySelector('.mds-sheet');"
                        " const b = s && (s.querySelector('.mds-sheet-close button') || s.querySelector('button[aria-label]'));"
                        " if (b) b.click(); }")
                    page.wait_for_timeout(700)
                page.screenshot(path=str(outdir / f"main-f{font}.png"))
                # the name spans inside the main bar center
                info = page.evaluate("""() => {
                  const bar0 = document.querySelector('.mds-context-bar--main');
                  const kids = bar0 ? [...bar0.children].map(el => {
                    const b = el.getBoundingClientRect();
                    const cs = getComputedStyle(el);
                    return {cls: String(el.className).slice(0, 60), x: b.x, w: b.width,
                            flex: cs.flex, grow: cs.flexGrow, shrink: cs.flexShrink, basis: cs.flexBasis};
                  }) : null;
                  const bar = document.querySelector('.mds-context-bar--main');
                  const c = bar && bar.querySelector('.mds-context-bar-center');
                  const h1 = c && c.querySelector('.mds-context-bar-h1');
                  const nm = h1 && h1.querySelector('.mds-context-bar-name');
                  const box = bar.querySelector('.mds-project-switcher');
                  const role = bar0 ? bar0.querySelector('.mds-project-switcher-role') : null;
                  const roleName = role ? (role.className + ' | w=' + role.getBoundingClientRect().width + ' | disp=' + getComputedStyle(role).display) : null;
                  const end = bar0 ? bar0.querySelector('.mds-context-bar-end') : null;
                  const endKids = end ? [...end.children].map(el => {
                    const b = el.getBoundingClientRect();
                    return {cls: String(el.className).slice(0, 40), w: b.width};
                  }) : null;
                  return {
                    role: roleName, endKids: endKids,
                    barKids: kids,
                    centerHtml: c ? c.outerHTML.slice(0, 400) : null,
                    nameText: nm ? nm.textContent : null,
                    nameRect: nm ? JSON.stringify(nm.getBoundingClientRect()) : null,
                    nameScrollW: nm ? nm.scrollWidth : null,
                    boxLabel: box ? (box.querySelector('.mds-project-switcher-name')||{}).textContent : null,
                  };
                }""")
                print(f"--- font {font} ---")
                print(json.dumps(info, ensure_ascii=False, indent=1))
    finally:
        server.stop()


if __name__ == "__main__":
    main()
