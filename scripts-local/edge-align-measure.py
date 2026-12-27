"""conf97 ب1-1 — قياس محاذاة الحواف: المبلغ والشارة وزر «دفعت» في
«مواعيد الدفع» يجب أن تنتهي كلها على خط واحد من جهة نهاية الصف،
والقياس نفسه على صفوف «المالية» للمقارنة.
"""
import json
import sys

sys.path.insert(0, "/tmp/a4/tools")
from browser_support import chromium_launch_options  # noqa: E402
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5081/micro-ui-design-system/"

MEAS = """() => {
  const rows = [...document.querySelectorAll('.mds-object-row')].filter((r) => r.closest('.mds-surface'));
  const out = [];
  for (const r of rows.slice(0, 4)) {
    const end = r.querySelector('.mds-object-row-end');
    if (!end) continue;
    const es = end.getBoundingClientRect();
    const items = [...end.children].map((c) => {
      const cr = c.getBoundingClientRect();
      return { cls: String(c.className).split(' ')[0].slice(0, 28), left: Math.round(cr.left), right: Math.round(cr.right) };
    });
    out.push({ label: (r.querySelector('.mds-object-row-title')?.textContent ?? '').slice(0, 8), endLeft: Math.round(es.left), items });
  }
  return out;
}"""

with sync_playwright() as pw:
    browser = pw.chromium.launch(**chromium_launch_options())
    page = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
    try:
        page.goto(BASE)
        page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
        page.wait_for_timeout(1500)
        page.locator('button:has-text("المالية")').first.tap(timeout=9000)
        page.wait_for_timeout(800)
        page.locator('button:has-text("مواعيد الدفع")').first.tap(timeout=9000)
        page.wait_for_timeout(900)
        pay = page.evaluate(MEAS)
        print("PAY:", json.dumps(pay, ensure_ascii=False))
        page.locator('button[aria-label*="رجوع"]').first.tap(timeout=9000)
        page.wait_for_timeout(800)
        fin = page.evaluate(MEAS)
        print("FIN:", json.dumps(fin, ensure_ascii=False))
        # التحقق: في صف فيه شارة+زر+مبلغ — الحواف اليسرى (نهاية RTL) متساوية؟
        bad = []
        for row in pay:
            edges = [it["left"] for it in row["items"]]
            if len(edges) > 1 and (max(edges) - min(edges)) > 1:
                bad.append({"label": row["label"], "spread": max(edges) - min(edges)})
        print("MISALIGNED_ROWS:", json.dumps(bad, ensure_ascii=False) or "none")
    finally:
        browser.close()
