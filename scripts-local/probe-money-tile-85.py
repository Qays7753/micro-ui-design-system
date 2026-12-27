#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-money-tile-85.py — الجزء 1.2 من القرار 85 (§8-1): التحقق أن
«1,472.000 د» لا تخرج من بلاطة «عليك» في «المالية» — على بناء المحاكاة،
المحركين، عرضي 320 و360، وخطي 100% و200% (ف18: لا مبلغ مقصوص).

ومعه قياس صف الحركة الطويل نفسه («توصيل قماش للمتعاونة») في «المالية»:
ارتفاعه بعد إصلاح §8-2 (كان 132 عند 360 قبل الإصلاح) والمبلغ بجانب النص.

الناتج: reports/money-longname-85/tile-probe.json + لقطة 360/100 كروميوم.
"""
import json
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

SIM_DIST = (REPO / "ds/sim/dist").resolve()
OUT_DIR = REPO / "reports" / "money-longname-85"
OUT = OUT_DIR / "tile-probe.json"

MEASURE_JS = """() => {
  const tiles = [...document.querySelectorAll('.mds-tile')];
  const owedTile = tiles.find((t) => (t.textContent ?? '').includes('عليك')
    && !t.className.includes('draft'));
  const out = {};
  if (owedTile) {
    const money = owedTile.querySelector('.mds-money');
    const r = (el) => { const b = el.getBoundingClientRect(); return {l: b.left, rt: b.right, t: b.top, b: b.bottom, w: b.width, h: b.height}; };
    out.tile = r(owedTile); out.money = money ? r(money) : null;
    out.moneyCls = money ? money.className : null;
    out.tileScrollW = owedTile.scrollWidth; out.tileClientW = owedTile.clientWidth;
    out.text = owedTile.textContent.slice(0, 60);
  }
  const rows = [...document.querySelectorAll('.mds-movement-row')]
    .filter((r0) => (r0.textContent ?? '').includes('توصيل قماش'));
  if (rows.length) {
    const row = rows[0];
    const r = (el) => { const b = el.getBoundingClientRect(); return {l: b.left, rt: b.right, t: b.top, b: b.bottom, w: b.width, h: b.height}; };
    const text = row.querySelector('.mds-object-row-text');
    const money = row.querySelector('.mds-object-row-end .mds-money');
    out.longRow = { row: r(row), text: text ? r(text) : null, money: money ? r(money) : null,
                    rowScrollW: row.scrollWidth, rowClientW: row.clientWidth,
                    height: row.getBoundingClientRect().height };
  }
  return out;
}"""


def inline_disjoint(a, b):
    if not a or not b:
        return None
    return max(a["l"], b["l"]) >= min(a["rt"], b["rt"]) - 2


def run_one(engine, font, width, base):
    with browser_session(engine) as session:
        page = session.page(viewport={"width": width, "height": 780}, device_scale_factor=2, has_touch=True, is_mobile=True)
        page.goto(base, wait_until="networkidle", timeout=30000)
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
        page.wait_for_selector(".mds-tab-bar button", timeout=15000)
        page.locator('.mds-tab-bar button:has-text("المالية")').first.tap()
        page.wait_for_timeout(700)
        if font == 200:
            page.evaluate("() => { document.documentElement.style.fontSize = '32px'; }")
            page.wait_for_timeout(500)
        m = page.evaluate(MEASURE_JS)
        shot = None
        if engine == "chromium" and font == 100 and width == 360:
            OUT_DIR.mkdir(parents=True, exist_ok=True)
            shot = str(OUT_DIR / "tile-360-100.png")
            page.screenshot(path=shot, clip={"x": 0, "y": 0, "width": 360, "height": 780})
        page.close()
    return {"engine": engine, "font": font, "width": width, "measure": m, "shot": shot}


def judge(row):
    bad = []
    tag = f"{row['engine']}/{row['font']}%/{row['width']}"
    m = row["measure"]
    if not m or not m.get("tile"):
        bad.append(f"{tag}/owed-tile-missing")
        return bad
    t, mo = m["tile"], m["money"]
    if not mo:
        bad.append(f"{tag}/owed-tile-money-missing")
    else:
        # داخل البلاطة: لا خروج من أي حافة (ف18)
        if mo["rt"] > t["rt"] + 1 or mo["l"] < t["l"] - 1:
            bad.append(f"{tag}/tile-money-escapes ({mo['l']}..{mo['rt']} vs {t['l']}..{t['rt']})")
        if m["tileScrollW"] > m["tileClientW"] + 1:
            bad.append(f"{tag}/tile-h-overflow ({m['tileScrollW']}>{m['tileClientW']})")
    # الصف الطويل عند 200%: اللف الموثق (#104) — حراسه لا الهروب وحده
    lr = m.get("longRow")
    if row["font"] == 200 and lr and lr["rowScrollW"] > lr["rowClientW"] + 1:
        bad.append(f"{tag}/long-row-h-overflow")
    if row["font"] == 100 and lr:
        if not inline_disjoint(lr["money"], lr["text"]):
            bad.append(f"{tag}/long-row-money-not-beside")
        if lr["rowScrollW"] > lr["rowClientW"] + 1:
            bad.append(f"{tag}/long-row-h-overflow")
        if row["width"] == 360 and lr["height"] > 110:
            bad.append(f"{tag}/long-row-height={round(lr['height'])} (كان 132 قبل الإصلاح)")
    return bad


def main():
    tmp = Path(tempfile.mkdtemp(prefix="tile-serve-"))
    dst = tmp / "micro-ui-design-system"
    shutil.copytree(SIM_DIST, dst)
    server = LocalServer(tmp)
    base = server.start() + "/micro-ui-design-system/"
    results = []
    try:
        for engine in ("chromium", "webkit"):
            for font in (100, 200):
                for width in (320, 360):
                    results.append(run_one(engine, font, width, base))
    finally:
        server.stop()
    bad = [b for r in results for b in judge(r)]
    summary = {
        "gate": "money-tile-85 (§8-1/§8-2)",
        "total": len(results),
        "failed": len(bad),
        "failures": bad,
        "rows": [
            {
                "engine": r["engine"], "font": r["font"], "width": r["width"],
                "tile": (r["measure"] or {}).get("tile"),
                "money": (r["measure"] or {}).get("money"),
                "moneyCls": (r["measure"] or {}).get("moneyCls"),
                "longRowHeight": round(((r["measure"] or {}).get("longRow") or {}).get("height", 0)),
            }
            for r in results
        ],
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(summary, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"failed": len(bad), "out": str(OUT)}, ensure_ascii=False))
    for r in results:
        m = r["measure"] or {}
        t, mo = m.get("tile"), m.get("money")
        lr = m.get("longRow") or {}
        print(f"{r['engine']} {r['font']}% w{r['width']}: "
              f"tile={round(t['w']) if t else '-'}x{round(t['h']) if t else '-'} "
              f"money={round(mo['w']) if mo else '-'}px clsShrunk={'mds-money--shrunk' in (m.get('moneyCls') or '')} "
              f"longRowH={round(lr.get('height', 0))}")
    if bad:
        print("FAILURES:")
        for b in bad:
            print(" -", b)
        sys.exit(1)
    print("PASS: «1,472.000 د» داخل بلاطة «عليك» والصف الطويل سليم على كل التقاطعات")


if __name__ == "__main__":
    main()
