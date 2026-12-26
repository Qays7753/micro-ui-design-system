#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Reproduce the ds-states press sequence on the page-search section and
observe what happens step by step."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready

STEPS = """
() => {
  const vis = (el) => el.getClientRects().length > 0;
  const q = (s) => document.querySelector(s);
  const state = () => {
    const ps = q('.lab-search-page-stage .mds-page-search');
    const opener = q('.lab-search-page-stage .mds-page-search-opener');
    const clear = q('.lab-search-page-stage .mds-page-search-clear');
    const cancel = q('.lab-search-page-stage .mds-page-search-cancel');
    const results = q('.lab-search-page-stage .mds-page-search-results');
    const chip = Array.from(document.querySelectorAll('.lab-search-page-stage .mds-filter-chip'))[0];
    const cs = (el) => el ? getComputedStyle(el) : null;
    const c = cs(clear), o = cs(opener), r = cs(results);
    return {
      psOpen: ps ? ps.classList.contains('mds-page-search--open') : null,
      opener: opener ? {vis: cs(opener).visibility, pe: cs(opener).pointerEvents, rect: opener.getBoundingClientRect().toJSON()} : null,
      clear: clear ? {opacity: c.opacity, pe: c.pointerEvents, disabled: clear.disabled} : null,
      results: results ? {opacity: r.opacity, pe: r.pointerEvents} : null,
      chipHit: chip ? (() => { const rc = chip.getBoundingClientRect(); const hit = document.elementFromPoint(rc.left + rc.width/2, rc.top + rc.height/2); return hit ? (hit.tagName + '.' + (hit.className || '').toString().split(/\\s+/)[0]) : 'none'; })() : null,
    };
  };
  return state();
}
"""

def main():
    kind, val = resolve_page_target(None)
    server, url = val
    url = url + ("&" if "?" in url else "?") + "view=catalog&tools=1"
    try:
        with browser_session('chromium') as session:
            page = session.page(**DEFAULT_CONTEXT)
            page.goto(url, wait_until="load", timeout=20000)
            wait_lab_ready(page)
            page.wait_for_timeout(400)
            print("== rest ==")
            print(page.evaluate(STEPS))
            # real press on the clear button's center (like the gate)
            page.evaluate("() => document.querySelector('.lab-search-page-stage .mds-page-search-clear').scrollIntoView({block: 'center', inline: 'nearest'})")
            page.wait_for_timeout(100)
            box = page.evaluate("""() => {
                const el = document.querySelector('.lab-search-page-stage .mds-page-search-clear');
                const r = el.getBoundingClientRect();
                return {x: r.left + r.width/2, y: r.top + r.height/2};
            }""")
            page.mouse.move(box['x'], box['y'])
            page.mouse.down()
            page.wait_for_timeout(120)
            during = page.evaluate(STEPS)
            print("== during clear press ==")
            print(during)
            page.mouse.up()
            page.wait_for_timeout(300)
            print("== after clear press ==")
            print(page.evaluate(STEPS))
    finally:
        server.stop()

main()
