#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-75a-list-divider.py — القرار 75(أ) + (ب): الخط الداخلي بين الصفوف، محركين.

يقيس على عينة «القرار 75» في مختبر ds-lab (standalone.html)، بخط 100% و200%:
- الخط موجود بين كل صفين متجاورين في Surface density="list" وحدها
  (content المطبوع لكل ::before).
- سماكة border.hairline (1px) ولون color.line-table (#E3E7EA) بالضبط.
- بداية الخط بعد مقدمة الصف: inset-inline-start == padding-inline + المقدمة
  وفجوتها (علامة 44: 72، أيقونة 20: 48، بلا مقدمة: 16) — ومساوية لبداية
  عمود النص في الصف نفسه (فرق ≤ 0.5px).
- نهاية الخط على نهاية المحتوى (padding-inline واحد قبل حافة الصف).
- الخط على حدود الصفين تماماً (قاع السابق == أعلى التالي).
- لا خط فوق أول صف ولا بعد آخره (سطح أحادي = صفر خطوط).
- لا خط حول عنوان فرعي بين مجموعتين (الصف بعد العنوان بلا خط).
- لا خط في السطح العادي (الصورة الضدية).
- (ب) المسافة عنوان القسم ← سطحه == 8 (كانت 12).
والقياس نفسه على 200% — القيم رموز ثابتة فتبقى كما هي.
على المحركين (chromium وwebkit) على 360×780.
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session  # noqa: E402

MEASURE_JS = """
(sectionRoot) => {
  const root = document.querySelector(sectionRoot);
  if (!root) return { error: 'no section' };
  const rows = (surf) => [...surf.querySelectorAll(':scope > [data-ds-row]')];
  const textEl = (row) => row.querySelector('.mds-object-row-text, .mds-balance-row-text, .mds-order-row-text, .mds-ledger-row-text');
  const lineOf = (row) => {
    const cs = getComputedStyle(row, '::before');
    const present = cs.content !== 'none' && cs.content !== 'normal';
    if (!present) return { present: false };
    const r = row.getBoundingClientRect();
    const t = textEl(row) ? textEl(row).getBoundingClientRect() : null;
    const startInset = parseFloat(cs.insetInlineStart);
    const width = parseFloat(cs.inlineSize);
    return {
      present: true,
      borderTop: cs.borderTopWidth,
      borderColor: cs.borderTopColor,
      startInset: Math.round(startInset * 10) / 10,
      // RTL: inline-start هو حافة اليمين — نطرحها من يمين الصف
      lineStartEdge: Math.round((r.right - startInset) * 10) / 10,
      textStartEdge: t ? Math.round(t.right * 10) / 10 : null,
      lineEndEdge: Math.round((r.right - startInset - width) * 10) / 10,
      rowLeftPlusPadding: Math.round((r.left + 16) * 10) / 10,
      topAtRowTop: true,
      insetBlock: cs.insetBlockStart,
    };
  };
  const listSurfaces = [...root.querySelectorAll('.mds-surface--list')];
  const out = { surfaces: listSurfaces.length, lists: [], sectionGap: null };

  // القوائم الخمس: علامة، أيقونة، بلا مقدمة، مختلطة، عنوان فرعي، وحيد
  const expectedInsets = [72, 48, 16, null, null, null];
  listSurfaces.forEach((surf, si) => {
    const rs = rows(surf);
    const list = { rows: rs.length, lines: [] };
    rs.forEach((row, i) => {
      const l = lineOf(row);
      if (i === 0) list.firstRowHasLine = l.present;
      list.lines.push(l);
      if (l.present) {
        const prev = rs[i - 1].getBoundingClientRect();
        const r = row.getBoundingClientRect();
        l.boundaryGap = Math.round((r.top - prev.bottom) * 10) / 10;
      }
    });
    if (expectedInsets[si] !== null && list.lines.length) {
      list.expectedFirstInset = expectedInsets[si];
    }
    out.lists.push(list);
  });

  // المختلطة (الرابعة): مقدمة كل صف من نوعه
  if (listSurfaces[3]) {
    const mixed = out.lists[3];
    const expect = [null, 48, 16, 72];
    mixed.expectedPerRow = expect;
  }

  // العنوان الفرعي: الصف الثالث (index 2) بعد <p> بلا خط، والرابع (3) بخط
  if (listSurfaces[4]) {
    const sub = out.lists[5 - 1];
    out.subHeader = { rows: sub.lines.length, rowAfterHeaderHasLine: sub.lines[2] ? sub.lines[2].present : null };
  }

  // السطح العادي (الصورة الضدية): كل الصفوف بلا خط
  const regular = [...root.querySelectorAll('.mds-surface')].filter(
    (s) => !s.classList.contains('mds-surface--list')
  );
  out.regularSurface = regular.map((surf) => rows(surf).map((r) => getComputedStyle(r, '::before').content === '""'));

  // (ب) المسافة عنوان القسم ← سطحه
  const section = root.querySelector('.mds-section');
  if (section) {
    const header = section.querySelector('.mds-section-header').getBoundingClientRect();
    const surf = section.querySelector('.mds-surface').getBoundingClientRect();
    out.sectionGap = Math.round((surf.top - header.bottom) * 10) / 10;
  }
  return out;
}
"""


def check_list(got, expected_insets, idx_label):
    """فحص قائمة واحدة: أول صف بلا خط، والبقية بخط بمقاديرها المتوقعة."""
    problems = []
    rows = got["lines"]
    if got.get("firstRowHasLine"):
        problems.append(f"{idx_label}: first row carries a line")
    for i, line in enumerate(rows):
        if i == 0:
            continue
        expected = expected_insets[i] if i < len(expected_insets) else None
        if not line.get("present"):
            problems.append(f"{idx_label} row{i}: line missing")
            continue
        if line.get("borderTop") != "1px":
            problems.append(f"{idx_label} row{i}: border {line.get('borderTop')} != 1px")
        if line.get("borderColor") != "rgb(227, 231, 234)":
            problems.append(f"{idx_label} row{i}: color {line.get('borderColor')}")
        if expected is not None and abs(line.get("startInset", 99) - expected) > 0.5:
            problems.append(f"{idx_label} row{i}: inset {line.get('startInset')} != {expected}")
        if line.get("textStartEdge") is not None and abs(line.get("lineStartEdge") - line.get("textStartEdge")) > 0.5:
            problems.append(
                f"{idx_label} row{i}: line start {line.get('lineStartEdge')} != text start {line.get('textStartEdge')}"
            )
        if abs(line.get("lineEndEdge", -99) - line.get("rowLeftPlusPadding", -1)) > 0.5:
            problems.append(
                f"{idx_label} row{i}: line end {line.get('lineEndEdge')} != content end {line.get('rowLeftPlusPadding')}"
            )
        if abs(line.get("boundaryGap", 99)) > 0.5:
            problems.append(f"{idx_label} row{i}: boundary gap {line.get('boundaryGap')}")
    return problems


def check(out):
    problems = []
    if out.get("error"):
        return [out["error"]]
    if out.get("surfaces") != 7:
        problems.append(f"surfaces: {out.get('surfaces')} != 7")
    lists = out.get("lists", [])
    if len(lists) < 7:
        problems.append(f"lists: {len(lists)} < 7")
        return problems
    # 1- العلامات: كل المقادير 72
    problems += check_list(lists[0], [None, 72, 72], "mark-list")
    # 2- الأيقونات: 48
    problems += check_list(lists[1], [None, 48, 48], "icon-list")
    # 3- بلا مقدمة: 16
    problems += check_list(lists[2], [None, 16, 16], "bare-list")
    # 4- المختلطة: أيقونة 48 ثم بلا مقدمة 16 ثم علامة 72
    problems += check_list(lists[3], [None, 48, 16, 72], "mixed-list")
    # 5- العنوان الفرعي: الثاني بخط والثالث (بعد العنوان) بلا خط والرابع بخط
    sub = lists[4]
    if sub["lines"][0].get("present"):
        problems.append("sub-header list: first row carries a line")
    if not sub["lines"][1].get("present"):
        problems.append("sub-header list: second row missing line")
    if sub["lines"][2].get("present"):
        problems.append("sub-header list: row after the sub-header CARRIES a line (must not)")
    if not sub["lines"][3].get("present"):
        problems.append("sub-header list: fourth row missing line")
    if sub["lines"][1].get("present") and abs(sub["lines"][1].get("startInset", -1) - 72) > 0.5:
        problems.append(f"sub-header list: inset {sub['lines'][1].get('startInset')} != 72")
    if sub["lines"][3].get("present") and abs(sub["lines"][3].get("startInset", -1) - 72) > 0.5:
        problems.append(f"sub-header list row3: inset {sub['lines'][3].get('startInset')} != 72")
    # 6- الوحيد: صفر خطوط
    lone = lists[5]
    if lone.get("firstRowHasLine") or any(l.get("present") for l in lone["lines"]):
        problems.append("lone-row list carries a line")
    # 7- قائمة عينة القسم (لك وعليك): صفان بعلامة — خط واحد بمقدار 72
    problems += check_list(lists[6], [None, 72], "section-specimen-list")
    # الصورة الضدية: السطح العادي بلا خطوط
    for si, surf_lines in enumerate(out.get("regularSurface", [])):
        if any(surf_lines):
            problems.append(f"regular surface {si} carries a line")
    # (ب) المسافة 8
    if out.get("sectionGap") is None or abs(out["sectionGap"] - 8) > 0.5:
        problems.append(f"section title→surface gap {out.get('sectionGap')} != 8")
    return problems


def main():
    from common import LocalServer

    server = LocalServer(REPO / "previews" / "ds-lab")
    base = server.start() + "/standalone.html?view=catalog&tools=1"
    print("target:", base)
    report = {"target": "ds-lab standalone / القرار 75(أ) الخط الداخلي + (ب) المسافة 8", "engines": {}}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 360, "height": 780})
                page.goto(base, wait_until="domcontentloaded", timeout=30000)
                page.wait_for_selector("#decision-75-divider", state="attached", timeout=15000)
                page.wait_for_timeout(400)
                at100 = page.evaluate(MEASURE_JS, "#decision-75-divider")
                page.evaluate(
                    "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
                    ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
                )
                page.wait_for_timeout(500)
                at200 = page.evaluate(MEASURE_JS, "#decision-75-divider")
                problems100, problems200 = check(at100), check(at200)
                report["engines"][engine] = {
                    "font-100%": {"pass": not problems100, "problems": problems100,
                                  "raw": at100},
                    "font-200%": {"pass": not problems200, "problems": problems200,
                                  "raw": at200},
                }
                print(f"--- {engine} ---")
                print("100%:", "PASS" if not problems100 else problems100)
                print("200%:", "PASS" if not problems200 else problems200)
                if not problems100:
                    m = at100["lists"][1]["lines"][1]
                    print(f"  icon line: inset={m['startInset']} border={m['borderTop']} color={m['borderColor']} "
                          f"lineStart={m['lineStartEdge']} textStart={m['textStartEdge']} lineEnd={m['lineEndEdge']} contentEnd={m['rowLeftPlusPadding']}")
                    print(f"  section gap: {at100['sectionGap']}")
                page.close()
        all_pass = all(
            v["pass"]
            for engine_out in report["engines"].values()
            for v in engine_out.values()
        )
        report["pass"] = all_pass
        out = REPO / "reports" / "ds-standard" / "probe-75a-list-divider.json"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
        print("PASS" if all_pass else "FAIL")
        return 0 if all_pass else 1
    finally:
        server.stop()


if __name__ == "__main__":
    sys.exit(main())
