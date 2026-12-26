"""conf96 ب1-4 — قياس هامش نص الصف من حافة البطاقة (Surface):
مواعيد الدفع مقابل «الأرصدة» (BalancesScreen) و«المالية».
المطلوب: 16 من Surface و16 من الصف = 32 إجماليًا في الثلاثة، والفاصل يمتد مثلهما.
"""
import sys
from pathlib import Path

sys.path.insert(0, "/tmp/a3/tools")
from browser_support import chromium_launch_options  # noqa: E402
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5080/micro-ui-design-system/"

with sync_playwright() as pw:
    browser = pw.chromium.launch(**chromium_launch_options())
    page = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
    try:
        page.goto(BASE)
        page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
        page.wait_for_timeout(1500)

        def measure_rows(label):
            return page.evaluate(
                """(label) => {
                  const rows = [...document.querySelectorAll('.mds-object-row')];
                  const out = [];
                  for (const r of rows.slice(0, 3)) {
                    const surface = r.closest('.mds-surface, [data-ds-check="surface"]');
                    const labelEl = r.querySelector('.mds-object-row-label, h3, [class*="label"]');
                    if (!surface || !labelEl) continue;
                    const rs = surface.getBoundingClientRect();
                    const rr = labelEl.getBoundingClientRect();
                    out.push({
                      from_surface: Math.round(rr.left - rs.left),
                      from_right: Math.round(rs.right - rr.right),
                      row_left: Math.round(rr.left),
                      surface_left: Math.round(rs.left),
                    });
                  }
                  // الفاصل: أول عنصر divider/hr داخل سطح أول
                  const surface = document.querySelector('.mds-surface, [data-ds-check="surface"]');
                  let divider = null;
                  if (surface) {
                    const d = [...surface.querySelectorAll('*')].find(
                      (el) => ['hr'].includes(el.tagName.toLowerCase()) || String(el.className).includes('divider') || String(el.className).includes('separator'),
                    );
                    if (d) {
                      const ds = d.getBoundingClientRect();
                      const ss = surface.getBoundingClientRect();
                      divider = { left: Math.round(ds.left - ss.left), right: Math.round(ss.right - ds.right), w: Math.round(ds.width) };
                    }
                  }
                  return { label, rows: out, divider, surfaceW: surface ? Math.round(surface.getBoundingClientRect().width) : null };
                }""",
                label,
            )

        # (1) مواعيد الدفع — حاليًا 32 من حافة البطاقة
        page.locator('button:has-text("المالية")').first.tap(timeout=9000)
        page.wait_for_timeout(800)
        page.locator('button:has-text("مواعيد الدفع")').first.tap(timeout=9000)
        page.wait_for_selector('[data-sim-screen-body="paymentSchedules"]', timeout=10000)
        page.wait_for_timeout(800)
        pay = measure_rows("مواعيد الدفع")
        print(pay)

        # (2) المالية — نفس القياس على صفوفها
        page.locator('button[aria-label*="رجوع"]').first.tap(timeout=9000)
        page.wait_for_timeout(800)
        fin = measure_rows("المالية")
        print(fin)

        # (3) الأرصدة (BalancesScreen) — من المالية
        bal_btn = page.locator('button:has-text("الأرصدة"), button:has-text("الأرصدة والعليا")').first
        if bal_btn.count() > 0:
            bal_btn.tap(timeout=9000)
            page.wait_for_timeout(800)
            bal = measure_rows("الأرصدة")
            print(bal)
        else:
            print("BALANCES: no entry button found; body:", page.evaluate("() => document.body.textContent.slice(0, 120)"))
    finally:
        browser.close()
