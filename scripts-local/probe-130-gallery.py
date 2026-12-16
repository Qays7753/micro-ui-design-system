"""probe-130-gallery.py — دليل البند 130: هل زر إغلاق عارض Gallery يستقبل
اللمسة؟ يفتح صفحة المختبر (view=catalog)، يدخل عارض Gallery، ثم يعاين
elementFromPoint عند مركز زر الإغلاق قبل أي إصلاح وبعده."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools/ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]

FIND_JS = """(() => {
  // the garden's OWN trigger button («الصور») opens the viewer
  const btns = [...document.querySelectorAll('button')];
  const btn = btns.find((b) => b.textContent.trim() === 'الصور');
  if (!btn) return { error: 'no viewer trigger' };
  const r = btn.getBoundingClientRect();
  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
})()"""

HIT_JS = """(() => {
  const viewer = document.querySelector('.mds-gallery-viewer');
  if (!viewer) return { error: 'viewer not open' };
  const btn = viewer.querySelector('.mds-gallery-viewer-close');
  if (!btn) return { error: 'no close button' };
  const r = btn.getBoundingClientRect();
  const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
  let hit = document.elementFromPoint(cx, cy);
  const chain = [];
  for (let i = 0; i < 4 && hit; i++) {
    chain.push(hit.className ? String(hit.className).slice(0, 50) : hit.tagName);
    hit = hit.parentElement;
  }
  /* the hit is GOOD when it lands inside the close button (the SVG icon
     inside it is the top node — a legit hit on the button). */
  const hitEl = document.elementFromPoint(cx, cy);
  const same = !!(hitEl && (hitEl === btn || btn.contains(hitEl)));
  return {
    rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
    topHit: String((document.elementFromPoint(cx, cy) || {}).className || '').slice(0, 60),
    same,
    chain,
  };
})()"""


def main() -> int:
    out = {}
    server = LocalServer(ROOT / "previews/ds-lab")
    base = server.start()
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                page = session.page(viewport={"width": 360, "height": 780},
                                    device_scale_factor=3, has_touch=True, is_mobile=True)
                page.goto(f"{base}/standalone.html?view=catalog&tools=1", wait_until="networkidle")
                page.wait_for_selector(".mds-gallery-strip", timeout=15000)
                # the viewer trigger («الصور») sits far below the fold —
                # window.scrollTo lands the button mid-viewport in two hops
                # (the long catalog page needs a settle between hops).
                for _ in range(6):
                    rect = page.evaluate(
                        "() => { const b = [...document.querySelectorAll('button')]"
                        ".find((x) => x.textContent.trim() === 'الصور');"
                        " const r = b.getBoundingClientRect();"
                        " return { y: r.y + window.scrollY, h: r.height }; }")
                    page.evaluate(f"window.scrollTo(0, {rect['y']} - 300)")
                    page.wait_for_timeout(300)
                    cur = page.evaluate(
                        "() => { const b = [...document.querySelectorAll('button')]"
                        ".find((x) => x.textContent.trim() === 'الصور');"
                        " const r = b.getBoundingClientRect(); return r.y; }")
                    if -50 <= cur <= 680:
                        break
                pt = page.evaluate(FIND_JS)
                if "error" in (pt or {}):
                    out[engine] = pt
                    print(f"[{engine}] {pt}")
                    continue
                page.touchscreen.tap(pt["x"], pt["y"])
                page.wait_for_timeout(600)
                try:
                    page.wait_for_selector(".mds-gallery-viewer", timeout=6000)
                except Exception:
                    out[engine] = {"error": "viewer never mounted"}
                    print(f"[{engine}] viewer never mounted")
                    continue
                page.wait_for_timeout(400)
                data = page.evaluate(HIT_JS)
                out[engine] = data
                print(f"[{engine}] {json.dumps(data, ensure_ascii=False)}")
    finally:
        server.stop()
    ok = all(d.get("same") for d in out.values())
    print("HITTEST 130:", "PASS — the close button receives the touch" if ok else "FAIL — something covers it")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
