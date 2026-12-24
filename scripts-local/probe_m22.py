#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Probe the m22 failing pair on the ds-lab standalone: which sections
hold the suggestion chip and the send button, and what the geometry is."""
import sys
from pathlib import Path

REPO = Path("/home/z/my-project/micro-ui-design-system")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready  # noqa: E402

PROBE = """
() => {
  const pairs = [];
  const els = [...document.querySelectorAll('button.mds-ask-suggestion, button.mds-ask-panel-send')];
  const secOf = (el) => {
    let n = el;
    const trail = [];
    while (n) {
      if (n.className && typeof n.className === 'string') {
        if (n.classList.contains('lab-sheet-stage')) return 'stage[' + trail.slice(0, 2).join(' < ') + ']';
        if (n.getAttribute && n.getAttribute('data-ds-check')) trail.push('@' + n.getAttribute('data-ds-check'));
      }
      n = n.parentElement;
    }
    return '(no stage)';
  };
  const rootOf = (el) => {
    let n = el;
    while (n) {
      const cls = typeof n.className === 'string' ? n.className.split(/\\s+/) : [];
      if (cls.some((c) => c.startsWith('mds-ask-panel') || c === 'mds-ask-answer')) return cls.filter((c) => c.startsWith('mds-ask-panel') || c === 'mds-ask-answer')[0] + '#' + Array.prototype.indexOf.call(document.querySelectorAll('.' + cls[0]), n);
      n = n.parentElement;
    }
    return null;
  };
  for (const chip of document.querySelectorAll('button.mds-ask-suggestion')) {
    const ra = chip.getBoundingClientRect();
    for (const send of document.querySelectorAll('button.mds-ask-panel-send')) {
      const rb = send.getBoundingClientRect();
      const dx = Math.max(ra.left - rb.right, rb.left - ra.right, 0);
      const dy = Math.max(ra.top - rb.bottom, rb.top - ra.bottom, 0);
      if (dx > 0 && dy > 0) continue;
      if (dx === 0 && dy === 0) continue;
      const gap = Math.max(dx, dy);
      if (gap < 8) {
        pairs.push({
          gap: +gap.toFixed(2), dx: +dx.toFixed(2), dy: +dy.toFixed(2),
          chip: { rect: [ra.left, ra.top, ra.right, ra.bottom].map(Math.round), section: secOf(chip), root: rootOf(chip), text: chip.textContent.slice(0, 22) },
          send: { rect: [rb.left, rb.top, rb.right, rb.bottom].map(Math.round), section: secOf(send), root: rootOf(send) },
          chipRowPadEnd: getComputedStyle(chip.parentElement).paddingInlineEnd,
          chipRowPadBlockEnd: getComputedStyle(chip.parentElement).paddingBlockEnd,
          chipRowHeight: Math.round(chip.parentElement.getBoundingClientRect().height),
        });
      }
    }
  }
  return pairs;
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
            pairs = page.evaluate(PROBE)
            import json
            print(json.dumps(pairs, ensure_ascii=False, indent=1))
    finally:
        server.stop()

if __name__ == "__main__":
    main()
