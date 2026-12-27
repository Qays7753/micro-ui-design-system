#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a1-probe-dashboard.py — جولة قياس لوحة المؤشرات على 360×780 محركين:
§3.1 الفترة فوق البطل، وجملة النسبة واختفاؤها مع إخفاء المبالغ (البند 14)،
وChartStacked في «أين يذهب مالك» (قرار §2) مع سطر «من أصل» فوقه،
والترتيب 3.3، والصفحات الثلاث، وصف «المالية» (4.5)، وزرا البطاقة (2.1)."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
import importlib.util  # noqa: E402
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import browser_session, LocalServer  # noqa: E402

TAG = sys.argv[1] if len(sys.argv) > 1 else "run"

READ_JS = """() => {
  const r = (sel) => { const e = document.querySelector(sel); return e ? e.getBoundingClientRect() : null; };
  const txt = (sel) => { const e = document.querySelector(sel); return e ? e.textContent.trim() : null; };
  const seg = r('[data-ds-check="segmented-control"]');
  const hero = r('[data-ds-check="hero-surface"]');
  const heroDir = txt('.mds-hero-diff');
  const stacked = r('[data-ds-check="chart-stacked"]');
  const ranked = r('[data-ds-check="chart-ranked"]');
  const bars = r('[data-ds-check="chart-bars"]');
  const out = {
    segTop: seg ? Math.round(seg.top) : null,
    heroTop: hero ? Math.round(hero.top) : null,
    heroLabel: txt('.mds-hero-label'),
    heroValue: txt('.mds-hero-value'),
    heroDirection: heroDir,
    periodAboveHero: seg && hero ? seg.bottom <= hero.top + 1 : null,
    stacked: {
      found: Boolean(stacked),
      top: stacked ? Math.round(stacked.top) : null,
      parts: [...document.querySelectorAll('.mds-chart-stacked-row')].map((p) => p.textContent.trim().slice(0, 44)),
      swatches: document.querySelectorAll('.mds-chart-stacked-swatch').length,
    },
    aboveStacked: txt('.sim-expenses-surface .sim-expenses-total'),
    rankedRows: [...document.querySelectorAll('.mds-chart-ranked-item')].map((b) => b.textContent.trim().slice(0, 44)),
    barsTop: bars ? Math.round(bars.top) : null,
    sections: [...document.querySelectorAll('.mds-section-title')].map((s) => s.textContent.trim()),
    insightCards: [...document.querySelectorAll('[data-ds-check="insight-card"]')].map((c) => c.textContent.trim().slice(0, 60)),
    withdrawalsRow: [...document.querySelectorAll('.mds-object-row')].map((o) => o.textContent.trim()).find((t) => t.includes('سحوبات')),
    sectionActions: [...document.querySelectorAll('.mds-section-header button, .mds-section-header a')].map((b) => b.textContent.trim()).filter(Boolean),
  };
  return out;
}"""

READ_PAGES_JS = """() => {
  const rows = [...document.querySelectorAll('.mds-statement-row')].map((r) => ({
    cls: r.className.replace('mds-statement-row', '').trim(),
    text: r.textContent.trim().slice(0, 44),
    borderTop: getComputedStyle(r).borderTopWidth !== '0px',
  }));
  const titles = [...document.querySelectorAll('.mds-statement-title')].map((t) => t.textContent.trim());
  const cap = document.querySelector('.sim-position-caption');
  return { titles, rows, caption: cap ? cap.textContent.trim() : null };
}"""

FINANCE_JS = """() => {
  const rows = [...document.querySelectorAll('[data-sim-screen-body="finance"] .mds-object-row')];
  const rowEl = rows.find((r) => r.textContent.includes('لوحة المؤشرات'));
  const weekEl = [...document.querySelectorAll('[data-sim-screen-body="finance"] [aria-label]')]
    .find((e) => (e.getAttribute('aria-label') || '').includes('دخل هذا الأسبوع'));
  const needsYouEl = [...document.querySelectorAll('[data-sim-screen-body="finance"] .mds-section-title')]
    .find((s) => s.textContent.includes('يحتاجك'));
  const out = {
    financeRow: rowEl ? rowEl.textContent.trim() : null,
    weekChartBottom: weekEl ? Math.round(weekEl.getBoundingClientRect().bottom) : null,
    rowTop: rowEl ? Math.round(rowEl.getBoundingClientRect().top) : null,
    needsYouTop: needsYouEl ? Math.round(needsYouEl.getBoundingClientRect().top) : null,
    rowBeforeNeedsYou: rowEl && needsYouEl ? rowEl.getBoundingClientRect().bottom <= needsYouEl.getBoundingClientRect().top + 1 : null,
    gapAfterWeekChart: weekEl && rowEl ? Math.round(rowEl.getBoundingClientRect().top - weekEl.getBoundingClientRect().bottom) : null,
  };
  return out;
}"""

CARDS_JS = """() => {
  const btns = [...document.querySelectorAll('[data-sim-screen-body="today"] button')]
    .map((b) => ({ label: b.getAttribute('aria-label') || b.textContent.trim() }))
    .filter((b) => b.label.includes('المؤشرات') || b.label.includes('أدواتي'));
  return btns;
}"""


def run_page(page, font, engine, out):
    key = f"{engine}/f{font}"
    page.goto(URL, wait_until="load", timeout=30000)
    dsc.enter_role(page, "owner", font)
    # زرا البطاقة (2.1)
    out[f"{key}:cards"] = page.evaluate(CARDS_JS)
    # دخول اللوحة من زر البطاقة — مسار الجزء 4 الأول
    dsc.tap(page, '[aria-label="لوحة المؤشرات"]', "زر المؤشرات")
    if not dsc.wait_screen(page, "indicators"):
        out[f"{key}:dashboard"] = "SCREEN indicators NOT REACHED"
        return
    m = page.evaluate(READ_JS)
    # جملة النسبة ثم إخفاء المبالغ (البند 14): العين على البطل
    ratioBefore = m["heroDirection"]
    page.evaluate("""() => { const e = document.querySelector('[data-ds-check="hero-surface"] button');
      if (e) e.click(); }""")
    page.wait_for_timeout(700)
    m2 = page.evaluate(READ_JS)
    m["hiddenDirection"] = m2["heroDirection"]
    m["hiddenValue"] = m2["heroValue"]
    m["ratioHidesWithAmounts"] = bool(ratioBefore and not m2["heroDirection"])
    out[f"{key}:dashboard"] = m
    # معيار 8: اختيار «سنة» ثم إغلاق وفتح — يبقى «سنة»
    page.reload(wait_until="load")
    dsc.enter_role(page, "owner", font)
    dsc.tap(page, '[aria-label="لوحة المؤشرات"]', "زر المؤشرات")
    dsc.wait_screen(page, "indicators")
    dsc.tap(page, '.mds-segmented-segment-label:has-text("سنة")', "فترة سنة")
    page.wait_for_timeout(500)
    page.reload(wait_until="load")
    dsc.enter_role(page, "owner", font)
    dsc.tap(page, '[aria-label="لوحة المؤشرات"]', "زر المؤشرات")
    dsc.wait_screen(page, "indicators")
    out[f"{key}:periodPersist"] = page.evaluate(
        "() => { const s = document.querySelector('.mds-segmented');"
        " if (!s) return null;"
        " const on = s.querySelector('[aria-pressed=\"true\"]');"
        " return on ? on.textContent.trim() : s.textContent.trim(); }")
    # الصفحات الثلاث: من لوحة الشهر (عودة للشهر أولاً)
    dsc.tap(page, '.mds-segmented-segment-label:has-text("شهر")', "عودة شهر")
    page.wait_for_timeout(300)
    dsc.tap(page, 'text=قائمة الدخل', "قائمة الدخل")
    dsc.wait_screen(page, "incomeList")
    out[f"{key}:incomeList"] = page.evaluate(READ_PAGES_JS)
    page.go_back(); page.wait_for_timeout(600)
    dsc.tap(page, 'text=صافي قيمة المشروع', "صافي قيمة المشروع")
    dsc.wait_screen(page, "financialPosition")
    out[f"{key}:financialPosition"] = page.evaluate(READ_PAGES_JS)
    dsc.tap(page, 'text=مصادر صافي القيمة', "مصادر صافي القيمة")
    dsc.wait_screen(page, "netWorthSources")
    out[f"{key}:netWorthSources"] = page.evaluate(READ_PAGES_JS)
    page.go_back(); page.wait_for_timeout(600)
    out[f"{key}:backFromSources"] = dsc.current_screen(page)
    page.go_back(); page.wait_for_timeout(600)
    out[f"{key}:backFromPosition"] = dsc.current_screen(page)
    # الرجوع وقياسات إضافية (9 و13 و17 و18 و21 و22 و29)
    dsc.tap(page, '.mds-segmented-segment-label:has-text("شهر")', "عودة شهر ثانية")
    page.wait_for_timeout(400)
    out[f"{key}:criteria9"] = page.evaluate("""() => {
      const above = (sel) => { const e = document.querySelector(sel); return e ? Math.round(e.getBoundingClientRect().bottom) : null; };
      const hero = above('[data-ds-check="hero-surface"]');
      const firstRanked = document.querySelectorAll('.mds-chart-ranked-item')[0];
      const expTitle = [...document.querySelectorAll('.mds-section-title')].find((s) => s.textContent.includes('أين يذهب مالك'));
      const bars = document.querySelectorAll('.mds-chart-bars-bar');
      const gaps = [];
      for (let i = 1; i < Math.min(bars.length, 6); i++) {
        const a = bars[i-1].getBoundingClientRect(), b = bars[i].getBoundingClientRect();
        gaps.push(Math.round(b.right - a.right));
      }
      const axis = [...document.querySelectorAll('.mds-chart-bars-axis-label, .mds-chart-bars-label')].map((l) => {
        const r = l.getBoundingClientRect();
        const clipped = r.width > 0 && (r.left < -1 || r.right > innerWidth + 1);
        return { text: l.textContent.trim().slice(0, 12), clipped };
      });
      return {
        heroBottom: hero,
        firstRankedBottom: firstRanked ? Math.round(firstRanked.getBoundingClientRect().bottom) : null,
        expensesTitleBottom: expTitle ? Math.round(expTitle.getBoundingClientRect().bottom) : null,
        barGaps: gaps,
        axisLabels: axis.slice(0, 14),
        tabbar: Boolean(document.querySelector('.mds-tab-bar, [data-ds-check="tab-bar"]')),
        actionbar: Boolean(document.querySelector('[data-ds-check="action-bar"]')),
        registerButtons: [...document.querySelectorAll('button')].map((b) => b.textContent.trim()).filter((t) => t.includes('سجّل') && !t.includes('بيعاً')),
        oldToolsName: document.body.textContent.includes('أدوات المشروع'),
        hScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        arrows: Boolean(document.querySelector('.mds-hero-arrow, [class*="arrow"]')),
      };
    }""")
    # صف «المالية» (4.5): من اللوحة رجوع ثم تبويب المالية
    page.go_back(); page.wait_for_timeout(600)
    out[f"{key}:backFromDashboard"] = dsc.current_screen(page)
    dsc.tap(page, '[role="tab"]:has-text("المالية")', "تبويب المالية")
    page.wait_for_timeout(900)
    out[f"{key}:financeRow"] = page.evaluate(FINANCE_JS)
    # مسار الصف: من «المالية» إلى اللوحة ثم الرجوع إلى «المالية»
    dsc.tap(page, 'text=لوحة المؤشرات', "صف لوحة المؤشرات في المالية")
    dsc.wait_screen(page, "indicators")
    page.go_back(); page.wait_for_timeout(700)
    out[f"{key}:financeRowBack"] = dsc.current_screen(page)


def main():
    import tempfile
    serve_root = Path(tempfile.mkdtemp(prefix="a1-dash-sim-"))
    sub = serve_root / "micro-ui-design-system"
    sub.mkdir()
    for item in (ROOT / "ds" / "sim" / "dist").iterdir():
        (sub / item.name).symlink_to(item.resolve())
    server = LocalServer(serve_root)
    global URL
    URL = server.start() + "/micro-ui-design-system/"
    results = {"tag": TAG}
    for engine in ("chromium", "webkit"):
        with browser_session(engine) as session:
            for font in (100, 200):
                page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3,
                                    has_touch=True, is_mobile=True)
                try:
                    run_page(page, font, engine, results)
                except Exception as exc:  # noqa: BLE001
                    results[f"{engine}/f{font}:ERROR"] = f"{type(exc).__name__}: {exc}"[:300]
                finally:
                    page.close()
    server.stop()
    out_path = ROOT / "logs" / f"dashboard-360-{TAG}.json"
    out_path.write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
    print("saved", out_path)
    for k in sorted(results):
        v = results[k]
        s = json.dumps(v, ensure_ascii=False) if not isinstance(v, str) else v
        print(f"[{k}] {s[:340]}")


if __name__ == "__main__":
    main()
