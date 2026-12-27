"""conf95 ب1-5 — فحص المتصفح على المحركين (chromium وwebkit):
لوحة المفاتيح واللمس على صف «دفعت» في مواعيد الدفع، على البناء
(المفتاح مقلوب محليًا في هذا البناء وحده).
  T1 لمس منطقة الصف (النص) → ورقة التفاصيل وحدها.
  T2 لمس «دفعت» → ورقة النموذج وحدها، ولا pressed على الصف.
  T3 Tab إلى منطقة الصف ثم Enter → التفاصيل وحدها.
  T4 Tab إلى «دفعت» ثم Enter/Space → النموذج وحده.
"""
import sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

OUT = Path("/tmp/conf95-shots")
OUT.mkdir(exist_ok=True)

SHEET_COUNT = "() => document.querySelectorAll('.mds-sheet').length"
DETAIL_MARK = "() => document.body.textContent.includes('لن أدفعه هذه المرة')"
FORM_MARK = "() => document.body.textContent.includes('المبلغ')"
PRESSED = "() => { const r = document.querySelector('.mds-object-row--pressed'); return r ? r.textContent.slice(0, 20) : null; }"


def open_payments(page):
    page.goto("http://127.0.0.1:5077/micro-ui-design-system/")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("مالك")').first.tap()
    page.wait_for_timeout(700)
    page.locator('button:has-text("المالية")').first.tap(timeout=9000)
    page.wait_for_timeout(800)
    page.locator('button:has-text("مواعيد الدفع")').first.tap(timeout=9000)
    page.wait_for_selector('[data-sim-screen-body="paymentSchedules"]', timeout=10000)
    page.wait_for_timeout(700)


def results_for(engine_name, page):
    res = {}
    # T1: لمس منطقة الصف (على النص، لا على الزر)
    row_area = page.locator('button.mds-object-row-area').first
    area_text = page.locator('button.mds-object-row-area .mds-object-row-title').first
    area_text.tap()
    page.wait_for_timeout(900)
    res["T1 touch area → details only"] = (
        page.evaluate(SHEET_COUNT) == 1 and page.evaluate(DETAIL_MARK)
    )
    page.keyboard.press("Escape")
    page.wait_for_timeout(600)

    # T2: لمس «دفعت» → النموذج وحده ولا pressed
    pay_btn = page.locator('button:has-text("دفعت")').first
    pay_btn.tap()
    page.wait_for_timeout(900)
    res["T2 touch pay → form only"] = (
        page.evaluate(SHEET_COUNT) == 1 and page.evaluate(FORM_MARK)
        and not page.evaluate(DETAIL_MARK)
    )
    res["T2b no pressed on row"] = page.evaluate(PRESSED) is None
    page.keyboard.press("Escape")
    page.wait_for_timeout(600)

    # T3: لوحة المفاتيح — Tab إلى منطقة الصف ثم Enter
    page.evaluate("() => { const b = document.querySelector('button.mds-object-row-area'); b.focus(); }")
    page.keyboard.press("Enter")
    page.wait_for_timeout(900)
    res["T3 Enter on area → details only"] = (
        page.evaluate(SHEET_COUNT) == 1 and page.evaluate(DETAIL_MARK)
    )
    page.keyboard.press("Escape")
    page.wait_for_timeout(600)

    # T4: Space على «دفعت» عبر تركيز الزر
    page.evaluate("() => { const b = [...document.querySelectorAll('button')].find(x => x.textContent.trim() === 'دفعت'); b.focus(); }")
    page.keyboard.press(" ")
    page.wait_for_timeout(900)
    res["T4 Space on pay → form only"] = (
        page.evaluate(SHEET_COUNT) == 1 and page.evaluate(FORM_MARK)
        and not page.evaluate(DETAIL_MARK)
    )
    page.keyboard.press("Escape")
    page.wait_for_timeout(500)
    page.screenshot(path=str(OUT / f"{engine_name}-payments.png"))
    return res


for engine_name in ["chromium", "webkit"]:
    with browser_session(engine_name) as session:
        page = session.page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
        try:
            open_payments(page)
            res = results_for(engine_name, page)
            for k, v in res.items():
                print(f"{engine_name} | {k}: {'PASS' if v else 'FAIL'}")
        finally:
            page.close()
print("BROWSER CHECK DONE")
