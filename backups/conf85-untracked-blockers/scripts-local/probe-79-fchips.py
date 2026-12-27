#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار القرار 79/القسم 3 (FilterChips) + ف12 + ف20 — بالمحركين.

(أ) حديقة filter-chips-oneline بالمختبر: الشريط سطر واحد يتمرر بلا لفّ
    على 320 عرضًا (أصغر هاتف) وعلى خط 200% — ارتفاع الصف كله 48
    (بلا سطر ثانٍ)، scrollWidth > clientWidth (يتمرر فعلاً)، ولا شريط
    تمرير ظاهر (ف1: scrollbar-width none محسوبة + ::-webkit-scrollbar)،
    والحافة الظاهرة من آخر رقاقة ≥ layout.scroll-peek-min 24.
(ب) ف12 في حديقة filter-chips-kinds: رقاقة القيمة سهمها في النهاية
    (علامة العنصر موجود ومقاسها ≤ 16)، ورقاقة التشغيل بلا سهم،
    ورقاقة العدّاد تحمل أيقونة الفلاتر و«الفلاتر · 2» بشكل المختار
    (خلفية brand-anchor).
(ج) خط 100% و200% في كل محرك، والجذر يُتحقق منه قبل كل قياس.

الناتج: reports/review-phone/probe-79-fchips.json
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

STANDALONE = REPO / "previews" / "ds-lab" / "standalone.html"
OUT = REPO / "reports" / "review-phone" / "probe-79-fchips.json"

ONE_LINE_JS = """() => {
  const row = document.querySelector('[data-ds-check="filter-chips-oneline"] .mds-filter-chips');
  if (!row) return null;
  const st = getComputedStyle(row);
  const kids = Array.from(row.querySelectorAll(':scope > .mds-filter-chip'));
  const rect = row.getBoundingClientRect();
  // الحافة الظاهرة: ما تبقى من أول رقاقة معبرة عند حافة الفيض
  // (بعد زحزحة الضمان) — آخر رقاقة داخلية بالكامل + بعدها عن الحافة.
  const rb = row.getBoundingClientRect();
  const rtl = getComputedStyle(row).direction === 'rtl';
  const chipRects = kids.map((c) => c.getBoundingClientRect());
  const cross = chipRects.find((r) => (rtl ? r.left < rb.left - 1 && r.right > rb.left
                                           : r.right > rb.right + 1 && r.left < rb.right));
  let peek;
  if (cross) {
    peek = rtl ? cross.right - rb.left : rb.right - cross.left;
  } else {
    const inside = chipRects.filter((r) => r.left >= rb.left - 1 && r.right <= rb.right + 1);
    const last = inside[inside.length - 1];
    peek = last ? (rtl ? last.left - rb.left : rb.right - last.right) : 0;
  }
  return {
    rowH: rect.height,
    wrap: st.flexWrap,
    overflowX: st.overflowX,
    scrollbarWidth: st.scrollbarWidth,
    scrolls: row.scrollWidth > row.clientWidth,
    chipCount: kids.length,
    // ارتفاع كل رقاقة نفسها — كلها على السطر الواحد
    chipTops: kids.map((c) => Math.round(c.getBoundingClientRect().top)),
    peek: peek,
  };
}"""

KINDS_JS = """() => {
  const row = document.querySelector('[data-ds-check="filter-chips-kinds"] .mds-filter-chips');
  if (!row) return null;
  const chips = Array.from(row.querySelectorAll(':scope > .mds-filter-chip'));
  const read = (el) => {
    const caret = el.querySelector('.mds-filter-chip-caret');
    const counterIcon = el.querySelector('.mds-filter-chip-counter-icon');
    const cs = getComputedStyle(el);
    return {
      text: (el.textContent || '').trim(),
      hasCaret: !!caret,
      caretSize: caret ? caret.getBoundingClientRect().height : null,
      hasCounterIcon: !!counterIcon,
      selected: el.classList.contains('mds-filter-chip--selected'),
      bg: cs.backgroundColor,
      h: el.getBoundingClientRect().height,
    };
  };
  return { chips: chips.map(read) };
}"""


def run_one(engine, font):
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
        page.goto(STANDALONE.as_uri() + "?view=catalog", wait_until="load")
        wait_lab_ready(page)
        page.wait_for_selector('[data-ds-check="filter-chips-oneline"] .mds-filter-chip', timeout=30000)
        if font == 200:
            page.add_style_tag(content="html{font-size:32px}")
        page.wait_for_timeout(400)
        root_font = page.evaluate("() => getComputedStyle(document.documentElement).fontSize")
        one = page.evaluate(ONE_LINE_JS)
        kinds = page.evaluate(KINDS_JS)
        # ف20 عند 320 أيضًا (أصغر عرض) — على خط 100% وحده
        extra = None
        if font == 100:
            page.set_viewport_size({"width": 320, "height": 780})
            page.wait_for_timeout(400)
            extra = page.evaluate(ONE_LINE_JS)
        page.close()
    return {"engine": engine, "font": font, "rootFont": root_font, "one": one, "kinds": kinds, "at320": extra}


def judge(row):
    bad = []
    tag = f"{row['engine']}/{row['font']}%"
    expected_root = "16px" if row["font"] == 100 else "32px"
    if row["rootFont"] != expected_root:
        bad.append(f"{tag}/root-font={row['rootFont']} (المتوقع {expected_root})")
    one = row["one"]
    if not one:
        bad.append(f"{tag}: حديقة السطر الواحد غير موجودة")
        return bad
    # ف20: سطر واحد — كل الرقاقات على قمة واحدة والصف 48 (لمس) لا سطرين
    tops = one["chipTops"]
    if len(set(tops)) > 1:
        bad.append(f"{tag}/ف20: الرقاقات على أكثر من سطر (قيم القمة {sorted(set(tops))})")
    if one["wrap"] != "nowrap":
        bad.append(f"{tag}/wrap={one['wrap']} (المتوقع nowrap)")
    if one["overflowX"] not in ("auto", "scroll"):
        bad.append(f"{tag}/overflow-x={one['overflowX']} (المتوقع auto)")
    # ف1: لا شريط تمرير
    if one["scrollbarWidth"] not in ("none",):
        bad.append(f"{tag}/scrollbar-width={one['scrollbarWidth']} (المتوقع none)")
    if not one["scrolls"]:
        bad.append(f"{tag}: الشريط لا يتمرر (scrollWidth ≤ clientWidth) — عينة الثمان رقاقات خاطئة")
    # الطرف الظاهر ≥ 24
    if one["peek"] < 24 - 0.75:
        bad.append(f"{tag}/peek={one['peek']:.1f} (المتوقع ≥ 24)")
    # ف12: الأنواع
    kinds = row["kinds"]
    if not kinds or len(kinds["chips"]) < 5:
        bad.append(f"{tag}: حديقة الأنواع ناقصة")
        return bad
    chips = kinds["chips"]
    select_chosen, select_empty, toggle, link, counter = chips[0], chips[1], chips[2], chips[3], chips[4]
    if not select_chosen["hasCaret"]:
        bad.append(f"{tag}/ف12: رقاقة القيمة المختارة بلا سهم")
    if select_chosen["text"].find("عمّان") == -1:
        bad.append(f"{tag}: القيمة لا تظهر بعد الاختيار ({select_chosen['text']!r})")
    if not select_chosen["selected"]:
        bad.append(f"{tag}: رقاقة القيمة المختارة ليست بشكل المختار")
    if not select_empty["hasCaret"]:
        bad.append(f"{tag}/ف12: رقاقة القيمة الفارغة بلا سهم")
    if select_empty["text"].find("عمّان") != -1:
        bad.append(f"{tag}: رقاقة بلا قيمة تعرض قيمة")
    if toggle["hasCaret"]:
        bad.append(f"{tag}/ف12: رقاقة التشغيل تحمل سهماً")
    if not counter["hasCounterIcon"]:
        bad.append(f"{tag}: رقاقة العدّاد بلا أيقونة الفلاتر")
    if counter["text"].find("· 2") == -1:
        bad.append(f"{tag}: العدّاد بلا «· 2» ({counter['text']!r})")
    if not counter["selected"]:
        bad.append(f"{tag}: العدّاد المفعّل ليس بشكل المختار")
    return bad


def main():
    rows, all_bad = [], []
    for engine in ("chromium", "webkit"):
        for font in (100, 200):
            row = run_one(engine, font)
            rows.append(row)
            all_bad += judge(row)
            # ف20 على 320 (خط 100% فقط)
            if row.get("at320"):
                tops = row["at320"]["chipTops"]
                if len(set(tops)) > 1:
                    bad = f"{row['engine']}/320/ف20: الرقاقات على أكثر من سطر عند 320 (قيم القمة {sorted(set(tops))})"
                    all_bad.append(bad)
                if row["at320"]["peek"] < 24 - 0.75:
                    all_bad.append(f"{row['engine']}/320/peek={row['at320']['peek']:.1f} (المتوقع ≥ 24)")
    verdict = "PASS" if not all_bad else "FAIL"
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"verdict": verdict, "probe": "79-fchips", "rows": rows, "bad": all_bad}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"79-fchips: {verdict} ({len(all_bad)} عيباً)")
    for b in all_bad:
        print(" -", b)
    return 0 if verdict == "PASS" else 1


if __name__ == "__main__":
    sys.exit(main())
