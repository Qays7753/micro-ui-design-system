#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار القرار 78(د) — صف الحركة يعرض التاريخ وحده، بالمحركين.

(أ) الصف الأول (بحديقة movement-row-78d): خانة الذيل تقرأ التاريخ
    («الخميس 24/12») معزولاً LTR (bdi dir=ltr)، ولا شيء من الوقت في
    الصف كله (لا نمط ساعة:دقيقة، ولا «صباحاً/مساءً»).
(ب) الصف الثاني (محفوظ بلا خط ذيل): لا خانة فارغة أصلاً — عمود
    النهاية ينتهي عند المبلغ (عنصر واحد).
(ج) خط 100% و200% في كل محرك، والجذر يُتحقق منه قبل كل قياس.

الناتج: reports/review-phone/probe-158-movement-date.json
"""
import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

STANDALONE = REPO / "previews" / "ds-lab" / "standalone.html"
OUT = REPO / "reports" / "review-phone" / "probe-158-movement-date.json"

MEASURE_JS = """() => {
  const garden = document.querySelector('[data-ds-check="movement-row-78d"]');
  if (!garden) return null;
  const rows = Array.from(garden.querySelectorAll('.mds-movement-row'));
  if (rows.length !== 2) return { rowCount: rows.length };
  const read = (row) => {
    const slot = row.querySelector('.mds-object-row-time');
    const end = row.querySelector('.mds-object-row-end');
    return {
      slotText: slot ? slot.textContent : null,
      slotBdi: slot ? (slot.querySelector('bdi[dir="ltr"]') || {}).textContent ?? null : null,
      endChildren: end ? end.children.length : 0,
      rowText: row.textContent,
      aria: row.getAttribute('aria-label'),
    };
  };
  return { rows: rows.map(read) };
}"""


def run_one(engine, font):
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
        page.goto(STANDALONE.as_uri() + "?view=catalog", wait_until="load")
        wait_lab_ready(page)
        page.wait_for_selector('[data-ds-check="movement-row-78d"] .mds-movement-row', timeout=30000)
        if font == 200:
            page.add_style_tag(content="html{font-size:32px}")
        page.wait_for_timeout(300)
        root_font = page.evaluate("() => getComputedStyle(document.documentElement).fontSize")
        m = page.evaluate(MEASURE_JS)
        page.close()
    return {"engine": engine, "font": font, "rootFont": root_font, "measure": m}


CLOCK = re.compile(r"\d{1,2}:\d{2}")


def judge(row):
    bad = []
    tag = f"{row['engine']}/{row['font']}%"
    m = row["measure"]
    expected_root = "16px" if row["font"] == 100 else "32px"
    if row["rootFont"] != expected_root:
        bad.append(f"{tag}/root-font={row['rootFont']} (المتوقع {expected_root})")
    if not m:
        bad.append(f"{tag}/garden-missing")
        return bad
    if m.get("rowCount") is not None:
        bad.append(f"{tag}/rows={m['rowCount']} (المتوقع 2)")
        return bad
    r1, r2 = m["rows"]
    # (أ) التاريخ وحده: الخانة تقرأه معزولاً، ولا وقت في الصف كله
    if not r1["slotText"] or "24/12" not in r1["slotText"]:
        bad.append(f"{tag}/row1-slot={r1['slotText']!r} (المتوقع التاريخ «الخميس 24/12»)")
    if not r1["slotBdi"] or "24/12" not in r1["slotBdi"]:
        bad.append(f"{tag}/row1-bdi={r1['slotBdi']!r} (المتوقع عزل LTR للتاريخ)")
    if CLOCK.search(r1["rowText"] or ""):
        bad.append(f"{tag}/row1-carries-a-time: {CLOCK.search(r1['rowText']).group(0)}")
    if "صباح" in (r1["rowText"] or "") or "مساء" in (r1["rowText"] or ""):
        bad.append(f"{tag}/row1-carries-am/pm words")
    # (ب) الصف بلا ذيل: لا خانة فارغة — عمود النهاية عنصر واحد (المبلغ)
    if r2["slotText"] is not None:
        bad.append(f"{tag}/row2-empty-slot={r2['slotText']!r} (المتوقع لا خانة أصلاً)")
    if r2["endChildren"] != 1:
        bad.append(f"{tag}/row2-end-children={r2['endChildren']} (المتوقع 1: المبلغ وحده)")
    return bad


def main():
    rows_all, bad = [], []
    for engine in ("chromium", "webkit"):
        for font in (100, 200):
            row = run_one(engine, font)
            rows_all.append(row)
            b = judge(row)
            bad.extend(b)
            m = row["measure"]
            if m and m.get("rows"):
                print(f"{row['engine']} {row['font']}%: root={row['rootFont']} "
                      f"row1-slot={m['rows'][0]['slotText']!r} row2-end-children={m['rows'][1]['endChildren']} "
                      f"{'OK' if not b else 'BAD ' + '; '.join(b[:3])}")
            else:
                print(f"{row['engine']} {row['font']}%: GARDEN MISSING")
    out = {"rows": rows_all, "bad": bad, "verdict": "PASS" if not bad else f"FAIL({len(bad)})"}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print("WROTE", OUT)
    print("VERDICT:", out["verdict"])
    for b in bad:
        print("  BAD:", b)
    return 0 if not bad else 1


if __name__ == "__main__":
    sys.exit(main())
