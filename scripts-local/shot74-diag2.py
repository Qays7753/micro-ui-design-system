#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""shot74-diag2.py — تشخيص سلسلة التقييد في عينة المختبر بعد إصلاح الشاشة."""
import sys
from pathlib import Path

REPO = Path("/home/z/my-project")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

server = LocalServer(REPO / "previews" / "ds-lab")
base = server.start() + "/standalone.html?view=catalog&tools=1"
try:
    with browser_session("chromium") as s:
        page = s.page(viewport={"width": 360, "height": 780})
        page.goto(base, wait_until="domcontentloaded", timeout=30000)
        page.wait_for_selector("#ask-decision-74", state="attached", timeout=15000)
        page.wait_for_timeout(500)
        m = page.evaluate(
            """() => {
          const stage = document.querySelector('[data-ds-check="ask-74-stream"]');
          const sheet = stage.querySelector('.mds-sheet');
          const panel = stage.querySelector('.mds-sheet-panel');
          const body = stage.querySelector('.mds-sheet-body');
          const ask = stage.querySelector('.mds-ask-panel');
          const conv = stage.querySelector('.mds-ask-panel-conversation');
          const r = (e) => e.getBoundingClientRect();
          const cs = (e) => getComputedStyle(e);
          return {
            sheetCls: sheet ? sheet.className : null,
            bodyPad: body ? cs(body).padding : null,
            bodyOverflowY: body ? cs(body).overflowY : null,
            bodyH: body ? Math.round(r(body).height) : null,
            askH: ask ? Math.round(r(ask).height) : null,
            askBlockSize: ask ? cs(ask).blockSize : null,
            askMinBlockSize: ask ? cs(ask).minBlockSize : null,
            convH: conv ? Math.round(r(conv).height) : null,
            convScrollH: conv ? conv.scrollHeight : null,
            convFlex: conv ? cs(conv).flex : null,
            convMinH: conv ? cs(conv).minHeight : null,
            panelH: panel ? Math.round(r(panel).height) : null,
          };
        }"""
        )
        print(m)
finally:
    server.stop()
