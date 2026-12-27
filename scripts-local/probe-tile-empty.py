#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-tile-empty.py — فحص بطاقة Tile الشبح (القرار 89 — micro-r3-2/5-funds
§2/F02، خيار empty) على صفحة المختبر: 320 و360، بخط 100% و200%، على
المحركين:
- الإطار: 2px متقطع بلون on-anchor-secondary ‏A8C4C9، وبلا خلفية.
- الكلمة brand-text ‏0B6A75 بخط 15 (عند 100%) والأيقونة 22.
- الارتفاع 136 (أرضية بطاقات المال) والشبح بعرض شقيقه في الشبكة.
- لا فيض أفقي، والبطاقة زر مفعّل (الشبح هو الفعل).
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

REPO = Path(__file__).resolve().parents[1]
OUT = REPO / "reports" / "review-phone" / "probe-tile-empty.json"

JS = """
() => {
  const host = document.querySelector('[data-ds-check="money-tiles-empty"]');
  if (!host) return { missing: true };
  const grid = host.querySelector('.mds-tile-grid');
  const tiles = [...grid.querySelectorAll(':scope > .mds-tile')];
  const ghost = tiles.find((t) => t.classList.contains('mds-tile--empty'));
  const cash = tiles.find((t) => !t.classList.contains('mds-tile--empty'));
  if (!ghost || !cash) return { missing: true, count: tiles.length };
  const gr = ghost.getBoundingClientRect();
  const cr = cash.getBoundingClientRect();
  const cs = getComputedStyle(ghost);
  const word = ghost.querySelector('.mds-tile-ghost-word');
  const wcs = word ? getComputedStyle(word) : null;
  const icon = ghost.querySelector('.mds-tile-ghost-icon svg');
  const ics = icon ? getComputedStyle(icon) : null;
  const main = ghost.querySelector('.mds-tile-ghost-main');
  const mr = main ? main.getBoundingClientRect() : null;
  return {
    ghost: {
      w: +gr.width.toFixed(1), h: +gr.height.toFixed(1),
      borderWidth: cs.borderTopWidth, borderStyle: cs.borderTopStyle,
      borderColor: cs.borderTopColor,
      background: cs.backgroundColor,
      disabled: ghost.disabled,
      overflowX: ghost.scrollWidth > ghost.clientWidth + 1,
      wordColor: wcs ? wcs.color : null,
      wordSize: wcs ? wcs.fontSize : null,
      wordWeight: wcs ? wcs.fontWeight : null,
      iconSize: ics ? [ics.width, ics.height] : null,
      iconColor: ics ? ics.color : null,
      subText: ghost.querySelector('.mds-tile-ghost-sub')?.textContent ?? null,
      wordText: word?.textContent ?? null,
      centered: mr ? +(Math.abs(((mr.x + mr.width / 2) - (gr.x + gr.width / 2))).toFixed(1)) : null,
    },
    cash: { w: +cr.width.toFixed(1), h: +cr.height.toFixed(1) },
    sameWidth: Math.abs(gr.width - cr.width) < 0.6,
    gridOverflow: grid.scrollWidth > grid.clientWidth + 1,
  };
}
"""

FONT_200 = """
() => {
  document.documentElement.style.fontSize = '32px';
  return true;
}
"""


def run(engine: str) -> dict:
    results = {}
    with browser_session(engine) as session:
        for width in (320, 360):
            for font in (100, 200):
                page = session.page(viewport={"width": width, "height": 780})
                page.goto(f"file://{REPO / 'previews' / 'ds-lab' / 'standalone.html'}?view=catalog")
                page.wait_for_selector('[data-ds-check="money-tiles-empty"] .mds-tile--empty',
                                       state="attached", timeout=20000)
                if font == 200:
                    page.evaluate(FONT_200)
                results[f"{engine}-{width}-f{font}"] = page.evaluate(JS)
                page.close()
    return results


def main() -> int:
    all_results = {}
    problems = []
    for engine in ("chromium", "webkit"):
        try:
            all_results.update(run(engine))
        except Exception as exc:
            problems.append(f"{engine}: crash {exc!r}")
    for key, data in all_results.items():
        font100 = key.endswith("f100")
        if data.get("missing"):
            problems.append(f"{key}: sample missing")
            continue
        g = data["ghost"]
        if key.split("-")[0] == "chromium" or True:
            if g["borderStyle"] != "dashed":
                problems.append(f"{key}: border not dashed ({g['borderStyle']})")
            if g["borderWidth"] != "2px":
                problems.append(f"{key}: border width {g['borderWidth']}")
            if "168, 196, 201" not in g["borderColor"]:
                problems.append(f"{key}: border color {g['borderColor']}")
            if g["background"] not in ("rgba(0, 0, 0, 0)", "transparent"):
                problems.append(f"{key}: background {g['background']}")
            if "11, 106, 117" not in (g["wordColor"] or ""):
                problems.append(f"{key}: word color {g['wordColor']}")
            if g["disabled"]:
                problems.append(f"{key}: ghost disabled")
            if g["overflowX"]:
                problems.append(f"{key}: ghost horizontal overflow")
            if data["gridOverflow"]:
                problems.append(f"{key}: grid overflow")
            if g["centered"] is not None and g["centered"] > 0.6:
                problems.append(f"{key}: word row off center by {g['centered']}")
            if font100:
                if abs(g["h"] - 136) > 0.6:
                    problems.append(f"{key}: height {g['h']} (136 floor)")
                if not data["sameWidth"]:
                    problems.append(f"{key}: ghost {g['w']} vs cash {data['cash']['w']}")
                if g["wordSize"] != "15px":
                    problems.append(f"{key}: word size {g['wordSize']}")
                if g["wordWeight"] != "600":
                    problems.append(f"{key}: word weight {g['wordWeight']}")
                if g["iconSize"] != ["22px", "22px"]:
                    problems.append(f"{key}: icon {g['iconSize']}")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"results": all_results, "problems": problems}, ensure_ascii=False, indent=1),
                   encoding="utf-8")
    print(json.dumps({"problems": problems, "samples": len(all_results)}, ensure_ascii=False))
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
