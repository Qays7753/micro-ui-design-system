#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الجزء 3 — تشغيل PAYMENTS_REVIEW_READY في بناء محلي وحده (المصدر
المرفوع false دائماً): «مواعيد الدفع» و«راجع فلوسك» من زرّي بطاقة
«رصيدك» حتى النهاية والرجوع — والرصيد و«تراجع» في كل خطوة، وألوان
شاشة المواعيد (قرار 85 عند الثاني)."""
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


def balance_text(page):
    return page.evaluate(
        "() => document.querySelector('[data-sim-screen-body=\"finance\"] .mds-hero-surface .mds-money')?.textContent?.trim() ?? document.querySelector('.mds-hero-surface .mds-money')?.textContent?.trim()"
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

    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("مالك")').first.tap()
    page.wait_for_selector('.mds-context-bar', timeout=10000)
    page.wait_for_timeout(700)

    # بطاقة «رصيدك» — الزران ظاهران معاً (المفتاح محلي)
    tap('[role="tab"]:has-text("المالية")')
    page.wait_for_timeout(900)
    print("HERO VALUE:", balance_text(page))
    page.screenshot(path=str(OUT / "01-hero-buttons.png"))
    print("زر مواعيد الدفع:", page.locator('button:has-text("مواعيد الدفع")').count())
    print("زر راجع فلوسك:", page.locator('button:has-text("راجع فلوسك")').count())

    # ── «مواعيد الدفع» حتى النهاية ──
    tap('button:has-text("مواعيد الدفع")')
    page.wait_for_selector('[data-sim-screen-body="paymentSchedules"]', timeout=10000)
    page.wait_for_timeout(900)
    page.screenshot(path=str(OUT / "02-payment-schedules.png"))
    colors = page.evaluate(
        """() => {
          const rows = [...document.querySelectorAll('[data-sim-screen-body="paymentSchedules"] .mds-money')].slice(0, 6);
          return rows.map((m) => ({ cls: m.className.match(/mds-money--(in|out|transfer|below)/)?.[1] ?? 'plain', color: getComputedStyle(m).color, t: (m.textContent ?? '').slice(0, 10) }));
        }"""
    )
    print("ألوان شاشة المواعيد:", colors)
    circles = page.evaluate(
        "() => [...document.querySelectorAll('[data-sim-screen-body=\"paymentSchedules\"] svg.mds-icon')].slice(0, 3).map((s) => getComputedStyle(s).color)"
    )
    print("دوائر المواعيد:", circles)
    # «دفعتها كلها» من ورقة LapsedAskSheet إن وجدت، وإلا «دفعت» الفردي
    has_lapsed = page.locator('button:has-text("دفعتها كلها")').count()
    print("أزرار دفعتها كلها:", has_lapsed)
    if has_lapsed:
        page.evaluate(
            "() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.trim() === 'دفعتها كلها'); b?.scrollIntoView({ block: 'center' }); }"
        )
        page.wait_for_timeout(400)
        tap('button:has-text("دفعتها كلها")')
        page.wait_for_timeout(900)
        page.screenshot(path=str(OUT / "03-paidall-toast.png"))
        toast = page.evaluate("() => document.querySelector('.mds-toast')?.textContent?.slice(0, 40)")
        print("بعد دفعتها كلها — توست:", toast)
        # تراجع
        undo = page.locator('button:has-text("تراجع")').first
        if undo.count():
            undo.tap()
            page.wait_for_timeout(700)
            print("بعد تراجع — توست:", page.evaluate("() => document.querySelector('.mds-toast')?.textContent?.slice(0, 30)"))
    # «دفعت» الفردي: يفتح النموذج المعبأ
    page.screenshot(path=str(OUT / "04-schedules-after.png"))

    # ── «راجع فلوسك» حتى النهاية والرجوع ──
    page.go_back()
    page.wait_for_selector('[data-sim-screen-body="finance"]', timeout=10000)
    page.wait_for_timeout(800)
    print("رجع للمالية — HEROS:", balance_text(page))
    tap('button:has-text("راجع فلوسك")')
    page.wait_for_selector('[data-sim-screen-body="moneyReview"]', timeout=10000)
    page.wait_for_timeout(900)
    page.screenshot(path=str(OUT / "05-review-top.png"))
    steps = page.evaluate("() => [...document.querySelectorAll('[data-review-step]')].map((s) => s.getAttribute('data-review-step'))")
    print("الخطوات:", steps)

    # خطوة الطلبات: أجب أول بطاقة «تم التسليم» (أو المفتوح منها)
    def answer_first(label):
        btns = page.locator(f'.mds-review-card button:has-text("{label}")')
        if btns.count():
            b = btns.first
            b.scroll_into_view_if_needed(timeout=5000)
            b.tap(timeout=6000)
            page.wait_for_timeout(800)
            return True
        return False

    # الطلبات حتى تكتمل (بلا سعر يفتح صفحة الطلب — نجاوب ما يمكن)
    answered_delivered = answer_first("تم التسليم")
    print("تم التسليم:", answered_delivered)
    if answered_delivered:
        page.screenshot(path=str(OUT / "06-review-order-answered.png"))
        # تراجع في المراجعة
        undo = page.locator('button:has-text("تراجع")').first
        if undo.count():
            undo.tap()
            page.wait_for_timeout(600)
            print("تراجع الطلب — عادت البطاقة بلا جواب")
    # أجب «ما زال قائماً» لكل بطاقات الطلبات المفتوحة
    for _ in range(8):
        if page.locator('.mds-review-card button:has-text("ما زال قائماً")').count() == 0:
            break
        if not answer_first("ما زال قائماً"):
            break
    print("طلبات انتهت:", page.evaluate("() => document.querySelectorAll('.mds-review-card button').length"), "أزرار متبقية")

    # الدفعات: دفعتها كلها ثم تراجع ثم «لم أدفعها»
    if page.locator('.mds-review-card button:has-text("دفعتها كلها")').count():
        tap('button:has-text("دفعتها كلها")')
        page.wait_for_timeout(800)
        print("دفعتها كلها في المراجعة — توست:", page.evaluate("() => document.querySelector('.mds-toast')?.textContent?.slice(0, 30)"))
        undo = page.locator('button:has-text("تراجع")').first
        if undo.count():
            undo.tap()
            page.wait_for_timeout(600)
        # أجب الآن «لم أدفعها»
        if page.locator('.mds-review-card button:has-text("لم أدفعها")').count():
            answer_first("لم أدفعها")
            page.wait_for_timeout(500)

    # الديون: حُصِّل أو سُدِّد (بثلاثة صناديق يفتح P-14)
    if page.locator('.mds-review-card button:has-text("حُصِّل أو سُدِّد")').count():
        tap('button:has-text("حُصِّل أو سُدِّد")')
        page.wait_for_timeout(800)
        page.screenshot(path=str(OUT / "07-review-settle-sheet.png"))
        tap('button:has-text("تأكيد")')
        page.wait_for_timeout(800)
        print("سُدِّد دين — توست:", page.evaluate("() => document.querySelector('.mds-toast')?.textContent?.slice(0, 30)"))
    # بقية الديون: «ما زال قائماً»
    for _ in range(10):
        if page.locator('.mds-review-card button:has-text("ما زال قائماً")').count() == 0:
            break
        if not answer_first("ما زال قائماً"):
            break

    # العدّ: ابدأ → ورقة المطابقة → مطابقة كل صندوق
    tap('button:has-text("ابدأ")')
    page.wait_for_timeout(900)
    page.screenshot(path=str(OUT / "08-recon-sheet.png"))
    # املأ المطابقة: لكل صندوق حقل — اكتب الرصيد الصحيح من الحالة
    filled = page.evaluate(
        """() => {
          const inputs = [...document.querySelectorAll('.mds-sheet input')];
          return inputs.map((i) => i.getAttribute('aria-label') ?? i.placeholder ?? 'input');
        }"""
    )
    print("حقول المطابقة:", filled)
    # نطابق بالأرصدة الحقيقية (من الحالة) — اكتب قيمة كل صندوق
    ok = page.evaluate(
        """() => {
          // أرصدة البذرة: كاش 271.250 وحساب 327.250 ومحفظة −3 (الفلس بالألف)
          const balances = { 'درج الكاش': '271.250', 'الحساب': '327.250', 'المحفظة': '-3' };
          const rows = [...document.querySelectorAll('.mds-sheet .mds-object-row, .mds-sheet .mds-key-value, .mds-sheet [data-ds-check]')];
          let filled = 0;
          for (const r of rows) {
            const name = Object.keys(balances).find((n) => r.textContent?.includes(n));
            const input = r.querySelector('input');
            if (name && input) {
              input.value = balances[name];
              input.dispatchEvent(new Event('input', { bubbles: true }));
              filled++;
            }
          }
          return filled;
        }"""
    )
    print("حُقّلت:", ok)
    page.wait_for_timeout(500)
    page.screenshot(path=str(OUT / "09-recon-filled.png"))
    # زر المطابقة/التأكيد في الورقة
    for label in ["مطابقة", "احفظ", "تأكيد", "تم"]:
        b = page.locator(f'.mds-sheet button:has-text("{label}")')
        if b.count():
            b.first.scroll_into_view_if_needed(timeout=4000)
            b.first.tap(timeout=6000)
            page.wait_for_timeout(800)
            print("زر:", label)
            break
    page.screenshot(path=str(OUT / "10-recon-after.png"))

    # النهاية: كل الخطوات «تم»؟
    done = page.evaluate(
        "() => [...document.querySelectorAll('[data-review-step]')].map((s) => s.getAttribute('data-review-step') + ':' + (s.textContent?.includes('تم') ? 'done' : 'open'))"
    )
    print("حالة الخطوات:", done)
    page.screenshot(path=str(OUT / "11-review-end.png"))

    # الرجوع والعودة: الأجوبة تبقى (جلسة ثابتة)
    page.go_back()
    page.wait_for_selector('[data-sim-screen-body="finance"]', timeout=10000)
    page.wait_for_timeout(800)
    print("رجع للمالية — الرصيد:", balance_text(page))
    tap('button:has-text("راجع فلوسك")')
    page.wait_for_selector('[data-sim-screen-body="moneyReview"]', timeout=10000)
    page.wait_for_timeout(800)
    sticky = page.evaluate(
        "() => [...document.querySelectorAll('[data-review-step]')].map((s) => s.getAttribute('data-review-step') + ':' + (s.textContent?.includes('تم') ? 'done' : 'open'))"
    )
    print("بعد الرجوع والعودة:", sticky)
    page.screenshot(path=str(OUT / "12-review-sticky.png"))

    browser.close()
print("PART3 DONE")
