#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-100-bisect.py — DIAGNOSIS #100: hunt the element whose press
LEAKS a cover over i=727 («أغلق Ask Micro», ask-panel).

The full rounds failed only at 727 with cover DIV.mds-context-bar
rect=[309,413]; every short slice was green. So the cover CUMULATES: some
element's press opens something OVERLAYS_JS/ISOLATE_JS/CLEANUP_JS all
fail to see, and it stays stuck until 727's press.

Method — EXACTLY the gate's own machinery, imported from ds-states.py:
  * BASE_JS   — the element list (same filters, so same indices);
  * CENTER_JS — scroll-to-center before each press;
  * the gate's real mouse press + 70/80/110ms :active sampling (timing
    identical, though this probe only logs, never judges);
  * ISOLATE_JS + CLEANUP_JS after every press, exactly as the gate does.
After each element's press+isolate+cleanup the probe re-scrolls to 727
and asks: is anything (not part of 727 itself) covering 727's center?
The first element after which the answer turns YES is the leaker.

Usage:
  uv run python scripts-local/probe-100-bisect.py --slice 560:645 [--engine chromium]
The probe always re-checks element 727 after the slice's presses.
"""
import sys
import time
from pathlib import Path

sys.path.insert(0, 'tools/ds-gates')
# import the gate's own JS blocks verbatim
import importlib.util

spec = importlib.util.spec_from_file_location('dsg', 'tools/ds-gates/ds-states.py')
dsg = importlib.util.module_from_spec(spec)
sys.modules['dsg'] = dsg
spec.loader.exec_module(dsg)

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

BASE_JS = dsg.BASE_JS
CENTER_JS = dsg.CENTER_JS
ISOLATE_JS = dsg.ISOLATE_JS
CLEANUP_JS = dsg.CLEANUP_JS
OVERLAYS_JS = dsg.OVERLAYS_JS

TARGET_I = 727

# Who covers 727's center right now (and is it 727's own subtree)?
COVER_JS = """
() => {
  const el = document.querySelector('[data-ds-state-probe="727"]')
    || [...document.querySelectorAll('button')].find(b => (b.getAttribute('aria-label')||'') === 'أغلق Ask Micro');
  if (!el) return 'no-727';
  const r = el.getBoundingClientRect();
  const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
  const t = document.elementFromPoint(cx, cy);
  if (!t) return 'outside';
  if (t === el || el.contains(t) || t.contains(el))
    return 'self @btnTop=' + Math.round(r.top) + ' inView=' + (r.top >= 0 && r.bottom <= window.innerHeight);
  const tr = t.getBoundingClientRect();
  const cs = getComputedStyle(t);
  const own = t.closest('[data-ds-state-probe]');
  return 'COVERED-BY ' + t.tagName + '.' + String(t.className).slice(0, 60)
    + ' @btnTop=' + Math.round(r.top) + ' inView=' + (r.top >= 0 && r.bottom <= window.innerHeight)
    + ' rect=[' + Math.round(tr.top) + ',' + Math.round(tr.bottom) + ']'
    + ' pos=' + cs.position
    + ' role=' + (t.getAttribute('role') || '-')
    + ' sec=' + ((t.closest('section[id]') || {}).id || '-')
    + ' stage=' + (t.closest('.lab-sheet-stage') ? 'sheet' : (t.closest('.lab-bar-stage') ? 'bar' : '-'))
    + ' probeIdx=' + (own ? own.getAttribute('data-ds-state-probe') : '-');
}
"""

# the full overlay census at this instant (what OVERLAYS_JS reports vs
# what is actually stuck on top)
CENSUS_JS = """
() => {
  const vis = (el) => el.getClientRects().length > 0;
  const out = { overlays: [], searching: [], fixedHi: [] };
  document.querySelectorAll('[role="dialog"], .mds-side-panel, [class*="mds-confirm"], .mds-context-bar--searching, .mds-filter-menu')
    .forEach(el => {
      if (vis(el)) out.overlays.push(String(el.className).slice(0, 44) + (el.closest('.lab-sheet-stage') ? '@stage' : '@page'));
    });
  document.querySelectorAll('.mds-context-bar--searching').forEach(el => {
    if (vis(el)) out.searching.push(String(el.className).slice(0, 44));
  });
  // anything with a high z-index covering the viewport right now
  document.querySelectorAll('body *').forEach(el => {
    if (!vis(el)) return;
    const cs = getComputedStyle(el);
    const z = parseInt(cs.zIndex, 10);
    if (cs.position === 'fixed' && Number.isFinite(z) && z >= 20) {
      const r = el.getBoundingClientRect();
      if (r.top < 200) out.fixedHi.push(String(el.className).slice(0, 44) + ' z=' + z);
    }
  });
  return out;
}
"""


def press_and_check(page, el):
    """The gate's exact press rhythm on element el, then the 727 cover check."""
    arg = {"i": el["i"], "path": el["path"], "text": el["text"], "sec": el["sec"], "tag": el["tag"]}
    center = page.evaluate(CENTER_JS, arg)
    if center is None:
        return None
    page.mouse.move(center["x"], center["y"])
    page.mouse.down()
    for ms in (70, 80, 110):
        page.wait_for_timeout(ms)
    page.mouse.up()
    page.wait_for_timeout(120)
    # the gate's exact post-press flow
    overlays_after = page.evaluate(OVERLAYS_JS)
    new_overlays = overlays_after  # compare outside if needed
    page.evaluate(ISOLATE_JS)
    page.evaluate(CLEANUP_JS)
    # now: who covers 727?
    page.evaluate(CENTER_JS, {"i": TARGET_I, "path": None, "text": None, "sec": None, "tag": None})
    page.wait_for_timeout(120)
    cover = page.evaluate(COVER_JS)
    census = page.evaluate(CENSUS_JS)
    return {"cover": cover, "census": census, "new_overlays": new_overlays}


def main():
    slice_spec = "560:645"
    engine = "chromium"
    for a in sys.argv[1:]:
        if a.startswith("--slice="):
            slice_spec = a.split("=", 1)[1]
        elif a.startswith("--engine="):
            engine = a.split("=", 1)[1]
    start_s, _, end_s = slice_spec.partition(":")
    start, end = int(start_s), int(end_s)

    server = LocalServer(Path('previews/ds-lab'))
    url = server.start() + "/standalone.html?view=catalog"
    log = open(f"reports/ds-a14/probe-100-bisect-{start}-{end}.log", "w", encoding="utf-8")
    try:
        with browser_session(engine) as s:
            page = s._browser.new_context(viewport={"width": 360, "height": 780},
                                          device_scale_factor=3).new_page()
            page.goto(url, wait_until="load", timeout=30000)
            wait_lab_ready(page)
            page.wait_for_timeout(150)
            elements = page.evaluate(BASE_JS)
            log.write(f"collected {len(elements)} elements; probing [{start}:{end}] then checking {TARGET_I}\n")
            print(f"collected {len(elements)}; probing [{start}:{end}] then {TARGET_I}")
            # baseline: does anything cover 727 before ANY press?
            page.evaluate(CENTER_JS, {"i": TARGET_I, "path": None, "text": None, "sec": None, "tag": None})
            page.wait_for_timeout(120)
            base_cover = page.evaluate(COVER_JS)
            log.write(f"BASELINE cover(727) = {base_cover}\n")
            print("BASELINE cover(727) =", base_cover)
            for el in elements[start:end]:
                t0 = time.time()
                res = press_and_check(page, el)
                if res is None:
                    log.write(f"i={el['i']} {el['text'][:24]!r} sec={el['sec']}: center=None (skipped)\n")
                    continue
                line = (f"i={el['i']} {el['text'][:24]!r} sec={el['sec']} "
                        f"cover727={res['cover']} overlays={len(res['new_overlays'])} "
                        f"searching={len(res['census']['searching'])} fixedHi={len(res['census']['fixedHi'])}")
                log.write(line + "\n")
                log.flush()
                if res["cover"] not in ("self", "no-727", "outside"):
                    print("LEAK!", line)
                    log.write("  CENSUS " + str(res["census"]) + "\n")
                    log.flush()
                    # keep going a few more elements to see if it self-heals
                print(f"  {el['i']} ok ({time.time()-t0:.1f}s)" if res["cover"] in ("self", "no-727", "outside")
                      else f"  {el['i']} LEAK: {res['cover'][:80]}")
            # final state after the whole slice
            page.evaluate(CENTER_JS, {"i": TARGET_I, "path": None, "text": None, "sec": None, "tag": None})
            page.wait_for_timeout(200)
            final = page.evaluate(COVER_JS)
            fcensus = page.evaluate(CENSUS_JS)
            log.write(f"FINAL cover(727) = {final}\nCENSUS = {fcensus}\n")
            print("FINAL cover(727) =", final)
    finally:
        server.stop()
        log.close()


if __name__ == "__main__":
    main()
