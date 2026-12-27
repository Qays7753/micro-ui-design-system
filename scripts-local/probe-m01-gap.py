#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — MARKET-POLISH-R4 الجزء 2: قياس M-01 على 390×844.

يقيس على دور المالك (وصاحب الحاجة نفسها المورد):
  1) الفجوة بين الأفعال (QuickActions) والفلاتر السريعة (FilterChips) —
     الموضع الذي تقول مواصفة M-01 (§البندان 3 و4) فيه space-16 بينما فجوة
     الجسم section-to-section (32).
  2) التفاف الفلاتر في صفين (قرار 65/ب3): عدد الصفوف، ارتفاعاتها، صناديق
     لمس الرقائق (≥48)، الفجوات بين الرقائق، وأي تداخل أو فيض أفقي.
  3) لقطات: قياس قبل الإصلاح (screenshots قبل/بعد في الجزء 2ب).

Usage:
  .venv/bin/python scripts-local/probe-m01-gap.py --engine chromium \
      --out reports/market-polish-r4/m01-gap-before.json --tag before
"""
import argparse
import json
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

SIM_DIST = REPO / "ds" / "sim" / "dist"

MEASURE = """() => {
  const vis = (el) => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  const quick = document.querySelector('[data-market-quick]');
  const chipsRow = quick ? quick.querySelector('.mds-filter-chips') : null;
  const chips = chipsRow ? [...chipsRow.querySelectorAll('.mds-filter-chip')].filter(vis) : [];
  // الأفعال: أول شبكة QuickActions فوق الفلاتر (دور المالك والمورد)
  const body = document.querySelector('.sim-screen__body');
  const acts = quick ? quick.previousElementSibling : null;
  const actsRect = acts ? acts.getBoundingClientRect() : null;
  const quickRect = quick ? quick.getBoundingClientRect() : null;
  // صفوف الرقائق بتجميع قممها
  const rows = new Map();
  chips.forEach((c) => {
    const r = c.getBoundingClientRect();
    const key = Math.round(r.top);
    let hit = null;
    for (const [k, v] of rows) if (Math.abs(k - key) <= 4) hit = k;
    if (hit === null) rows.set(key, []);
    rows.get(hit ?? key).push(r);
  });
  const rowList = [...rows.entries()].map(([top, rs]) => ({
    top: Math.round(top),
    bottom: Math.round(Math.max(...rs.map((r) => r.bottom))),
    chips: rs.length,
  })).sort((a, b) => a.top - b.top);
  // تداخل الرقائق داخل الصف (تقاطع أفقي)
  let overlap = 0;
  const rects = chips.map((c) => c.getBoundingClientRect());
  for (let i = 0; i < rects.length; i++)
    for (let j = i + 1; j < rects.length; j++) {
      const a = rects[i], b = rects[j];
      const xo = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const yo = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (xo > 0 && yo > 0) overlap += Math.round(xo * yo);
    }
  return {
    actionsBottom: actsRect ? Math.round(actsRect.bottom) : null,
    filtersTop: quickRect ? Math.round(quickRect.top) : null,
    gapActionsToFilters: actsRect && quickRect ? Math.round(quickRect.top - actsRect.bottom) : null,
    chipRowCount: rowList.length,
    chipRows: rowList,
    chipTouchHeights: chips.map((c) => Math.round(c.getBoundingClientRect().height)),
    chipTouchWidths: chips.map((c) => Math.round(c.getBoundingClientRect().width)),
    chipOverlapArea: overlap,
    rowOverflowsViewport: chipsRow ? Math.round(chipsRow.scrollWidth - chipsRow.clientWidth) : null,
    labels: chips.map((c) => c.textContent.trim()),
    bodyGap: getComputedStyle(body).gap,
  };
}"""


def run(engine, tag, out_path, shot_dir):
    import os
    import tempfile
    serve_root = Path(tempfile.mkdtemp(prefix="m01-gap-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink(SIM_DIST.resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    out = {"engine": engine, "tag": tag, "viewport": {"width": 390, "height": 844}}
    try:
        with browser_session(engine) as session:
            page = session.page(viewport={"width": 390, "height": 844},
                                device_scale_factor=2, has_touch=True, is_mobile=True)
            page.goto(url, wait_until="load")
            page.evaluate(
                "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                " for (const r of regs) await r.unregister();"
                " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
            page.evaluate("() => window.localStorage.clear()")
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
            time.sleep(0.4)
            # دور المالك: الأفعال فوق الفلاتر مباشرة (المورد نفس الشيء بلا بحث)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
            time.sleep(1.8)
            # المالك أول شاشته «اليوم» — انتقل إلى تبويب السوق
            page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
            time.sleep(1.4)
            out["owner"] = page.evaluate(MEASURE)
            if shot_dir:
                Path(shot_dir).mkdir(parents=True, exist_ok=True)
                page.screenshot(path=str(Path(shot_dir) / f"m01-{tag}-owner-390.png"))
            # دور المورد أيضاً (سوقه تبويبه الأول — نفس الجسم بلا بحث)
            page.goto(url, wait_until="networkidle")
            page.evaluate("() => window.localStorage.clear()")
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
            time.sleep(0.4)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("مخبز الأصيل")').first.tap()
            time.sleep(1.8)
            out["supplier"] = page.evaluate(MEASURE)
            if shot_dir:
                page.screenshot(path=str(Path(shot_dir) / f"m01-{tag}-supplier-390.png"))
    finally:
        server.stop()
    path = Path(out_path)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", default="chromium", choices=["chromium", "webkit"])
    ap.add_argument("--out", required=True)
    ap.add_argument("--tag", default="before")
    ap.add_argument("--shots", default="")
    args = ap.parse_args()
    run(args.engine, args.tag, args.out, args.shots)
