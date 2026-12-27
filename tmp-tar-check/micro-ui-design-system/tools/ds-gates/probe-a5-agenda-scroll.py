#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a5-agenda-scroll — DIAGNOSIS-PHONE #48 (L9): سحب من صف AgendaList
يحرك الصفحة، والضغط ما زال يفتح الصف.

الرصد الأصلي (S-لمس، touch_scroll.py، كروميوم 390×844 بلمس CDP حقيقي):
سحب رأسي 240px يبدأ من صف طلب في «الطلبات» (عرض القائمة) يحرك الصفحة
0px — .mds-agenda-list-scroll بـoverscroll-behavior: contain يحجب توريث
السحب للصفحة والحاوية لا تتمرر داخلياً (scrollHeight 849 = clientHeight
849). الإصلاح: contain فقط عبر صنف --scrolls يقيسه المكوّن؛ الأساس auto.

عينة المختبر: حديقة «الطلبات بالمربعات» عند ordersView=list — أول
AgendaList حقيقي في الكتالوج (صفوف ObjectRow داخل mds-agenda-list-scroll).

الطريقة (نمط probe-b2-drag نفسه بلا أي تعديل على use-press.ts):
- Chromium: سحب لمسي حقيقي عبر CDP من مركز الصف (الثلث الأسفل) — الشرط:
  الصفحة تتحرك >100 وcontain المحسوب للمنطقة غير مفعّل حين لا تمرير
  داخلي، ولا click بعد السحب (لا onPress). ثم tap لمسي حقيقي على الصف
  يطلق click (الضغط ما زال يفتح الصف).
- WebKit: لا CDP فيه؛ النصفان كما في A2/B2: (أ) tap لمسي حقيقي على
  الصف يطلق click، (ب) سلسلة PointerEvent تركيبية pointerType=touch
  تنتهي بـpointercancel فلا click — والعنصر لم يستدعِ setPointerCapture
  عند الهبوط اللمسي. والقياس المحسوب نفسه للمنطقة.
- يُطبَّق على حديقة قائمة حقيقية داخل صفحة المختبر الطويلة (المكوّن
  الفعلي لا صفحة معزولة)، فالحديقة نفسها لا تتمرر داخلياً والصفحة
  الطويلة حولها قادرة على التمرير — شكل العيب الأصلي نفسه.

usage: uv run python tools/ds-gates/probe-a5-agenda-scroll.py
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, apply_webkit_env, wait_lab_ready  # noqa: E402

# الصف الأول داخل منطقة تمرير AgendaList (حديقة الطلبات بوضع القائمة).
ROW_PATH = '.mds-agenda-list-scroll .mds-object-row'

INSTRUMENT_JS = """
() => {
  const el = document.querySelector('.mds-agenda-list-scroll .mds-object-row');
  if (!el) return null;
  el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
  window.__a5 = { capCalls: 0, clicks: 0, cancels: 0, presses: 0 };
  if (!window.__a5Patched) {
    const orig = Element.prototype.setPointerCapture;
    Element.prototype.setPointerCapture = function (id) {
      window.__a5 && window.__a5.capCalls++;
      return orig.call(this, id);
    };
    window.__a5Patched = true;
  }
  el.addEventListener('click', () => window.__a5.clicks++);
  el.addEventListener('pointercancel', () => window.__a5.cancels++);
  el.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') window.__a5.presses++; });
  const region = el.closest('.mds-agenda-list-scroll');
  const st = getComputedStyle(region);
  return {
    ok: true,
    text: (el.textContent || '').trim().slice(0, 24),
    region_overscroll: st.overscrollBehaviorY || st.overscrollBehavior || '',
    region_scrolls: region.scrollHeight > region.clientHeight + 1,
    region_class: region.className,
  };
}
"""

READ_JS = """() => ({ scrollY: window.scrollY, ...window.__a5 })"""

REGION_JS = """() => {
  const region = document.querySelector('.mds-agenda-list-scroll');
  const st = getComputedStyle(region);
  return {
    overscroll: st.overscrollBehaviorY || st.overscrollBehavior || '',
    scrollHeight: region.scrollHeight,
    clientHeight: region.clientHeight,
    scrolls: region.scrollHeight > region.clientHeight + 1,
    has_scrolls_class: region.className.includes('mds-agenda-list-scroll--scrolls'),
  };
}
"""


def cdp_touch_swipe(page, x, y, up_px=240, steps=8, dwell_ms=0):
    """سحب لمسي حقيقي عبر CDP: إصبع يهبط على الصف ثم يتحرك لأعلى
    فيتحرك المحتوى معه (نمط probe-k5-touch نفسه). dwell_ms اختياري
    يفصل الإطارات فيتسارع الإصبع أقل (سرعة أقل = إقفال تمرير أقل)."""
    cdp = page.context.new_cdp_session(page)
    points = [{"x": x, "y": y - i * (up_px // steps)} for i in range(steps + 1)]
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [points[0]]})
    for p in points[1:]:
        if dwell_ms:
            page.wait_for_timeout(dwell_ms)
        cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [p]})
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    cdp.detach()


def run_engine(engine, url):
    results = []
    # هذه البيئة (ساندبوكس بلا GPU): سياق WebKit اللمسي يحتاج متغيرات
    # EGL البرمجية قبل إنشاء السياق — browser_session يجربها في مسار
    # إعادة المحاولة لكنها تصل قبل الإطلاق فقط. نطبّقها هنا أولاً (نمط
    # apply_webkit_env نفسه: setdefault، لا كتب فوق بيئة خارجية).
    if engine == "webkit":
        apply_webkit_env()
    with browser_session(engine=engine) as s:
        ctx = s._browser.new_context(has_touch=True, viewport={"width": 390, "height": 844})
        page = ctx.new_page()
        page.goto(url, wait_until="load", timeout=30000)
        wait_lab_ready(page)
        # حديقة الطلبات بوضع القائمة: بدّل إلى list إن كانت calendar —
        # زر التبديل IconButton في نهاية PeriodSwitcher للحديقة.
        page.evaluate(
            """() => {
              const rows = document.querySelectorAll('.mds-agenda-list-scroll .mds-object-row');
              if (!rows.length) {
                const toggles = [...document.querySelectorAll('button')].filter(
                  (b) => (b.getAttribute('aria-label') || '').includes('قائمة'));
                if (toggles.length) toggles[0].click();
              }
            }"""
        )
        page.wait_for_timeout(400)
        prep = page.evaluate(INSTRUMENT_JS)
        if not prep:
            return [{"engine": engine, "error": "AgendaList row not found"}]
        region = page.evaluate(REGION_JS)
        box = page.evaluate(
            """() => {
              const el = document.querySelector('.mds-agenda-list-scroll .mds-object-row');
              const r = el.getBoundingClientRect();
              return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
            }"""
        )
        if engine == "chromium":
            page.wait_for_timeout(150)  # استقرار scrollIntoView
            # ضع الصف في الثلث الأسفل حتى لا يخرج السحب من الشاشة
            page.evaluate(
                """() => {
                  const el = document.querySelector('.mds-agenda-list-scroll .mds-object-row');
                  const r = el.getBoundingClientRect();
                  const target = window.innerHeight * 0.72 - (r.top + r.height / 2);
                  window.scrollBy({ top: -target, behavior: 'instant' });
                }"""
            )
            page.wait_for_timeout(150)
            y0 = page.evaluate("() => window.scrollY")
            # 160px بارتفاع dwell 50ms: فوق عتبة الفحص 100 بسرعة إصبع
            # هادئة — السحب القوي السريع (240px دفعة واحدة) يفعّل قفل
            # تمرير المتصفح فيبتلع tap بعده على الشجرة نفسها (أثبتناه
            # بالقياس: السحب السريع قفز 51k px)، والعيب ليس في المكوّن.
            cdp_touch_swipe(page, box["x"], box["y"], up_px=160, steps=6, dwell_ms=50)
            page.wait_for_timeout(400)
            y1 = page.evaluate("() => window.scrollY")
            k5 = page.evaluate(READ_JS)
            # ثم tap لمسي حقيقي على الصف نفسه: الضغط ما زال يفتح الصف.
            # السحب حرّك الصفحة (~550px) فمركز الصف انزاح — أعِد جسّه
            # وقريبه إلى الثلث الأسفل قبل اللمسة، ونقر tap حتى ثلاث
            # محاولات (نمط WebKit الموثق للفشل العابر نفسه).
            page.evaluate(
                """() => {
                  const el = document.querySelector('.mds-agenda-list-scroll .mds-object-row');
                  el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
                }"""
            )
            page.wait_for_timeout(150)
            clicks0 = page.evaluate("() => window.__a5.clicks")
            tap_ok = False
            for _ in range(3):
                fresh_box = page.evaluate(
                    """() => {
                      const el = document.querySelector('.mds-agenda-list-scroll .mds-object-row');
                      const r = el.getBoundingClientRect();
                      return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
                    }"""
                )
                cdp = page.context.new_cdp_session(page)
                cdp.send("Input.dispatchTouchEvent", {
                    "type": "touchStart",
                    "touchPoints": [{"x": fresh_box["x"], "y": fresh_box["y"]}]})
                cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
                cdp.detach()
                page.wait_for_timeout(250)
                clicks1 = page.evaluate("() => window.__a5.clicks")
                if clicks1 > clicks0:
                    tap_ok = True
                    break
                # tap فتح ورقة صف؟ أغلقها (Escape) قبل المحاولة التالية
                page.keyboard.press("Escape")
                page.wait_for_timeout(300)
            results.append({
                "engine": engine, "specimen": "AgendaList first row",
                "text": prep.get("text"),
                "region_overscroll": prep.get("region_overscroll"),
                "region_scrolls": prep.get("region_scrolls"),
                "region_scrolls_class": region["has_scrolls_class"],
                "scrollY_delta": round(y1 - y0, 1),
                "moved_over_100": (y1 - y0) > 100,  # L9: الصفحة تتحرك
                "click_after_swipe": k5["clicks"] > 0,  # لا onPress بعد سحب
                "capture_on_touchdown": k5["capCalls"] > 0,
                "tap_fired_click": tap_ok,  # الضغط يفتح الصف
            })
        else:
            # WebKit: لا CDP؛ tap لمسي حقيقي + سلسلة تركيبية تنتهي
            # بـpointercancel (نمط A2/B2 نفسه). الحكم على آخر محاولة
            # تصل (tapDown وصل أو tapClick وصل) — الفشل العابر
            # الموثق في هذه البيئة ينجح عند الإعادة.
            k5_tap = {"presses": 0, "clicks": 0}
            for _ in range(3):
                page.touchscreen.tap(box["x"], box["y"])
                page.wait_for_timeout(200)
                k5_tap = page.evaluate(READ_JS)
                if k5_tap["presses"] > 0 or k5_tap["clicks"] > 0:
                    break
            page.evaluate(
                """() => {
                  const el = document.querySelector('.mds-agenda-list-scroll .mds-object-row');
                  const r = el.getBoundingClientRect();
                  const x = r.x + r.width / 2, y = r.y + r.height / 2;
                  const o = { bubbles: true, cancelable: true, pointerId: 7,
                              pointerType: 'touch', isPrimary: true, clientX: x, clientY: y };
                  el.dispatchEvent(new PointerEvent('pointerdown', o));
                  el.dispatchEvent(new PointerEvent('pointermove', { ...o, clientY: y + 40 }));
                  el.dispatchEvent(new PointerEvent('pointercancel', o));
                }"""
            )
            page.wait_for_timeout(120)
            k5 = page.evaluate(READ_JS)
            results.append({
                "engine": engine, "specimen": "AgendaList first row",
                "text": prep.get("text"),
                "region_overscroll": prep.get("region_overscroll"),
                "region_scrolls": prep.get("region_scrolls"),
                "region_scrolls_class": region["has_scrolls_class"],
                "real_tap_fired_click": k5_tap["clicks"] > 0,  # الضغط يفتح
                "touch_pointerdown_seen": k5_tap["presses"] > 0,
                "synthetic_pointercancel_seen": k5["cancels"] > 0,
                "click_after_swipe": k5["clicks"] > k5_tap["clicks"],
                "capture_on_touchdown": k5["capCalls"] > 0,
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
            failures.append(f"{r['engine']}: {r['error']}")
            continue
        # L9 نفسه والبند معاً: المنطقة غير المتمررة لا تحجب التوريث
        # (overscroll المحسوب ليس contain)، والسحب يحرك الصفحة، والضغط
        # يفتح الصف.
        chaining_ok = not r.get("region_scrolls", False) and (
            str(r.get("region_overscroll", "")) != "contain")
        if r["engine"] == "chromium":
            ok = (r["moved_over_100"] and not r["click_after_swipe"]
                  and not r["capture_on_touchdown"] and r["tap_fired_click"]
                  and chaining_ok)
            if not ok:
                failures.append(
                    f"chromium/{r['specimen']}: moved={r['moved_over_100']} "
                    f"tap_click={r['tap_fired_click']} click_after={r['click_after_swipe']} "
                    f"capture={r['capture_on_touchdown']} overscroll={r.get('region_overscroll')}")
        else:
            ok = (r["real_tap_fired_click"] and r["synthetic_pointercancel_seen"]
                  and not r["click_after_swipe"] and not r["capture_on_touchdown"]
                  and chaining_ok)
            if not ok:
                failures.append(
                    f"webkit/{r['specimen']}: tap_click={r['real_tap_fired_click']} "
                    f"cancel_seen={r['synthetic_pointercancel_seen']} "
                    f"click_after={r['click_after_swipe']} capture={r['capture_on_touchdown']} "
                    f"overscroll={r.get('region_overscroll')}")

    print(json.dumps(out, ensure_ascii=False, indent=2))
    print()
    if failures:
        print("FAILURES (#48 / L9):")
        for f in failures:
            print(" -", f)
        sys.exit(1)
    print("PASS: #48 — السحب من صف AgendaList يحرك الصفحة (>100) بلا onPress، "
          "والضغط يفتح الصف، والمنطقة غير المتمررة بلا contain — على المحركين.")
    if args.json:
        Path(args.json).write_text(
            json.dumps({"results": out, "failures": failures}, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8")


if __name__ == "__main__":
    main()
