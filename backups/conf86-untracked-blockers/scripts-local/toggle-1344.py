#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""toggle-1344.py — يفصل تغيير 13.44 (ت [state]) أو يعيده [apply]
حتى يذهب كل فحص في commit وحده (أمر المالك)."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

NEW_44_JS = """  // ── الفحص 44 (الملحق ب، P4/P4.1 + R2 §3): صفوف الفلاتر —
  // الخلايا (.mds-filter-cells) ثابتة لا تتمرر أبداً وكل خلية ظاهرة
  // كاملة على 360 و320 (P4)، والشريط (.mds-filter-chips) سطر واحد
  // يتحرك أفقياً بلا التفاف (R2 §3/ف20 — قرار المالك المعتمد ينسخ
  // حظر P4 للتمرير على الشريط كما نسخه قبله على شريط الاختصارات)
  // لكن بعقد الحافة المقيسة: طرف الرقاقة التالية عند حافة الشريط
  // ≥ layout.scroll-peek-min وإلا فشل — 75و للروابط وR2 §3 لصف
  // الفلاتر، القياس واحد لا إعفاء بالاسم.
  out.filterRowProblems = [];
  for (const row of scope.querySelectorAll('.mds-filter-chips, .mds-filter-cells')) {
    if (!vis(row)) continue;
    const over = row.scrollWidth - row.clientWidth;
    const strip = row.classList.contains('mds-filter-chips');
    if (over > 1 && strip) {"""

OLD_44_JS = """  // ── الفحص 44 (الملحق ب، P4/P4.1): صفوف الفلاتر لا تتمرر أفقياً،
  // وكل خلية ظاهرة كاملة على 360 و320.
  // استثناء واحد (القرار 75و): شريط الاختصارات layout="links" — روابط
  // بلا حالة لا تحمل نتيجة يجب أن تُرى، فالتمرير مباح له وحده، لكن
  // بطرف ظاهر مقيس: طرف الرقاقة التالية ≥ layout.scroll-peek-min عند
  // حافة الشريط، وإلا فشل. صفوف الفلاتر ذات الحالة تبقى ملتفة (65).
  out.filterRowProblems = [];
  for (const row of scope.querySelectorAll('.mds-filter-chips, .mds-filter-cells')) {
    if (!vis(row)) continue;
    const over = row.scrollWidth - row.clientWidth;
    const links = row.classList.contains('mds-filter-chips--links');
    if (over > 1 && links) {"""

OLD_MSG = "        out.filterRowProblems.push(desc(row) + ' شريط الاختصارات يتمرر بلا طرف ظاهر للرقاقة التالية (75و: scroll-peek-min)');"
NEW_MSG = "        out.filterRowProblems.push(desc(row) + ' شريط يتمرر بلا طرف ظاهر للرقاقة التالية (75و/R2 §3-ف20: scroll-peek-min)');"

OLD_P4 = "      out.filterRowProblems.push(desc(row) + ' يتمرر أفقياً (' + over + 'px) — لا صف فلاتر يتمرر (P4)');"
NEW_P4 = "      out.filterRowProblems.push(desc(row) + ' يتمرر أفقياً (' + over + 'px) — الخلايا الثابتة لا تتمرر (P4)');"

NEW_44_REG = '(44, "خلايا الفلاتر (.mds-filter-cells) لا تتمرر أبداً وكل خلية ظاهرة كاملة، وشريط الفلاتر (.mds-filter-chips) سطر واحد يتمرر بعقد الحافة المقيسة: طرف الرقاقة التالية ≥ scroll-peek-min (75و للروابط وR2 §3/ف20 لصف الفلاتر)", "here", "P4.1 (الملحق ب)، و75و، وR2 §3"),'
OLD_44_REG = '(44, "صفوف الفلاتر لا تتمرر أفقياً وكل خلية ظاهرة كاملة", "here", "P4.1 (الملحق ب)"),'

FIX_BAD = ROOT / "tools/ds-gates/fixtures/design-standard-check/bad/page.html"
FIX_CLEAN = ROOT / "tools/ds-gates/fixtures/design-standard-check/clean/page.html"
TOOL = ROOT / "ds/tools/design-standard-check.py"

BAD_NEW = """  <!-- الملحق ب — الفحص 44 (بعد R2 §3): (1) خلايا تتمرر = مخالفة
       قائمة (P4: الخلايا ثابتة لا تتمرر أبداً)، و(2) شريط فلاتر يتمرر
       بلا إطلالة ≥ scroll-peek-min للرقاقة التالية (ف20) — الرقاقة
       الثالثة المقطوعة ظاهر منها 20px فقط -->
  <div class="mds-filter-cells" role="group" aria-label="فلاتر الدليل" data-ds-check="bad-scrolling-cells" style="max-width:180px; overflow-x:auto">
    <button type="button" class="mds-filter-cell" style="min-width:100px">الكل</button>
    <button type="button" class="mds-filter-cell" style="min-width:100px">عمّان</button>
    <button type="button" class="mds-filter-cell" style="min-width:100px">الزرقاء</button>
  </div>
  <div class="mds-filter-chips" role="group" aria-label="فلاتر" data-ds-check="bad-scrolling-filters" style="max-width:236px">
    <button type="button" class="mds-filter-chip" style="min-width:100px">الكل</button>
    <button type="button" class="mds-filter-chip" style="min-width:100px">عمّان</button>
    <button type="button" class="mds-filter-chip" style="min-width:100px">الزرقاء</button>
    <button type="button" class="mds-filter-chip" style="min-width:100px">إربد</button>
  </div>"""

BAD_OLD = """  <!-- الملحق ب — الفحص 44: صف فلاتر يتمرر أفقياً -->
  <div class="mds-filter-chips" role="group" aria-label="فلاتر" data-ds-check="bad-scrolling-filters">
    <button type="button" class="mds-filter-chip">الكل</button>
    <button type="button" class="mds-filter-chip">عمّان</button>
    <button type="button" class="mds-filter-chip">الزرقاء</button>
    <button type="button" class="mds-filter-chip">إربد</button>
    <button type="button" class="mds-filter-chip">العقبة</button>
    <button type="button" class="mds-filter-chip">الكرك</button>
  </div>"""

CLEAN_NEW_BLOCK = """    <!-- الفحص 44 (R2 §3/ف20) — الشريط القانوني: سطر واحد يتمرر
         وقطعة ≥ scroll-peek-min (44px) من الرقاقة الثالثة ظاهرة -->
    <div class="mds-filter-chips" role="group" aria-label="فلاتر" data-ds-check="clean-scrolling-strip" style="max-width:260px">
      <button type="button" class="mds-filter-chip" style="min-width:100px">الكل</button>
      <button type="button" class="mds-filter-chip" style="min-width:100px">عمّان</button>
      <button type="button" class="mds-filter-chip" style="min-width:100px">الزرقاء</button>
      <button type="button" class="mds-filter-chip" style="min-width:100px">إربد</button>
    </div>
    <div class="mds-filter-cells" role="group" aria-label="فلاتر الدليل" data-ds-check="clean-filter-cells">"""

CLEAN_OLD_BLOCK = """    <div class="mds-filter-cells" role="group" aria-label="فلاتر الدليل" data-ds-check="clean-filter-cells">"""

CLEAN_CSS_NEW = """  .mds-filter-cells { display: flex; gap: 8px; margin: 8px 16px; }
  /* الفحص 44 (R2 §3): الشريط القانوني — سطر واحد يتحرك أفقياً */
  .mds-filter-chips { display: flex; gap: 8px; overflow-x: auto; margin: 8px 16px; }"""

CLEAN_CSS_OLD = """  .mds-filter-cells { display: flex; gap: 8px; margin: 8px 16px; }"""


def toggle(state):
    """state: 'strip' → أزل 13.44 (إلى الحالة القديمة)؛ 'apply' → أعده."""
    if state == "strip":
        pairs = [
            (TOOL, [(NEW_44_JS, OLD_44_JS), (NEW_MSG, OLD_MSG), (NEW_P4, OLD_P4), (NEW_44_REG, OLD_44_REG)]),
            (FIX_BAD, [(BAD_NEW, BAD_OLD)]),
            (FIX_CLEAN, [(CLEAN_NEW_BLOCK, CLEAN_OLD_BLOCK), (CLEAN_CSS_NEW, CLEAN_CSS_OLD)]),
        ]
    else:
        pairs = [
            (TOOL, [(OLD_44_JS, NEW_44_JS), (OLD_MSG, NEW_MSG), (OLD_P4, NEW_P4), (OLD_44_REG, NEW_44_REG)]),
            (FIX_BAD, [(BAD_OLD, BAD_NEW)]),
            (FIX_CLEAN, [(CLEAN_OLD_BLOCK, CLEAN_NEW_BLOCK), (CLEAN_CSS_OLD, CLEAN_CSS_NEW)]),
        ]
    for path, subs in pairs:
        s = path.read_text(encoding="utf-8")
        for old, new in subs:
            if old not in s:
                print(f"MISSING in {path.name}: {old[:60]}...")
                sys.exit(1)
            s = s.replace(old, new)
        path.write_text(s, encoding="utf-8")
    print("done:", state)


if __name__ == "__main__":
    toggle(sys.argv[1])
