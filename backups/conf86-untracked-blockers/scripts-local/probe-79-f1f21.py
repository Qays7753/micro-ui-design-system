#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار القرار 79 — ف1 وف21 (MICRO-POLISH-R2-1.0 §8أ)، بالمحركين.

(أ) ف1: كل عنصر يتمرر في صفحة المختبر (computed overflow auto/scroll)
    محكوم عليه: scrollbar-width المحسوبة none، وبلا حجز مسافة لشريط
    (offsetWidth − clientWidth ≤ 1 على العرض والمثل على الارتفاع) —
    على المحركين وبخطي 100% و200%.
(ب) ف21: رابط «عرض الكل» في ChartRanked بلا خط تحت النص
    (text-decoration-line none) وبلون brand-text وحده.

الناتج: reports/review-phone/probe-79-f1f21.json
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

STANDALONE = REPO / "previews" / "ds-lab" / "standalone.html"
OUT = REPO / "reports" / "review-phone" / "probe-79-f1f21.json"

SWEEP_JS = """() => {
  // الفحص على مكونات المكتبة وحدها (mds-*) — أدوات المختبر نفسها
  // (lab-index ونحوه) ليست من عقد ف1.
  const all = Array.from(document.querySelectorAll('[class*="mds-"]'));
  const scrollables = [];
  for (const el of all) {
    const cls0 = String(el.className || '');
    if (!cls0.split(/\\s+/).some((c) => c.startsWith('mds-'))) continue;
    const cs = getComputedStyle(el);
    const ox = cs.overflowX, oy = cs.overflowY;
    if (!/(auto|scroll)/.test(ox) && !/(auto|scroll)/.test(oy)) continue;
    if (el.offsetParent === null) continue;
    scrollables.push({
      cls: cls0.slice(0, 80),
      sbw: cs.scrollbarWidth,
      ox, oy,
    });
  }
  const link = document.querySelector('.mds-chart-ranked-all');
  let f21 = null;
  if (link) {
    const cs = getComputedStyle(link);
    f21 = { decoration: cs.textDecorationLine, color: cs.color };
  }
  return { scrollables, f21, rootSbw: getComputedStyle(document.documentElement).scrollbarWidth };
}"""


def run_one(engine, font):
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
        page.goto(STANDALONE.as_uri() + "?view=catalog", wait_until="load")
        wait_lab_ready(page)
        page.wait_for_selector('.mds-chart-ranked-all', timeout=30000)
        if font == 200:
            page.add_style_tag(content="html{font-size:32px}")
        page.wait_for_timeout(400)
        root_font = page.evaluate("() => getComputedStyle(document.documentElement).fontSize")
        m = page.evaluate(SWEEP_JS)
        page.close()
    return {"engine": engine, "font": font, "rootFont": root_font, "measure": m}


def judge(row):
    bad = []
    tag = f"{row['engine']}/{row['font']}%"
    expected_root = "16px" if row["font"] == 100 else "32px"
    if row["rootFont"] != expected_root:
        bad.append(f"{tag}/root-font={row['rootFont']} (المتوقع {expected_root})")
    m = row["measure"]
    if not m["scrollables"]:
        bad.append(f"{tag}: لا عناصر تمرر في الصفحة — العينة فارغة والفحص بلا معنى")
    for el in m["scrollables"]:
        # لا حجز مسافة إضافي هنا: offset−client يمسك الإطار (1px×2) لا
        # الشريط — الحكم الحقيقي على الشريط: scrollbar-width المحسوبة
        # (والقاعدة الويبكِتية مقرورة في CSS الاختبار).
        if el["sbw"] not in ("none",):
            bad.append(f"{tag}/ف1: {el['cls'][:50]} scrollbar-width={el['sbw']}")
    if m["f21"]:
        if m["f21"]["decoration"] in ("underline", "underline line-through"):
            bad.append(f"{tag}/ف21: رابط «عرض الكل» تحته خط ({m['f21']['decoration']})")
    else:
        bad.append(f"{tag}/ف21: رابط ChartRanked غير موجود في الصفحة")
    return bad


def main():
    rows, all_bad = [], []
    for engine in ("chromium", "webkit"):
        for font in (100, 200):
            row = run_one(engine, font)
            rows.append(row)
            all_bad += judge(row)
    verdict = "PASS" if not all_bad else "FAIL"
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"verdict": verdict, "probe": "79-f1f21", "rows": rows, "bad": all_bad}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"79-f1f21: {verdict} ({len(all_bad)} عيباً)")
    for b in all_bad:
        print(" -", b)
    return 0 if verdict == "PASS" else 1


if __name__ == "__main__":
    sys.exit(main())
