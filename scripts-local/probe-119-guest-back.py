"""probe-119-guest-back.py — يعيد مشهد رحلة الزائر حول بطاقة العرض
ويطبع الشاشة وnavStack قبل الفتح وبعده وبعد الرجوع، لتشخيص «رجوع إلى
marketCategory». مسبر تشخيص فقط، ليس فحصًا."""
import time
from playwright.sync_api import sync_playwright

SIM_URL = "http://127.0.0.1:5077/micro-ui-design-system/"

def snap(page, tag):
    info = page.evaluate("""(() => {
      const el = document.querySelector('[data-sim-screen]');
      // the sim state lives in React; the visible screen attribute is the
      // ground truth the journey reads — plus any back-button labels.
      const backs = [...document.querySelectorAll('button[aria-label*="رجوع"]')].map((b) => b.getAttribute('aria-label'));
      return { screen: document.body.getAttribute('data-sim-screen') || (el && el.getAttribute('data-sim-screen-body')) || el?.getAttribute('data-sim-screen'),
               body: el?.getAttribute('data-sim-screen-body') ?? el?.getAttribute('data-sim-screen') ?? null,
               backs };
    })()""")
    print(f"[{tag}] {info}")
    return info

with sync_playwright() as pw:
    b = pw.chromium.launch()
    ctx = b.new_context(viewport={'width': 360, 'height': 780}, has_touch=True,
                        is_mobile=True, device_scale_factor=3, locale='ar')
    page = ctx.new_page()
    page.goto(SIM_URL, wait_until='domcontentloaded')
    page.evaluate("try { localStorage.clear() } catch (e) {}")
    page.goto(SIM_URL, wait_until='networkidle')
    time.sleep(1.2)
    # enter guest
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("بلا حساب")').first.tap()
    page.wait_for_selector('[data-sim-screen-body="market"]', timeout=8000)
    time.sleep(0.6)
    snap(page, 'entered market')

    # the journey's exact prelude: live filter then clear
    page.locator('input[type="search"]').first.fill("طحين")
    time.sleep(0.6)
    filtered = page.locator('.sim-market-grid2 .mds-listing-card').count()
    print('filtered cards:', filtered)
    page.locator('input[type="search"]').first.fill("")
    time.sleep(0.4)
    # the dead-button check then the card (journey order)
    btn = page.locator('button:has-text("دخول تجريبي")')
    if btn.count():
        btn.first.tap()
        time.sleep(0.5)
        snap(page, 'after guestLogin')
    card = page.locator('.sim-market-grid2 .mds-listing-card').first
    card.tap()
    time.sleep(1.0)
    snap(page, 'after card tap')
    # press the honest back
    back = page.locator('[aria-label="رجوع إلى السوق"]').first
    if back.count():
        back.tap()
        time.sleep(0.8)
        snap(page, 'after back')
    b.close()
