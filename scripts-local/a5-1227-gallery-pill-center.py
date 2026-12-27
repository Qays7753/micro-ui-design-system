"""a5-1227-gallery-pill-center.py — قياس توسيط قرص النقاط فوق صورة
تفاصيل الإعلان (S12 .dt) بعد استبدال التوسيط الفيزيائي (left 50% +
translateX) بالمنطقي (inset-inline: 0 + margin-inline: auto + width:
fit-content): مركز القرص الأفقي مقابل مركز الشاشة، على 320 و390،
محركين. الرحلة باللمسة الحقيقية (نمط a5-1227-kit-defects-verify.py)
لأن أزرار المحاكاة usePress. بناء الفحص وحده بمفتاح VITE_MARKET_NEXT=1.
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
sys.path.insert(0, str(REPO / "ds" / "sim" / "tools"))
from common import browser_session  # noqa: E402
import sim_server  # noqa: E402

DIST = str((REPO / "ds" / "sim" / "dist").resolve())
WIDTHS = [320, 390]


def drive_to_detail(pg, base):
    pg.goto(base + "/?detail=20944", wait_until="load")
    pg.wait_for_timeout(900)
    role = pg.query_selector("text=Zman Greens")
    if role is not None:
        role.tap(timeout=6000)
        pg.wait_for_timeout(1200)
    tab = pg.query_selector("[role=tab] >> text=السوق")
    if tab is not None:
        tab.tap(timeout=6000)
        pg.wait_for_timeout(1000)
    tile = pg.query_selector("text=التغليف")
    if tile is not None:
        tile.tap(timeout=6000)
        pg.wait_for_timeout(900)
    pg.wait_for_selector(".mds-listing-card", timeout=8000)
    box = pg.evaluate(
        """() => {
      const bar = 96;
      for (const el of document.querySelectorAll('.mds-listing-card')) {
        const r = el.getBoundingClientRect();
        if (r.top >= 0 && r.bottom <= window.innerHeight - bar)
          return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
      }
      return null;
    }"""
    )
    pg.touchscreen.tap(box["x"], box["y"])
    pg.wait_for_selector('[data-sim-screen-body="marketListing-kit"]', timeout=8000)
    pg.wait_for_timeout(900)


def measure(pg):
    return pg.evaluate(
        """() => {
        const pill = document.querySelector('.mds-gallery--dots-overlay .mds-gallery-dots');
        if (!pill) return null;
        const r = pill.getBoundingClientRect();
        const cs = getComputedStyle(pill);
        return {
            x: r.x, width: r.width, cx: r.x + r.width / 2,
            mid: innerWidth / 2,
            padInline: cs.paddingInlineStart + ' ' + cs.paddingInlineEnd,
            bg: cs.backgroundColor,
            marginInline: [cs.marginInlineStart, cs.marginInlineEnd],
            photos: document.querySelectorAll('.mds-gallery-item').length,
            dots: pill.querySelectorAll('.mds-gallery-dot').length,
        };
    }"""
    )


server = sim_server.serve(DIST, 5089)
BASE = "http://127.0.0.1:5089/micro-ui-design-system"
results = {}
try:
    for engine in ("chromium", "webkit"):
        for w in WIDTHS:
            with browser_session(engine) as session:
                pg = session.page(viewport={"width": w, "height": 780}, has_touch=True)
                pg.set_viewport_size({"width": w, "height": 780})
                drive_to_detail(pg, BASE)
                d = measure(pg)
                d["offsetFromCenter"] = round(d["cx"] - d["mid"], 2)
                results[f"{engine}-{w}"] = d
finally:
    server.shutdown()

print(json.dumps(results, ensure_ascii=False, indent=1))
bad = [k for k, v in results.items() if abs(v["offsetFromCenter"]) > 0.5]
print("CENTERED" if not bad else f"NOT CENTERED: {bad}")
