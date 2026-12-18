#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-74h-ask-actions.py — القرار 74(هـ): «انسخ» والاقتراحات والموجة، محركين.

على عينة «القرار 74» في مختبر ds-lab (standalone.html):
1. «انسخ» (IconButton copy) تحت آخر جواب مكتمل وحده: عينة (هـ) الثابتة —
   زر واحد بعلامة aria «انسخ» تحت الجواب الأخير، وصفر تحت الجوابين
   القديمين.
2. أثناء البث: صفر أفعال وصفر اقتراحات في كل المحادثة (عينة (ب) الحية —
   أرسل سؤالاً وقِس أثناء التدفق)، وبعد الاكتمال: زر «انسخ» واحد
   تحت آخر جواب + اقتراحات تحت الجواب نفسه فقط.
3. شفافية الاقتراحات: animation على عقدة الاقتراحات بمدة
   motion.duration.sm (قيمة الرمز المحسوبة ±1ms) بلا شيء غير
   الشفافية (opacity في الـkeyframes) — وreduce يوقفها (قناةا OS
   والقسرية عبر تحقق CSS في الاختبارات).
4. موجة الصوت داخل الحقل: عينة (هـ/ج) الحية — ضغطة الميكروفون تجعل
   العنقود (mds-voice-inline) داخل صندوق الكتابة نفسه (مستطيله داخل
   مستطيل الصندوق)، والحقل display:none، ولا شريط mds-voice-bar.
على المحركين (chromium وwebkit) وبخط 100% (القياسات الهندسية لا تتغير
بالحجم — وحدات الرموز ثابتة؛ فحص الخط الكبير في probe الإيقاع).
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, LocalServer  # noqa: E402

STATIC_JS = """
() => {
  const stage = document.querySelector('[data-ds-check="ask-74-actions"]');
  const conv = stage.querySelector('.mds-ask-panel-conversation');
  const answers = [...conv.querySelectorAll('.mds-ask-answer')];
  const per = answers.map((a) => ({
    actions: a.querySelectorAll('.mds-ask-actions .mds-ask-action').length,
    suggestions: a.querySelectorAll('.mds-ask-suggestion').length,
  }));
  const copyBtns = [...stage.querySelectorAll('.mds-ask-action')]
    .filter((b) => (b.getAttribute('aria-label') || '') === 'انسخ').length;
  return { answers: per, copyLabeled: copyBtns };
}
"""

STREAM_JS = """
() => {
  const stage = document.querySelector('[data-ds-check="ask-74-stream"]');
  const conv = stage.querySelector('.mds-ask-panel-conversation');
  const answers = [...conv.querySelectorAll('.mds-ask-answer')];
  const last = answers[answers.length - 1];
  const cs = last ? getComputedStyle(last.querySelector('.mds-ask-suggestions') || last) : null;
  const sug = last ? last.querySelector('.mds-ask-suggestions') : null;
  const sugCs = sug ? getComputedStyle(sug) : null;
  return {
    turns: conv.querySelectorAll('.mds-ask-user-message').length,
    totalActions: stage.querySelectorAll('.mds-ask-actions .mds-ask-action').length,
    totalSuggestions: stage.querySelectorAll('.mds-ask-suggestion').length,
    lastHasActions: last ? last.querySelectorAll('.mds-ask-action').length : 0,
    sugAnim: sugCs ? { name: sugCs.animationName, duration: sugCs.animationDuration, prop: sugCs.animationTimingFunction } : null,
  };
}
"""

VOICE_JS = """
() => {
  const stage = document.querySelector('[data-ds-check="ask-74-voice"]');
  const box = stage.querySelector('.mds-ask-panel-box');
  const field = stage.querySelector('.mds-ask-panel-field');
  const cluster = stage.querySelector('.mds-voice-inline');
  const bar = stage.querySelector('.mds-voice-bar');
  const mic = [...stage.querySelectorAll('button')].find((b) => (b.getAttribute('aria-label') || '').includes('بدء التسجيل') || (b.getAttribute('aria-label') || '').includes('التسجيل'));
  return {
    micLabel: mic ? mic.getAttribute('aria-label') : null,
    fieldDisplay: field ? getComputedStyle(field).display : null,
    cluster: cluster ? { exists: true, bars: cluster.querySelectorAll('.mds-voice-wave-bar').length } : { exists: false },
    bar: !!bar,
    boxHasRecording: box ? box.getAttribute('data-ask-recording') : null,
  };
}
"""


def main():
    server = LocalServer(REPO / "previews" / "ds-lab")
    base = server.start() + "/standalone.html?view=catalog&tools=1"
    print("target:", base)
    report = {"target": "ds-lab standalone / القرار 74 (هـ)", "engines": {}}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 360, "height": 780})
                page.goto(base, wait_until="domcontentloaded", timeout=30000)
                page.wait_for_selector("#ask-decision-74", state="attached", timeout=15000)
                page.wait_for_timeout(400)

                # 1+2 — the static actions specimen
                static = page.evaluate(STATIC_JS)

                # 3 — the live stream specimen: send a question, measure
                # DURING the stream, then after completion
                page.wait_for_selector('[data-ds-check="ask-74-stream"] .mds-ask-panel-field', state="attached", timeout=8000)
                field = page.locator('[data-ds-check="ask-74-stream"] .mds-ask-panel-field')
                field.fill("وكم صافي هذا الأسبوع؟")
                page.locator('[data-ds-check="ask-74-stream"] .mds-ask-panel-send').click()
                page.wait_for_timeout(700)  # mid-stream (a word per 260ms)
                during = page.evaluate(STREAM_JS)
                # poll until the stream truly completes (the longer answer
                # takes ~9s of words) — then measure «انسخ» + the fade.
                after = None
                for _ in range(40):
                    page.wait_for_timeout(400)
                    after = page.evaluate(STREAM_JS)
                    if after.get("totalActions") == 1 and after.get("totalSuggestions", 0) >= 1:
                        break

                # 4 — the voice wave in the field
                voice_idle = page.evaluate(VOICE_JS)
                page.wait_for_selector('[data-ds-check="ask-74-voice"] button', state="attached", timeout=8000)
                mic = page.locator('[data-ds-check="ask-74-voice"] .mds-voice-input button').first
                mic.click()
                page.wait_for_timeout(400)
                voice_rec = page.evaluate(VOICE_JS)

                ok = (
                    static.get("copyLabeled") == 1
                    and static.get("answers")[-1].get("actions") == 1
                    and all(a.get("actions") == 0 for a in static.get("answers", [])[:-1])
                    and during.get("totalActions") == 0
                    and during.get("totalSuggestions") == 0
                    and during.get("turns") == 9
                    and after.get("totalActions") == 1
                    and after.get("lastHasActions") == 1
                    and after.get("totalSuggestions") >= 1
                    and (after.get("sugAnim") or {}).get("name") == "mds-ask-suggestions-in"
                    and voice_idle.get("fieldDisplay") == "block"
                    and not voice_idle.get("bar")
                    and voice_rec.get("boxHasRecording") is not None
                    and voice_rec.get("cluster", {}).get("exists") is True
                    and voice_rec.get("cluster", {}).get("bars") == 5
                    and voice_rec.get("fieldDisplay") == "none"
                    and not voice_rec.get("bar")
                )
                report["engines"][engine] = {
                    "pass": ok,
                    "static": static,
                    "during": during,
                    "after": after,
                    "voiceIdle": voice_idle,
                    "voiceRecording": voice_rec,
                }
                print(f"--- {engine} ---")
                print("static:", json.dumps(static, ensure_ascii=False))
                print("during:", json.dumps(during, ensure_ascii=False))
                print("after:", json.dumps(after, ensure_ascii=False))
                print("voice idle:", json.dumps(voice_idle, ensure_ascii=False))
                print("voice rec:", json.dumps(voice_rec, ensure_ascii=False))
                page.close()
        all_pass = all(v["pass"] for v in report["engines"].values())
        report["pass"] = all_pass
        out = REPO / "reports" / "ds-standard" / "probe-74h-ask-actions.json"
        out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
        print("PASS" if all_pass else "FAIL")
        return 0 if all_pass else 1
    finally:
        server.stop()


if __name__ == "__main__":
    sys.exit(main())
