#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""verify-diag13-14 — the browser proof for the DIAGNOSIS-PHONE items 13+14.

Item 13 (ObjectRow's caption): at font 200% the long-caption lab specimen
(the 0.3.19 sample added to the object-row section) must WRAP — two lines,
nothing clipped, the row fully inside the viewport — and the caption's
MIN-CONTENT must be word-scale (the mechanism: nowrap made the caption's
min-content the whole 387-402px line, which is what pushed real screens
past the viewport).

Item 14 (TabBar's width immunity): the five-tab bar at 200% fits the
viewport, and the belt is proven by reproducing the diagnosis's exact
condition — the bar mounted inside a fixed host WIDER than the viewport
(the sim's expanded 402px frame on a 360 window) must cap at the viewport.

Runs on BOTH engines (Chromium + WebKit), font 200% via the lab's own
applyScale mechanism (documentElement font-size). Zero violations = exit 0.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

from common import browser_session, DEFAULT_CONTEXT, LocalServer, wait_lab_ready  # noqa: E402

MEASURE = """
() => {
  const out = {};
  // ---- #13: the long-caption specimen (the last .lab-row of the section) ----
  const sec = document.getElementById('object-row');
  const rows = sec ? Array.from(sec.querySelectorAll('.lab-row--full')) : [];
  const wrapRow = rows[rows.length - 2]; // default, landed, LONG-CAPTION, landed... find by content
  const longRow = rows.find((r) => (r.textContent || '').includes('1178'));
  if (!longRow) return { error: 'long-caption specimen not found' };
  const caption = longRow.querySelector('.mds-object-row-caption');
  const row = longRow.querySelector('.mds-object-row');
  const cs = caption ? getComputedStyle(caption) : null;
  const capRect = caption ? caption.getBoundingClientRect() : null;
  out.caption = {
    whiteSpace: cs ? cs.whiteSpace : null,
    // wrapped = the rendered height exceeds ONE line height by > 40%
    wrapped: capRect && cs ? capRect.height > parseFloat(cs.lineHeight) * 1.4 : null,
    clipped: caption ? caption.scrollWidth > caption.clientWidth + 0.5 : null,
    height: capRect ? Math.round(capRect.height) : null,
  };
  const rowRect = row.getBoundingClientRect();
  out.row = {
    left: Math.round(rowRect.left),
    right: Math.round(rowRect.right),
    insideViewport: rowRect.left >= -0.5 && rowRect.right <= window.innerWidth + 0.5,
  };
  // the mechanism: the caption's MIN-CONTENT is word-scale, never line-scale
  if (caption) {
    const probe = caption.cloneNode(true);
    probe.style.width = 'min-content';
    probe.style.position = 'absolute';
    probe.style.visibility = 'hidden';
    caption.parentElement.appendChild(probe);
    out.caption.minContentPx = Math.round(probe.getBoundingClientRect().width);
    probe.remove();
  }
  // ---- #14: the five-tab bar at 200% fits the viewport ----
  const bar = document.querySelector('#tab-bar .mds-tab-bar');
  if (bar) {
    const r = bar.getBoundingClientRect();
    out.tabBar = { width: Math.round(r.width), fits: r.width <= window.innerWidth + 0.5 };
  }
  // ---- #14 belt: the diagnosis's exact condition — a fixed host WIDER than
  //      the viewport (the sim's expanded 402px frame on a 360 window) ----
  const host = document.createElement('div');
  host.style.cssText = 'position:fixed; inset-inline-start:0; bottom:0; width:402px;';
  const clone = bar.cloneNode(true);
  host.appendChild(clone);
  document.body.appendChild(host);
  const cr = clone.getBoundingClientRect();
  out.tabBarWideHost = {
    hostPx: 402,
    barPx: Math.round(cr.width),
    cappedToViewport: cr.width <= window.innerWidth + 0.5,
  };
  host.remove();
  return out;
}
"""


def main():
    problems = []
    srv = LocalServer(ROOT / "previews" / "ds-lab")
    base = srv.start()
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                page = session.page(**DEFAULT_CONTEXT)
                page.goto(base + "/standalone.html?view=catalog&tools=1", wait_until="load", timeout=30000)
                wait_lab_ready(page)
                # the lab's own applyScale mechanism (App.tsx)
                page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                page.wait_for_timeout(350)
                m = page.evaluate(MEASURE)
                tag = f"[{engine}]"
                if "error" in m:
                    problems.append(f"{tag} {m['error']}")
                    continue
                c = m["caption"]
                if c["whiteSpace"] != "normal":
                    problems.append(f"{tag} caption white-space is {c['whiteSpace']} (expected normal)")
                if not c["wrapped"]:
                    problems.append(f"{tag} the long caption did NOT wrap at 200% (height {c['height']}px)")
                if c["clipped"]:
                    problems.append(f"{tag} the caption is clipped (scrollWidth > clientWidth)")
                if not m["row"]["insideViewport"]:
                    problems.append(f"{tag} the row leaves the viewport (right={m['row']['right']})")
                if c.get("minContentPx", 0) > 140:
                    problems.append(f"{tag} caption min-content {c['minContentPx']}px is line-scale, not word-scale")
                tb = m.get("tabBar") or {}
                if not tb.get("fits"):
                    problems.append(f"{tag} the five-tab bar at 200% exceeds the viewport ({tb.get('width')}px)")
                belt = m.get("tabBarWideHost") or {}
                if not belt.get("cappedToViewport"):
                    problems.append(f"{tag} the 402px host still widens the bar ({belt.get('barPx')}px > viewport)")
                print(f"{tag} caption: wrapped={c['wrapped']} height={c['height']}px min-content={c.get('minContentPx')}px "
                      f"clipped={c['clipped']} | row right={m['row']['right']} | "
                      f"tabBar@200%={tb.get('width')}px | wideHost402→bar={belt.get('barPx')}px")
        if problems:
            print("FAIL — DIAGNOSIS-PHONE #13/#14:")
            for p in problems:
                print("  -", p)
            return 1
        print("PASS — DIAGNOSIS-PHONE #13/#14: the caption wraps with nothing clipped, "
              "the row stays inside, and the bar caps at the viewport inside a 402px host (both engines).")
        return 0
    finally:
        srv.stop()


if __name__ == "__main__":
    raise SystemExit(main())
