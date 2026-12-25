#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""money85-j1a-shots.py — ف3 لشاشاتي (الجزء 2 من القرار 85): لقطة واحدة
لكل شاشة على chromium ‏360×780 بخط 100%، مع قياس ف6 («ينقصك» حمراء بلا
«−») وف20 (سطر الدفعات المقدمة «منها 275.750 د» ظاهر تحت جملة صافي
القيمة).

الناتج: logs/money85-j1a/*.png + logs/money85-j1a/report.json
"""
import json
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

SIM_DIST = (REPO / "ds/sim/dist").resolve()
OUT = REPO / "logs" / "money85-j1a"

CHECKS_JS = """() => {
  const out = {};
  const text = document.body.textContent ?? '';
  // ف20: السطر تحت الجملة
  out.prepayLine = text.includes('دفعها زبائن لطلبات لم تُسلَّم');
  // ف6: «ينقصك» حمراء بلا «−» قبلها
  const spans = [...document.querySelectorAll('.mds-money--loss')];
  out.lossRedCount = spans.length;
  out.lossHasMinus = spans.some((s) => (s.textContent ?? '').includes('−'));
  const insight = [...document.querySelectorAll('.mds-insight-card')].find((c) => (c.textContent ?? '').includes('ينقصك'));
  out.yinqusText = insight ? (insight.textContent ?? '').slice(0, 140) : null;
  // البطاقة الغامقة: «خسارتك» مكان التسمية والرقم أبيض بلا «−»
  const hero = document.querySelector('.mds-hero-surface');
  out.heroLabel = hero ? (hero.querySelector('.mds-hero-label')?.textContent ?? null) : null;
  const heroMoney = hero ? hero.querySelector('.mds-money') : null;
  out.heroMoneyText = heroMoney ? heroMoney.textContent : null;
  out.heroMoneyColor = heroMoney ? getComputedStyle(heroMoney).color : null;
  return out;
}"""

PERIOD_JS = """() => {
  const text = document.body.textContent ?? '';
  return {
    incomeTotal: (document.querySelector('[data-sim-screen-body="incomeList"] .mds-statement')?.textContent ?? '').slice(0, 220),
    hasGreen: Boolean(document.querySelector('[data-sim-screen-body="incomeList"] .mds-money--in')),
    hasPetrol: Boolean(document.querySelector('[data-sim-screen-body="incomeList"] .mds-money--out')),
    khusrat: text.includes('خسارتك'),
  };
}"""


def main():
    tmp = Path(tempfile.mkdtemp(prefix="j1a-serve-"))
    shutil.copytree(SIM_DIST, tmp / "micro-ui-design-system")
    server = LocalServer(tmp)
    base = server.start() + "/micro-ui-design-system/"
    OUT.mkdir(parents=True, exist_ok=True)
    report = {}
    try:
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=2, has_touch=True, is_mobile=True)
            page.goto(base, wait_until="networkidle", timeout=30000)
            # عامل الخدمة يقدّم نسخة قديمة بعد التدوير — إلغاء تسجيله أولاً
            page.evaluate("async () => { try { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map((r) => r.unregister())); } catch {} }")
            page.evaluate("() => window.localStorage.clear()")
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
            page.wait_for_selector(".mds-tab-bar button", timeout=15000)

            def shot(name, sel=None, js=None):
                page.wait_for_timeout(600)
                page.screenshot(path=str(OUT / f"{name}.png"), clip={"x": 0, "y": 0, "width": 360, "height": 780})
                if js:
                    report[name] = page.evaluate(js)
                print("shot", name)

            # 1. اليوم — المستحقات المتأخرة بدائرتها الخضراء (أول تبويب)
            page.locator('.mds-tab-bar button').nth(0).tap()
            shot("01-today-overdue", None, """() => ({
              greenRows: document.querySelectorAll('.mds-balance-row--in').length,
              overdueText: (document.querySelector('[data-section-kind="needs-you"]')?.textContent ?? '').slice(0, 120),
            })""")
            # 2. لوحة المؤشرات — زرا البطل يظهران بعد وصول الشاشة واللوحة
            page.wait_for_timeout(1500)
            page.evaluate("() => { const b = [...document.querySelectorAll('button')].find((x) => (x.textContent ?? '').includes('المؤشرات')); b && b.scrollIntoView({ block: 'center' }); }")
            page.wait_for_timeout(600)
            page.locator('button:has-text("المؤشرات"), [role="button"]:has-text("المؤشرات")').first.tap(timeout=15000)
            page.wait_for_selector(".mds-hero-surface", timeout=15000)
            shot("02-indicators-hero", None, CHECKS_JS)
            # 3. قائمة الدخل — من زر القسم في اللوحة (onPress حقيقي)
            page.locator('button:has-text("قائمة الدخل"), [role="button"]:has-text("قائمة الدخل")').first.tap()
            page.wait_for_selector('[data-sim-screen-body="incomeList"]', timeout=8000)
            shot("03-income-list", None, PERIOD_JS)
            # 4. المركز المالي — من بطاقة صافي القيمة (onNavigate)
            page.locator('.mds-context-bar [role="button"], .mds-context-bar button').first.tap()
            page.wait_for_selector(".mds-hero-surface", timeout=8000)
            page.locator('.mds-insight-card:has-text("صافي قيمة المشروع")').first.tap()
            page.wait_for_selector('[data-sim-screen-body="financialPosition"]', timeout=8000)
            shot("04-financial-position", None, """() => ({
              petrolCount: document.querySelectorAll('[data-sim-screen-body="financialPosition"] .mds-money--out').length,
              greenCount: document.querySelectorAll('[data-sim-screen-body="financialPosition"] .mds-money--in').length,
            })""")
            # 5. مصادر صافي القيمة — صف forward
            page.locator('button:has-text("مصادر صافي القيمة"), [role="button"]:has-text("مصادر صافي القيمة")').first.tap()
            page.wait_for_selector('[data-sim-screen-body="netWorthSources"]', timeout=8000)
            shot("05-net-worth-sources")
            # 6-7. أدواتي — رجوعان (المصادر→المركز→اللوحة) ثم «اليوم»
            for _ in range(2):
                page.locator('.mds-context-bar [role="button"], .mds-context-bar button').first.tap(timeout=6000)
                page.wait_for_timeout(400)
            page.locator('.mds-tab-bar button:has-text("اليوم")').first.tap(timeout=8000)
            page.wait_for_timeout(500)
            page.locator('button:has-text("أدواتي"), [role="button"]:has-text("أدواتي")').first.tap(timeout=8000)
            page.wait_for_timeout(600)
            page.locator('button:has-text("التكلفة والسعر"), [role="button"]:has-text("التكلفة والسعر")').first.tap(timeout=8000)
            page.wait_for_timeout(900)
            shot("06-pricing-tool")
            page.locator('.mds-context-bar [role="button"], .mds-context-bar button').first.tap(timeout=6000)
            page.wait_for_timeout(500)
            page.locator('button:has-text("كم أحتاج أن أبيع؟"), [role="button"]:has-text("كم أحتاج أن أبيع؟")').first.tap(timeout=8000)
            page.wait_for_timeout(900)
            shot("07-quantity-tool", None, """() => ({
              periodIsObjectRow: Boolean(document.querySelector('.mds-object-row[data-sim-period-field]')),
              rawPeriodGone: !document.querySelector('.sim-tool__period'),
            })""")
            page.close()
    finally:
        server.stop()
    (OUT / "report.json").write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=1)[:1500])


if __name__ == "__main__":
    main()
