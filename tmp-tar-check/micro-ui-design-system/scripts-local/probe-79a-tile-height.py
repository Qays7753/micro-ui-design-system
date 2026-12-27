#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار القرار 79(أ) / ف8 + ف9 — ارتفاع المحتوى وزوايا العمود الواحد، بالمحركين.

(أ) حديقة tile-height-content بالمختبر على 100% (شبكة 2×2): البلاطات
    الأربع بارتفاع واحد في صفّها (align-items: stretch) رغم اختلاف
    المحتوى (بلطتان بلا وصف وبلطتان بسطر وصف)، min-height المحسوبة 0
    (لا أرضية 152)، والارتفاع دون 152 فعلاً (لا فراغ مفروض — ف8).
(ب) الزوايا المحسوبة (ف9 — منطقية فقط): على 100% كل بلاطة زاويتها
    الخارجية وحدها 28 والثلاث الداخلية 8؛ على 200% (عمود واحد — حرف
    R2 §1): الأولى زاويتاه العلويتان 28، والأخيرة زاويتاه السفليتان
    28، وما بينهما كل زواياه 8.
(ج) الجذر يُتحقق منه قبل كل قياس (16px ثم 32px).

الناتج: reports/review-phone/probe-79a-tile-height.json
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

STANDALONE = REPO / "previews" / "ds-lab" / "standalone.html"
OUT = REPO / "reports" / "review-phone" / "probe-79a-tile-height.json"

MEASURE_JS = """() => {
  const garden = document.querySelector('[data-ds-check="tile-height-content"]');
  if (!garden) return null;
  const tiles = Array.from(garden.querySelectorAll('.mds-tile'));
  const read = (el) => {
    const st = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {
      h: r.height,
      w: r.width,
      minHeight: st.minHeight,
      ss: st.borderStartStartRadius,
      se: st.borderStartEndRadius,
      es: st.borderEndStartRadius,
      ee: st.borderEndEndRadius,
      classes: el.className,
    };
  };
  return {
    gridColumns: getComputedStyle(garden).gridTemplateColumns,
    tiles: tiles.map(read),
  };
}"""


def run_one(engine, font):
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
        page.goto(STANDALONE.as_uri() + "?view=catalog", wait_until="load")
        wait_lab_ready(page)
        page.wait_for_selector('[data-ds-check="tile-height-content"] .mds-tile', timeout=30000)
        if font == 200:
            page.add_style_tag(content="html{font-size:32px}")
        page.wait_for_timeout(400)
        root_font = page.evaluate("() => getComputedStyle(document.documentElement).fontSize")
        m = page.evaluate(MEASURE_JS)
        page.close()
    return {"engine": engine, "font": font, "rootFont": root_font, "measure": m}


def judge(row):
    bad = []
    tag = f"{row['engine']}/{row['font']}%"
    expected_root = "16px" if row["font"] == 100 else "32px"
    if row["rootFont"] != expected_root:
        bad.append(f"{tag}/root-font={row['rootFont']} (المتوقع {expected_root})")
    m = row["measure"]
    if not m or not m.get("tiles"):
        bad.append(f"{tag}: الحديقة أو البلاطات غير موجودة")
        return bad
    tiles = m["tiles"]
    two_col = "0px" not in (m["gridColumns"] or "")
    # (أ) min-height = 0 (لا أرضية 152) في كل بلاطة محتوى
    for i, tile in enumerate(tiles):
        if tile["minHeight"] not in ("0px", "0"):
            bad.append(f"{tag}/tile{i}/min-height={tile['minHeight']} (المتوقع 0px — الأرضية سقطت)")
    if row["font"] == 100:
        # ف8: صفّا الشبكة — كل مربعات الصف بارتفاع الأطول (stretch)
        if len(tiles) >= 4:
            row1 = [tiles[0]["h"], tiles[1]["h"]]
            row2 = [tiles[2]["h"], tiles[3]["h"]]
            for name, (a, b) in (("row1", row1), ("row2", row2)):
                if abs(a - b) > 0.75:
                    bad.append(f"{tag}/{name}: مربعا الصف بارتفاعين {a} و{b} (المتوقع تساوٍ — stretch)")
            # الارتفاع دون الأرضية القديمة 152 (محتوى فقط) — فوق الحشوة الدنيا 80
            for i, tile in enumerate(tiles):
                if not (60 < tile["h"] < 152):
                    bad.append(f"{tag}/tile{i}/h={tile['h']} (المتوقع دون 152 وفوق الحد الأدنى للمحتوى)")
        # ف9 على 2×2: زاوية خارجية واحدة 28 لكل بلاطة والباقي 8
        want_corners = [
            ("ss",), ("se",), ("es",), ("ee",),
        ]
        for i, (outer,) in enumerate(want_corners):
            t = tiles[i]
            radii = {"ss": t["ss"], "se": t["se"], "es": t["es"], "ee": t["ee"]}
            for key, val in radii.items():
                want = "28px" if key == outer else "8px"
                if val != want:
                    bad.append(f"{tag}/tile{i}/{key}={val} (المتوقع {want})")
    else:
        # 200%: عمود واحد — الأولى زاويتاه العلويتان، الأخيرة زاويتاه السفليتان، والوسط كله 8
        if len(tiles) >= 4:
            first, last = tiles[0], tiles[-1]
            for key in ("ss", "se"):
                if first[key] != "28px":
                    bad.append(f"{tag}/first/{key}={first[key]} (المتوقع 28px — زاويتاه العلويتان)")
            for key in ("es", "ee"):
                if last[key] != "28px":
                    bad.append(f"{tag}/last/{key}={last[key]} (المتوقع 28px — زاويتاه السفليتان)")
            for key in ("es", "ee"):
                if first[key] != "8px":
                    bad.append(f"{tag}/first/{key}={first[key]} (المتوقع 8px)")
            for key in ("ss", "se"):
                if last[key] != "8px":
                    bad.append(f"{tag}/last/{key}={last[key]} (المتوقع 8px)")
            for i, t in enumerate(tiles[1:-1], start=1):
                for key in ("ss", "se", "es", "ee"):
                    if t[key] != "8px":
                        bad.append(f"{tag}/middle{i}/{key}={t[key]} (المتوقع 8px — بلا زاوية مميزة)")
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
    OUT.write_text(json.dumps({"verdict": verdict, "probe": "79a-tile-height", "rows": rows, "bad": all_bad}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"79a-tile-height: {verdict} ({len(all_bad)} عيباً)")
    for b in all_bad:
        print(" -", b)
    return 0 if verdict == "PASS" else 1


if __name__ == "__main__":
    sys.exit(main())
