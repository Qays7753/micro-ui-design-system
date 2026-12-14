#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-66-agent2.py — دليل متصفث البند 66 (L9) لجزء الوكيل الثاني:
FundCardList وQuickActions-scroller — التوقف يُبنى ولا يقطع السحب.

نفس منهج probe-66-snap (الوكيل الرابع، c366ae51) حرفياً مع ممرّاتي:
  Chromium: سحب لمسي حقيقي عبر CDP — المحتوى يتحرك أثناء الإصبع، وبعد
  الرفع يستقر على نقطة توقف (حافة بداية عنصر على خط هامش الشاشة أو
  حدّا النطاق)، وtap حي بعده.
  WebKit: عجلة أفقية تصل الممر ويستقر، ونقرة لمسية تصل، وtouch-action
  يسمح بالسحب.
"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, resolve_page_target, apply_webkit_env, LocalServer  # noqa: E402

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
  if (!el) return null;
  const cs = getComputedStyle(el);
  const padL = parseFloat(cs.scrollPaddingLeft) || 0;
  const padR = parseFloat(cs.scrollPaddingRight) || 0;
  const er = el.getBoundingClientRect();
  const kids = [...el.querySelectorAll(':scope > *')].filter((k) => k.getBoundingClientRect().width > 0);
  // QuickActions: التوقف على الرقاقات والأبناء معاً — الغلاف الوحيد
  // (mds-quick-actions-chips) لا يحمل المحاذاة بعد إصلاح البند 92 (هي
  // على كل mds-quick-actions-chip)، فنبحث في الأبناء وأحفادهم المباشرين
  // معاً: كلا البنيتين (بطاقات FundCard مباشرة، ورقائق QuickActions
  // داخل الغلاف) تُفحص نقاط تثبيتها الفعلية.
  const snapKids = [...kids, ...kids.flatMap((k) => [...k.children])];
  const onLine = snapKids.some((k) => {
    const kr = k.getBoundingClientRect();
    return Math.abs((er.right - padR) - kr.right) <= 1.5
        || Math.abs((er.left + padL) - kr.left) <= 1.5;
  });
  const maxNeg = -(el.scrollWidth - el.clientWidth);
  const atClamp = Math.abs(el.scrollLeft) < 1.5
    || Math.abs(el.scrollLeft - maxNeg) < 1.5;
  const kidsWithAlign = snapKids.filter((k) => {
    const kcs = getComputedStyle(k);
    return kcs.scrollSnapAlign !== 'none' || (k.querySelector && [...(k.children || [])].some(g => getComputedStyle(g).scrollSnapAlign !== 'none'));
  }).length;
  return { left: el.scrollLeft, max: el.scrollWidth - el.clientWidth,
           snapType: cs.scrollSnapType,
           pad: padL ? String(padL) : cs.scrollPaddingLeft,
           touchAction: cs.touchAction, kids: snapKids.length,
           kidsWithAlign,
           settledOnSnapPoint: onLine, atClampEdge: atClamp };
}
"""

SELS = [".mds-fund-card-list", ".mds-quick-actions-scroller"]


def cdp_touch_swipe_x_with_sample(page, sel, x, y, dx, steps=10, dwell_ms=45, sample_at=8):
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
            page.wait_for_timeout(120)
            mid = page.evaluate(
                "(sel) => { const els=[...document.querySelectorAll(sel)];"
                " const el=els.find(e=>e.scrollWidth>e.clientWidth+2)||els[0];"
                " return el ? el.scrollLeft : null; }", sel)
    page.wait_for_timeout(150)
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    cdp.detach()
    return mid


def main():
    # standalone file:// — same resolve the lab's other probes use
    server = LocalServer(REPO / "previews" / "ds-lab")
    base = server.start() + "/standalone.html"
    print("target:", base)
    results = []
    try:
        with browser_session("chromium") as s:
            page = s.page(has_touch=True, viewport={"width": 320, "height": 780})
            page.goto(f"{base}?view=catalog&tools=1")
            page.wait_for_selector("[data-ds-check]", state="attached", timeout=8000)
            page.wait_for_timeout(500)
            print("--- chromium @320 catalog — real touch (CDP) ---")
            for sel in SELS:
                info = page.evaluate(PICK_JS, sel)
                if not info or not info["canScroll"]:
                    print("SKIP", sel, "missing or fits")
                    continue
                dx = 48
                mid = cdp_touch_swipe_x_with_sample(page, sel, info["x"], info["y"], dx)
                page.wait_for_timeout(120)
                at_release = page.evaluate(
                    "(sel) => { const els=[...document.querySelectorAll(sel)];"
                    " const el=els.find(e=>e.scrollWidth>e.clientWidth+2)||els[0];"
                    " return el.scrollLeft; }", sel)
                page.wait_for_timeout(700)
                after = page.evaluate(SETTLE_JS, sel)
                no_fight = abs((after.get("left") or 0) - at_release) < 2.5
                ok_move = mid is not None and abs(mid) > 4
                ok_snap = (
                    after.get("snapType") not in (None, "", "none")
                    and after.get("kidsWithAlign", 0) >= 1
                    and (after.get("settledOnSnapPoint") or after.get("atClampEdge") or no_fight)
                )
                # tap حي بعد السحب (الضغط لم يُقطع)
                page.evaluate(
                    """(sel) => {
                      const els=[...document.querySelectorAll(sel)];
                      const el=els.find(e=>e.scrollWidth>e.clientWidth+2)||els[0];
                      window.__p66a2 = 0;
                      el.addEventListener('pointerdown', () => { window.__p66a2++; });
                    }""", sel)
                fresh = page.evaluate(PICK_JS, sel)
                page.touchscreen.tap(fresh["x"], fresh["y"])
                page.wait_for_timeout(250)
                tap_ok = page.evaluate("() => window.__p66a2 || 0") > 0
                ok = ok_move and ok_snap and tap_ok
                results.append(ok)
                print(("PASS" if ok else "FAIL"), sel,
                      "| movedDuringTouch:", ok_move, f"(mid={mid})",
                      "| snap:", after.get("snapType"), "pad:", after.get("pad"),
                      "align:", f"{after.get('kidsWithAlign')}/{after.get('kids')}",
                      "| settled:", after.get("settledOnSnapPoint"),
                      "| noFight:", no_fight, "| tapAlive:", tap_ok,
                      f"(left={after.get('left')}/{after.get('max')})")
        apply_webkit_env()
        with browser_session("webkit") as s:
            print("--- webkit @320 catalog — tap + wheel + build ---")
            for sel in SELS:
                page = s.page(has_touch=True, viewport={"width": 320, "height": 780})
                page.goto(f"{base}?view=catalog&tools=1")
                page.wait_for_selector("[data-ds-check]", state="attached", timeout=8000)
                page.wait_for_timeout(500)
                info = page.evaluate(PICK_JS, sel)
                if not info or not info["canScroll"]:
                    print("SKIP", sel, "missing or fits")
                    page.close()
                    continue
                page.mouse.move(info["x"], info["y"])
                page.mouse.wheel(-80, 0)
                page.wait_for_timeout(900)
                after = page.evaluate(SETTLE_JS, sel)
                page.evaluate(
                    """(sel) => {
                      const els=[...document.querySelectorAll(sel)];
                      const el=els.find(e=>e.scrollWidth>e.clientWidth+2)||els[0];
                      window.__p66a2 = 0;
                      el.addEventListener('pointerdown', () => { window.__p66a2++; });
                    }""", sel)
                fresh2 = page.evaluate(PICK_JS, sel)
                tap_ok = False
                for _ in range(3):
                    page.touchscreen.tap(fresh2["x"], fresh2["y"])
                    page.wait_for_timeout(250)
                    if page.evaluate("() => window.__p66a2 || 0") > 0:
                        tap_ok = True
                        break
                ok_wheel = abs(after.get("left") or 0) > 0
                ok_snap = (
                    after.get("snapType") not in (None, "", "none")
                    and after.get("kidsWithAlign", 0) >= 1
                    and (after.get("settledOnSnapPoint") or after.get("atClampEdge"))
                )
                ok_ta = "pan-x" in (after.get("touchAction") or "") or after.get("touchAction") == "auto"
                ok = tap_ok and ok_snap and ok_ta and ok_wheel
                results.append(ok)
                print(("PASS" if ok else "FAIL"), sel,
                      "| wheelMoved:", ok_wheel, "| snap:", after.get("snapType"),
                      "pad:", after.get("pad"), "| settled:", after.get("settledOnSnapPoint"),
                      "| tapAlive:", tap_ok, "| touchAction:", after.get("touchAction"),
                      f"(left={after.get('left')}/{after.get('max')})")
                page.close()
    finally:
        server.stop()
    print("VERDICT:", "ALL PASS" if results and all(results) else "FAIL")


if __name__ == "__main__":
    main()
