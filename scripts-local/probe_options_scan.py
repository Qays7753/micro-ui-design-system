#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Reproduce the gate's press sequence on the ask-panel-options amount
specimen: after each press (934 close, 935 mic), does the keyboard
button (936) still exist and what does the actions row hold?"""
import json
import sys
from pathlib import Path

REPO = Path("/home/z/my-project/micro-ui-design-system")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready  # noqa: E402

CHECK = """
() => {
  const stage = document.querySelectorAll('#ask-panel-options .lab-sheet-stage')[0];
  const panel = stage?.querySelector('.mds-ask-panel');
  const actions = panel?.querySelector('.mds-ask-panel-actions');
  const keyboard = stage?.querySelector('.mds-ask-panel-keyboard');
  return {
    keyboardAlive: !!keyboard,
    actionsHtml: actions ? actions.innerHTML.replace(/\\s+/g, ' ').slice(0, 220) : null,
  };
}
"""


def press(page, el_js):
    page.evaluate(f"() => {{ {el_js}.scrollIntoView({{block: 'center', inline: 'nearest'}}); }}")
    page.wait_for_timeout(120)
    center = page.evaluate(f"() => {{ const el = {el_js}; const r = el.getBoundingClientRect(); return {{x: r.left + r.width/2, y: r.top + r.height/2}}; }}")
    page.mouse.move(center["x"], center["y"])
    page.mouse.down()
    page.wait_for_timeout(150)
    page.mouse.up()
    page.wait_for_timeout(350)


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
            print("BEFORE:", json.dumps(page.evaluate(CHECK), ensure_ascii=False))
            press(page, "document.querySelectorAll('#ask-panel-options .mds-ask-panel-close')[0]")
            print("AFTER CLOSE(934):", json.dumps(page.evaluate(CHECK), ensure_ascii=False))
            press(page, "document.querySelectorAll('#ask-panel-options .mds-icon-button')[1]")
            print("AFTER MIC(935):", json.dumps(page.evaluate(CHECK), ensure_ascii=False))
    finally:
        server.stop()


if __name__ == "__main__":
    main()
