"""a5-1227-contactbar-fixed.py — قياس شريط «اتصل / واتساب» في تفاصيل
الإعلان (الأمر 27/12 الجزء 1): المنسق قاس على 360×740 أن الزرين عند
y=1464 ووالدهما position:static. المطلوب: ثابت دائماً، يحترم safe-area،
ولا يغطي آخر سطر. القياس على المحركين في مواضع التمرير الثلاثة (قبل
أي تمرير، وسط الصفحة، آخرها)، مع سلسلة الأسلاف (transform/filter/
perspective/contain/will-change) لكشف من يكسر position:fixed.
بناء الفحص وحده بمفتاح VITE_MARKET_NEXT=1 (كيت الخامس).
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

MEASURE = """() => {
  const bar = document.querySelector('.mds-contact-bar--sticky, .mds-contact-bar');
  if (!bar) return { missing: true };
  const cs = getComputedStyle(bar);
  const row = bar.querySelector('.mds-contact-bar-row');
  const btns = row ? Array.from(row.querySelectorAll('a, button')) : [];
  const btnRects = btns.map(b => { const r = b.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; });
  // سلسلة الأسلاف: من يصنع سياق احتواء يكسر fixed
  const chain = [];
  let el = bar.parentElement;
  while (el && el !== document.documentElement) {
    const s = getComputedStyle(el);
    chain.push({
      tag: el.tagName.toLowerCase(),
      cls: (el.className + '').slice(0, 60),
      position: s.position,
      transform: s.transform,
      filter: s.filter,
      perspective: s.perspective,
      contain: s.contain,
      willChange: s.willChange,
      backdropFilter: s.backdropFilter,
      overflow: s.overflow,
    });
    el = el.parentElement;
  }
  const lastLine = (() => {
    const body = document.querySelector('.kit-body, .sim-market-detail');
    if (!body) return null;
    const kids = Array.from(body.querySelectorAll('p, div, h2'));
    const last = kids.filter(k => getComputedStyle(k).display !== 'none').pop();
    return last ? last.getBoundingClientRect().toJSON() : null;
  })();
  return {
    barPosition: cs.position,
    barBottom: cs.bottom, padBottom: cs.paddingBottom,
    barRect: bar.getBoundingClientRect().toJSON(),
    btnRects,
    viewport: { w: innerWidth, h: innerHeight },
    scrollY: Math.round(window.scrollY),
    docH: document.documentElement.scrollHeight,
    lastLine,
    chain,
  };
}"""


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
          const el = document.querySelector('.mds-listing-card');
          const r = el.getBoundingClientRect();
          return { x: Math.round(r.left + r.width / 2), y: Math.max(40, Math.round(r.top + 40)) };
        }"""
    )
    pg.touchscreen.tap(box["x"], box["y"])
    pg.wait_for_timeout(1000)


def scroll_to(pg, mode):
    pg.evaluate(
        """(mode) => {
          const h = document.documentElement.scrollHeight - window.innerHeight;
          if (mode === 'mid') window.scrollTo(0, Math.round(h / 2));
          else if (mode === 'end') window.scrollTo(0, h);
          else window.scrollTo(0, 0);
        }""",
        mode,
    )
    pg.wait_for_timeout(350)


def main():
    server = sim_server.serve(DIST, 5091)
    base = "http://127.0.0.1:5091/micro-ui-design-system"
    results = {}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                pg = session.page(viewport={"width": 360, "height": 740}, has_touch=True)
                pg.set_viewport_size({"width": 360, "height": 740})
                drive_to_detail(pg, base)
                for mode in ("top", "mid", "end"):
                    scroll_to(pg, mode)
                    d = pg.evaluate(MEASURE)
                    results[f"{engine}-{mode}"] = d
    finally:
        server.shutdown()
    print(json.dumps(results, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
