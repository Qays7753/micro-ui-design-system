# -*- coding: utf-8 -*-
import shutil, sys, tempfile
from pathlib import Path
REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session

serve = Path(tempfile.mkdtemp(prefix="diag-75-"))
shutil.copytree(REPO / "ds" / "sim" / "dist", serve / "micro-ui-design-system")
server = LocalServer(serve)
base = server.start() + "/micro-ui-design-system/"
try:
    with browser_session("chromium") as s:
        page = s.page(viewport={"width": 360, "height": 800}, has_touch=True, is_mobile=True)
        page.goto(base, wait_until="networkidle", timeout=30000)
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
        page.wait_for_selector(".mds-tab-bar button", timeout=15000)
        page.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap()
        page.wait_for_selector(".sim-ord-day-head__today", timeout=15000)
        page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
        page.wait_for_timeout(700)
        rows = page.evaluate("""() => {
          const vw = document.documentElement.clientWidth;
          const out = [];
          for (const el of document.querySelectorAll('*')) {
            const r = el.getBoundingClientRect();
            if (r.width > vw + 0.5 && r.width < 5000) {
              const cls = (typeof el.className === 'string' && el.className) || el.tagName;
              out.push({ w: Math.round(r.width), vw, cls: cls.slice(0, 70),
                         left: Math.round(r.left), right: Math.round(r.right),
                         text: (el.textContent || '').trim().slice(0, 26) });
            }
          }
          return out.slice(0, 40);
        }""")
        for row in rows:
            print(row["w"], "L", row["left"], "R", row["right"], "|", row["cls"], "|", row["text"])
        page.close()
finally:
    server.stop()
    shutil.rmtree(serve, ignore_errors=True)
