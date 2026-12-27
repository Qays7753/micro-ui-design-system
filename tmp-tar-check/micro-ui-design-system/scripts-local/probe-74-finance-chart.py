#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-74-finance-chart.py — الجزء 3 (مراجعة هاتف المالك 18/12): تشارت المالية.

جذرا الخلل المعتمدان من المالك:
  (1) الإضاءة على آخر فتحة لا على «اليوم» الفعلي — فالتراكوتا مزاحة
      عن اسم يومها، وعمود «اليوم» الصفر غير مرئي.
  (2) ارتفاع تسمية اليوم غير محجوز — فيلتف الاسم بخط الجهاز الأكبر
      ويرفع عموده عن السطر الأساسي المشترك.

الإثبات المطلوب (390×844، بالمحركين، بخط 100% و130% و200%، وبـRTL):
  - فرق مركز كل عمود عن مركز تسميته ≤ 0.5 بكسل.
  - قاع كل الأعمدة على خط واحد (تفشت القيعان ≤ 0.5).
  - العمود المضيء هو عمود «اليوم» الفعلي (البذرة: الجمعة، فتحة 5).
  - والأرقام قبل الإصلاح ← بعده (يُقاس البناء القديم ثم الجديد).

الاستعمال (من جذر المستودع):
  uv run python scripts-local/probe-74-finance-chart.py --phase before --dist <dir>
  uv run python scripts-local/probe-74-finance-chart.py --phase after  --dist <dir>
  uv run python scripts-local/probe-74-finance-chart.py --phase verdict
"""
import argparse
import json
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, LocalServer  # noqa: E402

REPORT = REPO / "reports" / "ds-standard" / "probe-74-finance-chart.json"
SCALES = ("100%", "130%", "200%")
VIEWPORT = {"width": 390, "height": 844}
# البذرة: SIM_TODAY = 2026-11-27 = الجمعة، والأسبوع الظاهر أحد(0)…سبت(6)
# → «اليوم» فتحة 5، اسمه «جمعة».
TODAY_SLOT = 5
TODAY_WORD = "جمعة"

MEASURE = """
() => {
  const cells = [...document.querySelectorAll('.sim-bars__cell')];
  return {
    dir: document.documentElement.dir,
    rootFont: getComputedStyle(document.documentElement).fontSize,
    perDay: cells.map((cell) => {
      const bar = cell.querySelector('.sim-bars__bar');
      const day = cell.querySelector('.sim-bars__day');
      const r = (e) => e.getBoundingClientRect();
      const barR = r(bar), dayR = r(day);
      const cx = (b) => Math.round((b.left + b.right) / 2 * 100) / 100;
      return {
        day: day.textContent.trim(),
        barCx: cx(barR),
        dayCx: cx(dayR),
        dx: Math.round((cx(barR) - cx(dayR)) * 100) / 100,
        barW: Math.round(barR.width * 100) / 100,
        dayW: Math.round(dayR.width * 100) / 100,
        dayH: Math.round(dayR.height * 100) / 100,
        barBottom: Math.round(barR.bottom * 100) / 100,
        dayTop: Math.round(dayR.top * 100) / 100,
        dayBottom: Math.round(dayR.bottom * 100) / 100,
        barH: Math.round(barR.height * 100) / 100,
        latest: bar.className.includes('sim-bars__bar--latest'),
      };
    }),
  };
}
"""


# جذر (2) الميكانيكي: على جهاز المالك يلتف اسم اليوم فيرتفع عموده —
# نحاكي الالتفاف بحقن اسم من كلمتين في الخلية الوسطى (لا التفاف في
# بناء «قبل» إلا بحقن، لأن أسماء البذرة كلمة واحدة تفيض أفقياً بكسر).
WRAP_INJECT = """
() => {
  const day = document.querySelectorAll('.sim-bars__day')[2];
  if (!day) return false;
  day.textContent = 'ثلاثاء كلمة ثالثة';
  return true;
}
"""


def wrap_probe(page, base, engine, phase) -> dict:
    """بعد المقاييس الطبيعية: خط 100% + اسم ملتف في الخلية 2 ← القاع."""
    page.evaluate("() => { document.documentElement.style.fontSize = '100%'; }")
    page.wait_for_timeout(300)
    page.evaluate(WRAP_INJECT)
    page.wait_for_timeout(300)
    rows = page.evaluate(MEASURE)
    s = summarize(rows)
    lifted = [i for i, v in enumerate(s["dBottoms"]) if abs(v) > 0.5]
    print(f"[{phase}] {engine} wrapProbe: bottomSpread={s['bottomSpread']} "
          f"dayHeights={s['dayHeights']} liftedSlots={lifted}")
    return {
        "injectedSlot": 2,
        "dayHeights": s["dayHeights"],
        "bottomSpread": s["bottomSpread"],
        "liftedSlots": lifted,
        "perDay": s["perDay"],
    }


def run(page, base, font, shot_path):
    page.goto(base, wait_until="networkidle", timeout=30000)
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
    page.wait_for_selector(".mds-tab-bar button", timeout=10000)
    page.locator('.mds-tab-bar button:has-text("المالية")').first.tap()
    page.wait_for_selector(".sim-bars__bar", state="attached", timeout=10000)
    page.wait_for_timeout(600)
    page.evaluate("() => { document.documentElement.style.fontSize = '" + font + "'; }")
    page.wait_for_timeout(500)
    if shot_path:
        page.screenshot(path=str(shot_path), clip={"x": 0, "y": 0, "width": 390, "height": 844})
    got = page.evaluate(MEASURE)
    got["scale"] = font
    return got


def summarize(rows):
    bottoms = [r["barBottom"] for r in rows["perDay"]]
    base_bottom = bottoms[0] if bottoms else 0
    spread = round(max(bottoms) - min(bottoms), 2) if bottoms else None
    dBottoms = [round(b - base_bottom, 2) for b in bottoms]
    latest_slots = [i for i, r in enumerate(rows["perDay"]) if r["latest"]]
    dayHs = [r["dayH"] for r in rows["perDay"]]
    return {
        "dir": rows["dir"],
        "rootFont": rows["rootFont"],
        "perDay": rows["perDay"],
        "maxAbsDx": max((abs(r["dx"]) for r in rows["perDay"]), default=None),
        "widths": [r["barW"] for r in rows["perDay"]],
        "bottoms": bottoms,
        "dBottoms": dBottoms,
        "bottomSpread": spread,
        "dayHeights": dayHs,
        "dayHeightSpread": round(max(dayHs) - min(dayHs), 2) if dayHs else None,
        "latestSlots": latest_slots,
        "todaySlot": TODAY_SLOT,
        "todayWord": rows["perDay"][TODAY_SLOT]["day"] if len(rows["perDay"]) > TODAY_SLOT else None,
        "latestIsToday": latest_slots == [TODAY_SLOT],
    }


def measure_phase(dist_dir: Path, phase: str) -> dict:
    serve_root = Path(tempfile.mkdtemp(prefix=f"ds-sim-serve-{phase}-"))
    shutil.copytree(dist_dir, serve_root / "micro-ui-design-system")
    server = LocalServer(serve_root)
    base = server.start() + "/micro-ui-design-system/"
    print(f"[{phase}] target:", base)
    out = {}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(viewport=VIEWPORT, has_touch=True, is_mobile=True)
                per_scale = {}
                for font in SCALES:
                    shot = REPO / "logs" / f"finance-chart-{phase}-{engine}-{font.replace('%', '')}.png"
                    rows = run(page, base, font, shot)
                    per_scale[font] = summarize(rows)
                    print(f"[{phase}] {engine} {font}: maxAbsDx={per_scale[font]['maxAbsDx']} "
                          f"bottomSpread={per_scale[font]['bottomSpread']} "
                          f"dayHspread={per_scale[font]['dayHeightSpread']} "
                          f"latest={per_scale[font]['latestSlots']} dir={rows['dir']}")
                out[engine] = per_scale
                out[engine]["wrapProbe"] = wrap_probe(page, base, engine, phase)
    finally:
        server.stop()
    return out


def load_report() -> dict:
    if REPORT.exists():
        return json.loads(REPORT.read_text(encoding="utf-8"))
    return {"target": "sim dist / المالية — تشارت الأسبوع (390×844، محركان، خط 100/130/200، RTL)", "phases": {}}


def write_report(report: dict) -> None:
    REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("written:", REPORT)


def cmd_verdict() -> int:
    report = load_report()
    phases = report.get("phases", {})
    missing = [p for p in ("before", "after") if p not in phases]
    if missing:
        print("VERDICT FAIL: phases missing:", missing)
        return 1
    gates = {}
    ok = True
    for engine in ("chromium", "webkit"):
        for font in SCALES:
            a = phases["after"][engine][font]
            g = {
                "maxAbsDx<=0.5": a["maxAbsDx"] <= 0.5,
                "bottomSpread<=0.5": a["bottomSpread"] <= 0.5,
                "latestIsToday": a["latestIsToday"],
                "rtl": a["dir"] == "rtl",
            }
            key = f"{engine}/{font}"
            gates[key] = g
            line = "PASS" if all(g.values()) else "FAIL"
            ok = ok and all(g.values())
            print(f"{line} {key}: dx={a['maxAbsDx']} spread={a['bottomSpread']} "
                  f"latest={a['latestSlots']} (today slot {TODAY_SLOT} «{TODAY_WORD}») dir={a['dir']}")
    for engine in ("chromium", "webkit"):
        wp = phases["after"][engine]["wrapProbe"]
        g = {
            "wrapLiftsNothing": wp["bottomSpread"] <= 0.5 and not wp["liftedSlots"],
            "labelBandHolds": max(wp["dayHeights"]) - min(wp["dayHeights"]) <= 0.5,
        }
        key = f"{engine}/wrapProbe"
        gates[key] = g
        line = "PASS" if all(g.values()) else "FAIL"
        ok = ok and all(g.values())
        print(f"{line} {key}: spread={wp['bottomSpread']} lifted={wp['liftedSlots']} dayHeights={wp['dayHeights']}")
        before_wp = phases["before"][engine].get("wrapProbe", {})
        if before_wp:
            print(f"    (قبل: spread={before_wp.get('bottomSpread')} lifted={before_wp.get('liftedSlots')} dayHeights={before_wp.get('dayHeights')})")
    report["gates"] = gates
    report["gatesAllPass"] = ok
    report["simToday"] = {"iso": "2026-11-27", "slot": TODAY_SLOT, "dayWord": TODAY_WORD}
    write_report(report)
    print("VERDICT:", "PASS" if ok else "FAIL")
    return 0 if ok else 1


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--phase", required=True, choices=("before", "after", "verdict"))
    ap.add_argument("--dist", type=Path, default=REPO / "ds" / "sim" / "dist")
    args = ap.parse_args()
    if args.phase == "verdict":
        return cmd_verdict()
    report = load_report()
    report.setdefault("phases", {})[args.phase] = measure_phase(args.dist.resolve(), args.phase)
    write_report(report)
    return 0


if __name__ == "__main__":
    sys.exit(main())
