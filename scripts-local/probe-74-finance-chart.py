#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-74-finance-chart.py — إعادة إنتاج خلل تشارت المالية (الجزء 3).

شاشة المالك «المالية» (WeekBars: أعمدة الأسبوع أحد–سبت، عمود اليوم تراكوتا):
على 390×844 بالمحركين وبخط 100% و130% وبـRTL الأصلي:
- لكل عمود: مركز العمود (x) مقابل مركز تسمية يومه (x) — الفرق.
- لكل عمود: قاع العمود مقابل قاع أول عمود — «السطر الأساسي» موحّد؟
- واتساع الأعمدة (هل عمود اليوم غير عرض زملائه؟).
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, LocalServer  # noqa: E402

import shutil
import tempfile

MEASURE = """
() => {
  const cells = [...document.querySelectorAll('.sim-bars__cell')];
  return cells.map((cell) => {
    const bar = cell.querySelector('.sim-bars__bar');
    const day = cell.querySelector('.sim-bars__day');
    const r = (e) => e.getBoundingClientRect();
    const barR = r(bar), dayR = r(day);
    return {
      day: day.textContent.trim(),
      barCx: Math.round((barR.left + barR.right) / 2 * 100) / 100,
      dayCx: Math.round((dayR.left + dayR.right) / 2 * 100) / 100,
      barW: Math.round(barR.width * 100) / 100,
      barBottom: Math.round(barR.bottom * 100) / 100,
      dayTop: Math.round(dayR.top * 100) / 100,
      barLeft: Math.round(barR.left * 100) / 100,
      dayLeft: Math.round(dayR.left * 100) / 100,
      barH: Math.round(barR.height * 100) / 100,
      latest: bar.className.includes('sim-bars__bar--latest'),
    };
  });
}
"""


def run(page, base, font):
    page.goto(base, wait_until="networkidle", timeout=30000)
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
    page.wait_for_selector(".mds-tab-bar button", timeout=10000)
    # touch_audit's own selector: the finance tab of the owner's TabBar
    page.locator('.mds-tab-bar button:has-text("المالية")').first.tap()
    page.wait_for_selector(".sim-bars__bar", state="attached", timeout=10000)
    page.wait_for_timeout(600)
    page.evaluate("() => { document.documentElement.style.fontSize = '" + font + "'; }")
    page.wait_for_timeout(500)
    page.screenshot(path="/home/z/my-project/logs/finance-chart-390.png", clip={"x": 0, "y": 0, "width": 390, "height": 844})
    return page.evaluate(MEASURE)


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    shutil.copytree(REPO / "ds" / "sim" / "dist", serve_root / "micro-ui-design-system")
    server = LocalServer(serve_root)
    base = server.start() + "/micro-ui-design-system/"
    print("target:", base)
    report = {"target": "sim dist / المالية — تشارت الأسبوع", "engines": {}}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
                at100 = run(page, base, "100%")
                at130 = run(page, base, "130%")
                out = {}
                for name, rows in (("100%", at100), ("130%", at130)):
                    dx = [round(r["barCx"] - r["dayCx"], 2) for r in rows]
                    widths = [r["barW"] for r in rows]
                    bottoms = [r["barBottom"] for r in rows]
                    base_bottom = bottoms[0] if bottoms else 0
                    dbot = [round(b - base_bottom, 2) for b in bottoms]
                    out[name] = {
                        "perDay": [
                            {"day": r["day"], "dx": round(r["barCx"] - r["dayCx"], 2), "w": r["barW"], "dBottom": round(r["barBottom"] - base_bottom, 2), "barH": r.get("barH"), "latest": r.get("latest")}
                            for r in rows
                        ],
                        "maxAbsDx": max(abs(v) for v in dx) if dx else None,
                        "widths": widths,
                        "bottoms": bottoms,
                        "dBottoms": dbot,
                    }
                report["engines"][engine] = out
                print(f"--- {engine} ---")
                for font in ("100%", "130%"):
                    print(font, json.dumps(out[font]["perDay"], ensure_ascii=False))
        out_path = REPO / "reports" / "ds-standard" / "probe-74-finance-chart.json"
        out_path.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
        print("written:", out_path)
    finally:
        server.stop()


if __name__ == "__main__":
    sys.exit(main())
