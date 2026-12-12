#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-k5-touch — إعادة إنتاج عيب اللمس وإثبات إصلاحه (K5، الخطة A2).

يفتح صفحة المختبر (previews/ds-lab/standalone.html) في سياق لمس
(hasTouch) على المحركين، ويسجّل لكل عيّنة من الخمس المطلوبة في K5
(Tile، وObjectRow، وListingCard، وDriverCard، وQuickActions):

  1. هل استُدعي setPointerCapture عند pointerdown من نوع touch؟
     (تجسّس مباشر على Element.prototype.setPointerCapture)
  2. سحب رأسي حقيقي بالإدخال (CDP على Chromium): هل تحركت الصفحة
     أكثر من 100؟ وهل أُطلق نقرة/click بعد السحب؟
  3. على WebKit: tap لمسي حقيقي (touchscreen.tap) على التجسّس نفسه،
     وسلسلة PointerEvent تركيبية pointerType=touch للتأكد أن الضغط
     يُلغى بـ pointercancel ولا يطلق onPress.

usage: uv run python tools/ds-gates/probe-k5-touch.py --phase before|after
"""
import argparse
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

SPECIMENS = [
    ('Tile', '.mds-tile'),
    ('ObjectRow', 'button.mds-object-row'),
    ('ListingCard', 'button.mds-listing-card'),
    ('DriverCard', '.mds-driver-card:not(.mds-driver-card--preview)'),
    ('QuickActions', '.mds-quick-actions-tile'),
]

# العيّنة الأولى قد تكون داخل عرض «ورقة» له تمرير داخلي، أو غير تفاعلية
# (passive/preview): نعلّم ما داخل الأوراق بـ data-k5-skip ونختار الأولى
# الباقية، والتمرير فوري (behavior: instant) حتى لا يتحرك مستطيل العنصر
# أثناء القياس.
MARK_SKIP_JS = """
() => {
  document.documentElement.style.scrollBehavior = 'auto';
  document.querySelectorAll('.mds-sheet, [class*="sheet"]').forEach((sh) => {
    sh.querySelectorAll('.mds-tile, .mds-object-row, .mds-listing-card, .mds-driver-card, .mds-quick-actions-tile')
      .forEach((el) => el.setAttribute('data-k5-skip', ''));
  });
}
"""

# تجسّس على setPointerCapture + عدّاد النقرات، يُحقن قبل كل قياس.
INSTRUMENT_JS = """
(path) => {
  let el = null;
  for (const cand of document.querySelectorAll(path)) {
    if (cand.closest('[data-k5-skip]') || cand.closest('.mds-sheet, [class*="sheet"]')) continue;
    el = cand; break;
  }
  if (!el) return null;
  el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
  window.__k5 = { capCalls: 0, capEl: null, clicks: 0, cancels: 0, presses: 0 };
  if (!window.__k5Patched) {
    const orig = Element.prototype.setPointerCapture;
    Element.prototype.setPointerCapture = function (id) {
      window.__k5 && window.__k5.capCalls++;
      window.__k5 && (window.__k5.capEl = this.className);
      return orig.call(this, id);
    };
    window.__k5Patched = true;
  }
  el.addEventListener('click', () => window.__k5.clicks++);
  el.addEventListener('pointercancel', () => window.__k5.cancels++);
  el.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') window.__k5.presses++; });
  return { ok: true, cls: el.className.split(' ')[0] };
}
"""

READ_JS = """
() => ({ scrollY: window.scrollY, ...window.__k5 })
"""


def scroll_room_js():
    return "() => ({ y: window.scrollY, max: document.documentElement.scrollHeight - window.innerHeight })"


def cdp_touch_swipe(page, x, y, up_px=240, steps=8):
    """سحب لمسي حقيقي عبر CDP: touchStart ثم touchMove (أصبع لأعلى) ثم touchEnd.
    المسار يبقى داخل الشاشة (y عند البدء ≥ up_px + هامش)."""
    cdp = page.context.new_cdp_session(page)
    points = [{"x": x, "y": y - i * (up_px // steps)} for i in range(steps + 1)]
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [points[0]]})
    for p in points[1:]:
        cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [p]})
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    cdp.detach()


PICK_JS = """
(path) => {
  for (const cand of document.querySelectorAll(path)) {
    if (cand.closest('[data-k5-skip]') || cand.closest('.mds-sheet, [class*="sheet"]')) continue;
    return cand;
  }
  return null;
}
"""


def center_of(page, path):
    return page.evaluate(
        """(path) => { const el = [...document.querySelectorAll(path)]
                        .find(e => !e.closest('[data-k5-skip]') && !e.closest('.mds-sheet, [class*="sheet"]'));
                       const r = el?.getBoundingClientRect();
                       return r ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }""",
        path)


def run_engine(engine, url, phase):
    results = []
    with browser_session(engine=engine) as s:
        ctx = s._browser.new_context(has_touch=True, viewport={"width": 360, "height": 780})
        page = ctx.new_page()
        page.goto(url, wait_until="load", timeout=30000)
        wait_lab_ready(page)
        page.evaluate(MARK_SKIP_JS)
        for name, path in SPECIMENS:
            prep = page.evaluate(INSTRUMENT_JS, path)
            if not prep:
                results.append({"engine": engine, "specimen": name, "error": "not found"})
                continue
            box = center_of(page, path)
            before = page.evaluate(scroll_room_js())
            if engine == "chromium":
                # الإدخال الحقيقي الوحيد المتاح: CDP touch events
                page.wait_for_timeout(150)  # استقرار scrollIntoView
                # اجعل العنصر في الثلث الأسفل من الشاشة حتى لا يخرج السحب من الشاشة
                page.evaluate(
                    """(path) => {
                       let el = null;
                       for (const cand of document.querySelectorAll(path)) {
                         if (cand.closest('[data-k5-skip]') || cand.closest('.mds-sheet, [class*="sheet"]')) continue;
                         el = cand; break;
                       }
                       if (!el) return;
                       const r = el.getBoundingClientRect();
                       const vh = window.innerHeight;
                       const target = vh * 0.72 - (r.top + r.height / 2);
                       window.scrollBy({ top: -target, behavior: 'instant' });
                    }""", path)
                page.wait_for_timeout(150)
                y0 = page.evaluate("() => window.scrollY")
                box = center_of(page, path)
                cdp_touch_swipe(page, box["x"], box["y"])
                page.wait_for_timeout(250)
                y1 = page.evaluate("() => window.scrollY")
                k5 = page.evaluate(READ_JS)
                results.append({
                    "engine": engine, "specimen": name, "phase": phase,
                    "capture_on_touchdown": k5["capCalls"] > 0,
                    "cap_element": k5["capEl"],
                    "touch_pointerdown_seen": k5["presses"] > 0,
                    "pointercancel": k5["cancels"],
                    "scrollY_delta": round(y1 - y0, 1),
                    "moved_over_100": (y1 - y0) > 100,
                    "click_after_swipe": k5["clicks"] > 0,
                })
            else:
                # WebKit: لا يوجد CDP؛ tap لمسي حقيقي على التجسّس + سلسلة تركيبية
                page.wait_for_timeout(150)  # استقرار scrollIntoView
                box = center_of(page, path)
                page.touchscreen.tap(box["x"], box["y"])
                page.wait_for_timeout(120)
                k5_tap = page.evaluate(READ_JS)
                # سلسلة PointerEvent تركيبية pointerType=touch ثم pointercancel
                page.evaluate(
                    """(path) => {
                       const el = document.querySelector(path);
                       const r = el.getBoundingClientRect();
                       const x = r.x + r.width / 2, y = r.y + r.height / 2;
                       const o = { bubbles: true, cancelable: true, pointerId: 7,
                                   pointerType: 'touch', isPrimary: true, clientX: x, clientY: y };
                       el.dispatchEvent(new PointerEvent('pointerdown', o));
                       el.dispatchEvent(new PointerEvent('pointermove',
                         { ...o, clientY: y + 40 }));
                       el.dispatchEvent(new PointerEvent('pointercancel', o));
                     }""", path)
                page.wait_for_timeout(120)
                k5 = page.evaluate(READ_JS)
                results.append({
                    "engine": engine, "specimen": name, "phase": phase,
                    "capture_on_touchdown": k5["capCalls"] > 0,
                    "cap_element": k5["capEl"],
                    "touch_pointerdown_seen": k5_tap["presses"] > 0,
                    "real_tap_fired_click": k5_tap["clicks"] > 0,
                    "synthetic_pointercancel_seen": k5["cancels"] > 0,
                    "click_after_swipe": k5["clicks"] > k5_tap["clicks"],
                })
        ctx.close()
    return results


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--phase", default="before", choices=["before", "after"])
    args = ap.parse_args()

    server = LocalServer(ROOT / "previews" / "ds-lab")
    # عرض «catalog»: كل العيّنات في صفحة واحدة طويلة تتمرر بالنافذة نفسها
    url = server.start() + "/standalone.html?view=catalog"
    try:
        out = []
        for engine in ("chromium", "webkit"):
            try:
                out += run_engine(engine, url, args.phase)
            except Exception as exc:  # noqa: BLE001 — نبلّغ ولا نخفي
                out.append({"engine": engine, "error": repr(exc)[:200]})
    finally:
        server.stop()

    print(json.dumps(out, ensure_ascii=False, indent=1))
    print(f"\n== phase: {args.phase} ==")
    for r in out:
        if "error" in r:
            print(f"{r.get('engine')}: ERROR {r['error']}")
            continue
        cap = "CAPTURED" if r["capture_on_touchdown"] else "no-capture"
        if r["engine"] == "chromium":
            verdict = "BUG (page stuck)" if not r["moved_over_100"] else "scrolls"
            print(f"{r['engine']}/{r['specimen']}: {cap}, touchDown={r['touch_pointerdown_seen']}, "
                  f"scrollY={r['scrollY_delta']}, moved>100={r['moved_over_100']}, "
                  f"click={r['click_after_swipe']} -> {verdict}")
        else:
            print(f"{r['engine']}/{r['specimen']}: {cap}, tapDown={r['touch_pointerdown_seen']}, "
                  f"tapClick={r.get('real_tap_fired_click')}, "
                  f"pointercancel={r['synthetic_pointercancel_seen']}, "
                  f"clickAfterSynthetic={r['click_after_swipe']}")


if __name__ == "__main__":
    main()
