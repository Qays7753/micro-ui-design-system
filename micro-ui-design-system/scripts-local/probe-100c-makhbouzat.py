#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-100c-makhbouzat.py — DIAGNOSIS #100 tail: on WebKit the
«مخبوزات» FilterChips chip (the guest-market category row, App.tsx's
guestCategories) reads as press-silent once per full round while Chromium
stays green. Reproduce the gate's EXACT press on WebKit (mouse down,
hold, three cumulative samples at 70/150/260ms) and dump:

  * the chip's computed style at rest and at each hold sample;
  * whether the chip's own usePress state (data-pressed) flipped;
  * who sits at the chip's center (elementFromPoint) at press time;
  * the chip's press CSS rules presence in the stylesheet.

Runs on BOTH engines for an A/B (Chromium must answer, WebKit is under
test)."""
import sys
from pathlib import Path

sys.path.insert(0, 'tools/ds-gates')
from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

SNAP = """
() => {
  const el = [...document.querySelectorAll('button')].find(
    (b) => (b.getAttribute('aria-label') || b.textContent || '').trim() === 'مخبوزات');
  if (!el) return null;
  const st = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  return {
    bg: st.backgroundColor, color: st.color, opacity: st.opacity,
    transform: st.transform, pressed: el.getAttribute('data-pressed'),
    cls: String(el.className).slice(0, 60),
    top: Math.round(r.top), x: Math.round(r.x), w: Math.round(r.width),
  };
}
"""

COVER = """
() => {
  const el = [...document.querySelectorAll('button')].find(
    (b) => (b.getAttribute('aria-label') || b.textContent || '').trim() === 'مخبوزات');
  if (!el) return 'no-el';
  const r = el.getBoundingClientRect();
  const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
  if (!t) return 'null-top';
  if (t === el || el.contains(t)) return 'self';
  return 'COVERED-BY ' + t.tagName + '.' + String(t.className).slice(0, 50);
}
"""


def probe(engine, url):
    with browser_session(engine) as s:
        page = s._browser.new_context(viewport={"width": 360, "height": 780},
                                      device_scale_factor=3).new_page()
        page.goto(url, wait_until="load", timeout=30000)
        wait_lab_ready(page)
        page.wait_for_timeout(300)
        # scroll the chip into view exactly like the gate
        page.evaluate("""() => {
          const el = [...document.querySelectorAll('button')].find(
            (b) => (b.getAttribute('aria-label') || b.textContent || '').trim() === 'مخبوزات');
          if (el) el.scrollIntoView({ block: 'center' });
        }""")
        page.wait_for_timeout(400)
        base = page.evaluate(SNAP)
        cover = page.evaluate(COVER)
        print(f"{engine.upper()} base: {base}")
        print(f"{engine.upper()} cover-before-press: {cover}")
        cx = base["x"] + base["w"] / 2
        cy = base["top"] + 24
        page.mouse.move(cx, cy)
        page.mouse.down()
        samples = []
        held = 0
        for ms in (70, 80, 110):
            page.wait_for_timeout(ms)
            held += ms
            smp = page.evaluate(SNAP)
            samples.append((held, smp["bg"], smp["transform"], smp["pressed"]))
        page.mouse.up()
        for smp in samples:
            print(f"{engine.upper()} hold {smp[0]}ms: bg={smp[1]} transform={smp[2]} data-pressed={smp[3]}")
        changed = any(s[1] != base["bg"] or s[2] != base["transform"] for s in samples)
        print(f"{engine.upper()} ACTIVE-CHANGED: {changed}")
        page.close()


server = LocalServer(Path('previews/ds-lab'))
url = server.start() + "/standalone.html?view=catalog"
try:
    for eng in ("chromium", "webkit"):
        probe(eng, url)
finally:
    server.stop()
