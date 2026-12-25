#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-toasttop.py — فحص البطاقة النازلة من الأعلى (§6): 320 و360
بالمحركين — الصورة 44، الاستدارة 20، الجملة سطران والسياق تحتها،
بلا فيض أفقي، وبلا أزرار.
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

OUT = REPO / "reports" / "review-phone" / "probe-toasttop.json"

JS = """
() => {
  const stage = document.querySelector('.lab-toast-stage--top');
  if (!stage) return { missing: true };
  const card = stage.querySelector('.mds-toast--top');
  if (!card) return { missing: true };
  const cr = card.getBoundingClientRect();
  const media = card.querySelector('.mds-toast-media > :first-child')?.getBoundingClientRect();
  const cs = getComputedStyle(card);
  const line = card.querySelector('.mds-toast-top-line');
  const lineCS = line ? getComputedStyle(line) : null;
  return {
    w: Math.round(cr.width),
    h: Math.round(cr.height),
    radius: cs.borderRadius,
    bg: cs.backgroundColor,
    media: media ? [Math.round(media.width), Math.round(media.height)] : null,
    lineSize: lineCS ? lineCS.fontSize : null,
    lineClamp: lineCS ? lineCS.webkitLineClamp : null,
    caption: card.querySelector('.mds-toast-caption')?.textContent ?? null,
    action: !!card.querySelector('.mds-toast-action'),
    overflowX: card.scrollWidth > card.clientWidth + 1,
  };
}
"""


def main() -> int:
    problems = []
    results = {}
    for engine in ("chromium", "webkit"):
        with browser_session(engine) as session:
            for width in (320, 360):
                page = session.page(viewport={"width": width, "height": 780})
                page.goto(f"file://{REPO / 'previews' / 'ds-lab' / 'standalone.html'}?view=catalog")
                page.wait_for_selector('.lab-toast-stage--top', state="attached", timeout=20000)
                page.locator('#toast').scroll_into_view_if_needed()
                page.wait_for_timeout(300)
                data = page.evaluate(JS)
                results[f"{engine}-{width}"] = data
                if data.get("missing"):
                    problems.append(f"{engine}-{width}: the top card missing")
                    page.close()
                    continue
                if data["media"] != [44, 44]:
                    problems.append(f"{engine}-{width}: media {data['media']} != 44x44")
                if data["radius"] not in ('20px',):
                    problems.append(f"{engine}-{width}: radius {data['radius']} != 20px")
                if data["bg"] in ('rgb(31, 42, 46)', 'rgba(31, 42, 46, 1)'):
                    problems.append(f"{engine}-{width}: the top card is the DARK toast bg — it must be the white surface")
                if data["lineSize"] != '15px':
                    problems.append(f"{engine}-{width}: the sentence {data['lineSize']} != 15px")
                if data["lineClamp"] not in ('2', 2):
                    problems.append(f"{engine}-{width}: the sentence's clamp {data['lineClamp']} != 2")
                if data["action"]:
                    problems.append(f"{engine}-{width}: the top card carries a button (§6: بلا أزرار)")
                if data["overflowX"]:
                    problems.append(f"{engine}-{width}: the card overflows horizontally")
                if not data["caption"] or 'طحين' not in data["caption"]:
                    problems.append(f"{engine}-{width}: the context line missing: {data['caption']!r}")
                page.close()
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"results": results, "problems": problems}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"probe written: {OUT}")
    if problems:
        for p in problems:
            print("PROBLEM:", p)
        return 1
    print("TOASTTOP PROBE OK: white card radius 20, media 44, sentence 15 two lines, context under, no buttons, no overflow — both engines, 320/360")
    return 0


if __name__ == "__main__":
    sys.exit(main())
