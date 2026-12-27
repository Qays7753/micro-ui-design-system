# -*- coding: utf-8 -*-
import shutil, sys, tempfile
from pathlib import Path
REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session

serve = Path(tempfile.mkdtemp(prefix="diag-75h-"))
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
        page.wait_for_timeout(800)
        page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
        page.wait_for_timeout(800)
        out = page.evaluate("""() => {
          const head = document.querySelector('.sim-ord-day-head');
          const hr = head.getBoundingClientRect();
          const kids = [...head.children].map((k) => {
            const r = k.getBoundingClientRect();
            const cs = getComputedStyle(k);
            return { cls: ((typeof k.className === 'string' && k.className) || k.tagName).slice(0, 42),
                     L: Math.round(r.left), R: Math.round(r.right), W: Math.round(r.width),
                     shrink: cs.flexShrink, txt: (k.textContent || '').trim().slice(0, 18) };
          });
          return { head: { L: Math.round(hr.left), R: Math.round(hr.right), W: Math.round(hr.width) },
                   kids, sw: document.documentElement.scrollWidth };
        }""")
        print("scrollWidth", out["sw"])
        print("head", out["head"])
        for k in out["kids"]:
            print("  %-42s L=%5d R=%5d W=%4d shrink=%s %s" % (k["cls"][:42], k["L"], k["R"], k["W"], k["shrink"], k["txt"]))
        page.close()
finally:
    server.stop()
    shutil.rmtree(serve, ignore_errors=True)
