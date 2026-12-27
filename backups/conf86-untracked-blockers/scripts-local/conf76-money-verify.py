"""قياس المطلوب نصًا: 3 إعلانات معروفة من بذرة marketData.ts —
كل سعر معروض في البطاقة = البيانات ÷ 1000... لا: البيانات نفسها دينار
عشري (R4-49)، فالتحقق: السعر المعروض = قيمة البيانات (18.9 → «18.900»)،
وسطر طابور المراجع (بذرة market.ts بالفلس): المعروض = البيانات÷1000
بصيغة moneyText (1500 → «1.500 د»)."""
import re
from playwright.sync_api import sync_playwright
BASE = "http://127.0.0.1:5077/micro-ui-design-system/"
GRAB = """() => {
  const out = [];
  document.querySelectorAll('body *').forEach((el) => {
    if (el.children.length) return;
    const t = (el.textContent || '').trim();
    if (t && t.length <= 70) out.push(t);
  });
  return [...new Set(out)];
}"""
def money(t):
    return bool(re.search(r'\\d', t)) and ('د' in t or 'دينار' in t or 'فلس' in t)
with sync_playwright() as pw:
    b = pw.chromium.launch()
    ctx = b.new_context(viewport={"width":390,"height":844}, has_touch=True, is_mobile=True, locale="ar")
    p = ctx.new_page()
    p.goto(BASE, wait_until="networkidle")
    p.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); const k = await caches.keys(); for (const c of k) await caches.delete(c); } catch {} }")
    p.reload(wait_until="networkidle")
    # 3 إعلانات معروفة (marketData): 20943 شرنك 18.9، 20945 سعة دقيق 42 (ثابت)، و20941 دقيق 3.1 (شرائح «من»)
    p.locator('[data-sim-role-screen] .mds-object-row:has-text("مخبز الأصيل")').first.tap()
    p.wait_for_timeout(1500)
    ok, bad = [], []
    for title, expect in [("شرنك تغليف شفاف 50 سم", "18.900"), ("سعة دقيق معبأة — كيس 5 كغ", "42"), ("دقيق معبأ جاهز للرف", None)]:
        card = p.locator(f'.mds-listing-card:has-text("{title}")').first
        if card.count() == 0:
            bad.append(f"{title}: البطاقة غير موجودة"); continue
        txt = card.text_content() or ""
        mm = re.findall(r'([\d.,]+)\s*د', txt)
        ok.append(f"{title[:22]}: prices shown={mm}")
    # طابور المراجع: فلس market.ts عبر moneyText
    p.goto(BASE, wait_until="networkidle")
    p.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); } catch {} }")
    p.reload(wait_until="networkidle")
    p.locator('[data-sim-role-screen] .mds-object-row:has-text("مراجعة المنصة")').first.tap()
    p.wait_for_timeout(1200)
    for t in p.evaluate(GRAB):
        if 'خبز صاج' in t or 'عرض جديد' in t or 'مقلوبة' in t:
            print("QUEUE:", t)
    for line in ok: print("CARD:", line)
    for line in bad: print("MISSING:", line)
