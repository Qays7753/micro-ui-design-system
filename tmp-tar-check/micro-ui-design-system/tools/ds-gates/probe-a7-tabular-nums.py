#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a7-tabular-nums — DIAGNOSIS-PHONE #47 (ل10.3): قياس المتصفح
لأرقام متساوية العرض في مبالغ FundCard وDebtSummary.

الرصد الأصلي (S1، كروميوم 360×780): كل المبالغ tabular-nums إلا
.mds-fund-card-balance (صندوقا «نقد» و«حساب») و.mds-debt-summary-col
(قراءتا «لك» و«عليك») — normal، فتتكسر محاذاة الخانات بين الصفوف
(ل10.3: القيم بأرقام متساوية العرض فتتحاذى الخانات).

الجذر: قراءات Money بالحجم lg تركب الصنف المشترك .mds-number-lg
(base.css) وكان بلا font-variant-numeric — بينما md يحمله من جذر Money
نفسه. الإصلاح في الصنف المشترك ذاته (مكان واحد لكل استعمالات number-lg).

المسبار يقيس المحسوب computed على المحركين (Chromium وWebKit) في صفحة
المالية من المختبر:
  1. .mds-fund-card-balance (كل البطاقات)
  2. .mds-debt-summary-col .mds-money (القراءتان)
  3. عيّنة ضابطة سالبة: عنصر نص عادي (lab-label) — normal كما هو.
النجاح: 1 و2 tabular-nums والضابطة normal.

usage: uv run python tools/ds-gates/probe-a7-tabular-nums.py
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, apply_webkit_env, wait_lab_ready  # noqa: E402

MEASURE_JS = """
() => {
  const read = (el) => el ? getComputedStyle(el).fontVariantNumeric : null;
  const balances = [...document.querySelectorAll('.mds-fund-card-balance .mds-money')];
  const readings = [...document.querySelectorAll('.mds-debt-summary-col .mds-money')];
  const control = document.querySelector('.lab-label');
  return {
    fund_balances: balances.map(read),
    debt_readings: readings.map(read),
    control_plain_text: read(control),
  };
}
"""


def run_engine(engine, url):
    if engine == "webkit":
        apply_webkit_env()
    with browser_session(engine=engine) as s:
        ctx = s._browser.new_context(viewport={"width": 360, "height": 780})
        page = ctx.new_page()
        page.goto(url, wait_until="load", timeout=30000)
        wait_lab_ready(page)
        page.wait_for_timeout(300)
        out = page.evaluate(MEASURE_JS)
        ctx.close()
        return {"engine": engine, **out}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--json", default="", help="مسار كتابة النتيجة JSON")
    args = ap.parse_args()

    server = LocalServer(ROOT / "previews" / "ds-lab")
    # الكتالوج (الحدائق كلها في DOM واحد) — عناصر المالية فيه نفسها.
    url = server.start() + "/standalone.html?view=catalog"
    try:
        out = []
        for engine in ("chromium", "webkit"):
            try:
                out.append(run_engine(engine, url))
            except Exception as exc:  # noqa: BLE001 — نبلّغ ولا نخفي
                out.append({"engine": engine, "error": repr(exc)[:200]})
    finally:
        server.stop()

    failures = []
    for r in out:
        if "error" in r:
            failures.append(f"{r['engine']}: {r['error']}")
            continue
        bad_fund = [v for v in r.get("fund_balances", []) if v != "tabular-nums"]
        bad_debt = [v for v in r.get("debt_readings", []) if v != "tabular-nums"]
        control = r.get("control_plain_text")
        if bad_fund:
            failures.append(f"{r['engine']}/fund-card-balance: {bad_fund} (wanted tabular-nums)")
        if bad_debt:
            failures.append(f"{r['engine']}/debt-summary-col: {bad_debt} (wanted tabular-nums)")
        if control is not None and control == "tabular-nums":
            failures.append(f"{r['engine']}/control: the plain text turned tabular (probe fault)")

    print(json.dumps(out, ensure_ascii=False, indent=2))
    print()
    if failures:
        print("FAILURES (#47 / ل10.3):")
        for f in failures:
            print(" -", f)
        sys.exit(1)
    print("PASS: #47 — مبالغ FundCard وDebtSummary كلها tabular-nums على المحركين، "
          "والنص العادي normal كما هو.")
    if args.json:
        Path(args.json).write_text(
            json.dumps({"results": out, "failures": failures}, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8")


if __name__ == "__main__":
    main()
