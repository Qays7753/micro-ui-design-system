#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-toolrow.py — فحص صفحة مختبر ToolRow (micro-r3-2/1-orders §1 +
§1.3 market): 320 و360، بخط 100% و200%، على المحركين.
- الصف كله ظاهر: لا فيض أفقي داخل الصف (scrollWidth <= clientWidth لكل صف).
- اللمس 48: كل زر داخل الصف ≥ 48 ارتفاعاً.
- مجموعة النهاية على حافة النهاية: offsetLeft+offsetWidth لآخر slot
  قرب حافة الصف (بلا فجوة أكبر من فراغ واحد).
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools" / "ds-gates"))
from common import browser_session, resolve_page_target  # noqa: E402

REPO = Path(__file__).resolve().parents[1]
OUT = REPO / "reports" / "review-phone" / "probe-toolrow.json"

JS = """
(sectionId) => {
  const sec = document.getElementById(sectionId);
  if (!sec) return { missing: true };
  const stage = sec.querySelector('.lab-tool-row-stage');
  const rows = [...sec.querySelectorAll('.mds-tool-row')];
  const out = { rows: [] };
  for (const row of rows) {
    const r = row.getBoundingClientRect();
    const info = {
      height: row.offsetHeight,
      scrollW: row.scrollWidth,
      clientW: row.clientWidth,
      overflowX: row.scrollWidth > row.clientWidth + 1,
      tools: [],
    };
    for (const btn of row.querySelectorAll('button')) {
      const b = btn.getBoundingClientRect();
      info.tools.push({
        label: btn.getAttribute('aria-label') || btn.textContent.trim().slice(0, 18),
        h: Math.round(b.height),
        w: Math.round(b.width),
        touch48: b.height >= 47.5,
      });
    }
    // آخر slot في النهاية قريب من حافة الصف (الفراغ بينه وبين الحافة
    // لا يتجاوز فراغ الصف + الهامش)
    const endGroup = row.querySelector('.mds-tool-row-group--end');
    if (endGroup) {
      const eg = endGroup.getBoundingClientRect();
      const stageRect = (stage ?? row.parentElement).getBoundingClientRect();
      const rtl = getComputedStyle(row).direction === 'rtl';
      /* في RTL حافة النهاية هي اليسار الفيزيائي: الفجوة من يسار المجموعة
         إلى يسار الميدان. وفي LTR من اليمين إلى اليمين. */
      const gapEnd = rtl
        ? Math.round(eg.left - stageRect.left)
        : Math.round(stageRect.left + stageRect.width - (eg.left + eg.width));
      info.endGroupGapFromStageEdge = gapEnd;
    }
    out.rows.push(info);
  }
  return out;
}
"""

SECTION_FONT_200 = """
() => {
  const root = document.documentElement;
  root.style.fontSize = '32px';
  return true;
}
"""


def run(engine: str) -> dict:
    results = {}
    with browser_session(engine) as session:
        for width in (320, 360):
            for font in (100, 200):
                page = session.page(viewport={"width": width, "height": 780})
                page.goto(resolve_page_target(None, default_dir=REPO / "previews" / "ds-lab", default_file="standalone.html") if False else f"file://{REPO / 'previews' / 'ds-lab' / 'standalone.html'}?view=catalog")
                page.wait_for_selector('.mds-tool-row', state="attached", timeout=15000)
                if font == 200:
                    page.evaluate(SECTION_FONT_200)
                data = page.evaluate(JS, "tool-row")
                market = page.evaluate(JS, "tool-row-market")
                results[f"{engine}-{width}-f{font}"] = {"orders": data, "market": market}
                page.close()
    return results


def main() -> int:
    all_results = {}
    problems = []
    for engine in ("chromium", "webkit"):
        try:
            all_results.update(run(engine))
        except Exception as exc:
            problems.append(f"{engine}: crash {exc!r}")
            continue
    for key, data in all_results.items():
        for which in ("orders", "market"):
            d = data.get(which) or {}
            if d.get("missing"):
                problems.append(f"{key}/{which}: section missing")
                continue
            for i, row in enumerate(d.get("rows", [])):
                if row["overflowX"]:
                    problems.append(f"{key}/{which}/row{i}: horizontal overflow")
                for tool in row["tools"]:
                    if not tool["touch48"]:
                        problems.append(f"{key}/{which}/row{i}: {tool['label']} height {tool['h']} < 48")
                if "endGroupGapFromStageEdge" in row:
                    gap = row["endGroupGapFromStageEdge"]
                    # الفجوة إلى حافة الميدان: بلا تثبيت دقيق — مجموعة
                    # النهاية تميل إلى الحافة (فجوة <= 20 مع الحشوة)
                    if gap > 20:
                        problems.append(f"{key}/{which}/row{i}: end group {gap}px from edge")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"results": all_results, "problems": problems}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"probe written: {OUT}")
    if problems:
        for p in problems:
            print("PROBLEM:", p)
        return 1
    print("TOOLROW PROBE OK: all rows fit, all tools touch-48, both engines, 320/360, 100%/200%")
    return 0


if __name__ == "__main__":
    sys.exit(main())
