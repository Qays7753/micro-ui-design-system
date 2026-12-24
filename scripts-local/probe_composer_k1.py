#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ك1 probe: the composer box — ONE border in every state, the helper
text centered in the box's height within ±1px, the drawn 40 circle."""
import json
import sys
from pathlib import Path

REPO = Path("/home/z/my-project/micro-ui-design-system")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready  # noqa: E402

PROBE = """
() => {
  const out = [];
  const panel = document.querySelector('#ask-panel .mds-ask-panel') || document.querySelector('.mds-ask-panel');
  if (!panel) return ['NO PANEL'];
  const box = panel.querySelector('.mds-ask-panel-box');
  if (!box) return ['NO BOX'];
  const field = panel.querySelector('.mds-ask-panel-field');
  const cs = getComputedStyle(box);
  const fcs = field ? getComputedStyle(field) : null;
  const br = box.getBoundingClientRect();
  const fr = field ? field.getBoundingClientRect() : null;
  // any OTHER painted frame inside the box? walk the box's descendants
  const innerFrames = [];
  for (const el of box.querySelectorAll('*')) {
    if (el.closest('.mds-voice-input') && !el.classList.contains('mds-voice-input')) continue;
    const s = getComputedStyle(el);
    const bw = parseFloat(s.borderTopWidth);
    if (bw > 0 && s.borderTopColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'rgba(0, 0, 0, 0)') innerFrames.push(el.className.toString().slice(0, 30));
  }
  // the send's drawn circle (the panel garden's specimens carry text → send)
  const send = document.querySelector('#ask-panel .mds-ask-panel-send') || document.querySelector('.mds-ask-panel-send');
  let circle = null;
  if (send) {
    const after = getComputedStyle(send, '::after');
    const sr = send.getBoundingClientRect();
    circle = {
      boxW: Math.round(sr.width), boxH: Math.round(sr.height),
      afterSize: [after.width, after.height], afterRadius: after.borderRadius,
      afterBg: after.backgroundColor, ownBg: getComputedStyle(send).backgroundColor,
    };
  }
  return {
    boxH: Math.round(br.height),
    border: [cs.borderTopWidth, cs.borderTopColor, cs.borderBottomWidth, cs.borderLeftWidth, cs.borderRightWidth],
    radius: cs.borderRadius,
    fieldBorder: fcs ? [fcs.borderTopWidth, fcs.backgroundColor, fcs.padding] : null,
    fieldCenterDelta: fr ? +(fr.top + fr.height / 2 - (br.top + br.height / 2)).toFixed(2) : null,
    fieldStartFromEdge: fr ? +(br.right - fr.right).toFixed(1) : null,
    innerFrames,
    circle,
    placeholder: field ? field.getAttribute('placeholder') : null,
  };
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
            print(json.dumps(page.evaluate(PROBE), ensure_ascii=False, indent=1))
    finally:
        server.stop()


if __name__ == "__main__":
    main()
