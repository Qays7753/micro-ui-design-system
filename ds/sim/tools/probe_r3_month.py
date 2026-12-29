#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe_r3_month — أمر الجولة 3 البند 3: شهر «الطلبات» على
PeriodSwitcher الجديد (24c6af20): onToday مربوطة بbackToToday الموجودة
وتلميحه المحسوب، والحالات M01–M03 من 2/09-week-and-month §ب.

يقيس بلمس حقيقية على chromium ‏360×780:
- M01: في شهر اليوم الوسط زر («{label}، ارجع لليوم») وتلميحه «اليوم 27»،
  واختيار يوم آخر في التقويم ثم لمس الوسط يعيد اليوم مختاراً.
- M02: بعد شهر آخر الوسط يقول «ارجع لليوم» والشريط يحمل --away، ولمسه
  يعيد شهر اليوم.
- M03: في آخر شهر (12/2027) «التالي» معطل (disabled الأصلي) والسابق
  يعمل، والرجوع إلى اليوم يعمل من هناك.
Usage: uv run python ds/sim/tools/probe_r3_month.py
"""
import json
import os
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
PORT = 5102
sim_server.serve(DIST, PORT)
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"

RESULTS = []
OK_ALL = True


def check(title, ok, note=""):
    global OK_ALL
    RESULTS.append({"الخطوة": title, "ماذا حدث": note, "النتيجة": bool(ok)})
    print(f"[{'OK ' if ok else 'FAIL'}] {title}" + (f" — {note}" if note else ""))
    if not ok:
        OK_ALL = False


def settle(page, ms=650):
    page.wait_for_timeout(ms)
    page.evaluate(
        "() => document.querySelectorAll('.sim-screen-layer')"
        ".forEach((l) => l.getAnimations({subtree:true}).forEach((a) => {"
        " try { if (a.effect && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); }"
        " catch (e) {} }))"
    )


def tap(page, loc, settle_ms=700):
    box = loc.bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    settle(page, settle_ms)


def bar_state(page):
    return page.evaluate(
        """() => {
          const bar = document.querySelector('.mds-period-bar');
          const now = document.querySelector('.mds-period-bar-now');
          const next = document.querySelector('.mds-period-bar-step:not([aria-label="الشهر السابق"])');
          return {
            away: bar ? bar.className.includes('--away') : null,
            centerSr: now ? now.getAttribute('aria-label') : null,
            hint: now ? (now.querySelector('.mds-period-bar-hint')?.textContent ?? '') : null,
            nextDisabled: next ? next.disabled : null,
          };
        }"""
    )


def run():
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        page.goto(URL, wait_until="networkidle")
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        settle(page, 400)

        owner = page.locator(".mds-object-row", has_text="مالك").first
        owner.wait_for(state="visible", timeout=9000)
        tap(page, owner, 900)
        tab = page.locator(".mds-tab", has_text="الطلبات").first
        tab.wait_for(state="visible", timeout=9000)
        tap(page, tab, 900)

        # M01: شهر اليوم — الوسط زر الرجوع وتلميحه «اليوم 27»
        st = bar_state(page)
        check("M01: الوسط زر الرجوع (sr «{label}، ارجع لليوم»)", bool(st["centerSr"]) and "ارجع لليوم" in st["centerSr"], f"sr={st['centerSr']}")
        check("M01: التلميح «اليوم 27»", "اليوم 27" in (st["hint"] or ""), f"hint={st['hint']}")
        check("M01: الشريط ليس away في شهر اليوم", st["away"] is False, f"away={st['away']}")

        # M01: اختيار يوم آخر في التقويم ثم لمس الوسط يعيد اليوم
        to_cal = page.locator('button[aria-label="اعرض كتقويم"]').first
        if to_cal.count():
            tap(page, to_cal, 800)
        other = page.locator('.mds-month-grid button[aria-label^="26 تشرين الثاني"]').first
        grid_ok = other.count() > 0
        if grid_ok:
            tap(page, other, 500)
            sel_before = page.evaluate("() => document.querySelector('.mds-month-grid .mds-month-cell-button--selected')?.getAttribute('aria-label')")
            tap(page, page.locator(".mds-period-bar-now").first, 700)
            sel_after = page.evaluate("() => document.querySelector('.mds-month-grid .mds-month-cell-button--selected')?.getAttribute('aria-label')")
            check("M01: لمس الوسط بعد اختيار يوم آخر يعيد اليوم", bool(sel_after) and "27 تشرين الثاني" in sel_after, f"before={sel_before} after={sel_after}")
        else:
            check("M01: لمس الوسط بعد اختيار يوم آخر يعيد اليوم", False, "شبكة الشهر غير موجودة")

        # M02: شهر آخر — «ارجع لليوم» + away
        tap(page, page.locator('button[aria-label="الشهر التالي"]').first, 800)
        st2 = bar_state(page)
        check("M02: في شهر آخر التلميح «ارجع لليوم»", "ارجع لليوم" in (st2["hint"] or ""), f"hint={st2['hint']}")
        check("M02: الشريط يحمل --away", st2["away"] is True, f"away={st2['away']}")
        tap(page, page.locator(".mds-period-bar-now").first, 800)
        st3 = bar_state(page)
        check("M02: لمس الوسط يعيد شهر اليوم (اليوم 27)", "اليوم 27" in (st3["hint"] or "") and st3["away"] is False, f"hint={st3['hint']} away={st3['away']}")

        # M03: آخر شهر (12/2027) — «التالي» معطل والسابق يعمل
        disabled = False
        for _ in range(20):
            nxt = page.locator('button[aria-label="الشهر التالي"]').first
            if nxt.is_disabled():
                disabled = True
                break
            tap(page, nxt, 420)
        st4 = bar_state(page)
        check("M03: في آخر شهر «التالي» معطل", disabled and st4["nextDisabled"] is True, f"disabled={disabled} nextDisabled={st4['nextDisabled']}")
        tap(page, page.locator('button[aria-label="الشهر السابق"]').first, 700)
        st5 = bar_state(page)
        check("M03: «السابق» ما زال يعمل في آخر شهر (رجع شهراً)", st5["nextDisabled"] is False, f"nextDisabled={st5['nextDisabled']} hint={st5['hint']}")

        # الرجوع إلى اليوم من آخر شهر
        tap(page, page.locator(".mds-period-bar-now").first, 800)
        st6 = bar_state(page)
        check("الرجوع إلى اليوم من آخر شهر يعمل", "اليوم 27" in (st6["hint"] or ""), f"hint={st6['hint']}")

        page.close()
        ctx.close()
        browser.close()


run()
out = os.path.join(os.path.dirname(TOOLS), "..", "..", "reports", "period-bar", "r3-month.json")
os.makedirs(os.path.dirname(out), exist_ok=True)
with open(out, "w", encoding="utf-8") as f:
    json.dump({"pass": OK_ALL, "checks": RESULTS}, f, ensure_ascii=False, indent=1)
print(("PASS" if OK_ALL else "FAIL") + " — " + out)
sys.exit(0 if OK_ALL else 1)
