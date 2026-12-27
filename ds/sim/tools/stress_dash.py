#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""stress_dash — البند 3 من عيوب «أرقام مشروعك» (أمر المنسق 27/12):
«جرّب كل خلية وبطاقة بمبلغ من سبع خانات (1,472,000.000): لا قصّ ولا
تداخل» — على 320 و360، خلف DASHBOARD_NEXT_READY مفتوحاً محلياً.

الحركة: دخول المالك من شاشة الأدوار (بلا كبت — البند 228)، فمسار
المستخدم الحقيقي: المال ← الحركات ← «عملية جديدة» ← «مصروف» بمبلغ
1472000 ديناراً في صندوق «درج الكاش»، ثم «المؤشرات» من «مبيعات
اليوم». فأكبر مبلغ في البيانات يصير 1,472,000.000 د (صف «خرج» في
البطاقة العليا)، ورقم «مصروف يومي» في المربع يصير بست/سبع خانات.

الفحص على كل بطاقة ظاهرة:
  1. القصّ: كل عنصر نصي في البطاقة داخل حدود بطاقته (البطاقات
     المقصوصة overflow:hidden تقطع ما يجاوزها).
  2. التداخل: نص فوق عمود ملون في خلايا المربع (العمود «يقف قبل
     النص»)، والرقم داخل حدود خليته، ورقم المربع داخل مربعه.
  3. الهالة: لا عنصر mds-chart-quad-halo في DOM (عيب المالك الأول).
Usage: uv run python stress_dash.py [--dist PATH] [--widths 360,320]
"""
import argparse
import os
import sys
import time

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
PORT = 5097
sim_server.serve(DIST, PORT)
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"

FINISH = (
    "() => document.querySelectorAll('.sim-screen-layer')"
    ".forEach((l) => l.getAnimations({subtree:true}).forEach((a) => {"
    " try { if (a.effect && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); }"
    " catch (e) {} }))"
)

RESULTS = []
OK_ALL = True


def check(name, ok, detail=""):
    global OK_ALL
    RESULTS.append({"الفحص": name, "النتيجة": bool(ok), "التفصيل": detail})
    OK_ALL = OK_ALL and bool(ok)
    print(f"  [{'OK ' if ok else 'FAIL'}] {name}" + (f" — {detail}" if detail else ""))


def settle(page, ms=650):
    time.sleep(ms / 1000)
    page.evaluate(FINISH)


def tap(page, role=None, name=None, selector=None, index=0, exact=False):
    loc = page.get_by_role(role, name=name, exact=exact) if role else page.locator(selector)
    loc.nth(index).wait_for(state="visible", timeout=9000)
    loc.nth(index).scroll_into_view_if_needed()
    settle(page, 150)
    box = loc.nth(index).bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)


def inject_big_expense(page):
    """مسار المستخدم الحقيقي: درج «مشروعي الآن» ← «مصروف» بسبع خانات."""
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
    tap(page, role="button", name="Zman Greens")
    settle(page, 900)
    # درج العمليات السريعة في «مشروعي الآن»: «مصروف» يفتح النموذج مباشرة.
    tap(page, role="button", name="مصروف أو شراء")
    page.wait_for_selector('.mds-sheet-panel:has-text("مصروف أو شراء")', timeout=9000)
    settle(page, 500)
    inp = page.locator(".mds-amount-field-input").first
    inp.wait_for(state="visible", timeout=9000)
    inp.fill("1472000")
    settle(page, 300)
    tap(page, role="radio", name="مواد وتغليف")
    settle(page, 300)
    tap(page, role="button", name="درج الكاش")
    settle(page, 300)
    tap(page, role="button", name="حفظ", exact=True)
    settle(page, 1800)
    # نحن في «مشروعي الآن» أصلاً — زر «المؤشرات» من «مبيعات اليوم»
    # (srLabel «أرقام مشروعك»).
    tap(page, role="button", name="أرقام مشروعك")
    page.wait_for_selector(".sim-dash-hero", timeout=12000)
    settle(page, 900)


SCAN_JS = """() => {
  const hero = document.querySelector('.sim-dash-hero');
  const cards = [...document.querySelectorAll('.sim-dash .sim-dash-card')];
  const quadSections = [...document.querySelectorAll('.sim-dash .mds-chart-quad')];
  const out = { cuts: [], overlaps: [], halo: document.querySelectorAll('.mds-chart-quad-halo').length };

  const textOf = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 0);
  const decor = (el) => el.closest('svg, [aria-hidden="true"], .mds-chart-quad-bar, .sim-dash-hero-chart, .sim-dash-hero-now');

  // 1. القص: كل نص داخل حدود بطاقته
  const boxes = [hero, ...cards].filter(Boolean);
  for (const box of boxes) {
    const br = box.getBoundingClientRect();
    for (const el of box.querySelectorAll('*')) {
      if (!textOf(el) || decor(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.left < br.left - 1 || r.right > br.right + 1) {
        out.cuts.push({ card: box.className.slice(0, 40), el: el.className || el.tagName,
          text: el.textContent.trim().slice(0, 24), left: Math.round(r.left), right: Math.round(r.right),
          cardL: Math.round(br.left), cardR: Math.round(br.right) });
      }
    }
  }

  // 2. تداخل النص مع العمود في خلايا المربع + حدود الخلية + حدود رقم المربع
  for (const sec of quadSections) {
    for (const cell of sec.querySelectorAll('.mds-chart-quad-cell')) {
      const cr = cell.getBoundingClientRect();
      const bar = cell.querySelector('.mds-chart-quad-bar');
      const barR = bar ? bar.getBoundingClientRect() : null;
      const brWidth = barR ? barR.width : 0;
      for (const t of cell.querySelectorAll('.mds-chart-quad-name, .mds-chart-quad-number')) {
        const r = t.getBoundingClientRect();
        if (r.left < cr.left - 1 || r.right > cr.right + 1) {
          out.cuts.push({ card: 'quad-cell', el: t.className, text: t.textContent.trim().slice(0, 24),
            left: Math.round(r.left), right: Math.round(r.right), cardL: Math.round(cr.left), cardR: Math.round(cr.right) });
        }
        if (barR && brWidth > 0 && r.left < barR.right - 0.5 && r.right > barR.left + 0.5
            && getComputedStyle(bar).backgroundColor !== 'rgba(0, 0, 0, 0)') {
          out.overlaps.push({ card: 'quad-cell-bar', text: t.textContent.trim().slice(0, 24),
            textL: Math.round(r.left), barR: Math.round(barR.right) });
        }
      }
    }
    const center = sec.querySelector('.mds-chart-quad-center');
    const num = center && center.querySelector('.mds-chart-quad-center-number');
    if (center && num) {
      const cr = center.getBoundingClientRect();
      const nr = num.getBoundingClientRect();
      if (nr.left < cr.left - 1 || nr.right > cr.right + 1) {
        out.cuts.push({ card: 'quad-center', text: num.textContent.trim().slice(0, 24),
          left: Math.round(nr.left), right: Math.round(nr.right), cardL: Math.round(cr.left), cardR: Math.round(cr.right) });
      }
    }
  }

  // البطاقة العليا: الصفان (دخل/خرج) داخل حدودها + الشارة غير مقصوصة
  if (hero) {
    const hr = hero.getBoundingClientRect();
    for (const row of hero.querySelectorAll('.sim-dash-hero-value-row')) {
      for (const k of row.querySelectorAll('.sim-dash-hero-value, .sim-dash-delta')) {
        const r = k.getBoundingClientRect();
        if (r.left < hr.left - 1 || r.right > hr.right + 1) {
          out.cuts.push({ card: 'hero-row', text: k.textContent.trim().slice(0, 24),
            left: Math.round(r.left), right: Math.round(r.right), cardL: Math.round(hr.left), cardR: Math.round(hr.right) });
        }
      }
    }
    const big = hero.querySelector('.sim-dash-hero-big');
    if (big) {
      const r = big.getBoundingClientRect();
      if (r.left < hr.left - 1 || r.right > hr.right + 1) {
        out.cuts.push({ card: 'hero-big', text: big.textContent.trim().slice(0, 30),
          left: Math.round(r.left), right: Math.round(r.right), cardL: Math.round(hr.left), cardR: Math.round(hr.right) });
      }
      if (big.scrollWidth > big.clientWidth + 1) {
        out.cuts.push({ card: 'hero-big-scroll', text: big.textContent.trim().slice(0, 30),
          scroll: big.scrollWidth, client: big.clientWidth });
      }
    }
  }
  return out;
}"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist", default=DIST)
    ap.add_argument("--widths", default="360,320")
    args = ap.parse_args()
    if args.dist != DIST:
        sim_server.serve(args.dist, PORT)
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for width in [int(w) for w in args.widths.split(",")]:
            ctx = browser.new_context(viewport={"width": width, "height": 780}, has_touch=True, is_mobile=True)
            page = ctx.new_page()
            print(f"\n=== العرض {width} — مصروف 1,472,000 د ===")
            inject_big_expense(page)
            scan = page.evaluate(SCAN_JS)
            # أكبر مبلغ في البيانات ظاهر في صف «خرج»
            out_text = page.locator('[data-sim-hero-row="out"]').inner_text()
            # المصروف المسجل يضاف إلى مصاريف البذرة (460): أكبر مبلغ في
            # البيانات يظهر بصيغة السبع خانات (‎1,472,460.000 د).
            import re as _re
            seven = _re.search(r"\d,\d{3},\d{3}\.000", out_text)
            check(f"W{width}: أكبر مبلغ في البيانات في صف «خرج» بصيغة سبع خانات", bool(seven), out_text.strip().replace("\n", " · "))
            check(f"W{width}: لا هالة (لا عنصر halo في DOM)", scan["halo"] == 0, f"halo={scan['halo']}")
            check(f"W{width}: لا قصّ في أي بطاقة", not scan["cuts"],
                  "; ".join(f"{c['card']}:{c['text']}" for c in scan["cuts"][:4]))
            check(f"W{width}: لا تداخل نص مع عمود ملون", not scan["overlaps"],
                  "; ".join(f"{o['text']}" for o in scan["overlaps"][:4]))
            ctx.close()
        browser.close()
    print("\n" + ("PASS كله" if OK_ALL else "FAIL موجود"))
    sys.exit(0 if OK_ALL else 1)


if __name__ == "__main__":
    main()
