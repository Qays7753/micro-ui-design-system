#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-pswitch-main-200.py — the Third's item: the MAIN bar's start slot
(the account box, ProjectSwitcher appearance="bar") at 200% font scale.

The part-13 tool's sim round (owner role, identity.fontScale=200) reported
on the main screens: 13.1 horizontal overflow and 13.2 a MISSING h1.
`.mds-context-bar--main .mds-context-bar-start` is flex: 0 0 auto (MAIN-SCREENS
§1.2: the box «fills every remaining width from the screen's edge»), so at
200% the box's doubled furniture (mark + paddings + the end tiles) takes a
content width the row cannot return: the start slot refuses to shrink, the
center (flex:1, min-width:0) collapses to zero — the h1's rect dies (vis()
fails: width<=0 → 13.2 «لا h1») and the overflowing bar spills past the
viewport (13.1).

This probe reproduces on the SIM dist (owner role) on BOTH engines and BOTH
widths (360 and 320), at 100% AND 200%, on two main screens (today, finance):

  1. 13.1: no visible element inside the bar (or the page) paints past the
     viewport (the tool's own check-1 walk, scroller ancestors excluded);
  2. 13.2: exactly ONE visible h1 — the bar's center name — and its rect
     is alive (width > 0);
  3. the box stays a press target: elementsFromPoint at its center reaches
     the box, and a real press OPENS the account panel at 200%.
"""
import argparse
import json
import os
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import ROOT, LocalServer, browser_session  # noqa: E402

# Owner's main screens (the bar is ContextBarShell's one shared row — two
# screens prove it, the row is the same component everywhere).
MAIN_SCREENS = [("today", "مشروعي الآن"), ("finance", "المالية")]
OWNER_ROW = "ورشة الياسمين"

MEASURE_JS = """
(vw) => {
  const bar = document.querySelector('.mds-context-bar--main');
  if (!bar) return {missing: 'main bar'};
  const start = bar.querySelector(':scope > .mds-context-bar-start');
  const box = start ? start.querySelector('.mds-project-switcher') : null;
  const center = bar.querySelector(':scope > .mds-context-bar-center');
  const h1 = center ? center.querySelector('.mds-context-bar-h1') : null;
  const r = (el) => { if (!el) return null; const b = el.getBoundingClientRect();
    return {x: b.x, y: b.y, w: b.width, h: b.height}; };
  const vis = (el) => { if (!el || !el.getBoundingClientRect) return false;
    const b = el.getBoundingClientRect();
    if (b.width <= 0 || b.height <= 0) return false;
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0'; };
  const wideOf = (root) => {
    const out = [];
    for (const el of root.querySelectorAll('*')) {
      if (!vis(el)) continue;
      let node = el.parentElement, inScroller = false;
      while (node) { const pcs = getComputedStyle(node);
        if (pcs.overflowX !== 'visible') { inScroller = true; break; }
        node = node.parentElement; }
      if (inScroller) continue;
      const b = el.getBoundingClientRect();
      if (b.width > 0 && (b.left < -1 || b.right > vw + 1)) {
        out.push(el.tagName.toLowerCase() + '.' + String(el.className).split(' ')[0]
          + ' (' + b.left.toFixed(0) + '→' + b.right.toFixed(0) + ' من ' + vw + ')');
        if (out.length >= 12) break;
      }
    }
    return out;
  };
  const boxRect = r(box);
  const boxCx = boxRect ? boxRect.x + boxRect.w / 2 : 0;
  const boxCy = boxRect ? boxRect.y + boxRect.h / 2 : 0;
  const chain = boxRect ? (document.elementsFromPoint(boxCx, boxCy) || []).slice(0, 5)
    .map(e => e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0]) : [];
  return {
    docScrollW: document.documentElement.scrollWidth, vw: window.innerWidth,
    bar: r(bar), start: r(start), box: boxRect, center: r(center),
    h1Rect: r(h1), h1Visible: vis(h1),
    h1Count: [...document.querySelectorAll('h1')].filter(vis).length,
    startFlex: start ? getComputedStyle(start).flex : null,
    boxMinWidth: box ? getComputedStyle(box).minWidth : null,
    wideInBar: wideOf(bar),
    wideInPage: wideOf(document.body),
    hitChainAtBoxCenter: chain,
    chainHitsBox: boxRect
      ? (document.elementsFromPoint(boxCx, boxCy) || []).includes(box) : false,
    boxCenter: boxRect ? {x: boxCx, y: boxCy} : null,
  };
}
"""

SET_FONT_JS = """(args) => { const key = args.key;
  const raw = localStorage.getItem(key);
  let env = { version: args.version, state: {} };
  try { env = JSON.parse(raw) || env; } catch { }
  env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: args.font } };
  localStorage.setItem(key, JSON.stringify(env)); }"""


def _sim_version_args(font):
    """مفتاح التخزين الحي — يُقرأ من مصدر المحاكاة (قفز 2→3 بالقرار 75ج)."""
    import re as _re
    v = 2
    try:
        src = ROOT / "ds" / "sim" / "src" / "state" / "storage.ts"
        m = _re.search(r"DATA_VERSION\s*=\s*(\d+)", src.read_text(encoding="utf-8"))
        if m:
            v = int(m.group(1))
    except Exception:
        pass
    return {"key": f"micro-sim:v{v}", "version": v, "font": font}


def tap(page, selector, label):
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


def current_screen(page):
    return page.evaluate(
        "() => document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen') ?? null")


def enter_owner(page, url, font):
    page.goto(url, wait_until="load", timeout=45000)
    page.evaluate(
        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
        " for (const r of await regs) await r.unregister();"
        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.evaluate(SET_FONT_JS, _sim_version_args(font))
    page.reload(wait_until="load")
    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
    page.wait_for_timeout(600)
    tap(page, f'[data-sim-role-screen] .mds-object-row:has-text("{OWNER_ROW}")', OWNER_ROW)
    page.wait_for_selector("[data-sim-screen]", timeout=15000)
    # the splash (h34) covers the screen on first entry — wait it out, then
    # the tasks toast (3s) may auto-open its sheet — close what opened.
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


def run_engine(engine, url, width, do_press):
    results = []
    problems = []
    with browser_session(engine) as session:
        # the tool's own sim round: real touch + mobile emulation (tap() on
        # the driver needs hasTouch, and the sim's layout is the phone's).
        page = session.page(viewport={"width": width, "height": 780},
                            device_scale_factor=3, has_touch=True, is_mobile=True)
        for font in (100, 200):
            enter_owner(page, url, font)
            for key, tab_label in MAIN_SCREENS:
                if current_screen(page) != key:
                    tap(page, f'.mds-tab-bar button:has-text("{tab_label}")', tab_label)
                    deadline_end = None
                    import time as _t
                    t0 = _t.time()
                    while _t.time() - t0 < 6:
                        if current_screen(page) == key:
                            page.wait_for_timeout(700)
                            break
                        page.wait_for_timeout(120)
                data = page.evaluate(MEASURE_JS, width)
                entry = {"font": font, "screen": key, "data": data}
                # the panel press — only once per (engine,width), at 200%,
                # on the FIRST screen, AFTER recording the static state.
                if do_press and font == 200 and data and not data.get("missing"):
                    cx, cy = data["boxCenter"]["x"], data["boxCenter"]["y"]
                    page.mouse.click(cx, cy)
                    page.wait_for_timeout(700)
                    opened = page.evaluate(
                        "() => { const b = document.querySelector('.mds-context-bar--main"
                        " .mds-project-switcher');"
                        " return {expanded: b ? b.getAttribute('aria-expanded') : null,"
                        " panel: !!document.querySelector('.mds-side-panel')}; }")
                    entry["press"] = opened
                    if not opened["panel"] or opened["expanded"] != "true":
                        problems.append(
                            f"{engine}@{width}/{key}@200%: the box press did not open the panel"
                            f" (expanded={opened['expanded']}, panel={opened['panel']})")
                    # close the panel again so the next screen starts clean.
                    page.evaluate(
                        "() => { const p = document.querySelector('.mds-side-panel');"
                        " if (p) { const b = p.querySelector('button[aria-label]')"
                        " || p.querySelector('.mds-side-panel-close button') || p.querySelector('button');"
                        " if (b) b.click(); } }")
                    page.wait_for_timeout(700)
                results.append(entry)
                if not data or data.get("missing"):
                    problems.append(f"{engine}@{width}/{key}@{font}%: the main bar not found")
                    continue
                scale = f"{font}%"
                if data["wideInBar"]:
                    problems.append(
                        f"{engine}@{width}/{key}@{scale}: 13.1 bar spills — {data['wideInBar']}")
                if data["wideInPage"]:
                    problems.append(
                        f"{engine}@{width}/{key}@{scale}: 13.1 page spills — {data['wideInPage'][:3]}")
                if data["h1Count"] != 1:
                    problems.append(
                        f"{engine}@{width}/{key}@{scale}: 13.2 h1 count {data['h1Count']}")
                elif not data["h1Visible"]:
                    problems.append(
                        f"{engine}@{width}/{key}@{scale}: 13.2 the h1 rect is dead "
                        f"({(data['h1Rect'] or {}).get('w')}px)")
                if not data["chainHitsBox"]:
                    problems.append(
                        f"{engine}@{width}/{key}@{scale}: the box center hit chain misses"
                        f" the box — {data['hitChainAtBoxCenter']}")
    return {"engine": engine, "width": width, "screens": results, "problems": problems,
            "ok": not problems}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", required=True)
    parser.add_argument("--sim-dist", default=str(ROOT / "ds" / "sim" / "dist"))
    parser.add_argument("--no-press", action="store_true",
                         help="static geometry only (the pre-fix evidence run)")
    args = parser.parse_args()

    sim_dist = Path(args.sim_dist).resolve()
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink(sim_dist, link)
    server = LocalServer(serve_root)
    url = server.start() + "/micro-ui-design-system/"
    try:
        results = []
        for engine in ("chromium", "webkit"):
            for width in (360, 320):
                print(f"[probe] {engine} @{width} ...", flush=True)
                results.append(run_engine(engine, url, width, not args.no_press))
        ok = all(r["ok"] for r in results)
        Path(args.out).write_text(
            json.dumps({"check": "pswitch-main-200 — the main bar's account box at 200%",
                        "results": results, "ok": ok}, ensure_ascii=False, indent=1),
            encoding="utf-8")
        flat = [p for r in results for p in r["problems"]]
        print(json.dumps({"ok": ok, "problems": flat}, ensure_ascii=False, indent=1))
    finally:
        server.stop()
        import shutil
        shutil.rmtree(serve_root, ignore_errors=True)


if __name__ == "__main__":
    main()
