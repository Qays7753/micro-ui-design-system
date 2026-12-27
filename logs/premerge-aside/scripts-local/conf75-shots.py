#!/usr/bin/env python3
"""conf75-shots.py — لقطات «ملفي» و«حجوزاتي» على 390×844 بخط 100/130/200%
(دخول الأدوار بمساعدات الأداة نفسها: enter_role_any_font وtap)."""
import os, sys, tempfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
os.chdir(ROOT)
import importlib.util
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from playwright.sync_api import sync_playwright

DIST = (ROOT / "ds/sim/dist").resolve()
OUT = ROOT / "reports" / "conf75-shots"
OUT.mkdir(parents=True, exist_ok=True)
tmp = Path(tempfile.mkdtemp(prefix="shots-serve-"))
link = tmp / "micro-ui-design-system"
os.symlink(DIST, link)
from common import LocalServer

server = LocalServer(tmp)
base = server.start()
url = base + "/micro-ui-design-system/"
with sync_playwright() as p:
    browser = p.chromium.launch()
    for (role, screen_key, tab_word, name) in (("driver", "driverMine", "ملفي", "mine-driver"), ("owner", "delivery", "التوصيل", "bookings-owner")):
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        page.goto(url, wait_until="load")
        for font in (100, 130, 200):
            dsc.enter_role(page, role, 100)
            dsc._goto_screen(page, role, screen_key)
            if font != 100:
                # اكتب fontScale بعد دخول الدور (enter_role يمسح التخزين)
                # ثم أعد التحميل ليركب خط الجذر القيمة
                page.evaluate(
                    """(fnt) => { const key = 'micro-sim:v2';
                         let env = { version: 2, state: {} };
                         try { env = JSON.parse(localStorage.getItem(key)) || env; } catch { }
                         env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: fnt } };
                         localStorage.setItem(key, JSON.stringify(env)); }""", font)
                page.reload(wait_until="load")
                page.wait_for_selector("[data-sim-screen], [data-sim-splash]", timeout=10000, state="attached")
                import time as _t
                t0 = _t.time()
                while _t.time() - t0 < 12:
                    if not page.evaluate("() => Boolean(document.querySelector('[data-sim-splash]'))"):
                        break
                    page.wait_for_timeout(200)
                page.wait_for_timeout(1200)
            page.wait_for_timeout(600)
            page.screenshot(path=str(OUT / f"{name}-390-f{font}.png"), full_page=True)
            print(name, font, "shot")
        ctx.close()
    browser.close()
server.stop()
print("done")
