"""probe-121-hittest.py — دليل البند 121 على المحركين: بعد إصلاح التكديس،
elementFromPoint عند مركز زر × لكل صف عملية أخيرة يعيد الزر نفسه حتى
مع وجود نتائج (امسح الكل) في اللوحة. يخدم previews/ds-lab/standalone.html
ويفتح حديقة البحث (view=contextbar أو الأصل) ثم يقيس."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools/ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]

OPEN_JS = """(() => {
  const bar = document.querySelector('[data-ds-check="context-bar-search"] .mds-context-bar');
  if (!bar) return null;
  const box = bar.querySelector('.mds-context-bar-box');
  if (!box) return null;
  const r = box.getBoundingClientRect();
  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
})()"""

MEASURE_JS = """(() => {
  const recent = document.querySelector('[data-ds-check="context-bar-search"] .mds-context-bar-recent');
  const panel = document.querySelector('[data-ds-check="context-bar-search"] .mds-context-bar-panel');
  if (!recent || !panel) return { error: 'blocks missing', recent: !!recent, panel: !!panel };
  const rm = recent.querySelector('.mds-context-bar-recent-remove');
  if (!rm) return { error: 'no remove button' };
  const r = rm.getBoundingClientRect();
  const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
  const hit = document.elementFromPoint(cx, cy);
  const hitsButton = !!(hit && (hit === rm || rm.contains(hit) || hit.closest('.mds-context-bar-recent-remove') === rm));
  const rr = recent.getBoundingClientRect();
  const pr = panel.getBoundingClientRect();
  return {
    hitsButton,
    hitClass: hit ? (hit.className && String(hit.className).slice(0, 60)) : String(hit),
    center: [Math.round(cx), Math.round(cy)],
    recentRect: [Math.round(rr.x), Math.round(rr.y), Math.round(rr.width), Math.round(rr.height)],
    panelRect: [Math.round(pr.x), Math.round(pr.y), Math.round(pr.width), Math.round(pr.height)],
    /* التكديس: اللوحة تبدأ حيث تنتهي القائمة (أو بعده) — لا تطابق تام */
    stacked: pr.y >= rr.y + rr.height - 1,
    recentVisible: rr.height > 0 && r.height > 0,
  };
})()"""


def main() -> int:
    results = {}
    server = LocalServer(ROOT / "previews/ds-lab")
    base = server.start()
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                page = session.page(viewport={"width": 360, "height": 780},
                                    device_scale_factor=3, has_touch=True, is_mobile=True)
                page.goto(f"{base}/standalone.html?view=catalog&tools=1", wait_until="networkidle")
                # the garden is below the fold in the compose view — wait
                # for it, then scroll it into view.
                page.wait_for_selector('[data-ds-check="context-bar-search"]', timeout=15000)
                page.locator('[data-ds-check="context-bar-search"]').scroll_into_view_if_needed()
                page.wait_for_timeout(500)
                # a REAL touch on the box's center — the press handler
                # (usePress) only opens the field from a real gesture.
                pt = page.evaluate(OPEN_JS)
                if not pt:
                    results[engine] = {"error": "no garden/box"}
                    print(f"[{engine}] no garden/box")
                    continue
                page.touchscreen.tap(pt["x"], pt["y"])
                page.wait_for_timeout(700)
                data = page.evaluate(MEASURE_JS)
                results[engine] = data
                print(f"[{engine}] {json.dumps(data, ensure_ascii=False)}")
    finally:
        server.stop()
    ok = all(
        d.get("hitsButton") and d.get("stacked") and d.get("recentVisible")
        for d in results.values()
    )
    print("HITTEST 121:", "PASS — × receives the touch on both engines" if ok else "FAIL")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
