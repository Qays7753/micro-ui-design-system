#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-j5-money.py — ألوان المال في جناح اسأل (القرار 85 §2.6) بالقياس
الحقيقي على بناء المحاكاة والمختبر (chromium ‏360، خط 100%):
- س1 «كم دخل هذا الأسبوع؟»: الجملة المكتوبة بلون النص (مبلغها بلا مكوّن
  مالي)، والنتيجة المحسوبة وحدها وصفوف جدولها تأخذ الأخضر (معنى
  «حركات داخل» من سطر الطريق ورأس الجدول)، والنسبة بلا «+».
- س2 «كم في الصناديق؟»: معنى مجهول — النتيجة والجدول عاديان.
- رحلة مصروف: البطاقة بترولية، والإيصال بعد الحفظ بترولي (ليس رمادياً)،
  وبعد «تراجع» رمادي (§5.3 الإيصالات الميتة وحدها مطفأة).
- المختبر (standalone): أمثلة القرار 85 — داخل أخضر وخارج بترولي
  وتحويل تراكوتا والمخفي نقاط بلا لون («يختفي كل لون» §6).
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds/sim/tools"))
import sim_server  # noqa: E402

sim_server.serve(str(ROOT / "ds/sim/dist"), 5086)
SIM = "http://127.0.0.1:5086/micro-ui-design-system/"
# المختبر يُخدم بعد فحوص المحاكاة (خادم المحاكاة يشارك الوصلة الرمزية
# نفسها — إعادة الخدمة بعد الانتهاء من الشاشة لا تكسر شيئاً).
LAB = "http://127.0.0.1:5088/micro-ui-design-system/standalone.html?view=catalog"

from playwright.sync_api import sync_playwright  # noqa: E402

sys.path.insert(0, str(ROOT / "tools"))
from browser_support import chromium_launch_options  # noqa: E402

OUT = Path(str(ROOT / "logs/journey-j5"))
OUT.mkdir(parents=True, exist_ok=True)
PASS, FAIL = [], []


def check(name, ok, detail=""):
    (PASS if ok else FAIL).append(name)
    print(("PASS " if ok else "FAIL ") + name + ((" — " + detail) if detail else ""))


def color_of(page, selector):
    return page.evaluate(
        """(sel) => {
        const el = document.querySelector(sel);
        return el ? getComputedStyle(el).color : null;
      }""",
        selector,
    )


def token_color(page, name):
    return norm(page.evaluate(
        "(n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim()",
        name,
    ))


def norm(color):
    """hex وrgb إلى قيم rgb موحدة للمقارنة."""
    if color is None:
        return None
    color = color.strip()
    if color.startswith("#"):
        h = color.lstrip("#")
        if len(h) == 3:
            h = "".join(c * 2 for c in h)
        return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))
    m = re.match(r"rgba?\((\d+),\s*(\d+),\s*(\d+)", color)
    if m:
        return tuple(int(x) for x in m.groups())
    return color


def last_color_of(page, selector):
    """آخر عنصر من نوعه (الجداول تتراكم في المحادثة — الأخير هو السؤال الأخير)."""
    return page.evaluate(
        """(sel) => {
        const els = [...document.querySelectorAll(sel)];
        const el = els[els.length - 1];
        return el ? getComputedStyle(el).color : null;
      }""",
        selector,
    )


with sync_playwright() as pw:
    browser = pw.chromium.launch(**chromium_launch_options())
    page = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)

    # ── المحاكاة: س1 (داخل أخضر) ──
    page.goto(SIM)
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("مالك")').first.tap()
    page.wait_for_selector(".mds-context-bar", timeout=10000)
    page.get_by_role("button", name="اسأل مايكرو").first.tap()
    page.wait_for_selector(".mds-ask-panel-sheet--screen", timeout=10000)
    page.wait_for_timeout(400)
    page.locator('textarea[aria-label="اكتب سؤالك لمايكرو"]').fill("كم دخل هذا الأسبوع؟")
    page.locator('button[aria-label="أرسل"]').first.tap()
    page.wait_for_timeout(1500)
    green = token_color(page, "--mds-role-money-in")
    ink = token_color(page, "--mds-color-text-primary")
    # §2.6: الجملة بلون النص — لا مكوّن مالي داخلها أصلاً
    check("س1: الجملة بلا مكوّن مالي (بلون النص)", page.evaluate("() => document.querySelector('.sim-ask-sentence .mds-money') === null"))
    # النتيجة وحدها: قيمتها تحمل صنف الداخل ولون الأخضر
    value_color = norm(color_of(page, ".mds-ask-computed-value"))
    check("س1: النتيجة المحسوبة خضراء (معنى «حركات داخل»)", value_color == green, f"{value_color} مقابل {green}")
    # صفوف الجدول: أخضر من رأس «اليوم · الداخل»
    table_color = norm(color_of(page, ".sim-ask-table .mds-money"))
    check("س1: صفوف الجدول خضراء", table_color == green, f"{table_color}")
    # النسبة بلا «+» (كلمة المحرك تحمل % والرقم مجرد)
    sent = page.evaluate("() => document.querySelector('.sim-ask-sentence').textContent")
    check("س1: النسبة بلا «+»", ("+" not in sent) and ("%" in sent), sent[:70])
    page.screenshot(path=str(OUT / "12-money-s1.png"))

    # ── المحاكاة: س2 (مجهول → عادي) ──
    page.locator('textarea[aria-label="اكتب سؤالك لمايكرو"]').fill("كم في الصناديق الآن؟")
    page.locator('button[aria-label="أرسل"]').first.tap()
    page.wait_for_timeout(1500)
    v2 = norm(last_color_of(page, ".mds-ask-panel-conversation .mds-ask-computed-value"))
    # §2.6: جدول الأرصدة بلا معنى — بلا أصناف داخل/خارج أصلاً؛ وما تحت
    # الصفر يحمرّه Money بقاعدته الخاصة (§1 قاعدة 5) وهذا سلوك صحيح.
    t2_classes = page.evaluate(
        """() => {
        const tables = [...document.querySelectorAll('.sim-ask-table')];
        const last = tables[tables.length - 1];
        const m = last ? last.querySelector('.mds-money') : null;
        return m ? m.className : '';
      }"""
    )
    check("س2: النتيجة عادية (المعنى مجهول)", v2 == ink, f"{v2} مقابل {ink}")
    check("س2: جدول الأرصدة بلا معنى (لا أصناف داخل/خارج)", "mds-money--in" not in t2_classes and "mds-money--out" not in t2_classes, t2_classes)
    page.screenshot(path=str(OUT / "13-money-s2.png"))
    page.locator('button[aria-label="أغلق اسأل مايكرو"]').first.tap()
    page.wait_for_timeout(500)

    # ── المحاكاة: رحلة مصروف — البطاقة ثم الإيصال ثم التراجع ──
    petrol = token_color(page, "--mds-role-money-out")
    secondary = token_color(page, "--mds-color-text-secondary")
    page.get_by_role("button", name="اسأل مايكرو").first.tap()
    page.wait_for_selector(".mds-ask-panel-sheet--screen", timeout=10000)
    page.wait_for_timeout(400)
    page.locator('textarea[aria-label="اكتب سؤالك لمايكرو"]').fill("سجّل مصروف")
    page.locator('button[aria-label="أرسل"]').first.tap()
    page.get_by_text("كم دفعت؟").first.wait_for(state="visible", timeout=8000)
    page.locator('input[aria-label="اكتب المبلغ"]').tap()
    page.locator('button[aria-label="سبعة"]').first.tap()
    page.locator('button[aria-label="أرسل"]').last.tap()
    page.get_by_text("من أين دفعتها؟").first.wait_for(state="visible", timeout=8000)
    page.locator('[data-ds-check="ask-replies"] button:has-text("درج الكاش")').first.tap()
    page.wait_for_selector('[data-ds-check="ask-draft-card"]', timeout=8000)
    card_color = norm(color_of(page, '[data-ds-check="ask-draft-card"] .mds-money'))
    check("البطاقة: القيمة بترولية (خارج)", card_color == petrol, f"{card_color} مقابل {petrol}")
    page.locator('button:has-text("تأكيد")').first.tap()
    page.wait_for_timeout(3200)
    # الإيصال: يعاد فتح المحادثة — الإيصال بترولي لا رمادي
    page.get_by_role("button", name="اسأل مايكرو").first.tap()
    page.wait_for_selector(".mds-ask-panel-sheet--screen", timeout=10000)
    page.wait_for_timeout(600)
    receipt_color = norm(color_of(page, ".mds-ask-draft-card--receipt .mds-money"))
    check("الإيصال المحفوظ: بترولي لا رمادي (§2.6)", receipt_color == petrol, f"{receipt_color}")
    page.screenshot(path=str(OUT / "14-money-receipt.png"))
    page.locator(".mds-ask-draft-card--receipt button:has-text(\"تراجع\")").first.tap()
    page.wait_for_timeout(500)
    page.locator('button[aria-label="أغلق اسأل مايكرو"]').first.tap()
    page.wait_for_timeout(400)
    page.get_by_role("button", name="اسأل مايكرو").first.tap()
    page.wait_for_selector(".mds-ask-panel-sheet--screen", timeout=10000)
    page.wait_for_timeout(600)
    undone_color = norm(color_of(page, ".mds-ask-draft-card--receipt .mds-money"))
    check("إيصال «تراجعت عنه»: القيمة رمادية (§5.3)", undone_color == secondary, f"{undone_color} مقابل {secondary}")
    page.screenshot(path=str(OUT / "15-money-undone.png"))

    # ── المختبر: أمثلة القرار 85 الأربعة (داخل/خارج/تحويل/مخفي) ──
    sim_server.serve(str(ROOT / "previews/ds-lab"), 5088)
    page2 = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
    page2.goto(LAB)
    page2.wait_for_selector(".lab-root, #lab, body", timeout=20000)
    # صفحة جناح اسأل في المختبر: ابحث عن مثال البطاقة بألوان المال
    page2.get_by_text("ألوان المال", exact=False).first.scroll_into_view_if_needed(timeout=10000)
    lab_green = token_color(page2, "--mds-role-money-in")
    lab_petrol = token_color(page2, "--mds-role-money-out")
    lab_terra = token_color(page2, "--mds-role-money-transfer")
    lab_ink = token_color(page2, "--mds-color-text-primary")

    def money_colors(cards_sel):
        return page2.evaluate(
            """(sel) => [...document.querySelectorAll(sel)].map((c) => {
            const m = c.querySelector('.mds-money');
            return m ? { money: m.className, color: getComputedStyle(m).color, text: m.textContent.trim() } : null;
          })""",
            cards_sel,
        )

    # اجمع البطاقات في صف ألوان المال (أربع بطاقات + إيصال داخل الغلاف المخفي)
    row = page2.locator("div.lab-row--full", has_text="ألوان المال").first
    row.scroll_into_view_if_needed(timeout=8000)
    cards = row.locator("[data-ds-check='ask-draft-card']")
    n = cards.count()
    print(f"  بطاقات صف ألوان المال: {n}")
    specs = []
    for i in range(n):
        c = cards.nth(i)
        m = c.locator(".mds-money").first
        cls = m.get_attribute("class") or ""
        col = norm(m.evaluate("(el) => getComputedStyle(el).color"))
        txt = m.text_content().strip()
        specs.append((cls, col, txt))
    # داخل (أول بطاقة — بيع): أخضر
    check("المختبر: مثال داخل أخضر", "mds-money--in" in specs[0][0] and specs[0][1] == lab_green, f"{specs[0][0]} {specs[0][1]}")
    # خارج (ثانية — مصروف): بترولي
    check("المختبر: مثال خارج بترولي", "mds-money--out" in specs[1][0] and specs[1][1] == lab_petrol, f"{specs[1][0]} {specs[1][1]}")
    # تحويل (ثالثة): تراكوتا
    check("المختبر: مثال تحويل تراكوتا", "mds-money--transfer" in specs[2][0] and specs[2][1] == lab_terra, f"{specs[2][0]} {specs[2][1]}")
    # مخفي (رابعة): نقاط بلا لون (§6 «يختفي كل لون»)
    hidden_ok = page2.evaluate(
        """() => {
        const row = [...document.querySelectorAll('div.lab-row--full')].find((r) => r.textContent.includes('ألوان المال'));
        const host = row.querySelector('.mds-amount-visibility-provider, [data-amounts-hidden], *');
        const hiddenCard = [...row.querySelectorAll('[data-ds-check="ask-draft-card"]')][3];
        if (!hiddenCard) return null;
        const m = hiddenCard.querySelector('.mds-money');
        const cls = m ? m.className : '';
        const bullets = m && m.textContent.includes('•');
        const colored = m && (cls.includes('mds-money--in') || cls.includes('mds-money--out'));
        return { cls, text: m ? m.textContent.trim() : '', bullets, colored };
      }"""
    )
    check(
        "المختبر: مثال المبالغ المخفية — نقاط بلا لون",
        hidden_ok is not None and hidden_ok["bullets"] and not hidden_ok["colored"],
        str(hidden_ok),
    )
    row.screenshot(path=str(OUT / "16-money-lab.png"))

    print()
    print(f"الخلاصة: {len(PASS)} ناجح، {len(FAIL)} فاشل")
    if FAIL:
        print("الفاشل:", "، ".join(FAIL))
    browser.close()

sys.exit(1 if FAIL else 0)
