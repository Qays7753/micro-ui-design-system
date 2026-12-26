#!/usr/bin/env python3
"""find-1472.py — تحديد العنصر الذي يعرض «1,472» و«1,280» في شاشات المالك."""
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

SIM_DIST = Path(__file__).resolve().parent.parent / "ds" / "sim" / "dist"
import tempfile
serve_root = Path(tempfile.mkdtemp(prefix="find1472-"))
link = serve_root / "micro-ui-design-system"
link.symlink_to(SIM_DIST.resolve())
server = LocalServer(serve_root)
url = f"{server.start()}/micro-ui-design-system/"

FIND = """() => {
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    if (/1,472|1,280/.test(n.textContent)) {
      let el = n.parentElement, chain = [];
      for (let i = 0; el && i < 5; i++, el = el.parentElement) {
        chain.push(el.className ? el.className.toString().split(' ')[0] : el.tagName);
      }
      out.push({ text: n.textContent.trim().slice(0, 40), chain });
    }
  }
  return out;
}"""

try:
    with browser_session("chromium") as session:
        page = session.page(viewport={"width": 390, "height": 844}, device_scale_factor=2,
                            has_touch=True, is_mobile=True)
        page.goto(url, wait_until="load")
        page.wait_for_selector("[data-sim-role-screen]", timeout=8000)
        page.locator("[data-sim-role-screen] .mds-object-row", has_text="ورشة الياسمين").first.tap()
        time.sleep(1.5)
        print("== مشروعي الآن:", page.evaluate(FIND))
        tab = page.locator('[role="tab"]', has_text="المالية").first
        tab.wait_for(state="visible", timeout=8000)
        tab.tap()
        time.sleep(1.5)
        print("== المالية:", page.evaluate(FIND))
finally:
    server.stop()
