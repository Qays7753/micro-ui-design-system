#!/usr/bin/env python3
"""probe-orderrow-200.py — قياس صف الطلب عند خط 200% في المحاكاة (قبل نقل قواعده)."""
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

from playwright.sync_api import sync_playwright
from browser_support import chromium_launch_options
import importlib.util

spec = importlib.util.spec_from_file_location("hc", ROOT / "tools" / "host-check.py")
hc = importlib.util.module_from_spec(spec)
sys.modules["hc"] = hc
spec.loader.exec_module(hc)

SIM = ROOT / "ds" / "sim"
srv = hc.StaticServer(SIM / "dist", 5194, prefix="/micro-ui-design-system")
time.sleep(0.6)
base = "http://127.0.0.1:5194"

with sync_playwright() as pw:
    b = pw.chromium.launch(**chromium_launch_options())
    ctx = b.new_context(viewport=hc.VIEWPORT, locale="ar", has_touch=True)
    page = ctx.new_page()
    page.route("**/registerSW.js", lambda r: r.fulfill(status=200, content_type="application/javascript", body=""))
    page.goto(base + "/micro-ui-design-system/", wait_until="domcontentloaded")
    page.wait_for_timeout(1200)
    for _ in range(16):
        if page.query_selector("[data-sim-role-screen]"):
            break
        page.wait_for_timeout(250)
    # لوحة المحاكاة من شارة النسخة في شاشة الأدوار (قبل الدخول)
    page.evaluate("""() => {
      const el = document.querySelector('[data-sim-version]');
      el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    }""")
    page.wait_for_timeout(700)
    page.evaluate("""() => {
      const el = document.querySelector('[data-sim-version]');
      el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    }""")
    page.wait_for_timeout(700)
    print("panel open:", bool(page.query_selector(".sim-panel")))
    print("panel text sample:", page.evaluate("() => (document.querySelector('.sim-panel')?.textContent || '').slice(0, 300)"))
    tg = page.locator(".sim-panel .mds-toggle", has_text="خط 200%").first
    print("toggle found:", bool(tg.count()))
    if tg.count():
        tg.locator("[role='switch'], button, .mds-toggle__control").first.click(force=True)
        page.wait_for_timeout(300)
    page.wait_for_timeout(400)
    page.keyboard.press("Escape")
    page.wait_for_timeout(500)
    print("font attr:", page.evaluate("() => document.querySelector('[data-sim-app]')?.getAttribute('data-sim-font')"))
    # ادخل الورشة الآن
    page.get_by_text("ورشة الياسمين للخياطة").first.tap()
    page.wait_for_timeout(900)

    # اذهب إلى السوق ← إعلاناتي
    page.get_by_text("السوق", exact=True).first.tap()
    page.wait_for_timeout(900)
    mine = page.get_by_text("إعلاناتي", exact=True)
    if mine.count():
        mine.first.tap()
        page.wait_for_timeout(900)
    rows = page.query_selector_all(".mds-order-row")
    print("order rows:", len(rows))
    if rows:
        info = page.evaluate("""() => {
          const row = document.querySelector('.mds-order-row');
          const content = row.querySelector('.mds-order-row-content');
          const action = row.querySelector('.mds-order-row-action');
          const wrap = row.querySelector('.mds-order-row-action-wrap');
          const r = (el) => el ? { w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height),
                                   fd: getComputedStyle(el).flexDirection, ais: getComputedStyle(el).alignItems,
                                   iw: getComputedStyle(el).inlineSize, miw: getComputedStyle(el).maxInlineSize } : null;
          return { row: r(row), content: r(content), action: r(action), wrap: r(wrap),
                   sample: (row.textContent || '').slice(0, 60) };
        }""")
        print("row:", info["sample"])
        print("content:", info["content"])
        print("wrap:", info["wrap"])
        print("action:", info["action"])
    ctx.close()
    b.close()
srv.stop()
