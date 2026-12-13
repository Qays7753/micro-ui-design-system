"""probe_needsyou.py — عزل فحص «يحتاجك» (الكل) على محرك بنفس تسلسل
touch_audit حرفياً (المساعدات نفسها) ليرد: هل الفشل قابل للتكرار المعزول،
وهل ضغطة ثانية بعد المهلة تفتح الورقة (تذبذب توقيت) أم لا تفتح أبداً.

الاستعمال: uv run python ds/sim/tools/probe_needsyou.py <engine>
"""
import os
import pathlib
import sys
import time

TOOLS = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(TOOLS))
import sim_server  # noqa: E402

engine = sys.argv[1] if len(sys.argv) > 1 else 'webkit'
if engine == 'webkit':
    from touch_audit import apply_webkit_env
    apply_webkit_env()
os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
sim_server.serve(str(TOOLS.parent / 'dist'), 5077)

from playwright.sync_api import sync_playwright  # noqa: E402
from touch_audit import Audit, enter_owner_with_devbar, close_any_sheet  # noqa: E402

VIEW = {'width': 390, 'height': 844}
URL = 'http://127.0.0.1:5077/micro-ui-design-system/'

with sync_playwright() as pw:
    bt = pw.chromium if engine == 'chromium' else pw.webkit
    browser = bt.launch(**({'args': ['--force-device-scale-factor=3']} if engine == 'chromium' else {}))
    ctx = browser.new_context(viewport=VIEW, has_touch=True, is_mobile=True, device_scale_factor=3, locale='ar')
    page = ctx.new_page()
    page.on('pageerror', lambda e: print('PAGEERROR:', str(e)[:200]))
    page.goto(URL, wait_until='networkidle')
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until='networkidle')

    # نفس تسلسل البوابة حتى لحظة «يحتاجك».
    enter_owner_with_devbar(page)
    today_tab = '.mds-tab-bar button:has-text("مشروعي الآن")'
    for sel, body in (
        ('.mds-tab-bar button:has-text("المالية")', 'finance'),
        ('.mds-tab-bar button:has-text("الطلبات")', 'orders'),
        ('.mds-tab-bar button:has-text("التوصيل")', 'delivery'),
        ('.mds-tab-bar button:has-text("السوق")', 'market'),
        (today_tab, 'today'),
    ):
        page.locator(sel).first.tap()
        time.sleep(0.45)
    print('back at today:', page.evaluate("document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')"))

    a = Audit(page, engine)
    a.tap('.mds-quick-actions-tile >> nth=0', 'الزر السريع الأول')
    time.sleep(0.3)
    close_any_sheet(page)
    balance_rows = page.locator('.mds-section:has-text("رصيدك") .mds-balance-row').count()
    print('balance rows:', balance_rows)
    a.tap('.mds-section:has-text("رصيدك") .mds-balance-row >> nth=0', 'صف المستحقات')
    time.sleep(0.6)
    a.tap('.mds-tab-bar button:has-text("مشروعي الآن")', 'عودة إلى اليوم')
    time.sleep(0.5)

    sel = '.sim-screen-layer:not(.sim-screen-layer--leaving) .mds-section:has-text("يحتاجك") .mds-section-see-all'
    found = page.locator(sel).count()
    print('see-all count:', found)
    if found:
        a.tap('.mds-section:has-text("يحتاجك") .mds-section-see-all', '«الكل» في «يحتاجك»')
        s = a.wait_sheet()
        print('FIRST tap sheet:', s)
        if not s:
            a.tap('.mds-section:has-text("يحتاجك") .mds-section-see-all', '«الكل» محاولة ثانية')
            s2 = a.wait_sheet()
            print('SECOND tap sheet:', s2)
    browser.close()
