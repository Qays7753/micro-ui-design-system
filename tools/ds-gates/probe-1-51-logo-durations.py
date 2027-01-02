#!/usr/bin/env python3
"""51 probe — the 13 logo motion durations measured in the built lab.

Opens the standalone's micro-logo catalog section, picks each scene, sets it
LIVE (unpinned), replays it, and measures how long the pieces' geometry keeps
changing (the run of consecutive mutating frames from the replay press to the
last paint that differs from the resting shape — i.e. the motion's own
duration), then compares with micro-r6 §3's approved table.

Writes 51-durations.json + 51-scene-<name>.png into the agent-1 folder.
"""
import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "docs/plans/design-system-batch2/library-fix/agent-1"
STANDALONE = REPO / "previews/ds-lab/standalone.html"

# micro-r6 §3 (the approved table): motion → (label, expected total ms or None
# for the ones that hold until the app decides). "press" holds (300 then
# still); "listen"/"think" loop; those measure the reported table value
# differently: we record the measured value and mark held/loop.
R6_TABLE = {
    "first": ("أول مرة", 2405, "الصفحة ظاهرة عند 2100"),
    "daily": ("كل يوم", 635, "الصفحة ظاهرة عند 410"),
    "back": ("بعد غياب", 1855, "الصفحة ظاهرة عند 1550"),
    "btn": ("زر اسأل", 1080, None),
    "tip": ("البطاقة تحت الزر", 1080, "تظهر عند 1000 وتبقى 6000"),
    "start": ("بداية قصيرة", 1060, "الوصول عند 400"),
    "press": ("الإصبع على الزر", 300, "ثم تثبت"),
    "arm": ("الميكروفون يتجهز", 380, "الوصول عند 380 ثم تثبت"),
    "hear": ("يستمع", None, "نبضة كل 640"),
    "think": ("يفكر", None, "دورة كل 860"),
    "answer": ("وصل الجواب", 420, "الكتابة 1320"),
    "confirm": ("ينتظر التأكيد", 340, "ثم تثبت"),
    "saved": ("تم الحفظ", 520, None),
}

READ_JS = "() => window.__m ?? {}"
ARM_JS = """
() => {
  window.__resetMeasure = () => { window.__m = { t0: null, last: null, lastChange: null, frames: 0, done: false }; };
  window.__readMeasure = () => window.__m ?? {};
  window.__m = { t0: null, last: null, lastChange: null, frames: 0, done: false };
  const stage = document.querySelector('[data-mds-micro-logo-stage]');
  if (!stage) return 'no stage';
  const readAll = () => {
    const svgs = [...stage.querySelectorAll('svg.mds-micro-logo-symbol, svg')];
    return svgs.map(svg => {
      const pieces = [...svg.querySelectorAll('[data-piece]')];
      const ring = svg.querySelector('.mds-micro-logo-ring');
      return pieces.map(p => p.getAttribute('d')).join('|') + '#' + (ring ? ring.getAttribute('d') : '');
    }).join('§');
  };
  const tick = () => {
    const m = window.__m;
    if (!m || m.done) return;
    if (m.t0 === null) { m.t0 = performance.now(); m.last = readAll(); m.lastChange = m.t0; }
    m.frames += 1;
    const now = readAll();
    if (now !== m.last) { m.last = now; m.lastChange = performance.now(); }
    if (performance.now() - m.lastChange > 500) { m.done = true; m.settledMs = Math.round(m.lastChange - m.t0); return; }
    if (performance.now() - m.t0 > 8800) { m.done = true; m.settledMs = null; m.timeout = true; return; }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return 'armed';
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
        # make sure the motion is LIVE (not pinned)
        pinned = page.get_by_role("button", name="مثبّت")
        if pinned.count():
            pinned.first.click()
            page.wait_for_timeout(200)
        for scene_key, (label, expected, note) in R6_TABLE.items():
            # Arm the observer FIRST, then the scene click replays the motion
            # (pickScene bumps the run counter — the motion restarts with the
            # click), so the measurement window covers the whole run.
            page.evaluate("window.__resetMeasure && window.__resetMeasure()")
            page.evaluate(ARM_JS, scene_key)
            page.locator("#micro-logo").get_by_role("button", name=label).first.click()
            page.wait_for_timeout(9000 if expected is None else (expected + 2500))
            measured = page.evaluate("window.__readMeasure && window.__readMeasure()")
            results[scene_key] = {
                "label": label,
                "r6_expected_ms": expected,
                "r6_note": note,
                "measured_settled_ms": measured.get("settledMs"),
                "held_or_loop": expected is None,
                "timeout": measured.get("timeout", False),
            }
            page.screenshot(
                path=str(OUT / f"51-scene-{scene_key}.png"),
                clip={"x": 0, "y": 0, "width": 360, "height": 780},
            )
        page.close()
    (OUT / "51-durations.json").write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf8")
    for k, v in results.items():
        print(k, v["label"], "r6:", v["r6_expected_ms"], "measured:", v["measured_settled_ms"])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
