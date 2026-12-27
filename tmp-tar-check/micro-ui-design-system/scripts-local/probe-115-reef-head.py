"""probe-115-reef-head.py — يردد تسلسل صف الريف من touch_audit ويطبع
حالة اللوحة وعنوان رأسها في كل خطوة، لتشخيص «رأس اللوحة اسمه الحلويات».
رحلة تشخيص فقط، ليست فحصًا."""
import sys, time
SIM_URL = "http://127.0.0.1:5077/micro-ui-design-system/"

from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch()
    ctx = b.new_context(viewport={'width': 360, 'height': 780}, has_touch=True,
                        is_mobile=True, device_scale_factor=3, locale='ar')
    page = ctx.new_page()
    # بذرة نظيفة: الجولات السابقة تركت حالة محفوظة على الجهاز
    page.goto(SIM_URL, wait_until='domcontentloaded')
    page.evaluate("try { localStorage.clear() } catch (e) {}")
    page.goto(SIM_URL, wait_until='networkidle')
    time.sleep(1.2)
    # دخول المالك
    page.locator('.mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
    page.wait_for_selector('.mds-context-bar', timeout=8000)
    time.sleep(0.6)

    def state(tag):
        info = page.evaluate("""(() => ({
          panel: Boolean(document.querySelector('.mds-side-panel')),
          title: document.getElementById('sim-account-panel-title')?.textContent ?? null,
        }))()""")
        print(f"[{tag}] panel={info['panel']} title={info['title']!r}")
        return info

    # فتح اللوحة من زر القائمة
    page.locator('button[aria-label="القائمة"]').first.tap()
    time.sleep(1.0)
    state('after menu open')

    # صف الريف
    page.locator('.mds-side-panel .mds-object-row:has-text("حلويات بيت الريف")').first.tap()
    time.sleep(1.2)
    state('after reef row')

    # إعادة الفتح بالزر
    page.locator('button[aria-label="القائمة"]').first.tap()
    time.sleep(1.2)
    info = state('after reopen')
    assert info['panel'], 'panel did not reopen'
    ok = (info['title'] or '').find('الريف') >= 0
    print('TITLE CONTAINS REEF:', ok)
    b.close()
