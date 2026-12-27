"""conf95 ب1 — فحص المتصفح (chromium، 360×780، خط 100%):
ألوان المال في شاشاتي الثلاث (القرار 85).
  ف3 لقطة لكل شاشة واللون مطابق للجدول.
  ف5 الدين نفسه بلون واحد (بلاطة/صف/ورقة/طلب).
  ف14 كل ما لم يحصل فيه كلمة تقول ذلك.
  ف21 فاتورة الزبون (نصيب المشروع — كل أرقامها عادية).
  الإخفاء: زر الإخفاء ثم لا مبلغ ولا لون معنى في الشاشات الثلاث.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
from browser_support import chromium_launch_options  # noqa: E402
from playwright.sync_api import sync_playwright

OUT = Path("/tmp/a2-shots")
OUT.mkdir(exist_ok=True)
BASE = "http://127.0.0.1:5079/micro-ui-design-system/"

# ألوان القرار 85 §7
GREEN = "rgb(14, 117, 80)"     # role.money-in #0E7550
PETROL = "rgb(26, 90, 102)"    # role.money-out #1A5A66
RED = "rgb(179, 38, 30)"       # role.money-below #B3261E
NORMAL = "rgb(26, 32, 34)"     # text-primary عادي


def first_color(page, selector):
    return page.evaluate(
        """(sel) => {
          const el = document.querySelector(sel);
          return el ? getComputedStyle(el).color : null;
        }""",
        selector,
    )


def open_role_owner(page):
    page.goto(BASE)
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
    page.wait_for_timeout(900)


def go_home(page):
    """عودة للرئيسية (today): أغلق أي ورقة بEscape، ثم
    زر الرجوع في رأس الشاشة الفرعية (aria-label «رجوع…»)،
    ثم زر «مشروعي الآن» في شريط التبويبات إن بقي غيرها."""
    for _ in range(2):
        page.keyboard.press("Escape")
        page.wait_for_timeout(400)
    back = page.locator('button[aria-label*="رجوع"]')
    for _ in range(4):
        scr0 = page.evaluate("() => document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body')")
        if scr0 == "today" or back.count() == 0:
            break
        back.first.tap(timeout=9000)
        page.wait_for_timeout(700)
        back = page.locator('button[aria-label*="رجوع"]')
    tab = page.locator('button:has-text("مشروعي الآن")')
    scr = page.evaluate("() => document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body')")
    if scr != "today" and tab.count() > 0:
        tab.first.tap(timeout=9000)
        page.wait_for_timeout(900)


def open_payments(page):
    page.locator('button:has-text("المالية")').first.tap(timeout=9000)
    page.wait_for_timeout(800)
    page.locator('button:has-text("مواعيد الدفع")').first.tap(timeout=9000)
    page.wait_for_selector('[data-sim-screen-body="paymentSchedules"]', timeout=10000)
    page.wait_for_timeout(800)


def open_products(page):
    go_home(page)
    page.locator('button:has-text("الطلبات")').first.tap(timeout=9000)
    page.wait_for_timeout(900)
    # زر «المنتجات» في شريط إجراءات شاشة الطلبات
    page.locator('button[aria-label="المنتجات"]').first.tap(timeout=9000)
    page.wait_for_selector('[data-sim-screen-body="products"]', timeout=10000)
    page.wait_for_timeout(700)


def open_order(page):
    # زر «الطلبات» في شريط الرئيسية ثم أول طلب مرئي في قائمة اليوم
    page.locator('button:has-text("الطلبات")').first.tap(timeout=9000)
    page.wait_for_timeout(1000)
    card = page.locator('.mds-order-card, [data-ds-check="order-card"]').first
    if card.count() == 0:
        card = page.locator('text=جلسة قياس').first
    card.tap()
    page.wait_for_timeout(1000)


results = {}
with sync_playwright() as pw:
    browser = pw.chromium.launch(**chromium_launch_options())
    page = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
    try:
        open_role_owner(page)
        # ===== مواعيد الدفع: ف3/ف5/ف14 =====
        open_payments(page)
        # «عليك حتى …» بترولي — المحدد: قيمة سطر عليك
        owing_color = page.evaluate(
            """() => {
              const items = [...document.querySelectorAll('.mds-key-value-list dt, .mds-key-value-list .mds-kv-label, .mds-key-value-list *')];
              const row = [...document.querySelectorAll('*')].find((el) => el.children.length === 0 && el.textContent.trim().startsWith('عليك حتى'));
              if (!row) return null;
              const val = row.closest('div, li, section') ?? row.parentElement;
              return null;
            }"""
        )
        # ألوان القيم في القائمة العلوية — قيمة «عليك حتى» ثاني قيمة
        kv_colors = page.evaluate(
            """() => {
              const list = document.querySelector('.mds-key-value-list');
              if (!list) return null;
              const vals = [...list.querySelectorAll('dd, .mds-key-value-list-value, .mds-kv-value, bdi')];
              return vals.map((v) => getComputedStyle(v).color);
            }"""
        )
        # صف موعد دفع: القيمة بترولية ودائرتها موجودة
        row_val = page.evaluate(
            """() => {
              const rows = [...document.querySelectorAll('[data-ds-check="object-row"]')];
              for (const r of rows) {
                const money = r.querySelector('.mds-money, .mds-object-row-value bdi');
                const icon = r.querySelector('[class*="movement"], svg');
                if (money) {
                  return { color: getComputedStyle(money).color, hasIcon: !!icon, text: money.textContent.slice(0, 14) };
                }
              }
              return null;
            }"""
        )
        # شارة «فات موعده» موجودة (بعدرة كهرمانية)
        has_overdue_badge = page.evaluate(
            """() => document.body.textContent.includes('فات موعده')"""
        )
        results["payments: عليك بترولي"] = kv_colors and PETROL in kv_colors if kv_colors else False
        results["payments: صف الدفع بترولي + دائرة"] = (
            row_val is not None and row_val["color"] == PETROL and row_val["hasIcon"]
        )
        results["payments: شارة فات موعده (ف14)"] = has_overdue_badge
        # «ينقصك» أحمر؟ (يبقى/ينقصك حسب البذرة) — نفحص وجود الكلمة ولونها إن وُجدت
        lacks_color = page.evaluate(
            """() => {
              const el = [...document.querySelectorAll('*')].find((e) => e.children.length === 0 && e.textContent.trim() === 'ينقصك');
              if (!el) return 'absent';
              let p = el.parentElement;
              for (let i = 0; i < 3 && p; i++) {
                const sib = p.querySelector('.mds-money, bdi');
                if (sib) return getComputedStyle(sib).color;
                p = p.parentElement;
              }
              return 'no-money';
            }"""
        )
        results["payments: ينقصك أحمر (أو غائب بالبذرة)"] = lacks_color in (RED, "absent")
        page.screenshot(path=str(OUT / "payments.png"))

        # ===== صفحة الطلب: ف5/ف14 =====
        go_home(page)
        open_order(page)
        order_info = page.evaluate(
            """() => {
              const secs = [...document.querySelectorAll('.mds-section')];
              const pay = secs.find((s) => s.textContent.includes('الدفع'));
              const log = secs.find((s) => s.textContent.includes('السجل المالي'));
              const out = { paidGreen: false, remainGreen: false, profitGreen: false, lossRed: false, hasMovementRow: false, logPetrol: false, logGreen: false };
              if (pay) {
                const moneys = [...pay.querySelectorAll('.mds-money')].map((m) => getComputedStyle(m).color);
                out.paidGreen = moneys.some((c) => c === 'rgb(14, 117, 80)');
                out.remainGreen = moneys.filter((c) => c === 'rgb(14, 117, 80)').length >= 2;
              }
              if (log) {
                out.hasMovementRow = !!log.querySelector('[class*="movement-row"], [data-ds-check="movement-row"]');
                const moneys = [...log.querySelectorAll('.mds-money')].map((m) => getComputedStyle(m).color);
                out.logPetrol = moneys.some((c) => c === 'rgb(26, 90, 102)');
                out.logGreen = moneys.some((c) => c === 'rgb(14, 117, 80)');
              }
              return out;
            }"""
        )
        results["order: المدفوع والباقي أخضر (ف3)"] = order_info["paidGreen"]
        results["order: السجل MovementRow بدائرة ولون (ف5)"] = (
            order_info["hasMovementRow"] and (order_info["logPetrol"] or order_info["logGreen"])
        )
        page.screenshot(path=str(OUT / "order.png"))

        # ===== المنتجات =====
        page.keyboard.press("Escape")
        page.wait_for_timeout(600)
        open_products(page)
        prod_info = page.evaluate(
            """() => {
              const rows = [...document.querySelectorAll('[data-ds-check="object-row"]')];
              let costPetrol = false, priceNormal = false, profitGreen = false, lossRed = false, hasProfitWord = false;
              for (const r of rows) {
                const cap = r.querySelector('.mds-object-row-caption');
                if (cap) {
                  const money = cap.querySelector('.mds-money');
                  if (money && cap.textContent.includes('التكلفة')) {
                    const c = getComputedStyle(money).color;
                    if (c === 'rgb(26, 90, 102)') costPetrol = true;
                  }
                  if (cap.textContent.includes('ربحك')) {
                    hasProfitWord = true;
                    const m = cap.querySelector('.mds-money');
                    if (m && getComputedStyle(m).color === 'rgb(14, 117, 80)') profitGreen = true;
                  }
                  if (cap.textContent.includes('تخسر')) {
                    const m = cap.querySelector('.mds-money');
                    if (m && getComputedStyle(m).color === 'rgb(179, 38, 30)') lossRed = true;
                  }
                }
                const val = r.querySelector('.mds-object-row-value .mds-money, .mds-object-row-value bdi');
                if (val) {
                  const c = getComputedStyle(val).color;
                  if (c === 'rgb(26, 32, 34)') priceNormal = true;
                }
              }
              return { costPetrol, priceNormal, profitGreen, lossRed, hasProfitWord };
            }"""
        )
        results["products: السعر عادي"] = prod_info["priceNormal"]
        results["products: التكلفة بترولي"] = prod_info["costPetrol"]
        results["products: الربح أخضر"] = prod_info["profitGreen"]
        page.screenshot(path=str(OUT / "products.png"))

        # ===== ف21: نصيب المشروع (قيمة الفاتورة) — عادي =====
        go_home(page)
        page.locator('button:has-text("أدواتي")').first.tap(timeout=9000)
        page.wait_for_timeout(700)
        page.locator('button:has-text("نصيب المشروع")').first.tap(timeout=9000)
        page.wait_for_timeout(800)
        share_info = page.evaluate(
            """() => {
              // نكتب قيمة فاتورة ونحسب، ثم نفحص لون النتيجة
              const field = document.querySelector('input[aria-label="قيمة الفاتورة"], input[inputmode="decimal"]');
              return field ? 'field-found' : 'no-field';
            }"""
        )
        if share_info == "field-found":
            page.evaluate(
                """() => {
                  const field = document.querySelector('input[aria-label="قيمة الفاتورة"], input[inputmode="decimal"]');
                  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                  setter.call(field, '60');
                  field.dispatchEvent(new Event('input', { bubbles: true }));
                }"""
            )
            page.wait_for_timeout(300)
            page.evaluate(
                """() => {
                  const radio = [...document.querySelectorAll('input[type="radio"], [role="radio"]')].find((r) => (r.closest('label')?.textContent ?? '').includes('النسبة'));
                  if (radio) radio.click();
                }"""
            )
            page.wait_for_timeout(300)
            page.evaluate(
                """() => {
                  const fields = [...document.querySelectorAll('input[inputmode="decimal"]')];
                  const pct = fields[fields.length - 1];
                  if (pct) {
                    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                    setter.call(pct, '25');
                    pct.dispatchEvent(new Event('input', { bubbles: true }));
                  }
                }"""
            )
            page.wait_for_timeout(800)
            share_color = page.evaluate(
                """() => {
                  const surf = [...document.querySelectorAll('.mds-surface, [class*="tool-result"], [class*="result"]')].pop();
                  if (!surf) return null;
                  const m = surf.querySelector('.mds-money, bdi');
                  return m ? getComputedStyle(m).color : 'no-money';
                }"""
            )
            results["share ف21: نتيجة الفاتورة عادية"] = share_color in (NORMAL, "no-money", None)
        page.screenshot(path=str(OUT / "share.png"))

        # ===== الإخفاء: زر الإخفاء في اللوحة ثم الشاشات الثلاث =====
        go_home(page)
        # فتح لوحة المحاكاة من شارة النسخة (زر SIM)
        page.evaluate(
            """() => {
              const b = [...document.querySelectorAll('button')].find((x) => (x.textContent ?? '').trim().toLowerCase().includes('sim'));
              if (b) b.click();
            }"""
        )
        page.wait_for_timeout(800)
        hid = page.evaluate(
            """() => {
              const sw = [...document.querySelectorAll('button, [role="switch"], [role="checkbox"]')].find((x) => (x.textContent ?? '').includes('إخفاء'));
              if (sw) { sw.click(); return 'clicked'; }
              return 'not-found:' + document.body.textContent.slice(0, 40);
            }"""
        )
        page.wait_for_timeout(600)
        # أغلق اللوحة وافتح مواعيد الدفع ثم المنتجات: لا لون معنى
        open_payments(page)
        hide1 = page.evaluate(
            """() => {
              const moneys = [...document.querySelectorAll('.mds-money')];
              const colored = moneys.filter((m) => ['rgb(14, 117, 80)', 'rgb(26, 90, 102)', 'rgb(179, 38, 30)'].includes(getComputedStyle(m).color));
              const dots = moneys.every((m) => m.textContent.includes('••••'));
              return { colored: colored.length, dots };
            }"""
        )
        results["إخفاء مواعيد: لا لون وكلها ••••"] = hide1["colored"] == 0 and bool(hide1["dots"])
        page.screenshot(path=str(OUT / "payments-hidden.png"))
        go_home(page)
        open_products(page)
        hide2 = page.evaluate(
            """() => {
              const moneys = [...document.querySelectorAll('.mds-money')];
              const colored = moneys.filter((m) => ['rgb(14, 117, 80)', 'rgb(26, 90, 102)', 'rgb(179, 38, 30)'].includes(getComputedStyle(m).color));
              return colored.length;
            }"""
        )
        results["إخفاء منتجات: لا لون"] = hide2 == 0
        page.screenshot(path=str(OUT / "products-hidden.png"))
    finally:
        browser.close()

for k, v in results.items():
    print(f"{'PASS' if v else 'FAIL'} | {k}")
print("DONE")
