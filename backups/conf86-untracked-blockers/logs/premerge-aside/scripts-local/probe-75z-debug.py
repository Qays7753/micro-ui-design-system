# -*- coding: utf-8 -*-
import sys
from pathlib import Path
REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer

JS = """
() => {
  const stage = document.querySelector('#ask-decision-75 .lab-sheet-stage');
  const conv = stage.querySelector('.mds-ask-panel-conversation');
  const welcome = stage.querySelector('.mds-ask-panel-welcome');
  const wr = welcome.getBoundingClientRect();
  const cr = conv.getBoundingClientRect();
  const cs = getComputedStyle(conv);
  const wcs = getComputedStyle(welcome);
  return {
    conv: { top: cr.top, bottom: cr.bottom, height: cr.height, padTop: cs.paddingTop, padBottom: cs.paddingBottom },
    welcome: { top: wr.top, bottom: wr.bottom, height: wr.height, mbs: wcs.marginTop, mbe: wcs.marginBottom },
    children: [...conv.children].map(c => ({ cls: c.className, top: c.getBoundingClientRect().top })),
    scroll: { sh: conv.scrollHeight, ch: conv.clientHeight, st: conv.scrollTop },
  };
}
"""
server = LocalServer(REPO / "previews" / "ds-lab")
base = server.start() + "/standalone.html?view=catalog&tools=1"
try:
    for engine in ("chromium",):
        with browser_session(engine) as s:
            page = s.page(viewport={"width": 360, "height": 780})
            page.goto(base, wait_until="domcontentloaded", timeout=30000)
            page.wait_for_selector("#ask-decision-75", state="attached", timeout=15000)
            page.wait_for_timeout(400)
            page.evaluate("() => { const b = Array.from(document.querySelectorAll('button.lab-key')).find(k => k.textContent.trim() === '200%'); if (b) b.click(); }")
            page.wait_for_timeout(500)
            import json
            print(json.dumps(page.evaluate(JS), ensure_ascii=False, indent=1))
            page.close()
finally:
    server.stop()
