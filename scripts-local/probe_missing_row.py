#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Verify the AskDraftCard missing row paints edge to edge (both card
edges) with no rounding, on the ds-lab standalone."""
import json
import sys
from pathlib import Path

REPO = Path("/home/z/my-project/micro-ui-design-system")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready  # noqa: E402

PROBE = """
() => {
  const out = [];
  for (const row of document.querySelectorAll('.mds-ask-draft-row--missing')) {
    const card = row.closest('.mds-ask-draft-card');
    if (!card) continue;
    const rb = row.getBoundingClientRect();
    const cb = card.getBoundingClientRect();
    const cs = getComputedStyle(row);
    const cardCs = getComputedStyle(card);
    out.push({
      row: [rb.left, rb.top, rb.right, rb.bottom].map(Math.round),
      card: [cb.left, cb.top, cb.right, cb.bottom].map(Math.round),
      startGap: +(rb.right - cb.right).toFixed(1) * -1,
      endGap: +(cb.left - rb.left).toFixed(1),
      radius: cs.borderRadius,
      cardPadding: cardCs.padding,
    });
  }
  return out;
}
"""


def main():
    kind, resolved = resolve_page_target(None)
    assert kind == "server", resolved
    server, url = resolved
    try:
        with browser_session("chromium") as session:
            page = session.page(**DEFAULT_CONTEXT)
            page.goto(url, wait_until="load", timeout=30000)
            wait_lab_ready(page)
            page.wait_for_timeout(150)
            print(json.dumps(page.evaluate(PROBE), ensure_ascii=False, indent=1))
    finally:
        server.stop()


if __name__ == "__main__":
    main()
