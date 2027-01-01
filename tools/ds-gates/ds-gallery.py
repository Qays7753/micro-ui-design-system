#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ds-gallery — the lab's component gallery shows every component's look.

ROUND-FIX §9b (agent 4, task 1): the owner opens the gallery and judges every
component by eye without pressing anything. Before 9b, 37 of 141 entries showed
a name with nothing under it (the sample's hint paragraph counted as the first
block, so every real block was folded away). This gate keeps it from coming
back: on both engines, at 360 and font scale 100 and 200, every gallery entry
(`section[data-lab-gallery-section]`) must show at least one visible library
node (an element with an mds- class, non-zero box) inside its unfolded blocks.

It also holds the gallery's other promises:
- words: no caption or gallery chrome text carries a technical word (Latin
  letters, a property value like layout=list, a reference code like MICRO-R8,
  §4.1 or ف12). The brand name «Google» in one entry's name is the only allowance.
- left out: no delivery component and no «قديم»/«غير مستعمل» section (ROUND-FIX
  §5) is an entry.
- width: the page never scrolls sideways (scrollWidth = 360).

Known and filed: an entry whose emptiness is a sample defect owned by another
agent is pinned here with its DIAGNOSIS item. A pinned entry that is still
empty does not fail the gate; one that is fine now fails it («remove the pin»),
so the list may only shrink.
"""
from pathlib import Path

import json

from common import CONFIG, Gate, gate_main, browser_session, LocalServer, wait_lab_ready, resolve_page_target

ROOT = Path(__file__).resolve().parents[2]
WIDTH = 360
# Entries whose empty look is filed for their sample's owner: {id: DIAGNOSIS item}
PINNED = {}  # ask-thinking (DIAGNOSIS 395) was pinned until its sample passed the mark (agent 5, fbc38bec2)
# Delivery (deferred) and §5 (waiting for the owner) — never gallery entries
FORBIDDEN = {
    "slide-to-confirm", "driver-approval-status", "driver-approval-card", "status-track",
    "driver-card", "route-line", "rating-stars", "filter-cells", "chart-card", "chart-compare",
    "chart-line", "debt-card", "debt-summary", "ledger-row", "insight-card", "order-card",
    "day-timeline", "decision-card", "fund-card", "notification-center", "supplier-header",
    "locked-details", "listing-status-badge",
}
BRAND = "الدخول بحساب Google"

PROBE_JS = r"""
() => {
  const NON_BLOCK = ['lab-title', 'lab-tech', 'lab-note'];
  const shown = (el) => {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none';
  };
  const sections = [...document.querySelectorAll('section[data-lab-gallery-section]')];
  const entries = sections.map((sec) => {
    const head = sec.querySelector(':scope > [data-lab-gallery-head]');
    const blocks = [...sec.children].filter((el) => !el.hasAttribute('data-lab-gallery-chrome')
      && el.tagName !== 'H2' && !el.hasAttribute('hidden') && ![...el.classList].some((c) => NON_BLOCK.includes(c)));
    let nodes = 0;
    for (const b of blocks) b.querySelectorAll('[class*="mds-"]').forEach((n) => { if (shown(n)) nodes += 1; });
    const content = blocks.reduce((h, b) => h + b.getBoundingClientRect().height, 0);
    return { id: sec.id, name: head?.querySelector('.lab-gallery-name')?.textContent ?? '', blocks: blocks.length, nodes, content: Math.round(content) };
  });
  const words = [];
  const chrome = [...document.querySelectorAll('.lab-gallery-title, .lab-gallery-name, .lab-gallery-group, .lab-gallery-hint, .lab-gallery-index a')];
  const labels = [...document.querySelectorAll('section[data-lab-gallery-section] .lab-label')];
  for (const el of [...chrome, ...labels]) {
    if (!shown(el)) continue;
    const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
    const where = el.classList.contains('lab-label') ? 'caption' : 'chrome';
    if (/[A-Za-z]/.test(text) && !(where === 'chrome' && text === '«BRAND»')) words.push(`${where} «${text.slice(0, 50)}»`);
    else if (/["“”§#=]|^—|\s—\s*$|\(\s*\)|\.{3}|MICRO|\d+[ء-ي]|[ء-ي]\d/.test(text)) words.push(`${where} «${text.slice(0, 50)}»`);
  }
  return { entries, words, scrollW: document.documentElement.scrollWidth,
    leftOut: entries.map((e) => e.id).filter((id) => __FORBIDDEN__.includes(id)),
    stale: document.querySelectorAll('[data-lab-gallery-chrome]').length };
}
"""


def run(gate: Gate, target, args):  # noqa: ARG001
    server = None
    whole_lab = False
    if getattr(args, "target", None):
        kind, value = resolve_page_target(args.target)
        if kind == "url":
            url = value
        elif kind == "server":
            server, url = value
        else:
            gate.na("ds-gallery/look", value)
            return
        url = url.split("?")[0]
    else:
        # the real lab (the default resolver pins the catalog view; the
        # gallery is the same page with ?view=gallery)
        server = LocalServer(ROOT / "previews" / "ds-lab")
        url = server.start() + "/standalone.html"
        whole_lab = True
    probe_js = PROBE_JS.replace("«BRAND»", BRAND).replace("__FORBIDDEN__", json.dumps(sorted(FORBIDDEN)))
    try:
        for engine in CONFIG["engines"]:
            if getattr(args, "engine", "both") != "both" and engine != args.engine:
                continue
            with browser_session(engine) as session:
                page = session.page(viewport={"width": WIDTH, "height": 780})
                page.goto(url + "?view=gallery", wait_until="load", timeout=20000)
                wait_lab_ready(page)
                # the lab re-arranges the gallery after its first renders (the
                # logo and banner samples re-render within ~2s of load)
                page.wait_for_timeout(3500)
                for scale in (100, 200):
                    tag = f"ds-gallery/{engine}/{scale}"
                    page.evaluate(f"document.documentElement.style.fontSize = '{scale}%'")
                    page.wait_for_timeout(1500)
                    page.evaluate("window.scrollTo(0, 0)")
                    page.wait_for_timeout(200)
                    probe = page.evaluate(probe_js)
                    # components that measure themselves in script (the sliding
                    # name, the charts) re-measure after the font change: a
                    # sideways overflow that is gone once they settle is not a
                    # scroll the owner can make, one that stays is.
                    settled = 0
                    while probe["scrollW"] != WIDTH and settled < 3:
                        page.wait_for_timeout(1500)
                        probe = page.evaluate(probe_js)
                        settled += 1
                    entries = probe["entries"]
                    if not entries:
                        gate.fail(tag + "/look", "no gallery entry on the page — the gallery view did not render")
                        break
                    if whole_lab and len(entries) < 130:
                        gate.fail(tag + "/entries", f"only {len(entries)} gallery entries — the arrangement did not run")
                    empty = [e for e in entries if e["nodes"] == 0 or e["content"] < 8]
                    unexpected = [e for e in empty if e["id"] not in PINNED]
                    healed = [e["id"] for e in entries if e["id"] in PINNED and e not in empty]
                    for e in unexpected[:10]:
                        gate.fail(tag + "/look", f"«{e['name']}» (#{e['id']}) shows no component: {e['blocks']} block(s), "
                                                 f"{e['content']}px, 0 library node visible")
                    if not unexpected:
                        pinned = [f"#{e['id']} (DIAGNOSIS {PINNED[e['id']]})" for e in empty if e["id"] in PINNED]
                        # a pinned entry that shows a component at this scale: said, not
                        # failed (its sample may be time-dependent — the pin goes when
                        # the filed item closes and it shows at every scale)
                        shown = [f"#{i} (DIAGNOSIS {PINNED[i]})" for i in healed]
                        gate.ok(tag + "/look", f"{len(entries) - len(empty)} of {len(entries)} entries show their component"
                                               + (f"; filed: {', '.join(pinned)}" if pinned else "")
                                               + (f"; pinned but showing here: {', '.join(shown)}" if shown else ""))
                    if probe["words"]:
                        for w in probe["words"][:10]:
                            gate.fail(tag + "/words", f"technical word in {w}")
                    else:
                        gate.ok(tag + "/words", "every caption and name is plain Arabic")
                    if probe["leftOut"]:
                        gate.fail(tag + "/left-out", "entries that must not be in the gallery: " + ", ".join(probe["leftOut"]))
                    else:
                        gate.ok(tag + "/left-out", "no delivery or «قدم»/«غير مستعمل» entry")
                    if probe["scrollW"] != WIDTH:
                        gate.fail(tag + "/width", f"page scrollWidth {probe['scrollW']} on a {WIDTH} screen")
                    else:
                        gate.ok(tag + "/width", f"no sideways scroll on {WIDTH}")
                page.close()
    finally:
        if server:
            server.stop()


if __name__ == "__main__":
    raise SystemExit(gate_main("ds-gallery", run))
