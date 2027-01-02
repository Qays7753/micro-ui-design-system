#!/usr/bin/env python3
"""51 probe (b) — reduced motion shows the still logo (task 51 last check).

Opens the standalone's micro-logo catalog section, turns «تقليل الحركة» on,
picks each of the 13 scenes LIVE (unpinned), and verifies:

1. the pieces' geometry never changes while the scene runs (sampler reports
   settledMs == 0 — the bar/btn/ring never moved), and
2. the geometry is exactly the rest symbol's geometry (same `d` attributes as
   the «الرمز وحده» rest row) — i.e. what shows is the still logo itself,
   not a mid-motion freeze.

Writes 51-reduced.json + 51-reduced.png into the agent-1 folder.
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "docs/plans/design-system-batch2/library-fix/agent-1"
STANDALONE = REPO / "previews/ds-lab/standalone.html"

SCENES = [
    ("first", "أول مرة"),
    ("daily", "كل يوم"),
    ("back", "بعد غياب"),
    ("btn", "زر اسأل"),
    ("tip", "البطاقة تحت الزر"),
    ("start", "بداية قصيرة"),
    ("press", "الإصبع على الزر"),
    ("arm", "الميكروفون يتجهز"),
    ("hear", "يستمع"),
    ("think", "يفكر"),
    ("answer", "وصل الجواب"),
    ("confirm", "ينتظر التأكيد"),
    ("saved", "تم الحفظ"),
]

ARM_JS = """
() => {
  window.__m = { t0: null, last: null, lastChange: null, frames: 0, done: false, changed: false };
  window.__readMeasure = () => window.__m ?? {};
  const stage = document.querySelector('[data-mds-micro-logo-stage]');
  if (!stage) return 'no stage';
  // Track only elements alive at arm time; a tracked element that leaves the
  // DOM (the still opening layer departing) is dropped from tracking without
  // counting as motion — only a `d` change in a live tracked element does.
  const readOf = (svg) => {
    const pieces = [...svg.querySelectorAll('[data-piece]')];
    const ring = svg.querySelector('.mds-micro-logo-ring');
    return pieces.map(p => p.getAttribute('d')).join('|') + '#' + (ring ? ring.getAttribute('d') : '');
  };
  let tracked = [...stage.querySelectorAll('svg.mds-micro-logo-symbol, svg')].map(svg => ({ svg, geom: readOf(svg) }));
  const tick = () => {
    const m = window.__m;
    if (!m || m.done) return;
    if (m.t0 === null) { m.t0 = performance.now(); m.lastChange = m.t0; }
    m.frames += 1;
    tracked = tracked.filter(t => t.svg.isConnected);
    let changedNow = false;
    for (const t of tracked) {
      const g = readOf(t.svg);
      if (g !== t.geom) { t.geom = g; changedNow = true; }
    }
    if (changedNow) { m.changed = true; m.lastChange = performance.now(); }
    if (performance.now() - m.lastChange > 400) { m.done = true; return; }
    if (performance.now() - m.t0 > 4000) { m.done = true; m.timeout = true; return; }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return 'armed';
}
"""

READ_JS = "() => window.__m ?? {}"

REST_JS = """
() => {
  // the rest symbol row: «الرمز وحده» — its svg is the still logo.
  const rows = [...document.querySelectorAll('#micro-logo .lab-row')];
  for (const row of rows) {
    const label = row.querySelector('.lab-label')?.textContent ?? '';
    if (label.includes('الرمز وحده')) {
      const svg = row.querySelector('svg.mds-micro-logo-symbol, svg');
      if (!svg) return null;
      const pieces = [...svg.querySelectorAll('[data-piece]')];
      const ring = svg.querySelector('.mds-micro-logo-ring');
      return pieces.map(p => p.getAttribute('d')).join('|') + '#' + (ring ? ring.getAttribute('d') : '');
    }
  }
  return null;
}
"""


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    results: dict = {}
    with browser_session("chromium") as session:
        page = session.page(viewport={"width": 360, "height": 780})
        page.goto(STANDALONE.as_uri() + "?view=catalog&tools=1")
        wait_lab_ready(page)
        page.evaluate("document.getElementById('micro-logo')?.scrollIntoView()")
        page.wait_for_timeout(400)
        rest_geom = page.evaluate(REST_JS)

        # turn reduced ON («تقليل الحركة»)
        page.locator("#micro-logo").get_by_role("button", name="تقليل الحركة").first.click()
        page.wait_for_timeout(200)

        for scene_key, label in SCENES:
            # pickScene itself unpins (setAt(undefined)) and replays — the
            # remount re-renders the stage, so arm the sampler only after the
            # remount has settled and watch a clean window: any change there
            # is real motion, not a mount flash.
            page.evaluate("window.__m = null")
            page.locator("#micro-logo").get_by_role("button", name=label).first.click()
            page.wait_for_timeout(600)
            page.evaluate(ARM_JS)
            page.wait_for_timeout(1500)
            measured = page.evaluate(READ_JS)
            stage_geom = page.evaluate(
                """() => {
                  const stage = document.querySelector('[data-mds-micro-logo-stage]');
                  const svg = stage?.querySelector('svg.mds-micro-logo-symbol, svg');
                  if (!svg) return null;
                  const pieces = [...svg.querySelectorAll('[data-piece]')];
                  const ring = svg.querySelector('.mds-micro-logo-ring');
                  return pieces.map(p => p.getAttribute('d')).join('|') + '#' + (ring ? ring.getAttribute('d') : '');
                }"""
            )
            results[scene_key] = {
                "label": label,
                "frames": measured.get("frames"),
                "changed": measured.get("changed", False),
                "timeout": measured.get("timeout", False),
                "is_still_logo": stage_geom is not None and stage_geom == rest_geom,
            }
        page.screenshot(
            path=str(OUT / "51-reduced.png"),
            clip={"x": 0, "y": 0, "width": 360, "height": 780},
        )
        page.close()
    (OUT / "51-reduced.json").write_text(
        json.dumps({"rest_geometry": rest_geom[:80] + "…" if rest_geom else None, "scenes": results},
                   ensure_ascii=False, indent=2),
        encoding="utf8",
    )
    bad = [k for k, v in results.items() if v["changed"] or not v["is_still_logo"] or v["timeout"]]
    for k, v in results.items():
        print(k, v["label"], "moved:", v["changed"], "still-logo:", v["is_still_logo"])
    if bad:
        print("FAIL:", bad)
        return 1
    print("PASS: كل الحركات الثلاث عشرة بتقليل الحركة تعرض الرمز الساكن نفسه")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
