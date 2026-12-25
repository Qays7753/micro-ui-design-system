"""conf94 ب2 — لقطة مقارنة 360×780: «مواعيد الدفع» (المفتاح
محليًا) جنبًا إلى جنب مع شاشة فرعية أخرى (مبالغ السائقين).
المفتاح مقلوب هنا محليًا فقط عبر سكربت تهيئة — لا يُرفع مشغلًا."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "ds/sim/dist"
OUT = Path("/tmp/conf94-shots")
OUT.mkdir(exist_ok=True)

sys.path.insert(0, str(ROOT / "tools"))
from browser_support import chromium_launch_options  # noqa: E402

with sync_playwright() as pw:
    browser = pw.chromium.launch(**chromium_launch_options())
    page = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
    page.goto("http://127.0.0.1:5077/micro-ui-design-system/")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)

    def enter_owner():
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("مالك")').first.tap()
        page.wait_for_selector('.mds-context-bar', timeout=10000)
        page.wait_for_timeout(500)

    enter_owner()
    # المالية من الأزرار السريعة أو الشاشة الرئيسية
    page.locator('button:has-text("المالية")').first.tap(timeout=8000)
    page.wait_for_timeout(700)
    # زر «مواعيد الدفع» في بطاقة رصيدك
    page.locator('button:has-text("مواعيد الدفع")').first.tap(timeout=8000)
    page.wait_for_selector('[data-sim-screen-body="paymentSchedules"]', timeout=10000)
    page.wait_for_timeout(700)
    page.screenshot(path=str(OUT / "payments-360.png"), full_page=False)

    # شاشة فرعية للمقارنة: «الحركات» من المالية (نفس أنماط
    # الشاشات الفرعية المالية — رأس وجسم قياسي وسطوح قوائم)
    page.go_back()
    page.wait_for_timeout(800)
    page.locator('section:has-text("الحركات")').first.tap(timeout=8000)
    page.wait_for_selector('[data-sim-screen-body="movements"]', timeout=10000)
    page.wait_for_timeout(700)
    page.screenshot(path=str(OUT / "movements-360.png"), full_page=False)

    browser.close()

print("OK:", OUT)
