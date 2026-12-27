#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-74g-ask-keyboard.py — القرار 74(ج): لوحة المفاتيح عبر محاكاة visualViewport.

على عينة (هـ/ج) في مختبر ds-lab (standalone.html، 360×780، محركان):
1. مربع الكتابة يتبع حافة اللوحة: مع محاكاة visualViewport أقصر بـ300
   يظهر inset بحجم 300 على منطقة الكتابة، والمحادثة تلتصق بأعلى المربع.
2. القارئ في الأسفل: بعد فتح اللوحة، آخر رسالة تبقى ظاهرة فوق المربع
   (scrollTop عند أقصاه وآخر جواب داخل المنطقة المرئية).
3. الضغط على نص خامد في المحادثة لا يفقد الحقل تركيزه (اللوحة لا تُغلق).
4. سحبة لأسفل ≥ 24 تُغلقها (الحقل يفقد التركيز)، وأقل من ذلك لا تفعل.
ما لا يُختبر هنا (توقيت اللوحة الحقيقية على جهاز فعلي) يُسجَّل
«تنتظر عين المالك» في التقرير.
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, LocalServer  # noqa: E402

INIT = """
window.__vvHeight = window.innerHeight;
Object.defineProperty(window, 'visualViewport', {
  value: {
    get height() { return window.__vvHeight; },
    offsetTop: 0,
    scale: 1,
    addEventListener(type, listener) {
      (window.__vvListeners = window.__vvListeners || {})[type] =
        (window.__vvListeners[type] || []).concat([listener]);
    },
    removeEventListener() {},
  },
  configurable: true,
  writable: true,
});
window.__fireVV = (type) => {
  for (const l of (window.__vvListeners || {})[type] || []) l({ type });
};
"""

MEASURE = """
() => {
  const stage = document.querySelector('[data-ds-check="ask-74-voice"]');
  const conv = stage.querySelector('.mds-ask-panel-conversation');
  const writing = stage.querySelector('.mds-ask-panel-writing');
  const answers = [...conv.querySelectorAll('.mds-ask-answer')];
  const last = answers[answers.length - 1];
  const r = (e) => e.getBoundingClientRect();
  return {
    inset: getComputedStyle(writing).marginBlockEnd,
    convBottom: Math.round(r(conv).bottom * 10) / 10,
    writingTop: Math.round(r(writing).top * 10) / 10,
    scrollTop: Math.round(conv.scrollTop * 10) / 10,
    maxScroll: Math.round((conv.scrollHeight - conv.clientHeight) * 10) / 10,
    lastAnswerBottom: last ? Math.round(r(last).bottom * 10) / 10 : null,
    convBottomEdge: Math.round(r(conv).bottom * 10) / 10,
    activeIsField: document.activeElement === stage.querySelector('.mds-ask-panel-field'),
  };
}
"""


def main():
    server = LocalServer(REPO / "previews" / "ds-lab")
    base = server.start() + "/standalone.html?view=catalog&tools=1"
    print("target:", base)
    report = {"target": "ds-lab standalone / القرار 74(ج) — محاكاة visualViewport", "engines": {}}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
                page.add_init_script(INIT)
                page.goto(base, wait_until="domcontentloaded", timeout=30000)
                page.wait_for_selector('[data-ds-check="ask-74-voice"] .mds-ask-panel-field', state="attached", timeout=15000)
                page.wait_for_timeout(500)
                # the board OPENS: the visible rectangle shrinks by 300.
                conv = page.locator('[data-ds-check="ask-74-voice"] .mds-ask-panel-conversation')
                conv.evaluate("el => { el.scrollTop = el.scrollHeight; }")
                page.wait_for_timeout(200)
                page.evaluate("() => { window.__vvHeight = window.innerHeight - 300; }")
                page.evaluate("() => window.__fireVV('resize')")
                page.wait_for_timeout(700)
                opened = page.evaluate(MEASURE)
                # a tap on INERT text: the field keeps focus (the board stays).
                field = page.locator('[data-ds-check="ask-74-voice"] .mds-ask-panel-field')
                field.click()
                page.wait_for_timeout(150)
                focused = page.evaluate(MEASURE)
                inert = page.locator('[data-ds-check="ask-74-voice"] .mds-ask-answer-body p').first
                inert.click()
                page.wait_for_timeout(200)
                afterTap = page.evaluate(MEASURE)
                # a deliberate downward swipe (>= 24): the board closes.
                page.touchscreen.tap(180, 400)  # settle
                page.wait_for_timeout(150)
                field.click()
                page.wait_for_timeout(150)
                cdp = None
                # a real touch swipe: pointer events (constructible on
                # both engines): touch press → move down 40
                page.evaluate(
                    """() => {
                      const conv = document.querySelector('[data-ds-check="ask-74-voice"] .mds-ask-panel-conversation');
                      conv.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerType: 'touch', pointerId: 7, clientX: 180, clientY: 300, isPrimary: true }));
                      conv.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, cancelable: true, pointerType: 'touch', pointerId: 7, clientX: 180, clientY: 340, isPrimary: true }));
                    }"""
                )
                page.wait_for_timeout(200)
                afterSwipe = page.evaluate(MEASURE)
                # a shallow drift (10px): the board stays.
                field.click()
                page.wait_for_timeout(150)
                page.evaluate(
                    """() => {
                      const conv = document.querySelector('[data-ds-check="ask-74-voice"] .mds-ask-panel-conversation');
                      conv.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerType: 'touch', pointerId: 8, clientX: 180, clientY: 300, isPrimary: true }));
                      conv.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, cancelable: true, pointerType: 'touch', pointerId: 8, clientX: 180, clientY: 310, isPrimary: true }));
                      conv.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerType: 'touch', pointerId: 8, isPrimary: true }));
                    }"""
                )
                page.wait_for_timeout(200)
                afterDrift = page.evaluate(MEASURE)

                g = lambda d, k, f: d.get(k) if d.get(k) is not None else f
                ok = (
                    g(opened, "inset", "") in ("300px", "300.0px")
                    and abs(g(opened, "convBottom", 0) - g(opened, "writingTop", 99)) <= 1.5
                    and abs(g(opened, "scrollTop", -1) - g(opened, "maxScroll", -2)) <= 1.5
                    and g(opened, "lastAnswerBottom", 99999) <= g(opened, "convBottomEdge", 0) + 1.5
                    and g(afterTap, "activeIsField", False) is True
                    and g(afterSwipe, "activeIsField", True) is False
                    and g(afterDrift, "activeIsField", False) is True
                )
                report["engines"][engine] = {
                    "pass": ok,
                    "opened": opened,
                    "focused": focused,
                    "afterTap": afterTap,
                    "afterSwipe": afterSwipe,
                    "afterDrift": afterDrift,
                }
                print(f"--- {engine} ---")
                print("opened:", json.dumps(opened, ensure_ascii=False))
                print("afterTap activeIsField:", afterTap.get("activeIsField"))
                print("afterSwipe activeIsField:", afterSwipe.get("activeIsField"))
                print("afterDrift activeIsField:", afterDrift.get("activeIsField"))
                page.close()
        all_pass = all(v["pass"] for v in report["engines"].values())
        report["pass"] = all_pass
        report["awaiting_owner_eye"] = [
            "افتح «اسأل مايكرو» على iPhone 13 ← تأكد أن مربع الكتابة يتبع حافة لوحة المفاتيح فلا يقفز ولا يختفي خلفها (visualViewport حقيقي)",
            "لوحة مفاتيح الجهاز مفتوحة وأنت في أسفل المحادثة ← آخر رسالة تبقى ظاهرة فوق المربع",
            "اضغط على نص جواب خامد ← لوحة المفاتيح لا تُغلق، واسحب لأسفل ← تُغلق",
        ]
        out = REPO / "reports" / "ds-standard" / "probe-74g-ask-keyboard.json"
        out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
        print("PASS" if all_pass else "FAIL")
        return 0 if all_pass else 1
    finally:
        server.stop()


if __name__ == "__main__":
    sys.exit(main())
