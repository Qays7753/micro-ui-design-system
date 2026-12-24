#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Probe the m22 geometry on the ds-lab standalone: the panel rects,
the writing-size value, and where the chip row vs the send button sit."""
import json
import sys
from pathlib import Path

REPO = Path("/home/z/my-project/micro-ui-design-system")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready  # noqa: E402

PROBE = """
() => {
  const out = [];
  const rect = (el) => {
    if (!el) return null;
    const b = el.getBoundingClientRect();
    return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)];
  };
  for (const send of document.querySelectorAll('button.mds-ask-panel-send')) {
    const chip = [...send.closest('.mds-ask-panel')?.querySelectorAll('button.mds-ask-suggestion') || []].pop();
    if (!chip) continue;
    const panel = send.closest('.mds-ask-panel');
    const conv = panel.querySelector('.mds-ask-panel-conversation');
    const zone = panel.querySelector('.mds-ask-panel-writing');
    const box = panel.querySelector('.mds-ask-panel-box');
    const row = chip.closest('.mds-ask-suggestions') || chip.parentElement;
    const answer = chip.closest('.mds-ask-answer');
    const ra = chip.getBoundingClientRect();
    const rb = send.getBoundingClientRect();
    const dy = Math.max(ra.top - rb.bottom, rb.top - ra.bottom, 0);
    if (dy >= 8) continue;
    out.push({
      dy: +dy.toFixed(2),
      panel: rect(panel), conv: rect(conv), zone: rect(zone), box: rect(box),
      row: rect(row), answer: rect(answer), chip: rect(chip), send: rect(send),
      writingSize: getComputedStyle(panel).getPropertyValue('--mds-ask-writing-size').trim(),
      convPadBlockEnd: getComputedStyle(conv).paddingBlockEnd,
      convScrollHeight: conv.scrollHeight,
      convClientHeight: conv.clientHeight,
      convScrollTop: Math.round(conv.scrollTop),
      zoneOffsetHeight: zone ? zone.offsetHeight : null,
      rowPadBlockEnd: getComputedStyle(row).paddingBlockEnd,
      rowMarginBlockEnd: getComputedStyle(row).marginBlockEnd,
      answerMarginBlockEnd: answer ? getComputedStyle(answer).marginBlockEnd : null,
      zonePadBlockStart: zone ? getComputedStyle(zone).paddingBlockStart : null,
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
