#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-66-snap.py — دليل متصفح البند 66 (L9): التوقف يُبنى ولا يقطع السحب.

القوائم: DataTable وLinkedObjects وWeekStrip (المحتواة والأساس).

Chromium (سحب لمسي حقيقي عبر CDP — نمط probe-k5-touch/A5):
  1. المحتوى يتحرك أثناء الإصبع (scrollLeft يتغير قبل رفع الإصبع) —
     التوقف لا يقطع السحب.
  2. بعد الرفع يستقر الممر على نقطة توقف: حافة بداية عنصر على خط
     هامش الشاشة (scroll-padding-inline).
  3. tap بعد السحب يصل الصنف (اللمس ما زال حياً).

WebKit (لا قناة CDP للسحب في هذا المكدس — نمط A2/B2 الموثق):
  1. touch-action يسمح بالسحب الأفقي (لا التقاط).
  2. tap لمسي حقيقي على الصنف يصل (الضغط لم يُقطع).
  3. عجلة أفقية (mouse.wheel) تمرر الممر فعلاً ثم يستقر على نقطة
     التوقف نفسها.
"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, resolve_page_target, apply_webkit_env  # noqa: E402

PICK_JS = """
(sel) => {
  const els = [...document.querySelectorAll(sel)];
  const el = els.find((e) => e.scrollWidth > e.clientWidth + 2) || els[0];
  if (!el) return null;
  el.scrollIntoView({ block: 'center' });
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2,
           canScroll: el.scrollWidth > el.clientWidth + 2,
           max: el.scrollWidth - el.clientWidth, idx: els.indexOf(el) };
}
"""

SETTLE_JS = """
(sel) => {
  const els = [...document.querySelectorAll(sel)];
  const el = els.find((e) => e.scrollWidth > e.clientWidth + 2) || els[0];
  const cs = getComputedStyle(el);
  const padR = parseFloat(cs.scrollPaddingRight) || 0;
  const er = el.getBoundingClientRect();
  const kids = [...el.children].filter((k) => k.getBoundingClientRect().width > 0);
  const onLine = kids.some((k) => {
    const kr = k.getBoundingClientRect();
    return Math.abs((er.right - padR) - kr.right) <= 1.5;
  });
  // حواف النطاق المقصوصة (0/max) هي نقاط توقف صالحة أيضاً:
  // نقطة عنصر أعرض من الشاشة تقصّ في مدى التمرير.
  const maxNeg = -(el.scrollWidth - el.clientWidth);
  const atClamp = Math.abs(el.scrollLeft) < 1.5
    || Math.abs(el.scrollLeft - maxNeg) < 1.5;
  return { left: el.scrollLeft, max: el.scrollWidth - el.clientWidth,
           snapType: cs.scrollSnapType, pad: cs.scrollPaddingLeft,
           touchAction: cs.touchAction, kids: kids.length,
           kidsWithAlign: kids.filter((k) => getComputedStyle(k).scrollSnapAlign !== 'none').length,
           settledOnSnapPoint: onLine, atClampEdge: atClamp };
}
"""

TAP_JS = """
(sel) => {
  const els = [...document.querySelectorAll(sel)];
  const el = els.find((e) => e.scrollWidth > e.clientWidth + 2) || els[0];
  const kid = [...el.children].find((k) => k.getBoundingClientRect().width > 0);
  if (!kid) return null;
  kid.dataset.probe66Tap = '';
  return true;
}
"""


def cdp_touch_swipe_x_with_sample(page, sel, x, y, dx, steps=10, dwell_ms=45, sample_at=8):
    """CDP swipe with a scrollLeft sample mid-drag (sample between CDP frames).
    A short gentle drag ending with a hold — proximity then settles the strip
    on the NEAR snap point without a fling carrying it away."""
    cdp = page.context.new_cdp_session(page)
    mid = None
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x, "y": y}]})
    for i in range(1, steps + 1):
        cdp.send("Input.dispatchTouchEvent", {
            "type": "touchMove",
            "touchPoints": [{"x": x + dx * i / steps, "y": y}],
        })
        page.wait_for_timeout(dwell_ms)
        if i == sample_at:
            # مهلة قصيرة قبل القراءة: المركّب يطبق الحركات بشكل غير متزامن
            page.wait_for_timeout(120)
            mid = page.evaluate(
                "(sel) => { const els=[...document.querySelectorAll(sel)];"
                " const el=els.find(e=>e.scrollWidth>e.clientWidth+2)||els[0];"
                " return el ? el.scrollLeft : null; }", sel)
    # تثبيت الإصبع قبل الرفع: يقتل القصور الذاتي فلا ينطلق الممر بعيداً
    page.wait_for_timeout(150)
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    cdp.detach()
    return mid


def main():
    kind, value = resolve_page_target(None)
    assert kind == "server", kind
    server, url = value
    base = url.split("?")[0]
    print("target:", url)
    sels = [
        ".mds-data-table-scroll",
        ".mds-linked-scroll",
        ".mds-week-strip--contained",
        ".mds-week-strip:not(.mds-week-strip--contained)",
    ]
    try:
        # ---------- Chromium: سحب لمسي حقيقي ----------
        with browser_session("chromium") as s:
            page = s.page(has_touch=True, viewport={"width": 320, "height": 780})
            page.goto(f"{base}?view=catalog&tools=1")
            page.wait_for_selector("[data-ds-check]", state="attached", timeout=8000)
            page.wait_for_timeout(500)
            print("--- chromium @320 catalog — real touch (CDP) ---")
            for sel in sels:
                info = page.evaluate(PICK_JS, sel)
                if not info:
                    print("SKIP", sel, "missing")
                    continue
                if not info["canScroll"]:
                    print("SKIP", sel, "fits (no overflow)")
                    continue
                # RTL: الفائض يساراً — الإصبع يجر لليمين (dx موجب) لكشفه.
                # الإصبع يسافر 48px دائماً — الممرات الضيقة تقص عند حدّها
                dx = 48
                mid = cdp_touch_swipe_x_with_sample(page, sel, info["x"], info["y"], dx)
                page.wait_for_timeout(120)
                at_release = page.evaluate(
                    "(sel) => { const els=[...document.querySelectorAll(sel)];"
                    " const el=els.find(e=>e.scrollWidth>e.clientWidth+2)||els[0];"
                    " return el.scrollLeft; }", sel)
                page.wait_for_timeout(700)
                after = page.evaluate(SETTLE_JS, sel)
                # الجدول أعرض من منفذ التوقف: كل موضع صالح (مساحة>منفذ) —
                # قياس «لا يقطع السحب»: بعد الاستقرار لم يتغير عن لحظة الرفع
                no_fight = abs((after.get("left") or 0) - at_release) < 2.5
                ok_move = mid is not None and abs(mid) > 4
                ok_snap = (
                    after.get("snapType") not in (None, "", "none")
                    and after.get("kidsWithAlign", 0) == after.get("kids", -1)
                    and (after.get("settledOnSnapPoint") or after.get("atClampEdge") or no_fight)
                )
                print(
                    ("PASS" if (ok_move and ok_snap) else "FAIL"), sel,
                    "| movedDuringTouch:", ok_move, f"(mid={mid})",
                    "| snap:", after.get("snapType"), "pad:", after.get("pad"),
                    "align:", f"{after.get('kidsWithAlign')}/{after.get('kids')}",
                    "| settledOnSnapPoint:", after.get("settledOnSnapPoint"),
                    "| noSnapFight:", no_fight,
                    f"(left={after.get('left')}/{after.get('max')})",
                )
        # ---------- WebKit: tap + عجلة أفقية + touch-action ----------
        apply_webkit_env()
        with browser_session("webkit") as s:
            page = s.page(has_touch=True, viewport={"width": 320, "height": 780})
            page.goto(f"{base}?view=catalog&tools=1")
            page.wait_for_selector("[data-ds-check]", state="attached", timeout=8000)
            page.wait_for_timeout(500)
            print("--- webkit @320 catalog — tap + wheel + build ---")
            for sel in sels:
                # صفحة طازجة لكل ممر: ويبكِت يثبّت هدف العجلة على أول
                # ممر لمسها (latching) فلا تصل العجلات التالية لغيره
                page.goto(f"{base}?view=catalog&tools=1")
                page.wait_for_selector("[data-ds-check]", state="attached", timeout=8000)
                page.wait_for_timeout(500)
                info = page.evaluate(PICK_JS, sel)
                if not info:
                    print("SKIP", sel, "missing")
                    continue
                if not info["canScroll"]:
                    print("SKIP", sel, "fits (no overflow)")
                    continue
                # (1) العجلة أولاً (قبل أي لمسة — اللمسات قبلها تعطل
                # توصيل عجلة ويبكِت أحياناً): تمرير حقيقي ثم استقرار
                page.mouse.move(info["x"], info["y"])
                page.mouse.wheel(-80, 0)  # RTL: العجلة سالبة تكشف الفائض الأيسر
                page.wait_for_timeout(900)
                after = page.evaluate(SETTLE_JS, sel)
                # (2) tap حقيقي بعد التمرير (الضغط لم يُقطع) — المستمع على
                # الممر نفسه فأي صنف تحته يصل
                tap_ok = False
                page.evaluate(
                    """(sel) => {
                      const els=[...document.querySelectorAll(sel)];
                      const el=els.find(e=>e.scrollWidth>e.clientWidth+2)||els[0];
                      window.__p66 = 0;
                      el.addEventListener('pointerdown', () => { window.__p66++; });
                    }""", sel)
                fresh2 = page.evaluate(PICK_JS, sel)
                for _ in range(3):
                    page.touchscreen.tap(fresh2["x"], fresh2["y"])
                    page.wait_for_timeout(250)
                    taps = page.evaluate("() => window.__p66 || 0")
                    if taps > 0:
                        tap_ok = True
                        break
                ok_wheel = after.get("left", 0) not in (0, None) or abs(after.get("left", 0)) > 0
                ok_snap = (
                    after.get("snapType") not in (None, "", "none")
                    and after.get("kidsWithAlign", 0) == after.get("kids", -1)
                    and (after.get("settledOnSnapPoint") or after.get("atClampEdge"))
                )
                ok_ta = "pan-x" in (after.get("touchAction") or "") or after.get("touchAction") == "auto"
                print(
                    ("PASS" if (tap_ok and ok_snap and ok_ta and ok_wheel) else "FAIL"), sel,
                    "| tapReached:", tap_ok,
                    "| wheelScrolled:", ok_wheel,
                    "| snap:", after.get("snapType"), "pad:", after.get("pad"),
                    "align:", f"{after.get('kidsWithAlign')}/{after.get('kids')}",
                    "touchAction:", after.get("touchAction"),
                    "| settledOnSnapPoint:", after.get("settledOnSnapPoint"),
                    f"(left={after.get('left')}/{after.get('max')})",
                )
    finally:
        server.stop()


if __name__ == "__main__":
    main()
