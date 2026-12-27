# -*- coding: utf-8 -*-
import shutil, sys, tempfile
from pathlib import Path
REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session

serve = Path(tempfile.mkdtemp(prefix="diag-75b-"))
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
        for screen_name, tab in (("orders", "الطلبات"), ("finance", "المالية")):
            page.locator(f'.mds-tab-bar button:has-text("{tab}")').first.tap()
            page.wait_for_selector(".sim-screen__body", timeout=15000)
            page.wait_for_timeout(600)
            page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
            page.wait_for_timeout(700)
            out = page.evaluate("""() => {
              const vw = document.documentElement.clientWidth;
              const sw = document.documentElement.scrollWidth;
              const sx = window.scrollX;
              const rows = [];
              for (const el of document.querySelectorAll('*')) {
                const r = el.getBoundingClientRect();
                if (r.width > 0 && (r.left < -1 || r.right > vw + 1)) {
                  const cls = (typeof el.className === 'string' && el.className) || el.tagName;
                  rows.push({ L: Math.round(r.left), R: Math.round(r.right), W: Math.round(r.width),
                              cls: cls.slice(0, 60), txt: (el.textContent||'').trim().slice(0, 22) });
                }
              }
              return { vw, sw, sx, n: rows.length, rows: rows.slice(0, 14) };
            }""")
            print(f"=== {screen_name} f200 ===")
            print("vw", out["vw"], "scrollWidth", out["sw"], "scrollX", out["sx"], "flagged", out["n"])
            for r in out["rows"]:
                print("  ", r["L"], "→", r["R"], "w" + str(r["W"]), "|", r["cls"], "|", r["txt"])
            page.evaluate("() => { document.documentElement.style.fontSize = '100%'; }")
            page.wait_for_timeout(400)
        page.close()
finally:
    server.stop()
    shutil.rmtree(serve, ignore_errors=True)
