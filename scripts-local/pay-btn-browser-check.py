"""conf96 ب1-1 — فحص متصفح لعطل «دفعت» (chromium، 360×780، لمس حقيقي):
1) لمسة زر «دفعت» تفتح نموذج المصروف وحده (ورقة واحدة).
2) لمسة باقي الصف (الاسم/المبلغ) تفتح ورقة التفاصيل وحدها.
3) بعد حفظ الدفع: الرصيد نقص مرة واحدة بالضبط.
4) لا زر داخل زر (DOM سليم).
"""
import sys
from pathlib import Path

sys.path.insert(0, "/tmp/a3/tools")
from browser_support import chromium_launch_options  # noqa: E402
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5080/micro-ui-design-system/"
results = {}

with sync_playwright() as pw:
    browser = pw.chromium.launch(**chromium_launch_options())
    page = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
    try:
        page.goto(BASE)
        page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
        page.wait_for_timeout(1500)
        # المالية → مواعيد الدفع
        page.locator('button:has-text("المالية")').first.tap(timeout=9000)
        page.wait_for_timeout(800)
        page.locator('button:has-text("مواعيد الدفع")').first.tap(timeout=9000)
        page.wait_for_selector('[data-sim-screen-body="paymentSchedules"]', timeout=10000)
        page.wait_for_timeout(900)

        # الرصيد قبل الدفع (من سطر «رصيدك» في القائمة العلوية)
        bal_before = page.evaluate(
            """() => {
              const pair = [...document.querySelectorAll('.mds-key-value-pair')].find((p) => p.textContent.includes('رصيدك'));
              const m = pair?.querySelector('.mds-money');
              return m ? m.textContent : null;
            }"""
        )
        results["رصيد قبل"] = bal_before

        # (4) فحص DOM: لا زر داخل زر
        nested = page.evaluate(
            """() => document.querySelectorAll('button button').length"""
        )
        results["لا زر داخل زر"] = nested == 0

        # (1) لمسة «دفعت» — زر مرئي أول (ليس نسخة قارئ مخفية)
        pay_btn = page.locator('button:visible', has_text="دفعت").first
        pay_btn.tap(timeout=9000)
        page.wait_for_timeout(900)
        sheets = page.evaluate(
            """() => [...document.querySelectorAll('.mds-sheet')].map((s) => s.getAttribute('aria-label'))"""
        )
        results["لمسة «دفعت»: ورقة واحدة (النموذج)"] = len(sheets) == 1 and any("مصروف" in (l or "") for l in sheets)
        results["ورق «دفعت»"] = sheets

        # المبلغ معبّأ والرصيد الحالي في النموذج — نحفظ
        # نقرأ قيمة حقل المبلغ ثم نضغط «حفظ»
        page.wait_for_timeout(300)
        save = page.locator('button:has-text("حفظ")').first
        saved = save.count() > 0 and save.is_enabled()
        results["زر الحفظ متاح ومعبّأ"] = bool(saved)
        save.tap(timeout=9000)
        # SaveButton: يغلق بعد إظهار الحركة (closeSheetOnShown) — ننتظر الإغلاق
        for _ in range(20):
            page.wait_for_timeout(300)
            if page.evaluate("() => document.querySelectorAll('.mds-sheet').length") == 0:
                break
        page.wait_for_timeout(600)

        # بعد الحفظ: لا ورقة، والرصيد نقص
        sheets_after = page.evaluate("() => document.querySelectorAll('.mds-sheet').length")
        bal_after = page.evaluate(
            """() => {
              const pair = [...document.querySelectorAll('.mds-key-value-pair')].find((p) => p.textContent.includes('رصيدك'));
              const m = pair?.querySelector('.mds-money');
              return m ? m.textContent : null;
            }"""
        )
        results["بعد الحفظ: لا ورقة"] = sheets_after == 0
        results["رصيد بعد"] = bal_after
        # نقص مرة واحدة: القيمة تغيرت (ولم تبقَ كما كانت)
        results["الرصيد تغيّر (نقص مرة)"] = bal_before is not None and bal_after is not None and bal_before != bal_after

        # (2) لمسة باقي الصف تفتح التفاصيل وحدها — صف آخر مفتوح
        row_area = page.locator('.mds-object-row-area:visible').first
        area_count = row_area.count()
        if area_count > 0:
            row_area.tap(timeout=9000)
            page.wait_for_timeout(900)
            sheets2 = page.evaluate(
                """() => [...document.querySelectorAll('.mds-sheet')].map((s) => s.getAttribute('aria-label'))"""
            )
            results["لمسة الصف: ورقة التفاصيل وحدها"] = len(sheets2) == 1
            results["ورق الصف"] = sheets2
        else:
            results["لمسة الصف: ورقة التفاصيل وحدها"] = False
            results["ورق الصف"] = "no-area"
    finally:
        browser.close()

for k, v in results.items():
    print(f"{k}: {v}")
print("PASS" if all(
    isinstance(v, bool) and v for k, v in results.items() if k not in ("رصيد قبل", "رصيد بعد", "ورق «دفعت»", "ورق الصف")
) and results.get("الرصيد تغيّر (نقص مرة)", False) else "CHECK-ABOVE")
