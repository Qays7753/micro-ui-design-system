#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Collect the ds-states element list with lab-section attribution to
find the slice range of the ask wing's three new components."""
import json
import sys
from pathlib import Path

REPO = Path("/home/z/my-project/micro-ui-design-system")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready  # noqa: E402

COLLECT = """
() => {
  const els = Array.from(document.querySelectorAll('button, [role="button"]'))
    .filter(el => !el.closest('[data-ds-exempt~="view-toggle"]'));
  const secOf = (el) => {
    let n = el;
    while (n) {
      if (n.classList && n.classList.contains('lab-section')) return '#' + n.id;
      n = n.parentElement;
    }
    return '(pre)';
  };
  return els.map((el, i) => ({ i, sec: secOf(el), cls: (el.className || '').toString().slice(0, 40), label: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 20) }));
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
            page.wait_for_timeout(200)
            els = page.evaluate(COLLECT)
            # group by section
            sections = []
            cur = None
            for e in els:
                if not cur or cur["sec"] != e["sec"]:
                    cur = {"sec": e["sec"], "first": e["i"], "last": e["i"], "n": 0}
                    sections.append(cur)
                cur["last"] = e["i"]
                cur["n"] += 1
            print(json.dumps(sections, ensure_ascii=False, indent=0))
            print("TOTAL:", len(els))
            for e in els:
                if 920 <= e["i"] <= 1050:
                    print(f"EL {e['i']} {e['sec']} | {e['label'][:34]} | {e['cls'][:44]}")
    finally:
        server.stop()


if __name__ == "__main__":
    main()
