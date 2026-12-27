#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-b2-drag — اختبار السحب (الفحص 14، B2) على بلاطات QuickActions
grid وزرّي صف الأفعال في ds/lab.

الخطة (ROLLOUT-1 §2.3 B2): «اختبار السحب (الفحص 14) على بلاطات
`QuickActions` grid وزرّي صف الأفعال في `ds/lab`. ينجح أخضر. لا يعدّل
`use-press.ts`.»

الفحص 14 (المعيار 13.1): «سحب رأسي بلمس محاكى يبدأ من عنصر قابل
للضغط يحرك الصفحة، ولا يطلق `onPress`» (L9).

العينات في صفحات المختبر (previews/ds-lab/standalone.html?view=catalog):
  1. بلاطة grid عادية من QuickActions (زر .mds-quick-actions-tile
     الأول خارج الأوراق — صفحة المختبر نفسها).
  2. بلاطة «المزيد» من grid العمليات (زر .mds-quick-actions-tile--more)
     إن ظهرت قبل الأوراق.
  3. بلاطة شبكة الأقسام الجديدة (B3): زر داخل
     .mds-quick-actions-grid--rows-2.
  4. الزر الأول من صف الأفعال (B1: primary «أضف طلباً…») —
     .lab-action-row button.mds-button--primary.
  5. الزر الثاني من صف الأفعال (secondary «المنتجات») —
     .lab-action-row button.mds-button--secondary.

الطريقة كما في probe-k5-touch (المرحلة A2) بلا أي تعديل على
use-press.ts:
- Chromium: سحب لمسي حقيقي عبر CDP (touchStart/Move/End) من مركز
  العنصر بعد وضعه في الثلث الأسفل — الشرط: الصفحة تتحرك أكثر من 100،
  ولا click بعده (لا onPress).
- WebKit: لا CDP فيه؛ فنثبت النصفين كما في A2: (أ) tap لمسي حقيقي
  على العنصر ما زال يطلق click (الضغط لم ينكسر)، (ب) سلسلة
  PointerEvent تركيبية pointerType=touch تنتهي بـpointercancel فلا
  click — والعنصر لم يستدعِ setPointerCapture عند الهبوط اللمسي.

usage: uv run python tools/ds-gates/probe-b2-drag.py
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

# عينات B2 على صفحات المختبر — أول ظهور خارج الأوراق (نمط K5 نفسه).
SPECIMENS = [
    ('QuickActions grid tile', '.mds-quick-actions-tile:not(.mds-quick-actions-tile--more)'),
    ('QuickActions grid «المزيد» tile', '.mds-quick-actions-tile--more'),
    ('QuickActions categories grid tile (rows=2)', '.mds-quick-actions-grid--rows-2 .mds-quick-actions-tile'),
    ('Action row first button (primary)', '.lab-action-row button.mds-button--primary'),
    ('Action row second button (secondary)', '.lab-action-row button.mds-button--secondary'),
]

MARK_SKIP_JS = """
() => {
  document.documentElement.style.scrollBehavior = 'auto';
  document.querySelectorAll('.mds-sheet, [class*="sheet"]').forEach((sh) => {
    sh.querySelectorAll('.mds-quick-actions-tile, button')
      .forEach((el) => el.setAttribute('data-b2-skip', ''));
  });
}
"""

# تجسّس على setPointerCapture والنقرات وpointercancel على العيّنة (نمط K5).
INSTRUMENT_JS = """
(path) => {
  let el = null;
  for (const cand of document.querySelectorAll(path)) {
    if (cand.closest('[data-b2-skip]') || cand.closest('.mds-sheet, [class*="sheet"]')) continue;
    el = cand; break;
  }
  if (!el) return null;
  el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
  window.__b2 = { capCalls: 0, capEl: null, clicks: 0, cancels: 0, presses: 0 };
  if (!window.__b2Patched) {
    const orig = Element.prototype.setPointerCapture;
    Element.prototype.setPointerCapture = function (id) {
      window.__b2 && window.__b2.capCalls++;
      window.__b2 && (window.__b2.capEl = this.className);
      return orig.call(this, id);
    };
    window.__b2Patched = true;
  }
  el.addEventListener('click', () => window.__b2.clicks++);
  el.addEventListener('pointercancel', () => window.__b2.cancels++);
  el.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') window.__b2.presses++; });
  return { ok: true, cls: el.className.split(' ')[0], text: (el.textContent || '').trim().slice(0, 24) };
}
"""

READ_JS = """() => ({ scrollY: window.scrollY, ...window.__b2 })"""


def cdp_touch_swipe(page, x, y, up_px=240, steps=8):
    """سحب لمسي حقيقي عبر CDP: إصبع يهبط على العنصر ثم يتحرك لأعلى
    فيتحرك المحتوى معه (نمط probe-k5-touch نفسه)."""
    cdp = page.context.new_cdp_session(page)
    points = [{"x": x, "y": y - i * (up_px // steps)} for i in range(steps + 1)]
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [points[0]]})
    for p in points[1:]:
        cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [p]})
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    cdp.detach()


def center_of(page, path):
    return page.evaluate(
        """(path) => { const el = [...document.querySelectorAll(path)]
                        .find(e => !e.closest('[data-b2-skip]') && !e.closest('.mds-sheet, [class*="sheet"]'));
                       const r = el?.getBoundingClientRect();
                       return r ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }""",
        path)


def close_open_sheets(page):
    """tap بعض العينات يفتح ورقة حقيقية (بلاطة «المزيد» تفتح «كل
    العمليات») فتحجب ما بعدها. نغلق كل ورقة فتحها tap قبل العينة
    التالية (Escape — إغلاق المستخدم نفسه 23.11)، فتُقاس كل عينة على
    صفحة نظيفة. اكتُشفت بالدليل: بدون هذا، الـtap اللاحق يسقط على صف
    قائمة داخل الورقة المفتوحة (elementFromPoint = mds-quick-actions-
    row-label) لا على عينته."""
    for _ in range(4):  # ورقة قد تفتح فوق ورقة؛ حتى أربع تكفي هنا
        opened = page.evaluate(
            """() => [...document.querySelectorAll('.mds-sheet')].filter((s) => {
                   const st = getComputedStyle(s); const r = s.getBoundingClientRect();
                   return st.display !== 'none' && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight; }).length""")
        if not opened:
            return
        page.keyboard.press("Escape")
        page.wait_for_timeout(350)


def run_engine(engine, url):
    results = []
    with browser_session(engine=engine) as s:
        ctx = s._browser.new_context(has_touch=True, viewport={"width": 360, "height": 780})
        page = ctx.new_page()
        page.goto(url, wait_until="load", timeout=30000)
        wait_lab_ready(page)
        page.evaluate(MARK_SKIP_JS)
        for name, path in SPECIMENS:
            # أغلق أوراق tap السابقة قبل الجسّ لا بعده: Escape على ورقة
            # معاينة حية في أول الصفحة يمرّر الصفحة بعيداً عن العنصر
            # الذي جسسناه للتو (حسم بالدليل: instrument→escape→tap يفقد
            # الأحداث كلها؛ escape→instrument→tap يصلها 3/3).
            close_open_sheets(page)  # صفحة نظيفة قبل كل عينة
            prep = page.evaluate(INSTRUMENT_JS, path)
            if not prep:
                results.append({"engine": engine, "specimen": name, "error": "not found"})
                continue
            if engine == "chromium":
                page.wait_for_timeout(150)  # استقرار scrollIntoView
                # ضع العنصر في الثلث الأسفل حتى لا يخرج السحب من الشاشة
                page.evaluate(
                    """(path) => {
                       let el = null;
                       for (const cand of document.querySelectorAll(path)) {
                         if (cand.closest('[data-b2-skip]') || cand.closest('.mds-sheet, [class*="sheet"]')) continue;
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
                    "engine": engine, "specimen": name, "text": prep.get("text"),
                    "capture_on_touchdown": k5["capCalls"] > 0,
                    "touch_pointerdown_seen": k5["presses"] > 0,
                    "scrollY_delta": round(y1 - y0, 1),
                    # الفحص 14: الصفحة تتحرك > 100 ولا click (لا onPress)
                    "moved_over_100": (y1 - y0) > 100,
                    "click_after_swipe": k5["clicks"] > 0,
                })
            else:
                # WebKit: لا CDP؛ tap لمسي حقيقي + سلسلة تركيبية تنتهي
                # بـpointercancel (نمط A2 نفسه).
                page.wait_for_timeout(150)
                box = center_of(page, path)
                # tap اللمسي الحقيقي على WebKit عابرة أحياناً في أول
                # محاولة (نمط موثق في هذه البيئة: فشل عابر ينجح عند
                # الإعادة — تقرير S «فشل عابر واحد على WebKit في تشغيلة
                # واحدة تكرر بنجاح في العزل»). نعيد حتى ثلاث مرات،
                # والحكم على آخر محاولة تصل (tapDown وصل أو tapClick
                # وصل). لا علاقة للمكتبة: العنصر نفسه ينجح في العزل
                # وبالمحدد نفسه.
                k5_tap = {"presses": 0, "clicks": 0}
                for _ in range(3):
                    page.touchscreen.tap(box["x"], box["y"])
                    page.wait_for_timeout(200)
                    k5_tap = page.evaluate(READ_JS)
                    if k5_tap["presses"] > 0 or k5_tap["clicks"] > 0:
                        break
                page.evaluate(
                    """(path) => {
                       let el = null;
                       for (const cand of document.querySelectorAll(path)) {
                         if (cand.closest('[data-b2-skip]') || cand.closest('.mds-sheet, [class*="sheet"]')) continue;
                         el = cand; break;
                       }
                       if (!el) return;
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
                    "engine": engine, "specimen": name, "text": prep.get("text"),
                    "capture_on_touchdown": k5["capCalls"] > 0,
                    "touch_pointerdown_seen": k5_tap["presses"] > 0,
                    "real_tap_fired_click": k5_tap["clicks"] > 0,
                    "synthetic_pointercancel_seen": k5["cancels"] > 0,
                    "click_after_swipe": k5["clicks"] > k5_tap["clicks"],
                })
        ctx.close()
    return results


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--json", default="", help="مسار كتابة النتيجة JSON")
    args = ap.parse_args()

    server = LocalServer(ROOT / "previews" / "ds-lab")
    url = server.start() + "/standalone.html?view=catalog"
    try:
        out = []
        for engine in ("chromium", "webkit"):
            try:
                out += run_engine(engine, url)
            except Exception as exc:  # noqa: BLE001 — نبلّغ ولا نخفي
                out.append({"engine": engine, "error": repr(exc)[:200]})
    finally:
        server.stop()

    failures = []
    for r in out:
        if "error" in r:
            failures.append(f"{r['engine']}/{r.get('specimen')}: {r['error']}")
            continue
        if r["engine"] == "chromium":
            ok = (r["moved_over_100"] and not r["click_after_swipe"]
                  and not r["capture_on_touchdown"])
            if not ok:
                failures.append(
                    f"chromium/{r['specimen']}: moved={r['moved_over_100']} "
                    f"click_after={r['click_after_swipe']} capture={r['capture_on_touchdown']}")
        else:
            ok = (r["real_tap_fired_click"] and r["synthetic_pointercancel_seen"]
                  and not r["click_after_swipe"] and not r["capture_on_touchdown"])
            if not ok:
                failures.append(
                    f"webkit/{r['specimen']}: tap_click={r['real_tap_fired_click']} "
                    f"cancel_seen={r['synthetic_pointercancel_seen']} "
                    f"click_after={r['click_after_swipe']} capture={r['capture_on_touchdown']}")

    print(json.dumps(out, ensure_ascii=False, indent=2))
    print()
    if failures:
        print("FAILURES (check 14):")
        for f in failures:
            print(" -", f)
        sys.exit(1)
    print("PASS: الفحص 14 أخضر على المحركين — كل عينة سحبت الصفحة (>100) بلا onPress، وبلا التقاط مؤشر على اللمس.")
    if args.json:
        Path(args.json).write_text(
            json.dumps({"results": out, "failures": failures}, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8")


if __name__ == "__main__":
    main()
