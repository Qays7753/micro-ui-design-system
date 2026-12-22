#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار 135 — إعادة إنتاج انهيار شبكة أقسام السوق (M-01) بظروف الهاتف
الحقيقي، قبل أي إصلاح: العروض 390/384/360/320 × الخطوط 100/115/130/200
على المحركين، على بناء المحاكاة الملتزم الحالي (قبل الإصلاح).

لكل حالة: قياس عدد الأعمدة (مواضع x المتمايزة للبلاطات)، عرض/ارتفاع
البلاطة، عرض الحاوية، خط التسمية المحسوب، عتبة size.quick-action-min
(4.5em)، وحجم خط الجذر + لقطة PNG في reports/review-phone/.

استعمال:
  uv run python scripts-local/probe-135-market-grid.py [--phase before|after]
"""
import argparse
import importlib.util
import json
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

# استيراد مساعدات الأداة 13 نفسها (لا نسخ — بلا انحراف عن آلية الجولات).
_spec = importlib.util.spec_from_file_location(
    "dsc", REPO / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(dsc)

VIEWPORTS = [
    # (عرض، ارتفاع، اسم) — أمر المالك: 390 iPhone 13، 384 Galaxy S25،
    # و360 و320 للتأكد.
    (390, 844, "v390"),
    (384, 832, "v384"),
    (360, 780, "v360"),
    (320, 690, "v320"),
]
FONTS = [100, 115, 130, 200]
ROLE = "owner"

MEASURE_JS = r"""
() => {
  const grid = document.querySelector('.mds-quick-actions-grid--rows-2');
  if (!grid) return { found: false };
  const track = grid.querySelector('.mds-quick-actions-grid-track');
  const tiles = [...grid.querySelectorAll('.mds-quick-actions-tile')];
  const rects = tiles.map((t) => t.getBoundingClientRect());
  const xs = [...new Set(rects.map((r) => Math.round(r.x)))].sort((a, b) => a - b);
  const ys = [...new Set(rects.map((r) => Math.round(r.y)))].sort((a, b) => a - b);
  const label = grid.querySelector('.mds-quick-actions-tile-label');
  const labelFont = label ? parseFloat(getComputedStyle(label).fontSize) : null;
  const circle = grid.querySelector('.mds-mark-circle');
  const names = tiles.map((t) => (t.querySelector('.mds-quick-actions-tile-label')?.textContent ?? '').trim());
  // عرض النص الفعلي لكل تسمية (خطوة واحدة بلا لفّ) — لقياس «يتسع فعلاً».
  const labelPx = tiles.map((t) => {
    const l = t.querySelector('.mds-quick-actions-tile-label');
    if (!l) return null;
    const clone = l.cloneNode(true);
    clone.style.setProperty('position', 'absolute');
    clone.style.setProperty('visibility', 'hidden');
    clone.style.setProperty('white-space', 'nowrap');
    clone.style.setProperty('-webkit-line-clamp', 'unset');
    clone.style.setProperty('width', 'auto');
    clone.style.setProperty('max-width', 'none');
    clone.style.setProperty('overflow', 'visible');
    l.parentElement.appendChild(clone);
    const w = clone.getBoundingClientRect().width;
    clone.remove();
    return Math.round(w * 10) / 10;
  });
  const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const doc = document.documentElement;
  return {
    found: true,
    columns: xs.length,
    rows: ys.length,
    template: track ? track.style.gridTemplateColumns : null,
    nTiles: tiles.length,
    names,
    labelPx,
    tileW: rects.length ? Math.round(rects[0].width * 10) / 10 : null,
    tileH: rects.length ? Math.round(rects[0].height * 10) / 10 : null,
    containerW: track ? Math.round((track.parentElement?.clientWidth ?? track.clientWidth)) : null,
    labelFont,
    threshold45: labelFont ? Math.round(4.5 * labelFont * 10) / 10 : null,
    rootFont,
    circleD: circle ? Math.round(circle.getBoundingClientRect().width * 10) / 10 : null,
    hscrollDoc: doc.scrollWidth - doc.clientWidth,
    tileMinW: rects.length ? Math.round(Math.min(...rects.map((r) => r.width)) * 10) / 10 : null,
  };
}
"""


def enter_role_font(page, role, font):
    """دخول الدور بخط النظام المطلوب: fontScale في الهوية يركب خط الجذر
    (§5.6 — نفس آلية أداة 13 لكن لكل المقاييس لا 200 وحدها). مفتاح
    التخزين يُقرأ ديناميكياً (dsc.sim_data_version) لأن الكتابة الحرفية
    'micro-sim:v2' صارت بعد القرار 75ج (قفزة الإصدار 2←3) قبراً صامتاً:
    الكتابة تذهب إلى مفتاح لم يعد يقرؤه التطبيق فيبقى خط الجذر 100%
    في كل جلسة «بخط 200%» مزعومة (16px بدل 32px)."""
    _ver = dsc.sim_data_version()
    page.evaluate("() => window.localStorage.clear()")
    page.evaluate(
        """(args) => { const key = args.key;
             const raw = localStorage.getItem(key);
             let env = { version: args.version, state: {} };
             try { env = JSON.parse(raw) || env; } catch { }
             env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: args.font } };
             localStorage.setItem(key, JSON.stringify(env)); }""",
        {"key": f"micro-sim:v{_ver}", "version": _ver, "font": font})
    page.reload(wait_until="load")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.wait_for_timeout(600)
    dsc.tap(page, f'[data-sim-role-screen] .mds-object-row:has-text("{dsc.ROLE_ROWS[role]}")', role)
    page.wait_for_selector("[data-sim-screen]", timeout=10000)
    import time as _t
    t0 = _t.time()
    while _t.time() - t0 < 12:
        if not page.evaluate("() => Boolean(document.querySelector('[data-sim-splash]'))"):
            break
        page.wait_for_timeout(200)
    page.wait_for_timeout(3500)
    if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
        page.evaluate(
            "() => { const s = document.querySelector('.mds-sheet');"
            " const b = s && (s.querySelector('.mds-sheet-close button') || s.querySelector('button[aria-label]'));"
            " if (b) b.click(); }")
        page.wait_for_timeout(700)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--phase", default="before", choices=["before", "after"])
    ap.add_argument("--engines", default="chromium,webkit")
    args = ap.parse_args()

    sim_dist = REPO / "ds" / "sim" / "dist"
    if not sim_dist.is_dir():
        print("NO SIM DIST", sim_dist)
        return 2
    out_dir = REPO / "reports" / "review-phone"
    out_dir.mkdir(parents=True, exist_ok=True)

    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to(sim_dist.resolve())
    results = []
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        for engine in args.engines.split(","):
            with browser_session(engine) as session:
                for (w, h, vname) in VIEWPORTS:
                    page = session.page(viewport={"width": w, "height": h},
                                        device_scale_factor=3,
                                        has_touch=True, is_mobile=True)
                    page.goto(url, wait_until="load")
                    page.evaluate(
                        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                        " for (const r of await regs) await r.unregister();"
                        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                    for font in FONTS:
                        enter_role_font(page, ROLE, font)
                        ok = dsc._goto_screen(page, ROLE, "market")
                        if not ok:
                            ok = dsc._goto_screen(page, ROLE, "market")
                        data = page.evaluate(MEASURE_JS)
                        shot = out_dir / f"{args.phase}-m01-market-{engine}-{vname}-f{font}.png"
                        page.screenshot(path=str(shot), full_page=False)
                        row = {"engine": engine, "viewport": f"{w}x{h}", "font": font,
                               "reached": bool(ok), "data": data, "shot": str(shot)}
                        results.append(row)
                        cols = (data or {}).get("columns")
                        tw = (data or {}).get("tileW")
                        print(f"  {engine} {vname} f{font}: reached={ok} columns={cols} "
                              f"tile={tw}x{(data or {}).get('tileH')} "
                              f"thr4.5={(data or {}).get('threshold45')}", flush=True)
                    page.close()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)

    out = out_dir / f"probe-135-{args.phase}.json"
    out.write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
    print("WROTE", out)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
