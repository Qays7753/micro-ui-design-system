#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-j5-journey.py — رحلة اسأل كاملة باللمس الحقيقي على بناء المحاكاة
(chromium ‏360×780، خط 100%): «سجّل مصروف» بلا مبلغ ولا صندوق → «كم
دفعت؟» في وضع المبلغ → «من أين دفعتها؟» بأزرار AskReplies → بطاقة
AskDraftCard → «تأكيد» واحداً → الإيصال ثم نزول المحادثة معتمة ثم تغيّر
رقم المالية بوميض Money نفسه ثم Toast «سُجّل المصروف» و«تراجع».

يقيس ك1 (حد واحد في كل حالات المربع والنص الإرشادي بوسط ارتفاعه ±1)
وك2 (رسالة المستخدم بجهة النهاية ≤84%) وك3 (لا اقتراحات ما دام سؤال
أو بطاقة ينتظر) وك4 (لا تمرير أثناء الجواب) وك9 (لا أزرار جواب بعد
الاختيار) وك10 (الرقم القديم حتى اختفاء المحادثة كاملة) وك8 (ضغطتان
سريعتان = عملية واحدة) وك11 («تراجع» يعكس الرصيد) وك12 (خطأ في الحفظ
من لوحة المحاكاة: المحادثة لا تُغلق والرقم كما هو). لقطة لكل حالة في
logs/journey-j5/.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds/sim/tools"))
import sim_server  # noqa: E402

sim_server.serve(str(ROOT / "ds/sim/dist"), 5081)
URL = "http://127.0.0.1:5081/micro-ui-design-system/"

from playwright.sync_api import sync_playwright  # noqa: E402

sys.path.insert(0, str(ROOT / "tools"))
from browser_support import chromium_launch_options  # noqa: E402

OUT = Path(str(ROOT / "logs/journey-j5"))
OUT.mkdir(parents=True, exist_ok=True)
SHOTS = []

PASS = []
FAIL = []


def check(name, ok, detail=""):
    (PASS if ok else FAIL).append(name)
    print(("PASS " if ok else "FAIL ") + name + ((" — " + detail) if detail else ""))


def hero_value(page):
    # بطل المالية: قيمته في mds-hero-amount (whole + فاصلة + cents + الوحدة)
    t = page.evaluate(
        "() => { const ws = [...document.querySelectorAll('[data-sim-screen-body=\"finance\"] .mds-hero-value-whole')]; const cs = [...document.querySelectorAll('[data-sim-screen-body=\"finance\"] .mds-hero-value-cents')]; const w = ws.pop(); const c = cs.pop(); return w ? (w.textContent + (c ? c.textContent : '')) : '—'; }"
    )
    return t.strip() or '—'


def composer_measure(page, label, field_selector):
    """ك1: حد واحد على المربع (لا حد للحقل داخله) والنص الإرشادي بوسط
    ارتفاع المربع ±1."""
    m = page.evaluate(
        """([fieldSel]) => {
        const box = document.querySelector('.mds-ask-panel-box');
        const field = document.querySelector(fieldSel);
        if (!box || !field) return null;
        const bs = getComputedStyle(box);
        const fs = getComputedStyle(field);
        const br = box.getBoundingClientRect();
        const fr = field.getBoundingClientRect();
        const pt = parseFloat(fs.paddingTop || '0');
        const lh = parseFloat(fs.lineHeight || fs.fontSize) || 22;
        const lineCenter = fr.top + pt + lh / 2;
        return {
          boxBorders: [bs.borderTopWidth, bs.borderRightWidth, bs.borderBottomWidth, bs.borderLeftWidth].join('/'),
          fieldBorders: [fs.borderTopWidth, fs.borderRightWidth, fs.borderBottomWidth, fs.borderLeftWidth].join('/'),
          hintDelta: Math.abs(lineCenter - (br.top + br.height / 2)),
        };
      }""",
        [field_selector],
    )
    if m is None:
        check(f"ك1 {label}", False, "لا مربع/حقل")
        return
    one_border = all(b == "1px" for b in m["boxBorders"].split("/"))
    field_borderless = all(b == "0px" for b in m["fieldBorders"].split("/"))
    check(f"ك1 {label}: حد واحد للمربع والحقل بلا حد", one_border and field_borderless, m["boxBorders"] + " | حقل " + m["fieldBorders"])
    check(f"ك1 {label}: النص الإرشادي بوسط الارتفاع ±1", m["hintDelta"] <= 1, f"الفرق {m['hintDelta']:.2f}px")


def shot(page, name):
    p = OUT / f"{name}.png"
    page.screenshot(path=str(p))
    SHOTS.append(p)
    print(f"  لقطة: {p.name}")


def suggestions_count(page):
    return page.evaluate("() => document.querySelectorAll('.mds-ask-suggestion').length")


def send_text(page, text):
    field = page.locator('textarea[aria-label="اكتب سؤالك لمايكرو"]')
    field.tap()
    field.fill(text)
    page.locator('button[aria-label="أرسل"]').first.tap()
    page.wait_for_timeout(1400)  # تفكير الرحلة 1200


with sync_playwright() as pw:
    browser = pw.chromium.launch(**chromium_launch_options())
    page = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
    page.goto(URL)
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)

    # مالك → المالية (شاشة الهدف: البطل رصيدك)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("مالك")').first.tap()
    page.wait_for_selector(".mds-context-bar", timeout=10000)
    page.locator('[role="tab"]:has-text("المالية")').first.tap()
    page.wait_for_timeout(900)
    before_hero = hero_value(page)
    check("الرصيد قبل الرحلة 595.500", before_hero == "595.500", before_hero)
    shot(page, "01-finance-before")

    # فتح اسأل من المالية (زر «اسأل مايكرو»)
    page.get_by_role("button", name="اسأل مايكرو").first.tap()
    page.wait_for_selector(".mds-ask-panel-sheet--screen", timeout=10000)
    page.wait_for_timeout(800)
    composer_measure(page, "فارغ (اسأل أو اطلب…)", "textarea.mds-ask-panel-field")
    shot(page, "02-landing")

    # ك4: قياس التمرير أثناء الجواب — يثبت المقعد ولا يتحرك
    send_text(page, "سجّل مصروف")
    page.get_by_text("كم دفعت؟").first.wait_for(state="visible", timeout=8000)
    composer_measure(page, "وضع المبلغ (0.000)", "input.mds-ask-panel-amount-input")
    check("ك3: لا اقتراحات وسؤال المبلغ ينتظر", suggestions_count(page) == 0, str(suggestions_count(page)))
    scroll_before = page.evaluate("() => document.querySelector('.mds-ask-panel-conversation').scrollTop")
    page.wait_for_timeout(700)
    scroll_after = page.evaluate("() => document.querySelector('.mds-ask-panel-conversation').scrollTop")
    check("ك4: لا تمرير بعد مقعد السؤال", abs(scroll_after - scroll_before) <= 2, f"{scroll_before} → {scroll_after}")
    shot(page, "03-amount-question")

    # المبلغ من لوحة الأرقام: ضغط الحقل يفتحها ثم «7» ثم أرسل
    page.locator('input[aria-label="اكتب المبلغ"]').tap()
    page.wait_for_selector(".mds-ask-panel-keypad", timeout=5000)
    page.locator('button[aria-label="سبعة"]').first.tap()
    page.locator('button[aria-label="أرسل"]').last.tap()
    page.get_by_text("من أين دفعتها؟").first.wait_for(state="visible", timeout=8000)
    check("ك3: لا اقتراحات وسؤال الصندوق ينتظر", suggestions_count(page) == 0, str(suggestions_count(page)))
    composer_measure(page, "سؤال ينتظر (أو اكتب جوابك…)", "textarea.mds-ask-panel-field")
    shot(page, "04-fund-question")

    # ك2: رسالة المستخدم «7.000 د» بجهة النهاية (اليسار في RTL) وبعرض ≤84%
    side = page.evaluate(
        """() => {
        const conv = document.querySelector('.mds-ask-panel-conversation');
        const bubble = [...conv.querySelectorAll('.mds-ask-user-message-well')].pop();
        const cr = conv.getBoundingClientRect();
        const br = bubble.getBoundingClientRect();
        const ratio = br.width / cr.width;
        // RTL: جهة النهاية = اليسار — حافة الفقاعة اليسرى قرب حافة المحادثة اليسرى
        return { leftGap: br.left - cr.left, rightGap: cr.right - br.right, ratio };
      }"""
    )
    check(
        "ك2: رسالة المستخدم بجهة النهاية وبعرض ≤84%",
        side["leftGap"] <= side["rightGap"] + 2 and side["ratio"] <= 0.85,
        f"يسار {side['leftGap']:.0f} يمين {side['rightGap']:.0f} عرض {side['ratio']*100:.0f}%",
    )

    # الجواب من الأزرار: «درج الكاش»
    page.locator('[data-ds-check="ask-replies"] button:has-text("درج الكاش")').first.tap()
    page.wait_for_selector('[data-ds-check="ask-draft-card"]', timeout=8000)
    page.wait_for_timeout(400)
    check("ك9: لا أزرار جواب بعد الاختيار", page.evaluate("() => document.querySelectorAll('[data-ds-check=\"ask-replies\"]').length") == 0)
    check("ك3: لا اقتراحات والبطاقة تنتظر", suggestions_count(page) == 0, str(suggestions_count(page)))
    composer_measure(page, "بطاقة تنتظر (أو اكتب ما تريد تغييره…)", "textarea.mds-ask-panel-field")
    card_text = page.evaluate("() => document.querySelector('[data-ds-check=\"ask-draft-card\"]').textContent")
    check("البطاقة: العنوان والقيمة والصفوف", all(w in card_text for w in ["تسجيل مصروف", "7.000", "البند", "الصندوق", "درج الكاش", "التاريخ"]), card_text[:80])
    shot(page, "05-card-pending")

    # ك7: الرصيد لم يتغير قبل التأكيد
    # (المحادثة تغطي الشاشة — نقرأ الرصيد من DOM البطل خلفها)
    check("ك7: الرقم القديم قبل التأكيد", hero_value(page) == "595.500", hero_value(page))

    # ك8: ضغطتان سريعتان على «تأكيد» — عملية واحدة
    confirm = page.locator('button:has-text("تأكيد")').first
    confirm.tap(timeout=5000)
    try:
        confirm.tap(timeout=1200)  # الضغطة الثانية: الزر صار «يحفظ…» فلا يوجد — العقد نفسه
        second_found = True
    except Exception:
        second_found = False
    check("ك8: الضغطة الثانية لا تجد زراً (يحفظ…)", not second_found)
    page.wait_for_selector(".mds-ask-draft-card--receipt", timeout=6000)
    shot(page, "06-receipt")
    # ك10: كل عينة ما دامت المحادثة على الشاشة تقرأ الرقم القديم — حتى
    # اختفائها الكامل (بعد اكتمال الخروج يتغير الرقم — القياس ينتهي هناك).
    ok10 = True
    last_seen = "595.500"
    for _ in range(60):
        if page.evaluate("() => document.querySelectorAll('.mds-ask-panel-sheet--screen').length") == 0:
            break
        last_seen = hero_value(page)
        if last_seen != "595.500":
            ok10 = False
            break
        page.wait_for_timeout(100)
    check("ك10: الرقم القديم حتى اختفاء المحادثة كاملة", ok10, f"آخر عينة والمحادثة ظاهرة: {last_seen}")
    page.wait_for_timeout(1400)
    after_hero = hero_value(page)
    check("ك8: عملية واحدة — 588.500 لا 581.500", after_hero == "588.500", after_hero)
    check("المحادثة نزلت", page.evaluate("() => document.querySelectorAll('.mds-sheet').length") == 0)
    shot(page, "07-landed-hero")
    toast = page.locator(".mds-toast")
    check("Toast «سُجّل المصروف» ظاهر", toast.count() == 1 and "سُجّل المصروف" in (toast.first.text_content() or ""), (toast.first.text_content() if toast.count() else "—"))
    shot(page, "08-toast-undo")

    # ك11: «تراجع» من Toast — الرصيد يعود والToast يؤكد بلا زر
    page.locator(".mds-toast button.sim-toast-undo").tap()
    page.wait_for_timeout(400)
    check("ك11: الرصيد عاد 595.500", hero_value(page) == "595.500", hero_value(page))
    toast2 = page.locator(".mds-toast")
    check("Toast «تراجعت عن المصروف» بلا زر", toast2.count() == 1 and "تراجعت" in (toast2.first.text_content() or ""), (toast2.first.text_content() if toast2.count() else "—"))
    check("ك11: زر التراجع زال", page.locator(".mds-toast button.sim-toast-undo").count() == 0)
    shot(page, "09-after-undo")

    # الرجوع إلى المحادثة: الإيصال «تراجعت عنه» آخرها (المحادثة محفوظة)
    page.get_by_role("button", name="اسأل مايكرو").first.tap()
    page.wait_for_selector(".mds-ask-panel-sheet--screen", timeout=10000)
    page.wait_for_timeout(600)
    body = page.evaluate("() => document.querySelector('.mds-ask-panel-conversation').textContent")
    check("المحادثة محفوظة وإيصالها «تراجعت عنه»", "تراجعت عنه" in body and "تسجيل مصروف" in body, body[-90:])
    shot(page, "10-reopen-undone-receipt")
    page.locator('button[aria-label="أغلق اسأل مايكرو"]').first.tap()
    page.wait_for_timeout(500)

    # ك12: «خطأ في الحفظ» من لوحة المحاكاة — مفتاحها في تخزين اللوحة نفسه
    # (micro-sim:v3 هو ما يكتبه التبديل حرفياً) — يُزرع ثم يُعاد التحميل
    # والدور، فتكون الرحلة التالية تحت المفتاح كما تختاره اللوحة.
    page.evaluate(
        "() => window.localStorage.setItem('micro-sim:v3', JSON.stringify({ version: 3, state: { toggles: { saveError: true } } }))"
    )
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("مالك")').first.tap()
    page.wait_for_selector(".mds-context-bar", timeout=10000)
    page.wait_for_timeout(800)
    page.locator('[role="tab"]:has-text("المالية")').first.tap()
    page.wait_for_timeout(900)
    seeded = page.evaluate(
        "() => JSON.parse(window.localStorage.getItem('micro-sim:v3') || '{}')?.state?.toggles?.saveError === true"
    )
    check("ك12: مفتاح «خطأ في الحفظ» من تخزين لوحة المحاكاة", bool(seeded))

    page.get_by_role("button", name="اسأل مايكرو").first.tap()
    page.wait_for_selector(".mds-ask-panel-sheet--screen", timeout=10000)
    page.wait_for_timeout(400)
    # محادثة جديدة من ورقة المحادثات السابقة
    page.locator('button[aria-label="المحادثات السابقة"]').first.tap()
    page.wait_for_timeout(400)
    page.locator('button:has-text("محادثة جديدة")').first.tap()
    page.wait_for_timeout(400)
    send_text(page, "سجّل مصروف")
    page.locator('input[aria-label="اكتب المبلغ"]').tap()
    page.locator('button[aria-label="سبعة"]').first.tap()
    page.locator('button[aria-label="أرسل"]').last.tap()
    page.get_by_text("من أين دفعتها؟").first.wait_for(state="visible", timeout=8000)
    page.locator('[data-ds-check="ask-replies"] button:has-text("درج الكاش")').first.tap()
    page.wait_for_selector('[data-ds-check="ask-draft-card"]', timeout=8000)
    page.locator('button:has-text("تأكيد")').first.tap()
    page.get_by_text("لم يكتمل الحفظ. لم يتغير شيء في أرقامك.").first.wait_for(state="visible", timeout=8000)
    check("ك12: سطر الفشل ظاهر والمحادثة لم تُغلق", page.evaluate("() => document.querySelectorAll('.mds-sheet').length") >= 1)
    check("ك12: الرقم لم يتغير", hero_value(page) == "595.500", hero_value(page))
    check("ك12: «أعد المحاولة» ظاهر", page.locator('button:has-text("أعد المحاولة")').count() == 1)
    shot(page, "11-save-error")

    print()
    print(f"الخلاصة: {len(PASS)} ناجح، {len(FAIL)} فاشل")
    if FAIL:
        print("الفاشل:", "، ".join(FAIL))
    browser.close()

sys.exit(1 if FAIL else 0)
