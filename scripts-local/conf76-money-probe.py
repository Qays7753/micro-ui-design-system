"""جرد حي: يفتح شاشات السوق كلها ويصطاد كل نص سعر معروض،
ويقارنه بقيم البيانات — لكشف مواضع خلل الفلس/الدينار (البند الجديد)."""
import json
import re
import sys
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5077/micro-ui-design-system/"

# أسعار market.ts (فلس) وmarketData.ts (دينار) — نطاق القيم المتوقعة كدينار معروض.
def tap(page, sel, label):
    page.locator(sel).first.tap()
    page.wait_for_timeout(400)

def texts_with_money(page):
    return page.evaluate("""() => {
      const out = [];
      const re = /[\\d.,]+\\s*د(?![ا-ي])/g;
      document.querySelectorAll('body *').forEach((el) => {
        if (el.children.length) return;
        const t = (el.textContent || '').trim();
        if (!t || t.length > 60) return;
        if (re.test(t)) out.push(t);
      });
      return [...new Set(out)];
    }""")

def main():
    rows = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, locale="ar")
        page = ctx.new_page()
        page.goto(BASE, wait_until="networkidle")
        page.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); const k = await caches.keys(); for (const c of k) await caches.delete(c); } catch {} }")
        page.reload(wait_until="networkidle")
        # السوق: من شاشة الأدوار — المورد يفتح على «السوق» (قرار 50)
        tap(page, '[data-sim-role-screen] .mds-object-row:has-text("مخبز الأصيل للجملة")', "السوق")
        rows.append(("السوق (M-01) شبكة", texts_with_money(page)[:14]))
        # أول بطاقة → التفاصيل
        page.locator('.mds-listing-card').first.tap()
        page.wait_for_timeout(600)
        rows.append(("تفاصيل إعلان", texts_with_money(page)[:14]))
        page.go_back()
        page.wait_for_timeout(500)
        # الشرائح: بطاقة ثانية
        cards = page.locator('.mds-listing-card')
        if cards.count() > 1:
            cards.nth(1).tap()
            page.wait_for_timeout(600)
            rows.append(("تفاصيل إعلان ثانٍ", texts_with_money(page)[:14]))
            page.go_back()
            page.wait_for_timeout(400)
        for name, txts in rows:
            print(f"== {name} ==")
            for t in txts:
                print("   ", t)
    with open("logs/conf76-market-money.json", "w", encoding="utf-8") as f:
        json.dump({k: v for k, v in rows}, f, ensure_ascii=False, indent=1)

if __name__ == "__main__":
    main()
