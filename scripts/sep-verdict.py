#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""sep-verdict.py — per flagged fragment: same visual line as its neighbor?

For each leaf text node in finance/delivery compose, record (text, top,
left, right). A flagged fragment (starting/ending with a separator) is an
ARTIFACT when the fragment's box shares its row (top within 4px) with the
adjacent content on the same inline flow; it is a REAL WRAP when the
separator begins/ends a different visual row.
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "micro-ui-design-system" / "tools" / "ds-gates"))
from common import ROOT, LocalServer, browser_session  # noqa: E402

JS = """
() => {
  const out = [];
  for (const scr of document.querySelectorAll('[data-ds-check="finance-compose"], [data-ds-check="delivery-compose"]')) {
    const name = scr.getAttribute('data-ds-check');
    const walker = document.createTreeWalker(scr, NodeFilter.SHOW_TEXT);
    const leaves = [];
    let n;
    while ((n = walker.nextNode())) {
      const raw = n.textContent;
      if (!raw.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      const rects = [...range.getClientRects()].filter(r => r.width > 0.5 && r.height > 0.5);
      if (!rects.length) continue;
      const r0 = rects[0];
      // the element chain of this node (to identify the component)
      let el = n.parentElement;
      const chain = [];
      while (el && chain.length < 5) { chain.push(el.className ? String(el.className).split(' ')[0] : el.tagName); el = el.parentElement; }
      leaves.push({text: raw, top: Math.round(r0.top), left: Math.round(r0.left),
                   right: Math.round(r0.right), chain: chain.join('<')});
    }
    out.push({screen: name, leaves});
  }
  return out;
}
"""


def same_row(a, b):
    return abs(a['top'] - b['top']) <= 4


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
                Path(f"/tmp/sepv-{engine}.json").write_text(
                    json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
                print(f"=== {engine} ===")
                for scr in data:
                    leaves = scr['leaves']
                    print(f"-- {scr['screen']}: {len(leaves)} leaves")
                    for i, leaf in enumerate(leaves):
                        t = leaf['text']
                        frag = t.strip()
                        if not (frag.startswith(('·', '،')) or frag.endswith(('·', '،'))):
                            continue
                        # neighbors on both sides
                        prev = leaves[i - 1] if i > 0 else None
                        nxt = leaves[i + 1] if i + 1 < len(leaves) else None
                        prev_row = same_row(leaf, prev) if prev else None
                        nxt_row = same_row(leaf, nxt) if nxt else None
                        print(f"   LEAF {frag[:26]!r} top={leaf['top']} l={leaf['left']} r={leaf['right']}")
                        print(f"      chain: {leaf['chain'][:80]}")
                        if prev:
                            print(f"      prev {prev['text'].strip()[:24]!r} top={prev['top']} sameRow={prev_row}")
                        if nxt:
                            print(f"      next {nxt['text'].strip()[:24]!r} top={nxt['top']} sameRow={nxt_row}")
    finally:
        server.stop()


if __name__ == "__main__":
    main()
