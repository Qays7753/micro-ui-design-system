"""probe-souq3-m10.py — يردد مقطع M-09→M-10→رجوع من رحلة المورد:
بطاقة ← معرض ← عارض ← إغلاق ← رجوع، ويطبع حالة الشاشة في كل خطوة.
رحلة تشخيص فقط، ليست فحصًا."""
import sys, time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / 'ds' / 'tools'))
sys.path.insert(0, str(REPO / 'tools' / 'ds-gates'))
import importlib.util
_spec = importlib.util.spec_from_file_location('dsc', REPO / 'ds' / 'tools' / 'design-standard-check.py')
dsc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(dsc)
from playwright.sync_api import sync_playwright

def state(page, tag):
    info = page.evaluate("""() => ({
      screen: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen'),
      viewer: !!document.querySelector('.mds-gallery-viewer'),
      tabbar: !!document.querySelector('.mds-tab-bar'),
      sheet: document.querySelector('.mds-sheet')?.getAttribute('aria-label') ?? null,
      body: document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body'),
    })""")
    print(f"[{tag}] {info}")
    return info

with sync_playwright() as pw:
    b = pw.chromium.launch()
    ctx = b.new_context(viewport={'width': 360, 'height': 780}, has_touch=True,
                        is_mobile=True, device_scale_factor=3, locale='ar')
    page = ctx.new_page()
    page.goto("http://127.0.0.1:5077/micro-ui-design-system/", wait_until='load')
    page.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); } catch {} }")
    dsc.enter_role(page, 'supplier', 100)
    ok = dsc._goto_screen(page, 'supplier', 'market')
    state(page, f"market reached={ok}")
    dsc.tap(page, '.sim-market-grid2 .mds-listing-card', 'بطاقة')
    page.wait_for_timeout(1200)
    state(page, "بعد البطاقة")
    dsc.tap(page, '.sim-market-gallery', 'المعرض')
    page.wait_for_timeout(1000)
    state(page, "بعد المعرض")
    hit = page.evaluate("""() => { const b = document.querySelector('.mds-gallery-viewer-close');
      if (!b) return null; const r = b.getBoundingClientRect();
      const el = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return {btn: [Math.round(r.x), Math.round(r.y), Math.round(r.width)], hit: el ? (el.className || '').toString().slice(0, 60) : null, same: el === b}; }""")
    print(f"close-button hit-test: {hit}")
    try:
        dsc.tap(page, '.mds-gallery-viewer-close', 'إغلاق العارض')
        page.wait_for_timeout(1000)
        state(page, "بعد إغلاق العارض")
    except Exception as e:
        print("viewer close FAILED:", type(e).__name__)
        state(page, "إغلاق العارض فشل")
    try:
        dsc.tap(page, 'button[aria-label="رجوع إلى السوق"]', 'رجوع')
        page.wait_for_timeout(1200)
        state(page, "بعد الرجوع")
    except Exception as e:
        print("back FAILED:", type(e).__name__)
        state(page, "الرجوع فشل")
    b.close()
