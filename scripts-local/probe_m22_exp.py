#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Live experiment: does increasing the conversation's content-end
padding move the seated chips away from the send button?"""
import json
import sys
from pathlib import Path

REPO = Path("/home/z/my-project/micro-ui-design-system")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready  # noqa: E402

PROBE = """
(newPad) => {
  const send = document.querySelector('button.mds-ask-panel-send');
  const chip = [...send.closest('.mds-ask-panel').querySelectorAll('button.mds-ask-suggestion')].pop();
  const conv = send.closest('.mds-ask-panel').querySelector('.mds-ask-panel-conversation');
  const read = () => {
    const ra = chip.getBoundingClientRect();
    const rb = send.getBoundingClientRect();
    return {
      chipBottom: Math.round(ra.bottom), sendTop: Math.round(rb.top),
      gap: +(rb.top - ra.bottom).toFixed(1),
      scrollTop: Math.round(conv.scrollTop),
      maxScroll: conv.scrollHeight - conv.clientHeight,
      scrollHeight: conv.scrollHeight,
    };
  };
  const before = read();
  if (newPad) conv.style.paddingBlockEnd = newPad;
  const after = read();
  return { before, after };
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
            page.wait_for_timeout(400)
            for pad in (None, "130px", "160px", "200px"):
                r = page.evaluate(PROBE, pad)
                print(json.dumps({"pad": pad, **r}, ensure_ascii=False))
    finally:
        server.stop()


if __name__ == "__main__":
    main()
