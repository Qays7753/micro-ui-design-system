"""conf94 الختام — أداة 13 على شاشاتي المعدلة (paymentSchedules
ونموذج المصروف داخلها): لا Surface داخل Surface، ولا سطح يحيط
حقول النموذج، ولا InlineBanner أول عنصر في الشاشة/الورقة.
المفتاح مقلوب في نسخة الفحص المحلية وحدها."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
from browser_support import chromium_launch_options  # noqa: E402

OUT = Path("/tmp/conf94-shots")
OUT.mkdir(exist_ok=True)

CHECK_JS = """() => {
  const problems = [];
  const surfaces = [...document.querySelectorAll('.mds-surface')];
  for (const s of surfaces) {
    if (s.parentElement && s.parentElement.closest('.mds-surface')) {
      problems.push('surface-inside-surface');
    }
  }
  // سطح يحيط حقلا: mds-surface يحوي input مباشرة ضمنه بلا ObjectRow
  for (const s of surfaces) {
    const inputs = s.querySelectorAll('input, textarea');
    const rows = s.querySelectorAll('[data-ds-check="object-row"]');
    if (inputs.length > 0 && rows.length === 0) {
      problems.push('surface-around-fields');
    }
  }
  // InlineBanner أول عنصر في الشاشة
  const screen = document.querySelector('[data-sim-screen-body="paymentSchedules"]');
  if (screen) {
    const first = screen.querySelector('.mds-inline-banner, [data-ds-check="inline-banner"]');
    if (first) {
      const before = first.compareDocumentPosition(screen) & Node.DOCUMENT_POSITION_FOLLOWING;
      if (before) problems.push('inline-banner-first');
    }
  }
  return [...new Set(problems)];
}"""

with sync_playwright() as pw:
    browser = pw.chromium.launch(**chromium_launch_options())
    page = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
    page.goto("http://127.0.0.1:5077/micro-ui-design-system/")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("مالك")').first.tap()
    page.wait_for_timeout(700)
    page.locator('button:has-text("المالية")').first.tap(timeout=8000)
    page.wait_for_timeout(800)
    page.locator('button:has-text("مواعيد الدفع")').first.tap(timeout=8000)
    page.wait_for_selector('[data-sim-screen-body="paymentSchedules"]', timeout=10000)
    page.wait_for_timeout(600)

    problems = page.evaluate(CHECK_JS)
    print("TOOL13 payments screen:", problems or "CLEAN")

    # ورقة «دفعت» (نموذج المصروف): نفس الفحص داخل الورقة
    page.locator('button:has-text("دفعت")').first.tap(timeout=8000)
    page.wait_for_timeout(900)
    problems_sheet = page.evaluate(CHECK_JS)
    print("TOOL13 pay sheet:", problems_sheet or "CLEAN")
    page.screenshot(path=str(OUT / "tool13-pay-sheet.png"))

    browser.close()

print("DONE")
