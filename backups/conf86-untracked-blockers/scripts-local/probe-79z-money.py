#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار القرار 79(ز) / ف2 — دالة المبالغ الواحدة، بالمحركين.

(أ) الشكل الواحد في حديقة المال بالمختبر: كل مبلغ بثلاث خانات عشرية
    وفاصل آلاف دائماً — «9.000» و«1,472.000» و«0.000» و«−3.000»،
    والكسر موجود كعنصر مستقل حتى حين صفراً، والوحدة «د» بعده.
(ب) قارئ الشاشة بالكلمات الكاملة كما كان («9 دينار» لا أرقاماً).
(ج) خط 100% و200% في كل محرك، والجذر يُتحقق منه قبل كل قياس (درس
    75ج: 16px ثم 32px محسوبة)، وحجم خط المبلغ نفسه يتضاعف (16→32).

الناتج: reports/review-phone/probe-79z-money.json
"""
import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

STANDALONE = REPO / "previews" / "ds-lab" / "standalone.html"
OUT = REPO / "reports" / "review-phone" / "probe-79z-money.json"

MEASURE_JS = """() => {
  const read = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const value = el.querySelector('.mds-money-value');
    const frac = el.querySelector('.mds-money-fraction');
    const unit = el.querySelector('.mds-money-unit');
    const sr = el.querySelector('.mds-visually-hidden');
    const st = getComputedStyle(el);
    return {
      valueText: value ? value.textContent : null,
      valueDir: value ? value.getAttribute('dir') : null,
      fracText: frac ? frac.textContent : null,
      unitText: unit ? unit.textContent : null,
      srText: sr ? sr.textContent : null,
      fontSize: st.fontSize,
      fracColor: frac ? getComputedStyle(frac).color : null,
    };
  };
  return {
    nine: read('[data-ds-check="money-79z-nine"]'),
    grouped: read('[data-ds-check="money-79z-grouped"]'),
    zero: read('[data-ds-check="money-79z-zero"]'),
    negative: read('[data-ds-check="money-79z-negative"]'),
  };
}"""


def run_one(engine, font):
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
        page.goto(STANDALONE.as_uri() + "?view=catalog", wait_until="load")
        wait_lab_ready(page)
        page.wait_for_selector('[data-ds-check="money-79z-negative"] .mds-money-value', timeout=30000)
        if font == 200:
            page.add_style_tag(content="html{font-size:32px}")
        page.wait_for_timeout(300)
        root_font = page.evaluate("() => getComputedStyle(document.documentElement).fontSize")
        m = page.evaluate(MEASURE_JS)
        page.close()
    return {"engine": engine, "font": font, "rootFont": root_font, "measure": m}


EXPECTED = {
    "nine": {"value": "9.000", "frac": ".000", "aria": "9 دينار"},
    "grouped": {"value": "1,472.000", "frac": ".000", "aria": "1472 دينار"},
    "zero": {"value": "0.000", "frac": ".000", "aria": "0 دينار"},
    "negative": {"value": "−3.000", "frac": ".000", "aria": "سالب 3 دينار"},
}


def judge(row):
    bad = []
    tag = f"{row['engine']}/{row['font']}%"
    expected_root = "16px" if row["font"] == 100 else "32px"
    if row["rootFont"] != expected_root:
        bad.append(f"{tag}/root-font={row['rootFont']} (المتوقع {expected_root})")
    m = row["measure"]
    for key, want in EXPECTED.items():
        got = m.get(key)
        if not got:
            bad.append(f"{tag}/{key}: العنصر غير موجود")
            continue
        if got["valueText"] != want["value"]:
            bad.append(f"{tag}/{key}/value={got['valueText']!r} (المتوقع {want['value']!r})")
        if got["fracText"] != want["frac"]:
            bad.append(f"{tag}/{key}/frac={got['fracText']!r} (المتوقع {want['frac']!r} — الكسر موجود حتى مع الفلوس صفراً)")
        if got["unitText"] != "د":
            bad.append(f"{tag}/{key}/unit={got['unitText']!r}")
        # قارئ الشاشة بالكلمات الكاملة (الموجز §8)
        if want["aria"] not in (got["srText"] or ""):
            bad.append(f"{tag}/{key}/aria={got['srText']!r} (المتوقع أن يحتوي {want['aria']!r})")
        if got["valueDir"] != "ltr":
            bad.append(f"{tag}/{key}/isolation=dir:{got['valueDir']} (المتوقع ltr)")
    # حجم خط المبلغ يتضاعف مع الجذر (16px ثم 32px)
    fs = m["nine"]["fontSize"] if m.get("nine") else None
    if fs:
        want_fs = "16px" if row["font"] == 100 else "32px"
        if fs != want_fs:
            bad.append(f"{tag}/money-font-size={fs} (المتوقع {want_fs})")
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
    OUT.write_text(json.dumps({"verdict": verdict, "probe": "79z-money", "rows": rows, "bad": all_bad}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"79z-money: {verdict} ({len(all_bad)} عيباً)")
    for b in all_bad:
        print(" -", b)
    return 0 if verdict == "PASS" else 1


if __name__ == "__main__":
    sys.exit(main())
