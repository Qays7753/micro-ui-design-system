#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الجزء 3 (تكملة) — «مواعيد الدفع» و«راجع فلوسك» من زرّي «رصيدك» حتى
النهاية والرجوع: LapsedAskSheet من «دفعت» على صف فات موعده، ومراجعة
كاملة بغياب 20 يوماً (طلبات ودفعات وديون وعدّ) والأجوبة تبقى بعد
الرجوع. المفتاح محلي وحده."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds/sim/tools"))
import sim_server  # noqa: E402

sim_server.serve(str(ROOT / "ds/sim/dist"), 5077)
URL = "http://127.0.0.1:5077/micro-ui-design-system/"

from playwright.sync_api import sync_playwright  # noqa: E402

sys.path.insert(0, str(ROOT / "tools"))
from browser_support import chromium_launch_options  # noqa: E402

OUT = Path("/tmp/money85-part3")
OUT.mkdir(exist_ok=True)


def hero_total(page):
    return page.evaluate(
        "() => document.querySelector('.mds-hero-surface')?.innerText?.match(/[\\d.,]+\\.?\\d{3}/)?.[0] ?? document.querySelector('.mds-hero-surface')?.innerText?.slice(0, 30)"
    )


with sync_playwright() as pw:
    browser = pw.chromium.launch(**chromium_launch_options())
    page = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
    page.goto(URL)
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)

    def tap(sel, timeout=9000):
        el = page.locator(sel).first
        el.scroll_into_view_if_needed(timeout=timeout)
        el.tap(timeout=timeout)

    def enter_owner():
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("مالك")').first.tap()
        page.wait_for_selector('.mds-context-bar', timeout=10000)
        page.wait_for_timeout(700)

    # ══ أ. «مواعيد الدفع» حتى النهاية والرجوع ══
    enter_owner()
    tap('[role="tab"]:has-text("المالية")')
    page.wait_for_timeout(900)
    print("A. رصيد البطل قبل:", hero_total(page))
    tap('button:has-text("مواعيد الدفع")')
    page.wait_for_selector('[data-sim-screen-body="paymentSchedules"]', timeout=10000)
    page.wait_for_timeout(900)
    # «دفعت» على أول صف مفتوح — إما LapsedAskSheet (الفائت الأخير) وإما
    # النموذج المعبأ؛ نتعامل مع ما يفتح فعلاً
    def pay_once():
        page.evaluate(
            "() => { const b = [...document.querySelectorAll('[data-sim-screen-body=\"paymentSchedules\"] button')].filter((x) => x.textContent?.trim() === 'دفعت' && x.offsetParent !== null); b[0]?.scrollIntoView({ block: 'center' }); }"
        )
        page.wait_for_timeout(400)
        try:
            tap('button:has-text("دفعت")', timeout=5000)
        except Exception as e:
            print("tap دفعت فشل:", str(e)[:80])
            return
        page.wait_for_timeout(900)
        sheet_txt = page.evaluate("() => [...document.querySelectorAll('.mds-sheet')].at(-1)?.getAttribute('aria-label')")
        print("A. فُتح:", sheet_txt)
        if page.locator('.mds-sheet button:has-text("دفعتها كلها")').count():
            page.screenshot(path=str(OUT / "20-lapsed-sheet.png"))
            tap('.mds-sheet button:has-text("دفعتها كلها")')
            page.wait_for_timeout(1000)
            print("A. بعد دفعتها كلها — الرصيد الآن (كاش):", page.evaluate("() => document.querySelector('[data-sim-screen-body=\"paymentSchedules\"] .mds-money')?.textContent?.slice(0, 10)"))
            page.screenshot(path=str(OUT / "21-after-paidall.png"))
            toast = page.locator('.mds-toast button:has-text("تراجع"), button:has-text("تراجع")').first
            if toast.count():
                try:
                    toast.tap(timeout=4000)
                    page.wait_for_timeout(800)
                    print("A. بعد تراجع — توست:", page.evaluate("() => document.querySelector('.mds-toast')?.textContent?.slice(0, 16)"))
                    page.screenshot(path=str(OUT / "22-after-undo.png"))
                except Exception:
                    print("A. تراجع غير ظاهر")
        else:
            # النموذج الفردي المعبأ — حفظ من شريط الإجراءات
            form = page.evaluate("() => [...document.querySelectorAll('.mds-sheet')].at(-1)?.innerText?.slice(0, 90)")
            print("A. النموذج الفردي:", form)
            page.screenshot(path=str(OUT / "23-pay-form.png"))
            save = page.locator('.mds-sheet .mds-action-bar button').first
            if save.count():
                save.tap()
                page.wait_for_timeout(1300)
                print("A. بعد حفظ الدفعة — الرصيد (أول مبلغ في الشاشة):", page.evaluate("() => document.querySelector('[data-sim-screen-body=\"paymentSchedules\"] .mds-money')?.textContent?.slice(0, 10)"))

    try:
        pay_once()
    except Exception as e:
        print("A. pay_once 1:", str(e)[:60])
    try:
        pay_once()
    except Exception as e:
        print("A. pay_once 2:", str(e)[:60])
        try:
            page.keyboard.press("Escape")
            page.wait_for_timeout(700)
        except Exception:
            pass
    # الرجوع
    try:
        page.go_back()
    except Exception:
        pass
    page.wait_for_selector('[data-sim-screen-body="finance"]', timeout=10000)
    page.wait_for_timeout(800)
    print("A. رجع للمالية — الرصيد:", hero_total(page))

    # ══ ب. «راجع فلوسك» كاملة بغياب 20 يوماً ══
    page.evaluate("() => window.localStorage.clear()")
    page.evaluate(
        """() => {
          window.localStorage.setItem('micro-sim:v3', JSON.stringify({
            version: 3,
            state: { reviews: { lastDone: null, orders: {}, debts: {}, payments: {}, lastResult: [], simAbsenceDays: 20 } },
          }));
        }"""
    )
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("مالك")').first.tap()
    page.wait_for_selector('.mds-context-bar', timeout=10000)
    page.wait_for_timeout(800)
    tap('[role="tab"]:has-text("المالية")')
    page.wait_for_timeout(900)
    print("B. رصيد البطل قبل المراجعة:", hero_total(page))
    tap('button:has-text("راجع فلوسك")')
    page.wait_for_selector('[data-sim-screen-body="moneyReview"]', timeout=10000)
    page.wait_for_timeout(900)
    steps = page.evaluate("() => [...document.querySelectorAll('[data-review-step]')].map((s) => s.getAttribute('data-review-step'))")
    print("B. الخطوات:", steps)

    def answer(label):
        btns = page.locator(f'.mds-review-card button:has-text("{label}")')
        if btns.count() == 0:
            return False
        b = btns.first
        b.scroll_into_view_if_needed(timeout=5000)
        b.tap(timeout=6000)
        page.wait_for_timeout(700)
        return True

    # الطلبات: «تم التسليم» للأولى (بلا سعر يفتح الصفحة — نعاينها فقط)
    got = answer("تم التسليم")
    print("B. تم التسليم:", got)
    page.screenshot(path=str(OUT / "24-review-order.png"))
    if got and page.locator('.mds-object-sheet, .mds-sheet').count():
        # صفحة الطلب افتُتحت للسعر — أغلقها وأجب «ما زال قائماً»
        page.keyboard.press("Escape")
        page.wait_for_timeout(600)
    for _ in range(8):
        if page.locator('.mds-review-card button:has-text("ما زال قائماً")').count() == 0:
            break
        if not answer("ما زال قائماً"):
            break
    print("B. بعد الطلبات:", page.evaluate("() => [...document.querySelectorAll('[data-review-step]')].map((s) => s.getAttribute('data-review-step') + (s.textContent.includes('تم') ? ':تم' : ':مفتوح'))"))

    # الدفعات: دفعتها كلها (مع تراجع ثم إعادة) ثم لم أدفعها للباقية
    if page.locator('.mds-review-card button:has-text("دفعتها كلها")').count():
        tap('button:has-text("دفعتها كلها")')
        page.wait_for_timeout(900)
        print("B. دفعتها كلها — الرصيد:", hero_total(page), "— توست:", page.evaluate("() => document.querySelector('.mds-toast')?.textContent?.slice(0, 20)"))
        page.screenshot(path=str(OUT / "25-review-paidall.png"))
        u = page.locator('button:has-text("تراجع")').first
        if u.count():
            u.tap()
            page.wait_for_timeout(700)
            print("B. بعد تراجعها — الرصيد:", hero_total(page))
        tap('button:has-text("دفعتها كلها")')
        page.wait_for_timeout(900)
    for _ in range(6):
        if page.locator('.mds-review-card button:has-text("لم أدفعها")').count() == 0:
            break
        if not answer("لم أدفعها"):
            break
        # «لم أدفعها» بلا عملية فلا توست — لا تراجع
    # والدفعة الواحدة سؤالها الفردي: «لن أدفعه هذه المرة»
    for _ in range(6):
        if page.locator('.mds-review-card button:has-text("لن أدفعه هذه المرة")').count() == 0:
            break
        if not answer("لن أدفعه هذه المرة"):
            break
        page.wait_for_timeout(400)

    # الديون: حُصِّل أو سُدِّد (P-14) ثم البقية «ما زال قائماً»
    if page.locator('.mds-review-card button:has-text("حُصِّل أو سُدِّد")').count():
        tap('button:has-text("حُصِّل أو سُدِّد")')
        page.wait_for_timeout(900)
        page.screenshot(path=str(OUT / "26-review-settle.png"))
        tap('button:has-text("تأكيد")')
        page.wait_for_timeout(900)
        print("B. سُدِّد دين — توست:", page.evaluate("() => document.querySelector('.mds-toast')?.textContent?.slice(0, 20)"))
    for _ in range(10):
        if page.locator('.mds-review-card button:has-text("ما زال قائماً")').count() == 0:
            break
        if not answer("ما زال قائماً"):
            break

    # العدّ: ابدأ → ورقة المطابقة → «مطابق» لكل صندوق → «التالي» → الأسئلة → «إنهاء»
    el = page.locator('[data-review-step="count"] button:has-text("ابدأ")').first
    el.scroll_into_view_if_needed(timeout=8000)
    el.tap(timeout=9000)
    page.wait_for_timeout(1500)
    page.screenshot(path=str(OUT / "27-recon.png"))
    # «مطابق» لكل صندوق (راديو داخل الورقة) — بعد استقرار الورقة
    page.wait_for_timeout(600)
    m = page.locator('.mds-sheet .mds-radio-item label:has-text("مطابق"):not(:has-text("غير"))')
    total = m.count()
    for i in range(total):
        try:
            m.nth(i).scroll_into_view_if_needed(timeout=4000)
            m.nth(i).tap(timeout=5000)
            page.wait_for_timeout(600)
        except Exception:
            break
    state = page.evaluate(
        "() => { const s = [...document.querySelectorAll('.mds-sheet')].at(-1); return { checked: [...s.querySelectorAll('.mds-radio-input:checked')].map((b) => b.value), next: [...s.querySelectorAll('button')].find((b) => b.textContent?.includes('التالي'))?.hasAttribute('disabled') }; }"
    )
    print("B. العدّ بعد مطابق:", state)
    page.screenshot(path=str(OUT / "28-recon-matched.png"))
    nxt = page.locator('.mds-sheet button:has-text("التالي")')
    if nxt.count():
        nxt.first.scroll_into_view_if_needed(timeout=4000)
        nxt.first.tap(timeout=6000)
        page.wait_for_timeout(900)
        print("B. العدّ: التالي — الأسئلة:", page.evaluate("() => [...document.querySelectorAll('.mds-sheet')].at(-1)?.innerText?.slice(0, 80)"))
    # أسئلة الفرق: أجب بلا لكل سؤال إن ظهر («لا»/«تخطي») ثم «إنهاء»
    for label in ["لا، تخطَّ", "لا", "تخطي"]:
        for _ in range(4):
            b = page.locator(f'.mds-sheet button:has-text("{label}")')
            if b.count() == 0:
                break
            try:
                b.first.scroll_into_view_if_needed(timeout=3000)
                b.first.tap(timeout=5000)
                page.wait_for_timeout(700)
            except Exception:
                break
    # P-53: نتيجة المطابقة — زر «حسناً» يختم العدّ
    okbtn = page.locator('.mds-sheet button:has-text("حسناً")')
    if okbtn.count():
        okbtn.first.scroll_into_view_if_needed(timeout=4000)
        okbtn.first.tap(timeout=6000)
        page.wait_for_timeout(1000)
        print("B. العدّ: حسناً — اكتملت المطابقة")
    fin = page.locator('.mds-sheet button:has-text("إنهاء")')
    if fin.count():
        fin.first.scroll_into_view_if_needed(timeout=4000)
        fin.first.tap(timeout=6000)
        page.wait_for_timeout(1000)
        print("B. العدّ: إنهاء")
    page.screenshot(path=str(OUT / "28-recon-after.png"))
    done = page.evaluate("() => [...document.querySelectorAll('[data-review-step]')].map((s) => s.getAttribute('data-review-step') + (s.textContent.includes('تم') ? ':تم' : ':مفتوح'))")
    print("B. حالة الخطوات:", done)
    result = page.evaluate("() => document.querySelector('.sim-review-result')?.textContent")
    print("B. نتيجة العدّ:", result)
    page.screenshot(path=str(OUT / "29-review-end.png"))

    # الرجوع والعودة — الأجوبة تبقى (جلسة ثابتة)
    page.go_back()
    page.wait_for_selector('[data-sim-screen-body="finance"]', timeout=10000)
    page.wait_for_timeout(800)
    tap('button:has-text("راجع فلوسك")')
    page.wait_for_selector('[data-sim-screen-body="moneyReview"]', timeout=10000)
    page.wait_for_timeout(900)
    sticky = page.evaluate("() => [...document.querySelectorAll('[data-review-step]')].map((s) => s.getAttribute('data-review-step') + (s.textContent.includes('تم') ? ':تم' : ':مفتوح'))")
    print("B. بعد الرجوع والعودة:", sticky)
    page.screenshot(path=str(OUT / "30-review-sticky.png"))

    browser.close()
print("PART3B DONE")
