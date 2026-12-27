"""probe-130-sim.py — دليل البند 130 داخل المحاكاة نفسها: خطوات رحلة
touch_audit للمورد حتى فتح عارض M-10، ثم elementFromPoint عند مركز زر
الإغلاق — نفس قياس الرحلة تمامًا. المحركان."""
import json
import time
from pathlib import Path

import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools/ds-gates"))
from common import browser_session  # noqa: E402

SIM = "http://127.0.0.1:5077/micro-ui-design-system/"

STEPS = """(() => {
  const role = document.querySelector('[data-sim-role-screen]');
  return { roles: !!role, screen: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen') ?? null };
})()"""

HIT = """(() => {
  const b = document.querySelector('.mds-gallery-viewer-close');
  if (!b) return { error: 'no close button' };
  const r = b.getBoundingClientRect();
  const el = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
  // the exact journey predicate: the hit must BE the button (or inside it)
  return {
    rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
    hitClass: el ? String(el.className || el.tagName).slice(0, 60) : null,
    isBtn: el === b || b.contains(el),
  };
})()"""


def tap_sel(page, sel, label, timeout=6000):
    el = page.locator(sel).first
    el.scroll_into_view_if_needed(timeout=4000)
    try:
        el.tap(timeout=timeout)
    except Exception:
        box = el.bounding_box(timeout=4000)
        if not box:
            raise
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    time.sleep(0.6)


def run(page):
    page.goto(SIM, wait_until="load")
    page.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); } catch {} }")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    time.sleep(1.0)
    tap_sel(page, '[data-sim-role-screen] .mds-object-row:has-text("مخبز الأصيل")', "supplier row")
    page.wait_for_selector(".mds-context-bar", timeout=10000)
    time.sleep(3.0)
    # close any auto sheet
    page.evaluate("""(() => { const e = document.querySelector('.mds-sheet .mds-sheet-close button'); if (e) e.click(); })()""")
    time.sleep(0.4)
    # market tab
    tap_sel(page, '.mds-tab-bar button:has-text("السوق")', "market tab")
    time.sleep(1.2)
    tap_sel(page, '.sim-market-grid2 .mds-listing-card >> nth=0', "first listing card")
    time.sleep(1.2)
    tap_sel(page, '.sim-market-gallery', "gallery strip (M-10 viewer)")
    time.sleep(1.0)
    viewer = page.evaluate("() => document.querySelectorAll('.mds-gallery-viewer').length")
    data = page.evaluate(HIT)
    data["viewerCount"] = viewer
    return data


def main() -> int:
    out = {}
    for engine in ("chromium", "webkit"):
        with browser_session(engine) as session:
            page = session.page(viewport={"width": 360, "height": 780},
                                device_scale_factor=3, has_touch=True, is_mobile=True, locale="ar")
            try:
                out[engine] = run(page)
            except Exception as e:
                out[engine] = {"error": f"{type(e).__name__}: {e}"[:200]}
            print(f"[{engine}] {json.dumps(out[engine], ensure_ascii=False)}")
    ok = all(d.get("viewerCount") == 1 and d.get("isBtn") for d in out.values())
    print("SIM HITTEST 130:", "PASS — the close button receives the touch (both engines)" if ok else "FAIL")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
