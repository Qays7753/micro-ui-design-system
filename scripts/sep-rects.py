#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""sep-rects.py — for every check-9-flagged line in the compose wings, is the
separator starting a REAL visual line (a wrap — wing must glue it) or is it
an innerText box-boundary artifact (one visual line — the charts-95 class)?

For each leaf text node inside the compose screens, measure the Range rect.
A flagged fragment is REAL when its line box starts on a new visual row
(different top from the previous fragment's top on the same inline flow).
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "micro-ui-design-system" / "tools" / "ds-gates"))
from common import ROOT, LocalServer, browser_session  # noqa: E402

JS = """
() => {
  const out = [];
  const screens = [...document.querySelectorAll('[data-ds-check$="-compose"]')];
  for (const scr of screens) {
    const name = scr.getAttribute('data-ds-check');
    // innerText lines with separators (what check 9 sees)
    const lines = (scr.innerText || '').split('\\n').map(s => s.trim())
      .filter(s => s.startsWith('·') || s.endsWith('·') || s.startsWith('،') || s.endsWith('،'));
    if (!lines.length) continue;
    // for each flagged line: find the leaf text node that STARTS with the
    // flagged prefix, and measure its rect vs the rect of the text before it.
    const walker = document.createTreeWalker(scr, NodeFilter.SHOW_TEXT);
    const leaves = [];
    let n;
    while ((n = walker.nextNode())) {
      const t = n.textContent.trim();
      if (!t) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      const rects = [...range.getClientRects()].filter(r => r.width > 0 && r.height > 0);
      if (!rects.length) continue;
      leaves.push({text: t.slice(0, 34), node: n,
        tops: rects.map(r => Math.round(r.top)), lefts: rects.map(r => Math.round(r.left)),
        rights: rects.map(r => Math.round(r.right)), bottoms: rects.map(r => Math.round(r.bottom))});
    }
    out.push({screen: name, flagged: lines.slice(0, 8), leaves: leaves.slice(0, 200)});
  }
  return out;
}
"""


def main():
    server = LocalServer(ROOT / "previews" / "ds-lab")
    url = server.start()
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                page = session.page(viewport={"width": 360, "height": 780},
                                    device_scale_factor=3, has_touch=True, is_mobile=True)
                page.goto(url + "/standalone.html?view=catalog&tools=1",
                          wait_until="domcontentloaded", timeout=60000)
                page.wait_for_timeout(2500)
                data = page.evaluate(JS)
                Path(f"/tmp/sep-{engine}.json").write_text(
                    json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
                print(f"=== {engine}: {len(data)} screens with flagged lines ===")
                for scr in data:
                    print(f"  [{scr['screen']}] flagged: {scr['flagged']}")
    finally:
        server.stop()


if __name__ == "__main__":
    main()
