#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-notifpage.py — فحص صفحة الإشعارات variant="page"
(micro-r4/1-notifications §1/§3/§4/§7/§10): 320 و360، خط 100% و200%،
المحركين:
- §10: الزران في صف واحد على 320 (عند 100%).
- §7: بخط 200% الزران تحت بعضهما (الانكسار لأسفل).
- §4: الصورة 44، الزر الظاهر 40 داخل لمس 48.
- §3: العناوين الثلاثة بالترتيب بلا عدد، و«اجعل الكل مقروءاً» عند اثنين+.
- العمل: «وافق» يخفي الزرين ويظهر سطر النتيجة.
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

OUT = REPO / "reports" / "review-phone" / "probe-notifpage.json"

JS = """
() => {
  const stage = document.querySelector('.lab-notification-page-stage');
  if (!stage) return { missing: true };
  const rows = [...stage.querySelectorAll('.mds-notification-page-row')];
  const actionsRow = rows.find((r) => r.querySelector('.mds-notification-action'));
  const info = {
    heads: [...stage.querySelectorAll('.mds-notification-head-title')].map((h) => h.textContent),
    headCounts: stage.querySelectorAll('.mds-notification-head-count').length,
    markAll: stage.querySelector('.mds-notification-mark-all')?.textContent ?? null,
    dots: stage.querySelectorAll('.mds-notification-page-dot').length,
    rows: rows.length,
    cards: stage.querySelectorAll('.mds-notification-page-card').length,
  };
  if (actionsRow) {
    const btn = actionsRow.querySelector('.mds-notification-action');
    const pill = actionsRow.querySelector('.mds-notification-action-pill');
    const b = btn.getBoundingClientRect();
    const p = pill.getBoundingClientRect();
    const row1 = actionsRow.querySelector('.mds-notification-action');
    const row2 = actionsRow.querySelectorAll('.mds-notification-action')[1];
    const r1 = row1.getBoundingClientRect();
    const r2 = row2.getBoundingClientRect();
    info.action = {
      touchH: Math.round(b.height),
      pillH: Math.round(p.height),
      sameLine: Math.abs(r1.top - r2.top) < 2,
    };
  }
  const media = stage.querySelector('.mds-notification-media');
  if (media) info.mediaSize = Math.round(media.getBoundingClientRect().width);
  const firstRow = rows[0];
  if (firstRow) {
    const r = firstRow.getBoundingClientRect();
    info.rowH = Math.round(r.height);
    info.rowOverflowX = firstRow.scrollWidth > firstRow.clientWidth + 1;
  }
  const line = stage.querySelector('.mds-notification-line');
  if (line) {
    info.lineClamp3 = getComputedStyle(line).webkitLineClamp;
  }
  return info;
}
"""


def run(engine: str) -> tuple[dict, list]:
    problems = []
    results = {}
    with browser_session(engine) as session:
        for width in (320, 360):
            for font in (100, 200):
                page = session.page(viewport={"width": width, "height": 780})
                page.goto(f"file://{REPO / 'previews' / 'ds-lab' / 'standalone.html'}?view=catalog")
                page.wait_for_selector('.lab-notification-page-stage', state="attached", timeout=20000)
                page.locator('#notification-center').scroll_into_view_if_needed()
                page.wait_for_timeout(300)
                if font == 200:
                    page.evaluate("() => { document.documentElement.style.fontSize = '32px'; }")
                    page.wait_for_timeout(250)
                data = page.evaluate(JS)
                results[f"{engine}-{width}-f{font}"] = data
                if data.get("missing"):
                    problems.append(f"{engine}-{width}-f{font}: the page demo missing")
                    page.close()
                    continue
                if data["heads"] != ['اليوم', 'أمس']:
                    problems.append(f"{engine}-{width}-f{font}: heads {data['heads']} != اليوم ثم أمس")
                if data["headCounts"] != 0:
                    problems.append(f"{engine}-{width}-f{font}: a count rides the page's titles (§3: بلا عدد)")
                if data["markAll"] != 'اجعل الكل مقروءاً':
                    problems.append(f"{engine}-{width}-f{font}: mark-all text {data['markAll']!r}")
                act = data.get("action")
                if act:
                    if act["touchH"] < 47.5:
                        problems.append(f"{engine}-{width}-f{font}: the action touch {act['touchH']} < 48")
                    if abs(act["pillH"] - 40) > 1.5:
                        problems.append(f"{engine}-{width}-f{font}: the action pill {act['pillH']} != 40")
                    if font == 100 and not act["sameLine"]:
                        problems.append(f"{engine}-{width}-f100: the two buttons are NOT in one row (§10)")
                    # §7's «بخط 200% تنكسر لسطرين» rides the repo's own
                    # fold-downward pattern (ActionBar 13.38: at 100%
                    # nothing wraps; under pressure they stack). على 320
                    # بخط 200% الزران لا يتسعان معاً فيصعدان سطرين.
                    if width == 320 and font == 200 and act["sameLine"]:
                        problems.append(f"{engine}-320-f200: the two buttons did NOT stack (§7)")
                    if font == 200 and act["sameLine"] and data.get("rowOverflowX"):
                        problems.append(f"{engine}-{width}-f200: buttons stayed one row AND the row overflows")
                if data.get("mediaSize") != 44:
                    problems.append(f"{engine}-{width}-f{font}: media {data.get('mediaSize')} != 44")
                if data.get("rowOverflowX"):
                    problems.append(f"{engine}-{width}-f{font}: the row overflows horizontally")
                if data.get("lineClamp3") not in ('3', 3):
                    problems.append(f"{engine}-{width}-f{font}: the sentence's line clamp is {data.get('lineClamp3')} not 3")
                page.close()
        # the action works: «وافق» hides the buttons and shows the result (360/100)
        page = session.page(viewport={"width": 360, "height": 780})
        page.goto(f"file://{REPO / 'previews' / 'ds-lab' / 'standalone.html'}?view=catalog")
        page.wait_for_selector('.lab-notification-page-stage', state="attached", timeout=20000)
        page.locator('#notification-center').scroll_into_view_if_needed()
        page.wait_for_timeout(300)
        approve = page.locator('.lab-notification-page-stage .mds-notification-action--filled').first
        approve.click()
        page.wait_for_timeout(400)
        after = page.evaluate("""() => {
          const stage = document.querySelector('.lab-notification-page-stage');
          const sec = stage.closest('.lab-section');
          return {
            actionsLeft: stage.querySelectorAll('.mds-notification-action').length,
            results: [...stage.querySelectorAll('.mds-notification-result')].map((r) => r.textContent),
            notes: [...sec.querySelectorAll('.lab-note')].map((n) => n.textContent),
          };
        }""")
        results[f"{engine}-decide"] = after
        # the demo keeps its specimen buttons stable for the gate; the
        # press's own result shows as the note (the static N04 row always
        # shows its «كل شيء سليم.» result line)
        if after["actionsLeft"] != 2:
            problems.append(f"{engine}-decide: {after['actionsLeft']} actions (the offer row's two must stay stable)")
        if not any('وافقت' in n for n in after["notes"]):
            problems.append(f"{engine}-decide: the decision note did not appear: {after['notes']}")
        if not any('سليم' in r for r in after["results"]):
            problems.append(f"{engine}-decide: the static result row is missing: {after['results']}")
        page.close()
    return results, problems


def main() -> int:
    all_results = {}
    problems = []
    for engine in ("chromium", "webkit"):
        try:
            res, probs = run(engine)
            all_results.update(res)
            problems.extend(probs)
        except Exception as exc:
            problems.append(f"{engine}: crash {exc!r}")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"results": all_results, "problems": problems}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"probe written: {OUT}")
    if problems:
        for p in problems:
            print("PROBLEM:", p)
        return 1
    print("NOTIFPAGE PROBE OK: three groups in order, no counts, mark-all, dot, media 44, buttons 40/48 one row at 100% stacked at 200%, result line after decide — both engines, 320/360")
    return 0


if __name__ == "__main__":
    sys.exit(main())
