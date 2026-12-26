#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""القرار 85 ج1 — لقطات شاشات الثالث المعدّلة (360×780 بخط 100% chromium):
الحركات (وف16 بالأبيض والأسود)، والمالية، ومبالغ السائقين، وراجع فلوسك
(المفتاح محليًا)، وورقات الحركة/الصندوق/الدين، ونموذج التحويل — وف8 حياً:
مصروف 3 من صندوق فيه 271.250 لا أحمر في أي شاشة."""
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

OUT = Path("/tmp/money85-shots")
OUT.mkdir(exist_ok=True)

with sync_playwright() as pw:
    browser = pw.chromium.launch(**chromium_launch_options())
    page = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
    page.goto(URL)
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)

    def tap(sel, timeout=8000):
        el = page.locator(sel).first
        el.scroll_into_view_if_needed(timeout=timeout)
        el.tap(timeout=timeout)

    def enter_owner():
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("مالك")').first.tap()
        page.wait_for_selector('.mds-context-bar', timeout=10000)
        page.wait_for_timeout(600)

    enter_owner()
    # ── المالية: البلاطات والديون والمحفظة والمسودة (ف3/ف5/ف11/ف9) ──
    tap('[role="tab"]:has-text("المالية")')
    page.wait_for_timeout(900)
    page.screenshot(path=str(OUT / "01-finance-top.png"))
    page.mouse.wheel(0, 1400)
    page.wait_for_timeout(600)
    page.screenshot(path=str(OUT / "02-finance-funds-debts.png"))
    page.mouse.wheel(0, 1400)
    page.wait_for_timeout(600)
    page.screenshot(path=str(OUT / "03-finance-movements.png"))

    # ── ورقة الدين (لك — متأخرة): الألوان و«متأخر» الكهرمانية ──
    tap('#finance-for-you .mds-balance-row:has-text("أبو محمد")')
    page.wait_for_timeout(800)
    page.screenshot(path=str(OUT / "04-debt-sheet-foryou.png"))
    page.keyboard.press("Escape")
    page.wait_for_timeout(600)
    tap('#finance-against-you .mds-balance-row:has-text("مؤسسة الخطيب")')
    page.wait_for_timeout(800)
    page.screenshot(path=str(OUT / "05-debt-sheet-againstyou.png"))
    page.keyboard.press("Escape")
    page.wait_for_timeout(600)

    # ── ورقة الصندوق (المحفظة تحت الصفر): −3.000 وشارة تحت الصفر وح9 ──
    tap('.sim-funds-wallet .mds-object-row:has-text("المحفظة")')
    page.wait_for_timeout(800)
    page.screenshot(path=str(OUT / "06-fund-sheet-wallet.png"))
    page.keyboard.press("Escape")
    page.wait_for_timeout(600)

    # ── ورقة الحركة: الدائرة بدل القلم ──
    tap('.mds-movement-row:has-text("توصيل قماش")')
    page.wait_for_timeout(800)
    page.screenshot(path=str(OUT / "07-movement-sheet.png"))
    page.keyboard.press("Escape")
    page.wait_for_timeout(600)

    # ── نموذج التحويل: زر التبديل arrows-down-up ──
    tap('button[aria-label="تحويل بين الصناديق"]')
    page.wait_for_timeout(800)
    page.screenshot(path=str(OUT / "08-transfer-form.png"))
    page.keyboard.press("Escape")
    page.wait_for_timeout(600)

    # ── الحركات: رأس اليوم دخل/خرج والمسودة وشارة ح9 (ف3/ف13/ف9) ──
    tap('button:has-text("الكل")')
    page.wait_for_selector('[data-sim-screen-body="movements"]', timeout=10000)
    page.wait_for_timeout(900)
    page.screenshot(path=str(OUT / "09-movements-top.png"))
    page.mouse.wheel(0, 2400)
    page.wait_for_timeout(600)
    page.screenshot(path=str(OUT / "10-movements-mid.png"))

    # ── ف16: بالأبيض والأسود يُعرف الداخل والخارج والتحويل في كل صف ──
    page.evaluate("() => { const s = document.createElement('style'); s.id='bw85'; s.textContent = '* { filter: grayscale(1) !important; }'; document.head.appendChild(s); }")
    page.wait_for_timeout(400)
    page.evaluate("() => window.scrollTo(0, 0)")
    page.wait_for_timeout(300)
    page.screenshot(path=str(OUT / "11-movements-bw.png"))
    page.evaluate("() => document.getElementById('bw85')?.remove()")

    # ── ف8 حياً: مصروف 3.000 من درج الكاش (فيه 271.250) — لا أحمر ──
    enter_owner()
    tap('[role="tab"]:has-text("المالية")')
    page.wait_for_timeout(900)
    tap('button[aria-label="مصروف أو شراء"]')
    page.wait_for_timeout(800)
    page.locator('.mds-sheet input').first.fill("3", timeout=8000)
    page.wait_for_timeout(300)
    page.locator('.mds-sheet button:has-text("مواد وتغليف"), .mds-sheet [role="radio"]:has-text("مواد وتغليف")').first.scroll_into_view_if_needed(timeout=8000)
    page.locator('.mds-sheet button:has-text("مواد وتغليف"), .mds-sheet [role="radio"]:has-text("مواد وتغليف")').first.tap(timeout=8000)
    page.wait_for_timeout(400)
    page.locator('.mds-sheet .mds-action-bar button').first.tap(timeout=8000)
    page.wait_for_timeout(1400)
    reds = page.evaluate(
        """() => {
          const scr = document.querySelector('[data-sim-screen-body="finance"]');
          return {
            below: scr ? scr.querySelectorAll('.mds-money--below').length : -1,
            problemBadges: scr ? [...scr.querySelectorAll('.mds-status-badge--problem')].length : -1,
            wallet: (scr?.querySelector('.sim-funds-wallet')?.textContent ?? '').slice(0, 40),
          };
        }"""
    )
    print("F8 RESULT:", reds)
    page.screenshot(path=str(OUT / "12-finance-after-expense3.png"))
    tap('button:has-text("الكل")')
    page.wait_for_selector('[data-sim-screen-body="movements"]', timeout=10000)
    page.wait_for_timeout(900)
    reds2 = page.evaluate(
        """() => {
          const scr = document.querySelector('[data-sim-screen-body="movements"]');
          return {
            below: scr.querySelectorAll('.mds-money--below').length,
            problemBadges: [...scr.querySelectorAll('.mds-status-badge--problem')].length,
          };
        }"""
    )
    print("F8 MOVEMENTS:", reds2)

    # ── مبالغ السائقين (ف3): صفوف لك خضراء ──
    enter_owner()
    tap('[role="tab"]:has-text("التوصيل")')
    page.wait_for_timeout(900)
    tap('button:has-text("مبالغ لدى السائقين")')
    page.wait_for_selector('[data-sim-screen-body="balances"]', timeout=10000)
    page.wait_for_timeout(800)
    page.screenshot(path=str(OUT / "13-balances.png"))
    tap('.mds-balance-row:has-text("عمر الزعبي")')
    page.wait_for_timeout(800)
    page.screenshot(path=str(OUT / "14-balances-driver.png"))

    # ── راجع فلوسك (المفتاح محلي): البطاقات وورقة التسديد ──
    page.evaluate("() => window.localStorage.clear()")
    # غياب 20 يوماً: مفتاح اللوحة نفسه الذي تعيّنه الاختبارات
    page.evaluate(
        """() => {
          const key = Object.keys(window.localStorage).find((k) => k.includes('micro-sim'));
          const state = { version: 2, state: { reviews: { lastDone: null, orders: {}, debts: {}, payments: {}, lastResult: [], simAbsenceDays: 20 } } };
          window.localStorage.setItem('micro-sim:v3', JSON.stringify(state));
          return true;
        }"""
    )
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("مالك")').first.tap()
    page.wait_for_selector('.mds-context-bar', timeout=10000)
    page.wait_for_timeout(800)
    tap('[role="tab"]:has-text("المالية")')
    page.wait_for_timeout(900)
    tap('button:has-text("راجع فلوسك")')
    page.wait_for_selector('[data-sim-screen-body="moneyReview"]', timeout=10000)
    page.wait_for_timeout(1000)
    page.screenshot(path=str(OUT / "15-moneyreview-top.png"))
    page.mouse.wheel(0, 1400)
    page.wait_for_timeout(600)
    page.screenshot(path=str(OUT / "16-moneyreview-debts.png"))
    tap('button:has-text("حُصِّل أو سُدِّد")')
    page.wait_for_timeout(800)
    page.screenshot(path=str(OUT / "17-moneyreview-settle.png"))

    browser.close()
print("DONE — shots in /tmp/money85-shots")
