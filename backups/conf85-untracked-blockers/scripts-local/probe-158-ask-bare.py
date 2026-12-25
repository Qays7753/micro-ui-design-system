#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار القرار 78(أ) — شعار «اسأل» وحده في الشريط، بالمحركين.

(أ) صندوق الشعار المرئي = صندوق بلاطة زر الإشعارات المجاور ±1px
    (مربّعان: العرض والارتفاع) — «حجمه المرئي بحجم مربع زر الإشعارات
    المجاور (الشعار يملأ ذلك الصندوق)».
(ب) هدف اللمس ≥ 48 على الجذر (المالك: «وهدف اللمس 48 على الأقل»).
(ج) بلا خلفية ولا حد على الوجه (computed style: شفاف، 0px حد، 0px
    radius) — «بلا مربع ولا خلفية ولا حد».
(د) مربع البحث بقي متسعاً: عرض مربع العنوان+البحث (K1.2) لا يقل عن
    size.row-text-min-width (96) في الحديقة نفسها.
(هـ) خط 100% و200% في كل محرك، والجذر يُتحقق منه قبل كل قياس
    (درس 75ج: 16px ثم 32px محسوبة).

الحديقة: [data-ds-check="ask-bare"] في المختبر — شريط رئيسي حي
(جرس IconButton secondary ببلاطة 40 إلى جوار زر «اسأل»، والبحث في مربعه).

الناتج: reports/review-phone/probe-158-ask-bare.json
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

STANDALONE = REPO / "previews" / "ds-lab" / "standalone.html"
OUT = REPO / "reports" / "review-phone" / "probe-158-ask-bare.json"

MEASURE_JS = """() => {
  const garden = document.querySelector('[data-ds-check="ask-bare"]');
  if (!garden) return null;
  const ask = garden.querySelector('.mds-ask-button');
  const bell = garden.querySelector('.mds-icon-button--secondary');
  if (!ask || !bell) return null;
  const tile = bell.querySelector('.mds-icon-button-tile');
  const svg = ask.querySelector('.mds-ask-face svg');
  const face = ask.querySelector('.mds-ask-face');
  const box = garden.querySelector('.mds-context-bar-box');
  if (!tile || !svg || !face || !box) return null;
  const r = (el) => el.getBoundingClientRect();
  const a = r(svg), t = r(tile), z = r(ask), b = r(box);
  const cs = getComputedStyle(face);
  return {
    logo: { w: Math.round(a.width * 100) / 100, h: Math.round(a.height * 100) / 100 },
    bellTile: { w: Math.round(t.width * 100) / 100, h: Math.round(t.height * 100) / 100 },
    zone: { w: Math.round(z.width * 100) / 100, h: Math.round(z.height * 100) / 100 },
    face: { bg: cs.backgroundColor, border: cs.borderTopWidth, radius: cs.borderTopLeftRadius },
    searchBox: { w: Math.round(b.width * 100) / 100 },
    rowTextMin: getComputedStyle(document.documentElement).getPropertyValue('--mds-size-row-text-min-width').trim(),
  };
}"""


def run_one(engine, font):
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
        page.goto(STANDALONE.as_uri() + "?view=catalog", wait_until="load")
        wait_lab_ready(page)
        page.wait_for_selector('[data-ds-check="ask-bare"] .mds-ask-button', timeout=30000)
        if font == 200:
            page.add_style_tag(content="html{font-size:32px}")
        page.wait_for_timeout(250)
        root_font = page.evaluate("() => getComputedStyle(document.documentElement).fontSize")
        m = page.evaluate(MEASURE_JS)
        page.close()
    return {"engine": engine, "font": font, "rootFont": root_font, "measure": m}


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
    # (أ) الصندوقان متطابقان ±1px — عرضاً وارتفاعاً
    for side in ("w", "h"):
        d = abs(m["logo"][side] - m["bellTile"][side])
        if d > 1:
            bad.append(f"{tag}/logo-{side}={m['logo'][side]} vs bell-{side}={m['bellTile'][side]} (فارق {d:.2f}px > 1px)")
    # (ب) لمس الجذر ≥ 48
    if m["zone"]["w"] < 48 - 0.5 or m["zone"]["h"] < 48 - 0.5:
        bad.append(f"{tag}/touch={m['zone']} (< 48)")
    # (ج) بلا خلفية ولا حد ولا radius
    if m["face"]["bg"] not in ("rgba(0, 0, 0, 0)", "transparent"):
        bad.append(f"{tag}/face-bg={m['face']['bg']} (يجب بلا خلفية)")
    if m["face"]["border"] != "0px":
        bad.append(f"{tag}/face-border={m['face']['border']} (يجب بلا حد)")
    if m["face"]["radius"] != "0px":
        bad.append(f"{tag}/face-radius={m['face']['radius']} (يجب بلا radius)")
    # (د) مربع البحث متسع
    floor = float((m["rowTextMin"] or "96px").replace("px", ""))
    if m["searchBox"]["w"] < floor - 0.5:
        bad.append(f"{tag}/search-box={m['searchBox']['w']} (< {floor})")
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
            if m:
                print(f"{row['engine']} {row['font']}%: root={row['rootFont']} "
                      f"logo={m['logo']['w']}x{m['logo']['h']} bell={m['bellTile']['w']}x{m['bellTile']['h']} "
                      f"zone={m['zone']['w']}x{m['zone']['h']} searchBox={m['searchBox']['w']} "
                      f"{'OK' if not b else 'BAD ' + '; '.join(b)}")
            else:
                print(f"{row['engine']} {row['font']}%: GARDEN MISSING")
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
