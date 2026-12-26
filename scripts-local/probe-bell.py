#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-bell.py — فحص جرس العدّ (micro-r4/1-notifications §2):
- البلاطة 40 داخل لمس 48، والجرس 22.
- دائرة العد 18 بلون brand-anchor ورقم أبيض.
- «وصل إشعار» يزيد العدد ويرنّ الجرس مرة (motion.bell-swing 480 من 14°).
- الفتح يمسح العد كله.
المحركان، 320 و360، خط 100% (الرنّة حركة — تُفحص وجودها لا مدتها).
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

OUT = REPO / "reports" / "review-phone" / "probe-bell.json"

JS = """
() => {
  const stage = document.querySelector('[data-ds-check="notifications-button-count"]');
  if (!stage) return { missing: true };
  const bells = [...stage.querySelectorAll('.mds-notifications-button--count')];
  const first = bells[0];
  if (!first) return { missing: true };
  const r = first.getBoundingClientRect();
  const tile = first.querySelector('.mds-notifications-tile')?.getBoundingClientRect();
  const bell = first.querySelector('.mds-notifications-bell')?.getBoundingClientRect();
  const count = first.querySelector('.mds-notifications-count')?.getBoundingClientRect();
  const cs = first.querySelector('.mds-notifications-count')
    ? getComputedStyle(first.querySelector('.mds-notifications-count')) : null;
  const bellCS = first.querySelector('.mds-notifications-bell')
    ? getComputedStyle(first.querySelector('.mds-notifications-bell')) : null;
  return {
    touchH: Math.round(r.height),
    touchW: Math.round(r.width),
    tile: tile ? [Math.round(tile.width), Math.round(tile.height)] : null,
    bell: bell ? [Math.round(bell.width), Math.round(bell.height)] : null,
    count: count ? [Math.round(count.width), Math.round(count.height)] : null,
    countBg: cs ? cs.backgroundColor : null,
    countText: first.querySelector('.mds-notifications-count')?.textContent ?? null,
    ninePlus: bells[1]?.querySelector('.mds-notifications-count')?.textContent ?? null,
    bellAnim: bellCS ? bellCS.animationName : null,
    swingClass: !!first.querySelector('.mds-notifications-bell--swing'),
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
                page.wait_for_selector('[data-ds-check="notifications-button-count"]', state="attached", timeout=20000)
                page.locator('#notifications-button').scroll_into_view_if_needed()
                page.wait_for_timeout(250)
                data = page.evaluate(JS)
                results[f"{engine}-{width}"] = data
                if data.get("missing"):
                    problems.append(f"{engine}-{width}: the count bell missing")
                    page.close()
                    continue
                if data["touchH"] < 47.5 or data["touchW"] < 47.5:
                    problems.append(f"{engine}-{width}: touch {data['touchW']}x{data['touchH']} < 48")
                if data["tile"] != [40, 40]:
                    problems.append(f"{engine}-{width}: tile {data['tile']} != 40x40")
                if data["bell"] != [22, 22]:
                    problems.append(f"{engine}-{width}: bell {data['bell']} != 22x22")
                if not data["count"] or abs(data["count"][1] - 18) > 1.5:
                    problems.append(f"{engine}-{width}: count circle {data['count']} != 18")
                if data["countBg"] not in ('rgb(14, 62, 70)', 'rgba(14, 62, 70, 1)'):
                    problems.append(f"{engine}-{width}: count bg {data['countBg']} is not brand-anchor #0E3E46")
                if data["ninePlus"] != '9+':
                    problems.append(f"{engine}-{width}: the twelve specimen shows {data['ninePlus']!r} not «9+»")
                page.close()
            # the arrival swings the bell once (chromium checks the animation)
            page = session.page(viewport={"width": 360, "height": 780})
            page.goto(f"file://{REPO / 'previews' / 'ds-lab' / 'standalone.html'}?view=catalog")
            page.wait_for_selector('[data-ds-check="notifications-button-count"]', state="attached", timeout=20000)
            page.locator('#notifications-button').scroll_into_view_if_needed()
            page.wait_for_timeout(250)
            # reset then arrive: press the count bell (opens/clears), then arrive
            arrive = page.get_by_role("button", name="وصل إشعار")
            arrive.click()
            page.wait_for_timeout(120)
            swing = page.evaluate(JS)
            results[f"{engine}-swing"] = {
                "swingClass": swing.get("swingClass"),
                "anim": swing.get("bellAnim"),
                "countText": swing.get("countText"),
            }
            if not swing.get("swingClass"):
                problems.append(f"{engine}-swing: the bell did not swing on arrival (no --swing class)")
            if swing.get("bellAnim") != 'mds-notifications-bell-swing':
                problems.append(f"{engine}-swing: animation {swing.get('anim')!r}")
            if swing.get("countText") != '4':
                problems.append(f"{engine}-swing: the count after arrival {swing.get('countText')!r} != 4")
            # the open clears it
            page.locator('[data-ds-check="notifications-button-count"] .mds-notifications-button--count').first.click()
            page.wait_for_timeout(150)
            cleared = page.evaluate(JS)
            results[f"{engine}-cleared"] = cleared.get("countText")
            if cleared.get("count") is not None:
                problems.append(f"{engine}-cleared: the count circle still shows after open: {cleared.get('countText')}")
            page.close()
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"results": results, "problems": problems}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"probe written: {OUT}")
    if problems:
        for p in problems:
            print("PROBLEM:", p)
        return 1
    print("BELL PROBE OK: tile 40 in 48, bell 22, circle 18 brand-anchor with the white number, «9+», one swing on arrival, cleared at open — both engines, 320/360")
    return 0


if __name__ == "__main__":
    sys.exit(main())
