#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-contactbar-sticky.py — دليل توثيق التصاق ContactBar (القسم 6،
السوق 2.1.7): القياسات التي وُثّقت في README — ارتفاع الشريط 76 مع الزرين،
والتثبيت fixed على الحافة السفلية، وبلا حركة مع التمرير — على المحركين.

يعمل على عينة الالتصاق في جناح التوصيل (lab-contact-sticky-stage) وعلى
عينة M-09 في جناح السوق إن وُجدت (المساحة المحجوزة تحت المحتوى بارتفاع
الشريط حتى لا يغطيه).
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, apply_webkit_env, LocalServer  # noqa: E402

MEASURE_JS = """
() => {
  const bars = [...document.querySelectorAll('.mds-contact-bar--sticky')];
  const out = [];
  for (const bar of bars) {
    const cs = getComputedStyle(bar);
    const r = bar.getBoundingClientRect();
    const stage = bar.closest('.lab-contact-sticky-stage');
    const sr = stage ? stage.getBoundingClientRect() : null;
    const spacer = bar.previousElementSibling;
    const row = bar.querySelector('.mds-contact-bar-row');
    const kids = row ? [...row.children].map(k => {
      const kr = k.getBoundingClientRect();
      return { tag: k.tagName, w: Math.round(kr.width * 10) / 10, h: Math.round(kr.height * 10) / 10, top: Math.round(kr.top * 10) / 10 };
    }) : [];
    out.push({
      cls: bar.className,
      position: cs.position,
      bottom: cs.bottom, insetInline: cs.insetInline,
      zIndex: cs.zIndex,
      height: Math.round(r.height * 10) / 10,
      width: Math.round(r.width * 10) / 10,
      topBeforeScroll: Math.round(r.top * 10) / 10,
      stageBottomGap: sr ? Math.round((sr.bottom - r.bottom) * 10) / 10 : null,
      insideStage: !!stage,
      buttons: bar.querySelectorAll('button, a').length,
      rowKids: kids,
      rowOneLine: kids.length === 2 ? Math.abs(kids[0].top - kids[1].top) < 1.5 : null,
      spacer: spacer ? { cls: spacer.className || spacer.tagName,
                         height: Math.round(spacer.getBoundingClientRect().height * 10) / 10 } : null,
    });
  }
  return out;
}
"""

SCROLL_THEN_REMEASURE_JS = """
() => {
  const scroller = document.scrollingElement || document.documentElement;
  scroller.scrollTop = 400;
  const bar = document.querySelector('.mds-contact-bar--sticky');
  if (!bar) return null;
  const r = bar.getBoundingClientRect();
  const stage = bar.closest('.lab-contact-sticky-stage');
  const sr = stage ? stage.getBoundingClientRect() : null;
  return { topAfterScroll: Math.round(r.top * 10) / 10,
           height: Math.round(r.height * 10) / 10,
           stageBottomGapAfter: sr ? Math.round((sr.bottom - r.bottom) * 10) / 10 : null };
}
"""


def main():
    server = LocalServer(REPO / "previews" / "ds-lab")
    base = server.start() + "/standalone.html"
    print("target:", base)
    report = {"target": "ds/lab standalone", "engines": {}}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 360, "height": 780})
                page.goto(f"{base}?view=catalog&tools=1")
                page.wait_for_selector("[data-ds-check]", state="attached", timeout=8000)
                page.wait_for_timeout(500)
                bars = page.evaluate(MEASURE_JS)
                after = page.evaluate(SCROLL_THEN_REMEASURE_JS)
                engine_out = {"bars": bars, "afterScroll": after, "pass": False}
                two_button_bar = next((b for b in bars if b.get("buttons", 0) >= 2), None)
                if two_button_bar:
                    h = two_button_bar["height"]
                    fixed = two_button_bar["position"] == "fixed"
                    bottom0 = two_button_bar["bottom"] == "0px"
                    gap0 = two_button_bar["stageBottomGap"] in (0, 1)
                    gap_after = (after or {}).get("stageBottomGapAfter")
                    stays_pinned = gap_after is not None and abs(gap_after - two_button_bar["stageBottomGap"]) < 1.5
                    one_line = two_button_bar.get("rowOneLine")
                    # التصاق سليم: fixed على الحافة، لا يتحرك مع تمرير الصفحة
                    # نسبةً لمسرحه (المسافة لقاع المسرح ثابتة)، والصف سطر واحد
                    # في 100% (التوصيل 4.5 بند 6: «200%: الزران صفان»)
                    engine_out["pass"] = fixed and bottom0 and stays_pinned and one_line is True
                    engine_out["measured"] = {
                        "height": h, "position": two_button_bar["position"],
                        "bottom": two_button_bar["bottom"],
                        "stageBottomGap": two_button_bar["stageBottomGap"],
                        "stageBottomGapAfterScroll": gap_after,
                        "rowOneLine": one_line,
                        "rowKids": two_button_bar.get("rowKids"),
                        "buttons": two_button_bar["buttons"],
                    }
                report["engines"][engine] = engine_out
                print(f"--- {engine} ---")
                for b in bars:
                    print("bar:", json.dumps(b, ensure_ascii=False))
                print("afterScroll:", json.dumps(after, ensure_ascii=False))
                print(engine.upper(), "PASS" if engine_out["pass"] else "FAIL")
                page.close()
    finally:
        server.stop()
    out = REPO / "reports" / "ds-a14" / "probe-contactbar-sticky.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    ok = all(e.get("pass") for e in report["engines"].values()) and report["engines"]
    print("VERDICT:", "ALL PASS" if ok else "FAIL")
    print("report:", out)
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
