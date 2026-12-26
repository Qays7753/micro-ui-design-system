#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""AskButton tile-entrance probe — ح33 handoff demo in the motion lab,
before/after the motion transfer to the library.

before = the committed sim dist extracted from git: git archive <main-commit> ds/sim/dist | tar -x -C /tmp/old-sim
after  = the freshly rebuilt ds/sim/dist

Both runs drive the SAME UI path: owner role → sim panel → مختبر الحركة →
«فتح لاحق (ح33)». The handoff arrival plays against the lab's AskButton
target; two timed measurements prove the transfer:

  t+120ms — the tile must be HIDDEN after the fix (data-ds-ask-tile-in
             = 'hidden' → opacity 0); in the old build the marking never
             happened (the arrival queried an attribute with no holder)
             so the tile sits at opacity 1 all along.
  t+430ms — inside the 360–480 entrance window (android shift 120): the
             tile is fading/entered after the fix; still 1 in the old build.

Usage:
  uv run python scripts/a5_probe_ask_tile_motion.py before|after [engine]
"""
import json
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "ds" / "sim" / "tools"))

from sim_server import serve, SIM_URL  # noqa: E402
from touch_audit import apply_webkit_env  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

TAG = sys.argv[1] if len(sys.argv) > 1 else "run"
ENGINE = sys.argv[2] if len(sys.argv) > 2 else "chromium"
OLD_DIST = "/tmp/old-sim/ds/sim/dist"
NEW_DIST = str(REPO / "ds" / "sim" / "dist")
WIDTHS = [360, 320]
OUT_DIR = REPO / "logs" / "a5-ask-tile"
SHOTS = OUT_DIR / "shots"

MEASURE_JS = """
() => {
  const lab = document.querySelector('[data-lab-arrival-target]');
  const btn = lab?.querySelector('.mds-ask-button') ?? null;
  return {
    layerUp: Boolean(document.querySelector('.sim-arrival')),
    anchorMark: lab?.getAttribute('data-ds-ask-tile-in')
      ?? lab?.getAttribute('data-sim-ask-tile-in') ?? null,
    tileOpacity: btn ? getComputedStyle(btn).opacity : null,
  };
}
"""


def shot_webp(page, name):
    SHOTS.mkdir(parents=True, exist_ok=True)
    png = SHOTS / f"{name}.png"
    page.screenshot(path=str(png))
    try:
        from PIL import Image
        img = Image.open(png)
        webp = SHOTS / f"{name}.webp"
        img.save(webp, "WEBP", quality=85)
        png.unlink()
        return str(webp)
    except Exception:
        return str(png)


def open_motion_lab(page):
    """Long-press the version badge on the role screen → the sim panel →
    the motion lab (the lab renders inside App, role-independent)."""
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    time.sleep(1.2)
    badge = page.locator("[data-sim-version]").first
    badge.scroll_into_view_if_needed()
    badge.wait_for(state="visible", timeout=8000)
    time.sleep(0.3)
    page.evaluate("""(() => { const b = document.querySelector('[data-sim-version]'); const r = b.getBoundingClientRect(); window.__vpt = { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()""")
    pt = page.evaluate("window.__vpt")
    page.mouse.move(pt["x"], pt["y"])
    time.sleep(0.15)
    page.mouse.down()
    time.sleep(0.7)
    page.mouse.up()
    page.wait_for_selector(".sim-panel", timeout=8000)
    time.sleep(0.4)
    lab_btn = page.locator("[data-sim-open-motion-lab]").first
    lab_btn.scroll_into_view_if_needed()
    lab_btn.tap()
    page.wait_for_selector("[data-lab-arrival-target]", timeout=8000)
    time.sleep(0.6)


def run_width(browser, w):
    ctx = browser.new_context(viewport={"width": w, "height": 780 if w == 360 else 740},
                              has_touch=True, is_mobile=True, device_scale_factor=3, locale="ar")
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(SIM_URL, wait_until="networkidle")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until="networkidle")
    open_motion_lab(page)
    run_btn = page.locator("[data-lab-arrival-handoff]").first
    run_btn.scroll_into_view_if_needed()
    run_btn.tap()
    # انتظر ظهور الطبقة ثم التقط لحظتيها (نافذة الدخول مع إزاحة أندرويد 120).
    t0 = time.time()
    while time.time() - t0 < 6:
        if page.evaluate("Boolean(document.querySelector('.sim-arrival'))"):
            break
        time.sleep(0.02)
    time.sleep(0.12)
    m1 = page.evaluate(MEASURE_JS)
    s1 = shot_webp(page, f"{ENGINE}-{TAG}-w{w}-flight-start")
    time.sleep(0.31)
    m2 = page.evaluate(MEASURE_JS)
    s2 = shot_webp(page, f"{ENGINE}-{TAG}-w{w}-tile-enter")
    page.close()
    ctx.close()
    return {"w": w, "flightStart": m1, "tileEnter": m2, "shots": [s1, s2],
            "pageErrors": errors[:3]}


def main():
    if ENGINE == "webkit":
        apply_webkit_env()
    dist = OLD_DIST if TAG == "before" else NEW_DIST
    serve(dist, 5077)
    results = {}
    with sync_playwright() as pw:
        bt = pw.chromium if ENGINE == "chromium" else pw.webkit
        browser = bt.launch(**({"args": ["--force-device-scale-factor=3"]} if ENGINE == "chromium" else {}))
        for w in WIDTHS:
            results[f"{ENGINE}/w{w}"] = run_width(browser, w)
        browser.close()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out = OUT_DIR / f"{TAG}-{ENGINE}.json"
    out.write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
    print("saved", out)
    ok = True
    for k, v in sorted(results.items()):
        f1, f2 = v["flightStart"], v["tileEnter"]
        print(f"[{k}] @+120ms: mark={f1['anchorMark']} tileOpacity={f1['tileOpacity']}")
        print(f"[{k}] @+430ms: mark={f2['anchorMark']} tileOpacity={f2['tileOpacity']}")
        print(f"[{k}] shots: {v['shots']}")
        if v.get("pageErrors"):
            print(f"[{k}] pageErrors: {v['pageErrors']}")
        if TAG == "after":
            hidden = float(f1["tileOpacity"] or 1) < 0.15 and f1["anchorMark"] == "hidden"
            entered = float(f2["tileOpacity"] or 0) > float(f1["tileOpacity"] or 0)
            print(f"[{k}] after-verdict: hidden@start={hidden} entering={entered}")
            ok = ok and hidden and entered
        else:
            always = float(f1["tileOpacity"] or 0) > 0.9 and f1["anchorMark"] is None
            print(f"[{k}] before-verdict: tile-always-visible={always}")
            ok = ok and always
    print("VERDICT:", "PASS" if ok else "FAIL")


if __name__ == "__main__":
    main()
