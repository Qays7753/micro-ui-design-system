# -*- coding: utf-8 -*-
import shutil, sys, tempfile
from pathlib import Path
REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session

serve = Path(tempfile.mkdtemp(prefix="diag-75t-"))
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
        page.wait_for_timeout(900)
        page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
        page.wait_for_timeout(900)
        out = page.evaluate("""() => {
          const host = document.querySelector('.sim-tabbar-host');
          const chain = [];
          let n = host;
          while (n && n !== document.body) {
            const cs = getComputedStyle(n);
            chain.push({ cls: ((typeof n.className === 'string' && n.className) || n.tagName).slice(0, 50),
                         transform: cs.transform, filter: cs.filter, willChange: cs.willChange,
                         contain: cs.contain, w: Math.round(n.getBoundingClientRect().width),
                         L: Math.round(n.getBoundingClientRect().left), R: Math.round(n.getBoundingClientRect().right) });
            n = n.parentElement;
          }
          const bar = document.querySelector('.sim-tabbar-host .mds-tab-bar');
          if (bar) {
            const bcs = getComputedStyle(bar);
            chain.push({ cls: 'TABBAR-ITSELF', transform: bcs.transform, filter: bcs.filter,
                         willChange: bcs.willChange, contain: bcs.contain,
                         w: Math.round(bar.getBoundingClientRect().width),
                         L: Math.round(bar.getBoundingClientRect().left), R: Math.round(bar.getBoundingClientRect().right) });
          }
          return { chain: chain.reverse(), sw: document.documentElement.scrollWidth,
                   sx: window.scrollX, vw: document.documentElement.clientWidth };
        }""")
        print("vw", out["vw"], "scrollWidth", out["sw"], "scrollX", out["sx"])
        for c in out["chain"]:
            print(f"  {c['cls'][:46]:46} w={c['w']:4} L={c['L']:4} R={c['R']:4} transform={c['transform'][:16]} filter={str(c['filter'])[:8]}")
        page.close()
finally:
    server.stop()
    shutil.rmtree(serve, ignore_errors=True)
