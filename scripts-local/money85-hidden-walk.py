#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الجزء 2 — الإخفاء في مانج كلها (§6/ف17): اضغط زر الإخفاء فعلياً ثم مرّ
على شاشات مانج واحصر ما يُعرف من الشاشة مع المبالغ مخفية: ربح من خسارة،
أو صندوق تحت الصفر، أو داخل من خارج حيث يمنعه §6. المخرج قائمة بنود
لكل شاشة (بلا إصلاح لشاشات غيري — بنود لأصحابها)."""
import json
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

OUT = Path("/tmp/money85-hidden")
OUT.mkdir(exist_ok=True)

CHECK = """() => {
  const scr = document.querySelector('[data-sim-screen-body]') ?? document.body;
  const colored = [...scr.querySelectorAll('.mds-money--in, .mds-money--out, .mds-money--transfer, .mds-money--loss, .mds-money--below')];
  const badges = [...scr.querySelectorAll('.mds-status-badge')].map((b) => b.textContent?.trim());
  const text = scr.innerText;
  const moneyVisible = [...scr.querySelectorAll('.mds-money')].filter((m) => !m.closest('.mds-visually-hidden')).slice(0, 3).map((m) => m.textContent?.trim());
  return {
    screen: scr.getAttribute('data-sim-screen-body'),
    coloredMoney: colored.length,
    coloredSamples: colored.slice(0, 4).map((m) => m.className.match(/mds-money--(in|out|transfer|loss|below)/)?.[1] + ':' + (m.textContent ?? '').slice(0, 14)),
    belowBadges: badges.filter((b) => b === 'تحت الصفر' || b === 'صارت تحت الصفر'),
    lossWords: ['خسارتك', 'ينقصك'].filter((w) => text.includes(w)),
    profitWordsBack: text.includes('صافي ربحك') || text.includes('صافي قيمة المشروع'),
    percentSentence: (text.match(/\\d+\\s*%\\s*(أعلى|أقل) من/g) ?? []).slice(0, 2),
    moneySamples: moneyVisible,
    bullets: moneyVisible.filter((t) => t && t.includes('••••')).length,
  };
}"""

with sync_playwright() as pw:
    browser = pw.chromium.launch(**chromium_launch_options())
    page = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
    page.goto(URL)
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)

    def tap(sel, timeout=8000):
        el = page.locator(sel).first
        el.scroll_into_view_if_needed(timeout=timeout)
        el.tap(timeout=timeout)

    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("مالك")').first.tap()
    page.wait_for_selector('.mds-context-bar', timeout=10000)
    page.wait_for_timeout(700)

    # ── اضغط زر الإخفاء فعلياً: عين البطل في «المالية» ──
    tap('[role="tab"]:has-text("المالية")')
    page.wait_for_timeout(900)
    eye = page.locator('.mds-hero-surface button[aria-label*="إخفاء"], .mds-hero-surface button[aria-label*="المبالغ"]').first
    if eye.count() == 0:
        # البديل الموثق: مفتاح اللوحة الجانبية
        tap('button[aria-label="القائمة"]')
        page.wait_for_timeout(600)
        page.locator('.mds-side-panel .mds-toggle-input').first.click()
        page.wait_for_timeout(400)
        page.keyboard.press("Escape")
        page.wait_for_timeout(600)
    else:
        eye.tap()
        page.wait_for_timeout(700)
    hidden_state = page.evaluate("() => document.querySelector('.mds-hero-surface .mds-money')?.textContent?.trim()")
    print("HIDDEN HERO VALUE:", hidden_state)

    results = {}

    def walk(name):
        page.wait_for_timeout(700)
        r = page.evaluate(CHECK)
        results[name] = r
        print(f"== {name} ==", json.dumps(r, ensure_ascii=False))
        page.screenshot(path=str(OUT / f"{name}.png"))

    # 1. المالية (نحن فيها)
    walk("finance")
    # 2. الحركات
    tap('button:has-text("الكل")')
    page.wait_for_selector('[data-sim-screen-body="movements"]', timeout=10000)
    walk("movements")
    page.go_back()
    try:
        page.wait_for_selector('[data-sim-screen-body="finance"]', timeout=8000)
    except Exception:
        pass
    page.wait_for_timeout(800)
    # 3. مشروعي الآن
    tap('[role="tab"]:has-text("مشروعي الآن")')
    page.wait_for_timeout(800)
    walk("today")
    # 4. لوحة المؤشرات (من بطاقة مبيعات اليوم)
    indBtn = page.locator('button:has-text("المؤشرات")')
    if indBtn.count() > 0:
        tap('button:has-text("المؤشرات")')
        page.wait_for_timeout(1000)
        walk("indicators")
        page.go_back()
        try:
            page.wait_for_selector('[data-sim-screen-body]', timeout=8000)
        except Exception:
            pass
        page.wait_for_timeout(800)
    else:
        print("(زر المؤشرات غير ظاهر على اليوم — فُحص من المالية)")
    # 5. أدواتي
    toolsBtn = page.locator('button:has-text("أدواتي")')
    if toolsBtn.count() > 0:
        tap('button:has-text("أدواتي")')
        page.wait_for_timeout(1000)
        walk("tools")
        page.go_back()
        try:
            page.wait_for_selector('[data-sim-screen-body]', timeout=8000)
        except Exception:
            pass
        page.wait_for_timeout(800)
    # 6. الطلبات
    tap('[role="tab"]:has-text("الطلبات")')
    page.wait_for_timeout(900)
    walk("orders")
    # 7. التوصيل + مبالغ السائقين
    tap('[role="tab"]:has-text("التوصيل")')
    page.wait_for_timeout(900)
    walk("delivery")
    tap('button:has-text("مبالغ لدى السائقين")')
    page.wait_for_selector('[data-sim-screen-body="balances"]', timeout=10000)
    walk("balances")
    page.go_back()
    try:
        page.wait_for_selector('[data-sim-screen-body="delivery"]', timeout=8000)
    except Exception:
        pass
    page.wait_for_timeout(800)
    # 8. السوق (صفحة الزبون — خارج §6 لكن نرى أثر الإخفاء العام)
    tap('[role="tab"]:has-text("السوق")')
    page.wait_for_timeout(900)
    walk("market")

    browser.close()
print("WALK DONE — shots in /tmp/money85-hidden")
