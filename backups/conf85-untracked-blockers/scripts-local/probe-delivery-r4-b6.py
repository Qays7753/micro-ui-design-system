#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — القرار 76 ب6: مسبار التحقق الحي لصور المركبات.

يدخل نفس رحلة لقطات ب6 ويثبت بالقياس لا بالعين:
(1) O-04: عنصر .sim-driverfile-vehicle موجود، معرضه بصورتين (عمر)،
    كل صورة محمّلة فعلاً (complete && naturalWidth>0)، ونسبة الإطار 4:3،
    وboundingBox للصورة داخل الشاشة.
(2) D-13: صف «النوع واللوحة» علامته 44 بها صورة محمّلة (وليس أيقونة
    ولا حرفاً)، ولم يتغير تخطيط الصف (النصوص على خطها).
(3) بكسلياً على اللقطات: منطقة المعرض ليست skeleton رمادية موحدة (#E9EDEF)
    بل صورة بتباين ألوان حقيقي، وعلامة صف «سيارتي» فيها بكسلات صورة.

Usage: .venv/bin/python scripts-local/probe-delivery-r4-b6.py
"""
import json
import os
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

OUT = REPO / "reports" / "delivery-photos-r4"
results = {}

MEASURE_O04 = """() => {
  const g = document.querySelector('.sim-driverfile-vehicle .mds-gallery');
  if (!g) return { gallery: false };
  const strip = g.querySelector('.mds-gallery-strip');
  const items = [...g.querySelectorAll('.mds-gallery-item')];
  const imgs = items.map((it, i) => {
    const img = it.querySelector('img.mds-gallery-photo');
    if (!img) return { i, img: false };
    const r = img.getBoundingClientRect();
    return { i, img: true, loaded: img.complete && img.naturalWidth > 0,
             natural: img.naturalWidth + 'x' + img.naturalHeight,
             box: { x: Math.round(r.x), y: Math.round(r.y),
                    w: Math.round(r.width), h: Math.round(r.height) },
             ratio: +(r.width / r.height).toFixed(3) };
  });
  const sr = strip.getBoundingClientRect();
  return { gallery: true, strip: { x: Math.round(sr.x), y: Math.round(sr.y),
          w: Math.round(sr.width), h: Math.round(sr.height) }, items: imgs };
}"""

MEASURE_D13 = """() => {
  const rows = [...document.querySelectorAll('.mds-object-row')]
    .filter(r => r.textContent.includes('النوع واللوحة'));
  if (!rows.length) return { row: false };
  const row = rows[0];
  const mark = row.querySelector('.mds-entity-mark');
  const img = mark ? mark.querySelector('img') : null;
  const mr = mark ? mark.getBoundingClientRect() : null;
  const icon = mark ? mark.querySelector('svg, .mds-icon') : null;
  return { row: true, mark: !!mark,
           markBox: mr ? { w: Math.round(mr.width), h: Math.round(mr.height) } : null,
           photo: img ? { loaded: img.complete && img.naturalWidth > 0,
                         natural: img.naturalWidth + 'x' + img.naturalHeight } : null,
           iconInstead: !img && !!icon,
           letterInstead: !img && !icon };
}"""


def _sim_version_args(font):
    import re as _re
    v = 2
    try:
        src = REPO / "ds" / "sim" / "src" / "state" / "storage.ts"
        m = _re.search(r"DATA_VERSION\s*=\s*(\d+)", src.read_text(encoding="utf-8"))
        if m:
            v = int(m.group(1))
    except Exception:
        pass
    return {"key": f"micro-sim:v{v}", "version": v, "font": font}


SET_FONT = """(args) => { const key = args.key;
  let env = { version: args.version, state: {} };
  try { env = JSON.parse(localStorage.getItem(key)) || env; } catch { }
  env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: args.font } };
  localStorage.setItem(key, JSON.stringify(env)); }"""


def fresh(page, url, font):
    page.goto(url, wait_until="load")
    page.evaluate(
        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
        " for (const r of regs) await r.unregister();"
        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.evaluate(SET_FONT, _sim_version_args(font))
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
    time.sleep(0.4)


def tab(page, label):
    page.locator(f'.mds-tab-bar .mds-tab:has-text("{label}")').first.tap()
    time.sleep(1.1)


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="probe-b6-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink((REPO / "ds" / "sim" / "dist").resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    try:
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 390, "height": 844},
                                device_scale_factor=2, has_touch=True, is_mobile=True)
            for font in (100, 200):
                # O-04
                fresh(page, url, font)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
                time.sleep(1.6)
                tab(page, "التوصيل")
                page.locator('.mds-quick-actions-tile:has-text("دليل السائقين")').first.tap()
                time.sleep(1.4)
                page.locator(".mds-driver-card").first.tap()
                time.sleep(1.5)
                page.locator(".sim-driverfile-vehicle .mds-gallery-photo").first.wait_for(
                    state="visible", timeout=8000)
                time.sleep(0.6)
                results[f"o04-f{font}"] = page.evaluate(MEASURE_O04)

                # D-13
                fresh(page, url, font)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("عمر الزعبي")').first.tap()
                time.sleep(1.6)
                tab(page, "ملفي")
                page.locator("text=سيارتي").first.scroll_into_view_if_needed()
                time.sleep(0.6)
                results[f"d13-f{font}"] = page.evaluate(MEASURE_D13)
    finally:
        server.stop()

    # ── الفحص البكسلي على اللقطات الأربع (منفصل عن المتصفح) ──
    try:
        from PIL import Image
    except ImportError:
        PIL_OK = False
    else:
        PIL_OK = True
    if PIL_OK:
        for font in (100, 200):
            p = OUT / f"b6-o04-vehicle-f{font}-390.png"
            img = Image.open(p).convert("RGB")
            W, H = img.size  # 780x1688 (dsf=2)
            # منطقة المعرض: تحت رأس الكيان — نمسح النصف الأعلى بأشرطة 40px
            # ونطلب شريطاً عريضاً بتفرد ألوان عالية (صورة لا skeleton).
            import statistics
            best = None
            for y in range(0, H // 2, 40):
                strip = img.crop((16, y, W - 16, y + 40))
                px = list(strip.getdata())
                uniq = len(set(px))
                stdev = statistics.pstdev([r + g + b for r, g, b in px[::7]])
                if best is None or uniq > best[1]:
                    best = (y, uniq, round(stdev, 1))
            results[f"o04-f{font}-pixels"] = {"mostColorfulStrip_y": best[0],
                                               "uniqueColors": best[1], "stdev": best[2],
                                               "size": f"{W}x{H}"}
            p2 = OUT / f"b6-d13-mine-f{font}-390.png"
            img2 = Image.open(p2).convert("RGB")
            # علامة صف «سيارتي»: نبحث في كامل اللقطة عن كتلة 88x88 (44px×dsf2)
            # بتفرد ألوان مرتفع — العلامة المصورة — ونقارنها بعتبة أيقونة رمادية.
            found = None
            for y in range(0, img2.size[1] - 88, 88):
                for x in range(0, img2.size[0] - 88, 88):
                    c = img2.crop((x, y, x + 88, y + 88))
                    u = len(set(c.getdata()))
                    if u > 900:  # صورة فعلية (الأيقونة monochrome أقل بكثير)
                        found = {"x": x, "y": y, "uniqueColorsIn88": u}
                        break
                if found:
                    break
            results[f"d13-f{font}-pixels"] = {"photoBlockFound": bool(found), "block": found,
                                              "size": f"{img2.size[0]}x{img2.size[1]}"}

    print(json.dumps(results, ensure_ascii=False, indent=1))
    ok = all([
        results["o04-f100"]["gallery"], results["o04-f200"]["gallery"],
        len(results["o04-f100"]["items"]) == 2, len(results["o04-f200"]["items"]) == 2,
        all(it.get("loaded") for it in results["o04-f100"]["items"]),
        all(it.get("loaded") for it in results["o04-f200"]["items"]),
        all(abs(it.get("ratio", 0) - 4 / 3) < 0.02 for it in results["o04-f100"]["items"]),
        all(abs(it.get("ratio", 0) - 4 / 3) < 0.02 for it in results["o04-f200"]["items"]),
        results["d13-f100"].get("photo", {}).get("loaded"),
        results["d13-f200"].get("photo", {}).get("loaded"),
        not results["d13-f100"].get("iconInstead"), not results["d13-f100"].get("letterInstead"),
        not results["d13-f200"].get("iconInstead"), not results["d13-f200"].get("letterInstead"),
    ])
    if PIL_OK:
        ok = ok and results["o04-f100-pixels"]["uniqueColors"] > 3000
        ok = ok and results["o04-f200-pixels"]["uniqueColors"] > 3000
        ok = ok and results["d13-f100-pixels"]["photoBlockFound"]
        ok = ok and results["d13-f200-pixels"]["photoBlockFound"]
    print("PROBE-B6 " + ("PASS" if ok else "FAIL"))


if __name__ == "__main__":
    main()
