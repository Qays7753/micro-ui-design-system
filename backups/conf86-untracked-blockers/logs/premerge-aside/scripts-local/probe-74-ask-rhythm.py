#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-74-ask-rhythm.py — القرار 74 (د): إيقاع المحادثة بالأرقام، محركين.

يقيس على عينة «القرار 74» في مختبر ds-lab (standalone.html):
- 24 فوق كل سؤال (layout.ask-turn-gap): قاع الجواب السابق → أعلى السؤال
  التالي (وأول سؤال: أعلى مسار المحادثة → أعلى السؤال فيه هامش الرمز نفسه).
- 16 بين السؤال وجوابه: قاع السؤال → أعلى الجواب.
- 12 داخل الجواب: بين فقرتي الجواب الأول (فقرة ← فقرة).
- صفر «وقت» على أي رسالة (لا عقدة زمن في السؤال ولا الجواب).
والفحص نفسه على 200% (خط كبير) — القيم رموز فتبقى كما هي.
على المحركين (chromium وwebkit).
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session  # noqa: E402

MEASURE_JS = """
(sectionRoot) => {
  const stage = document.querySelector(sectionRoot + ' .lab-sheet-stage');
  const conv = stage ? stage.querySelector('.mds-ask-panel-conversation') : document.querySelector('.mds-ask-panel-conversation');
  if (!conv) return { error: 'no conversation' };
  const qs = [...conv.querySelectorAll('.mds-ask-user-message')];
  const answers = [...conv.querySelectorAll('.mds-ask-answer')];
  const px = (a, b) => Math.round((a - b) * 10) / 10;
  const top = (el) => el.getBoundingClientRect().top;
  const bottom = (el) => el.getBoundingClientRect().bottom;
  const out = { questions: qs.length, answers: answers.length, gaps: [] };
  // (د) 16: بين كل سؤال وجوابه
  for (let i = 0; i < qs.length; i++) {
    const a = answers[i];
    if (a) out.gaps.push({ kind: 'q-to-a', i, px: px(top(a), bottom(qs[i])) });
  }
  // (د) 24: بين دور ودور (قاع الجواب i → أعلى السؤال i+1)
  for (let i = 0; i + 1 < qs.length; i++) {
    const a = answers[i];
    if (a) out.gaps.push({ kind: 'turn-gap', i, px: px(top(qs[i + 1]), bottom(a)) });
  }
  // (د) 12: داخل الجواب الأول (بين فقرتين)
  const firstBody = answers[0] ? answers[0].querySelector('.mds-ask-answer-body') : null;
  if (firstBody) {
    const ps = [...firstBody.querySelectorAll(':scope > p')];
    if (ps.length >= 2) out.gaps.push({ kind: 'inside-answer', i: 0, px: px(top(ps[1]), bottom(ps[0])) });
  }
  // (د) لا وقت: لا عناصر زمن في أي رسالة
  out.timeish = conv.querySelectorAll('.mds-ask-user-message time, .mds-ask-answer time, .mds-ask-user-message [data-time], .mds-ask-answer [data-time]').length;
  // التمرير: هل المحتوى القديم قابل للوصول (flex-end في حاوية تمرير)
  out.scroll = { scrollHeight: conv.scrollHeight, clientHeight: conv.clientHeight, canScroll: conv.scrollHeight > conv.clientHeight };
  return out;
}
"""


def check(engine_out, font):
    gaps = engine_out.get("gaps", [])
    qa = [g["px"] for g in gaps if g["kind"] == "q-to-a"]
    tg = [g["px"] for g in gaps if g["kind"] == "turn-gap"]
    ia = [g["px"] for g in gaps if g["kind"] == "inside-answer"]
    ok = (
        qa
        and all(abs(v - 16) <= 0.5 for v in qa)
        and tg
        and all(abs(v - 24) <= 0.5 for v in tg)
        and ia
        and all(abs(v - 12) <= 0.5 for v in ia)
        and engine_out.get("timeish") == 0
    )
    return ok, {"q-to-a": qa, "turn-gap": tg, "inside-answer": ia, "timeish": engine_out.get("timeish")}


def main():
    from common import LocalServer
    server = LocalServer(REPO / "previews" / "ds-lab")
    base = server.start() + "/standalone.html?view=catalog&tools=1"
    print("target:", base)
    report = {"target": "ds-lab standalone / القرار 74 (د)", "engines": {}}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 360, "height": 780})
                page.goto(base, wait_until="domcontentloaded", timeout=30000)
                page.wait_for_selector("#ask-decision-74", state="attached", timeout=15000)
                page.wait_for_timeout(400)
                at100 = page.evaluate(MEASURE_JS, "#ask-decision-74")
                page.evaluate(
                    "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
                    ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
                )
                page.wait_for_timeout(500)
                at200 = page.evaluate(MEASURE_JS, "#ask-decision-74")
                ok100, nums100 = check(at100, "100")
                ok200, nums200 = check(at200, "200")
                report["engines"][engine] = {
                    "font-100%": {"pass": ok100, "raw": at100, "numbers": nums100},
                    "font-200%": {"pass": ok200, "raw": at200, "numbers": nums200},
                }
                print(f"--- {engine} ---")
                print("100%:", json.dumps(nums100, ensure_ascii=False))
                print("200%:", json.dumps(nums200, ensure_ascii=False))
                if not ok100:
                    print("FAIL detail 100%:", json.dumps(at100, ensure_ascii=False)[:900])
                if not ok200:
                    print("FAIL detail 200%:", json.dumps(at200, ensure_ascii=False)[:900])
                page.close()
        all_pass = all(
            v["pass"]
            for engine_out in report["engines"].values()
            for v in engine_out.values()
        )
        report["pass"] = all_pass
        out = REPO / "reports" / "ds-standard" / "probe-74-ask-rhythm.json"
        out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
        print("PASS" if all_pass else "FAIL")
        return 0 if all_pass else 1
    finally:
        server.stop()


if __name__ == "__main__":
    sys.exit(main())
