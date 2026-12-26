#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a4r4-probe-time-gap.py — قياس الفراغ بين الرقم والحرف (الجزء 1 بند 1
من أمر 26/12/2026 — لا يُحذف ولا يُضعف).

الاستعمال: uv run python scripts-local/a4r4-probe-time-gap.py [engine]

يفتح مختبر المكتبة (previews/ds-lab/standalone.html) ويقيس، لكل محرك
وبعرضين 360 و320، المسافة المرسومة فعلاً بين أقصى الرقم وأقرب حرف ص/م
على يساره في:
  - رقائق SlotPicker («9:00 ص») — الزر flex: قبل الإصلاح كان الفراغ
    يضيع فيصير النص «9:00ص» (0px)؛
  - نص حقل TimePicker («4:00 م») — الشاهد السليم؛
  - رقاقة لحظة DayTimeline («4:00 م · سلمى الحوراني») — نفس علة flex.

الحكم: PASS حين تكون كل مسافة مقاسة أكبر من صفر.
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, wait_lab_ready  # noqa: E402

ENGINE = sys.argv[1] if len(sys.argv) > 1 else "chromium"
WIDTHS = [360, 320]
OUT_DIR = REPO / "logs" / "a4r4-time-gap"

MEASURE_JS = """
() => {
  const out = [];
  const AR = /[\\u0600-\\u06FF]/;
  // The gap is measured INSIDE the one element that holds both the bdi
  // and the letter (the bdi's own parent) — the fix guarantees that is
  // ONE inline element, not the flex container itself.
  const families = [
    ['.mds-slot-picker-slot bdi', 'slot-picker'],
    ['.mds-time-field-text bdi', 'time-picker'],
    ['.mds-day-timeline-moment-chip bdi', 'day-timeline'],
    ['.mds-day-timeline-hour bdi', 'day-timeline-hour'],
  ];
  for (const [sel, label] of families) {
    for (const bdi of document.querySelectorAll(sel)) {
      const holder = bdi.parentElement;
      if (!holder) continue;
      let letter = null;
      for (const n of holder.childNodes) {
        if (n.nodeType !== 3) continue;
        const at = n.textContent.search(AR);
        if (at < 0) continue;
        const r = document.createRange();
        r.setStart(n, at);
        r.setEnd(n, at + 1);
        const rects = r.getClientRects();
        if (rects.length) { letter = { rect: rects[0], ch: n.textContent[at] }; }
        break;
      }
      if (!letter) continue;
      const b = bdi.getBoundingClientRect();
      const gap = Math.round((b.left - letter.rect.right) * 100) / 100;
      out.push({ label, holder: holder.tagName + (holder.className ? '.' + String(holder.className).split(' ').join('.') : ''),
                 text: holder.textContent.trim().slice(0, 40),
                 letter: letter.ch, gapPx: gap });
    }
  }
  return out;
}
"""


def main():
    standalone = REPO / "previews" / "ds-lab" / "standalone.html"
    results = {}
    verdicts = []
    with browser_session(ENGINE) as session:
        for w in WIDTHS:
            page = session.page(viewport={"width": w, "height": 780},
                                device_scale_factor=3, locale="ar")
            page.goto(standalone.as_uri() + "?view=catalog")
            wait_lab_ready(page, timeout_ms=15000)
            rows = page.evaluate(MEASURE_JS)
            key = f"{ENGINE}/w{w}"
            results[key] = rows
            zero = [r for r in rows if r["gapPx"] <= 0]
            if not rows:
                results[key + "/verdict"] = "NO DATA"
                verdicts.append(f"[{key}] NO DATA")
            elif zero:
                results[key + "/verdict"] = f"FAIL: {len(zero)}/{len(rows)} zero-gap"
                verdicts.append(f"[{key}] FAIL — zero gaps: "
                                + ", ".join(f"{r['label']}={r['gapPx']}px" for r in zero[:6]))
            else:
                lo = min(r["gapPx"] for r in rows)
                results[key + "/verdict"] = f"PASS: {len(rows)} gaps > 0 (min {lo}px)"
                verdicts.append(f"[{key}] PASS — {len(rows)} gaps, min {lo}px")
            page.close()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out = OUT_DIR / f"{ENGINE}.json"
    out.write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
    print("saved", out)
    for v in verdicts:
        print(v)
    if any("FAIL" in v or "NO DATA" in v for v in verdicts):
        sys.exit(1)


if __name__ == "__main__":
    main()
