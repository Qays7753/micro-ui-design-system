#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-75d-orders-head.py — القرار 75(د) + القسم ب: رأس قسم اليوم المدمج.

على المحاكي (ds/sim/dist) 390×844، المحركين، بخط 100% و130%:
- لا سطر منفصل فوق التقويم: مساحة L6 القديمة (data-section-kind=now) لا
  وجود لها، والنقطة واحدة في الشاشة (في الرأس وحده).
- الترتيب: الشريط ثم الأفعال ثم التقويم ثم الرأس — بين الأفعال والتقويم
  12، وبين التقويم والرأس 32 (±0.5).
- العدد مرة واحدة: عقدة العدد واحدة (في الرأس) والتراكوتا الثلاثة
  (النقطة #D97757، وكلمة «اليوم» والعدد #AF4928) داخل الرأس وحده.
- الرأس يتبع اليوم المختار: يوم آخر «الاثنين 30/11 · طلب واحد» بلا نقطة
  ولا تراكوتا ولا علامة L6، والعودة إلى اليوم تعيد «اليوم · طلبان».
- عند طي التقويم إلى أسبوع: الشريط يعلق تحت شريط السياق (top 48) والرأس
  يلتصق تحته تماماً (فرق 0px) ويبقى معلقاً بعد التمرير.
"""
import json
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import LocalServer, browser_session  # noqa: E402

VIEWPORT = {"width": 390, "height": 844}

MEASURE = """
() => {
  const px = (v) => Math.round(v * 10) / 10;
  const r = (el) => el.getBoundingClientRect();
  const head = document.querySelector('.sim-ord-day-head');
  const actions = document.querySelector('.sim-actions-row');
  const switcher = document.querySelector('.mds-period-switcher');
  const grid = document.querySelector('.mds-month-grid');
  const strip = document.querySelector('.sim-month-strip');
  if (!head || !actions || !switcher || !grid || !strip) return { error: 'missing nodes' };
  const out = {};
  out.gapActionsToCal = px(r(switcher).top - r(actions).bottom);
  out.gapCalToHead = px(r(head).top - r(grid).bottom);
  out.head = {
    marker: head.getAttribute('data-ds-signal-line'),
    text: (head.textContent ?? '').trim().replace(/\\s+/g, ' ').slice(0, 70),
    dot: !!head.querySelector('.sim-today-dot'),
    today: head.querySelector('.sim-ord-day-head__today')?.textContent ?? null,
    count: head.querySelector('.sim-ord-day-head__hl, .sim-ord-day-head__count')?.textContent ?? null,
    badge: head.querySelector('.sim-ord-day-head__badge')?.textContent.trim() ?? null,
    todayColor: head.querySelector('.sim-ord-day-head__today') ? getComputedStyle(head.querySelector('.sim-ord-day-head__today')).color : null,
    countColor: head.querySelector('.sim-ord-day-head__hl') ? getComputedStyle(head.querySelector('.sim-ord-day-head__hl')).color : null,
    dotColor: head.querySelector('.sim-today-dot') ? getComputedStyle(head.querySelector('.sim-today-dot')).backgroundColor : null,
  };
  out.oldL6 = !!document.querySelector('[data-section-kind="now"]');
  out.dotCount = document.querySelectorAll('.sim-today-dot').length;
  out.countNodes = document.querySelectorAll('.sim-ord-day-head__hl, .sim-ord-day-head__count').length;
  // الطي: الوضع والالتصاق
  out.collapse = {
    collapsed: grid.classList.contains('mds-month-grid--collapsed'),
    stripPosition: getComputedStyle(strip).position,
    stripTop: getComputedStyle(strip).top,
    stripRectTop: px(r(strip).top),
    headPosition: getComputedStyle(head).position,
    headRectTop: px(r(head).top),
    headToStrip: px(r(head).top - r(strip).bottom),
    stripH: px(r(strip).height),
  };
  return out;
}
"""

TERRA_TEXT = "rgb(175, 73, 40)"   # brand-signal-text #AF4928
TERRA = "rgb(217, 119, 87)"       # brand-signal #D97757


def check_today(got, problems, ctx):
    h = got.get("head", {})
    if got.get("oldL6"):
        problems.append(f"{ctx}: the old L6 surface still renders above the calendar")
    if got.get("dotCount") != 1:
        problems.append(f"{ctx}: today-dot count {got.get('dotCount')} != 1")
    if got.get("countNodes") != 1:
        problems.append(f"{ctx}: count nodes {got.get('countNodes')} != 1")
    if h.get("marker") != "l6-today":
        problems.append(f"{ctx}: head marker {h.get('marker')} != l6-today")
    if not h.get("dot"):
        problems.append(f"{ctx}: today head missing the dot")
    if h.get("today") != "اليوم":
        problems.append(f"{ctx}: today word {h.get('today')!r} != اليوم")
    if h.get("count") != "طلبان":
        problems.append(f"{ctx}: today count {h.get('count')!r} != طلبان")
    if h.get("todayColor") != TERRA_TEXT:
        problems.append(f"{ctx}: اليوم color {h.get('todayColor')}")
    if h.get("countColor") != TERRA_TEXT:
        problems.append(f"{ctx}: count color {h.get('countColor')}")
    if h.get("dotColor") != TERRA:
        problems.append(f"{ctx}: dot color {h.get('dotColor')}")
    if not (h.get("badge") or "").strip():
        problems.append(f"{ctx}: today head missing the late badge")


def check_other_day(got, problems, ctx):
    h = got.get("head", {})
    if h.get("marker") is not None:
        problems.append(f"{ctx}: other-day head carries the l6 marker {h.get('marker')}")
    if h.get("dot"):
        problems.append(f"{ctx}: other-day head carries the dot")
    if "الاثنين 30/11" not in (h.get("text") or ""):
        problems.append(f"{ctx}: other-day head text {h.get('text')!r} lacks الاثنين 30/11")
    if h.get("count") != "طلب واحد":
        problems.append(f"{ctx}: other-day count {h.get('count')!r} != طلب واحد")
    if h.get("badge"):
        problems.append(f"{ctx}: other-day head carries a badge {h.get('badge')!r}")


def check_gaps(got, problems, ctx):
    if abs(got.get("gapActionsToCal", -1) - 12) > 0.5:
        problems.append(f"{ctx}: actions→calendar {got.get('gapActionsToCal')} != 12")
    if abs(got.get("gapCalToHead", -1) - 32) > 0.5:
        problems.append(f"{ctx}: calendar→head {got.get('gapCalToHead')} != 32")


def check_sticky(got, problems, ctx, scrolled):
    c = got.get("collapse", {})
    if not c.get("collapsed"):
        problems.append(f"{ctx}: not collapsed")
        return
    if c.get("stripPosition") != "sticky":
        problems.append(f"{ctx}: strip position {c.get('stripPosition')} != sticky")
    if c.get("headPosition") != "sticky":
        problems.append(f"{ctx}: head position {c.get('headPosition')} != sticky")
    # الحالة الطبيعية (بلا تمرير): القيم المثبتة صحيحة والفجرة 32
    if not scrolled:
        if c.get("stripTop") != "48px":
            problems.append(f"{ctx}: strip sticky top {c.get('stripTop')} != 48px")
        if abs(c.get("headToStrip", 99) - 32) > 1.5:
            problems.append(f"{ctx}: unscrolled head gap {c.get('headToStrip')} != 32")
        return
    # بعد التمرير: الشريط معلق عند 48 والرأس ملتصق تحته تماماً
    if c.get("stripRectTop") != 48.0:
        problems.append(f"{ctx}: pinned strip top {c.get('stripRectTop')} != 48")
    if abs(c.get("headToStrip", 99)) > 1:
        problems.append(f"{ctx}: head not glued under the week strip ({c.get('headToStrip')}px)")
    if abs(c.get("headRectTop", -1) - (48 + c.get("stripH", 0))) > 1.5:
        problems.append(f"{ctx}: pinned head {c.get('headRectTop')} != 48+stripH={48 + c.get('stripH', 0)}")


def enter_orders(page, base):
    page.goto(base, wait_until="networkidle", timeout=30000)
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle", timeout=30000)
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
    page.wait_for_selector(".mds-tab-bar button", timeout=15000)
    page.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap()
    page.wait_for_selector(".sim-ord-day-head__today", timeout=15000)
    page.wait_for_timeout(600)


def run_engine(engine, serve_root):
    server = LocalServer(serve_root)
    base = server.start() + "/micro-ui-design-system/"
    print(f"[{engine}] target:", base)
    results = {}
    try:
        with browser_session(engine) as s:
            page = s.page(viewport=VIEWPORT, has_touch=True, is_mobile=True)
            enter_orders(page, base)
            for font in ("100%", "130%"):
                ctx = f"{font}"
                page.evaluate(f"() => {{ document.documentElement.style.fontSize = '{font}'; }}")
                page.wait_for_timeout(500)
                # 1) اليوم الافتراضي: العدد مرة واحدة والتراكوتا في الرأس
                got = page.evaluate(MEASURE)
                p = []
                check_gaps(got, p, ctx)
                check_today(got, p, ctx)
                results[f"today-{font}"] = {"raw": got, "problems": p}
                print(f"[{engine}] {font} today:", "PASS" if not p else p)
                page.screenshot(path=str(REPO / "logs" / f"orders-75d-today-{engine}-{font.replace('%', '')}.png"),
                                clip={"x": 0, "y": 0, "width": 390, "height": 844})
                # 2) يوم آخر: الرأس يتبعه بلا تراكوتا
                page.locator(".mds-month-grid button:has-text('30')").first.tap()
                page.wait_for_timeout(500)
                got = page.evaluate(MEASURE)
                p = []
                check_other_day(got, p, ctx)
                results[f"other-day-{font}"] = {"raw": got, "problems": p}
                print(f"[{engine}] {font} other-day:", "PASS" if not p else p)
                page.screenshot(path=str(REPO / "logs" / f"orders-75d-other-{engine}-{font.replace('%', '')}.png"),
                                clip={"x": 0, "y": 0, "width": 390, "height": 844})
                # 3) العودة إلى اليوم: التراكوتا تعود
                page.locator(".mds-month-grid button:has-text('27')").first.tap()
                page.wait_for_timeout(500)
                got = page.evaluate(MEASURE)
                p = []
                check_today(got, p, ctx + " back-to-today")
                results[f"back-today-{font}"] = {"raw": got, "problems": p}
                print(f"[{engine}] {font} back-to-today:", "PASS" if not p else p)
                # 4) الطي: الشريط والرأس يعلقان، والرأس ملتصق تحت الأسبوع بعد
                #    التمرير. بيانات اليوم قصيرة فلا صفحة تُتمرر — يُزرع حاجز
                #    ارتفاع في منطقة اليوم (نمط مسبار التفاف في تشارت المالية:
                #    قياس هندسة التعليق لا بيانات) ثم يُرفع بعد القياس.
                page.locator('[data-ds-check="month-grid-collapse"]').first.tap()
                page.wait_for_selector(".mds-month-grid--collapsed", timeout=10000)
                page.wait_for_timeout(900)
                got = page.evaluate(MEASURE)
                p = []
                check_sticky(got, p, ctx, scrolled=False)
                results[f"collapsed-{font}"] = {"raw": got, "problems": p}
                print(f"[{engine}] {font} collapsed:", "PASS" if not p else p)
                page.screenshot(path=str(REPO / "logs" / f"orders-75d-collapsed-{engine}-{font.replace('%', '')}.png"),
                                clip={"x": 0, "y": 0, "width": 390, "height": 844})
                # التمرير: يبقيان معلقين والرأس ملتصق تحته
                page.evaluate("""() => {
                  const day = document.querySelector('.sim-ord-day');
                  const sp = document.createElement('div');
                  sp.setAttribute('aria-hidden', 'true');
                  sp.setAttribute('data-75d-probe-spacer', '');
                  sp.style.height = '900px';
                  day.appendChild(sp);
                }""")
                page.evaluate("() => window.scrollBy(0, 420)")
                page.wait_for_timeout(400)
                got = page.evaluate(MEASURE)
                p = []
                check_sticky(got, p, ctx + " scrolled", scrolled=True)
                results[f"collapsed-scrolled-{font}"] = {"raw": got, "problems": p}
                print(f"[{engine}] {font} collapsed-scrolled:", "PASS" if not p else p)
                page.screenshot(path=str(REPO / "logs" / f"orders-75d-scrolled-{engine}-{font.replace('%', '')}.png"),
                                clip={"x": 0, "y": 0, "width": 390, "height": 844})
                # رفع الحاجز وإعادة الفتح للخط التالي
                page.evaluate("""() => {
                  document.querySelectorAll('[data-75d-probe-spacer]').forEach((n) => n.remove());
                  window.scrollTo(0, 0);
                }""")
                page.locator('[data-ds-check="month-grid-collapse"]').first.tap()
                page.wait_for_timeout(900)
            page.close()
    finally:
        server.stop()
    return results


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-75d-"))
    shutil.copytree(REPO / "ds" / "sim" / "dist", serve_root / "micro-ui-design-system")
    report = {"target": "sim dist / القرار 75(د) رأس قسم اليوم المدمج", "engines": {}}
    try:
        all_pass = True
        for engine in ("chromium", "webkit"):
            res = run_engine(engine, serve_root)
            ok = all(not v["problems"] for v in res.values())
            all_pass = all_pass and ok
            report["engines"][engine] = {"pass": ok, "results": res}
        report["pass"] = all_pass
        out = REPO / "reports" / "ds-standard" / "probe-75d-orders-head.json"
        out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
        print("PASS" if all_pass else "FAIL")
        return 0 if all_pass else 1
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(main())
