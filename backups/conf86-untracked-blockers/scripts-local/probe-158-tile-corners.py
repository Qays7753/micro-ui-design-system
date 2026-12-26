#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار القرار 78(ب) — زاوية Tile المميزة بموضع البلاط، بالمحركين.

(أ) شبكة 2×2 (خط 100%): كل بلاطة زاويتها الخارجية وحدها —
    أعلى اليمين ← أعلى اليمين، وأعلى اليسار ← أعلى اليسار، وأسفل
    اليمين ← أسفل اليمين، وأسفل اليسار ← أسفل اليسار — والزوايا
    الداخلية عادية (8px): الشبكة كلها تقرأ مربعاً واحداً كبيراً
    بأربع زوايا خارجية (28px) مثل الشعار.
(ب) العمود الواحد (خط 200% عبر استعلام الحاوية 13rem): الأولى
    زاوية أعلى اليمين، والأخيرة أسفل اليسار، وما بينهما بلا زاوية
    مميزة — مع التحقق أن التكديس حدث فعلاً (كل بلاطة بعرض الحاوية).
(ج) كل قيمة منطقية (radius.signature-outer وradius.sm) تُقرأ من
    CSS بالمحركين، والجذر يُتحقق منه قبل كل قياس (16px ثم 32px).

الحديقة: [data-ds-check="tile-auto-corners"] في المختبر — أربع
بلاطات corner="auto" في mds-tile-grid.

الناتج: reports/review-phone/probe-158-tile-corners.json
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

STANDALONE = REPO / "previews" / "ds-lab" / "standalone.html"
OUT = REPO / "reports" / "review-phone" / "probe-158-tile-corners.json"

MEASURE_JS = """() => {
  const grid = document.querySelector('[data-ds-check="tile-auto-corners"]');
  if (!grid) return null;
  const tiles = Array.from(grid.querySelectorAll(':scope > .mds-tile'));
  if (tiles.length !== 4) return { tileCount: tiles.length };
  const r = (el) => el.getBoundingClientRect();
  const g = r(grid);
  const radii = tiles.map((t) => {
    const cs = getComputedStyle(t);
    return {
      ss: cs.getPropertyValue('border-start-start-radius').trim(),
      se: cs.getPropertyValue('border-start-end-radius').trim(),
      es: cs.getPropertyValue('border-end-start-radius').trim(),
      ee: cs.getPropertyValue('border-end-end-radius').trim(),
      w: Math.round(r(t).width * 100) / 100,
      h: Math.round(r(t).height * 100) / 100,
      top: Math.round(r(t).top * 100) / 100,
    };
  });
  const rowTop = new Set(radii.map((x) => x.top));
  return { gridW: Math.round(g.width * 100) / 100, tiles: radii, distinctTops: rowTop.size };
}"""


def run_one(engine, font):
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
        page.goto(STANDALONE.as_uri() + "?view=catalog", wait_until="load")
        wait_lab_ready(page)
        page.wait_for_selector('[data-ds-check="tile-auto-corners"] .mds-tile', timeout=30000)
        if font == 200:
            page.add_style_tag(content="html{font-size:32px}")
        page.wait_for_timeout(350)
        root_font = page.evaluate("() => getComputedStyle(document.documentElement).fontSize")
        m = page.evaluate(MEASURE_JS)
        page.close()
    return {"engine": engine, "font": font, "rootFont": root_font, "measure": m}


OUTER = "28px"
PLAIN = "8px"


def judge(row):
    bad = []
    tag = f"{row['engine']}/{row['font']}%"
    m = row["measure"]
    if not m:
        bad.append(f"{tag}/garden-missing")
        return bad
    expected_root = "16px" if row["font"] == 100 else "32px"
    if row["rootFont"] != expected_root:
        bad.append(f"{tag}/root-font={row['rootFont']} (المتوقع {expected_root})")
    if m.get("tileCount") is not None:
        bad.append(f"{tag}/tile-count={m.get('tileCount')} (المتوقع 4)")
        return bad
    t = m["tiles"]
    if row["font"] == 100:
        # شبكة 2×2: أربع زوايا خارجية — كل بلاطة زاوية واحدة 28
        wants = [
            {"ss": OUTER, "se": PLAIN, "es": PLAIN, "ee": PLAIN},  # أعلى اليمين
            {"ss": PLAIN, "se": OUTER, "es": PLAIN, "ee": PLAIN},  # أعلى اليسار
            {"ss": PLAIN, "se": PLAIN, "es": OUTER, "ee": PLAIN},  # أسفل اليمين
            {"ss": PLAIN, "se": PLAIN, "es": PLAIN, "ee": OUTER},  # أسفل اليسار
        ]
        # عمودان فعلاً: عرض البلاطة أقل من نصف الشبكة + صفان (قمتان مختلفتان)
        if m["distinctTops"] < 2:
            bad.append(f"{tag}/grid-did-not-form-2-rows (tops={m['distinctTops']})")
        if not all(x["w"] < m["gridW"] * 0.75 for x in t):
            bad.append(f"{tag}/tiles-full-width-at-100% {[x['w'] for x in t]} grid={m['gridW']}")
    else:
        # عمود واحد: الأولى أعلى اليمين، الأخيرة أسفل اليسار، والوسط بلا زاوية
        wants = [
            {"ss": OUTER, "se": PLAIN, "es": PLAIN, "ee": PLAIN},  # الأولى
            {"ss": PLAIN, "se": PLAIN, "es": PLAIN, "ee": PLAIN},  # وسط
            {"ss": PLAIN, "se": PLAIN, "es": PLAIN, "ee": PLAIN},  # وسط
            {"ss": PLAIN, "se": PLAIN, "es": PLAIN, "ee": OUTER},  # الأخيرة
        ]
        if m["distinctTops"] != 4:
            bad.append(f"{tag}/did-not-stack (distinct tops={m['distinctTops']}, المتوقع 4)")
        if not all(abs(x["w"] - m["gridW"]) <= 1 for x in t):
            bad.append(f"{tag}/column-not-full-width {[x['w'] for x in t]} grid={m['gridW']}")
    for i, (got, want) in enumerate(zip(t, wants)):
        for corner in ("ss", "se", "es", "ee"):
            if got[corner] != want[corner]:
                bad.append(f"{tag}/tile{i+1}-{corner}={got[corner]} (المتوقع {want[corner]})")
    return bad


def main():
    rows, bad = [], []
    for engine in ("chromium", "webkit"):
        for font in (100, 200):
            row = run_one(engine, font)
            rows.append(row)
            b = judge(row)
            bad.extend(b)
            m = row["measure"]
            if m and m.get("tiles"):
                corners = [(x["ss"], x["se"], x["es"], x["ee"]) for x in m["tiles"]]
                print(f"{row['engine']} {row['font']}%: root={row['rootFont']} "
                      f"grid={m['gridW']} tops={m['distinctTops']} "
                      f"corners(ss/se/es/ee)={corners} "
                      f"{'OK' if not b else 'BAD'}")
            else:
                print(f"{row['engine']} {row['font']}%: GARDEN MISSING/BAD")
    out = {"rows": rows, "bad": bad, "verdict": "PASS" if not bad else f"FAIL({len(bad)})"}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print("WROTE", OUT)
    print("VERDICT:", out["verdict"])
    for b in bad:
        print("  BAD:", b)
    return 0 if not bad else 1


if __name__ == "__main__":
    sys.exit(main())
