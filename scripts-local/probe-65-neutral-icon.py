#!/usr/bin/env python3
"""probe-65-neutral-icon — the owner's eye-check evidence for #65.

Opens the lab's StatusBadge catalog section (#badge) on both engines,
screenshots the badge rows, and dumps each badge's tone + svg path start —
proving the neutral badge now draws its calm Minus (Regular 14) beside its
word, exactly like every other tone (owner decision 2026-12-13, C6).
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, resolve_page_target  # noqa: E402

OUT = REPO / "reports" / "ds-a14"
OUT.mkdir(parents=True, exist_ok=True)

PROBE_JS = """
() => Array.from(document.querySelectorAll('#badge .mds-status-badge')).map(b => {
  const svg = b.querySelector('svg');
  return {
    tone: (b.className.match(/mds-status-badge--(\\w+)/) || [])[1] || null,
    hasSvg: !!svg,
    pathStart: svg ? (svg.querySelector('path')?.getAttribute('d') || '').slice(0, 12) : null,
    text: (b.textContent || '').trim(),
  };
})
"""


def main():
    kind, value = resolve_page_target(None)
    assert kind == "server", f"target: {kind}"
    server, url = value
    print("target:", url)
    results = {}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 360, "height": 780})
                page.goto(url)
                page.wait_for_selector("#badge .mds-status-badge", state="attached", timeout=10000)
                page.wait_for_timeout(500)
                page.evaluate(
                    "() => { const el = document.querySelector('#badge');"
                    " if (el) el.scrollIntoView({block:'center'}); }"
                )
                page.wait_for_timeout(300)
                badges = page.evaluate(PROBE_JS)
                page.locator("#badge").screenshot(path=str(OUT / f"probe-65-badge-row-{engine}.png"))
                results[engine] = badges
    finally:
        server.stop()

    neutral = [b for b in results["chromium"] if b["tone"] == "neutral"]
    all_icon = all(b["hasSvg"] for e in results for b in results[e])
    print(json.dumps({"allBadgesHaveIcon": all_icon, "neutralSamples": neutral[:4]},
                     ensure_ascii=False, indent=1))
    for engine, badges in results.items():
        print(engine, "badges:", len(badges), "| neutral with icon:",
              sum(1 for b in badges if b["tone"] == "neutral" and b["hasSvg"]))
    return 0 if all_icon and neutral and all(b["hasSvg"] for b in neutral) else 1


if __name__ == "__main__":
    sys.exit(main())
