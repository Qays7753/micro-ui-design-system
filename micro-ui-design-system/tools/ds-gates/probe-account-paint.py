#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-account-paint — the account box's text paints above the bar tile.

The repair round (item 2, same defect family as the chips): the bar's
.mds-project-switcher-tile is a positioned layer with a surface fill —
the STATIC .mds-project-switcher-text painted UNDER it, so the account
box rendered EMPTY (no name, no role) while the mark (already positioned)
stayed visible. The repair rides IconButton's own discipline (ج2): a
positioned sibling later in DOM order wins the paint.

Measurement notes (both engines, before/after):
  - HIT: elementFromPoint at the name's and the role line's own centers.
    The tile carries pointer-events: none, so the hit test alone CANNOT
    expose this defect (the hit falls through the tile to the text even
    while the tile's fill COVERS it) — it is kept as the user-asked
    contract (the text owns its own point) and must stay green after.
  - PAINT: the glyph evidence — a clip of the name's own rect must carry
    DARK pixels (the name's color is text-primary 16/23/25). Before the
    repair the rect is the tile's flat light surface — measured with the
    dyed-tile control, the covered text left ZERO dark pixels; the
    first probe cut counted any differing-from-modal pixel and read a
    false positive from light-gray pixels (the avatar ring's edge), so
    the count is dark-only.

Usage (from the repository root, against the CURRENT standalone):
  uv run python tools/ds-gates/probe-account-paint.py --phase before|after
Writes reports/ds-repair-1/account-paint-<phase>.json.
"""
import argparse
import io
import json
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'
OUT_DIR = ROOT / 'reports' / 'ds-repair-1'

# The name's glyph color is text-primary rgb(16,23,25) — glyph evidence
# means DARK pixels in the clip (the tile's surface fill and every other
# paint around it is light; a flat light rect = the text sits UNDER the
# tile). Measured on the dyed-tile control: covered ⇒ 0 dark pixels.
def glyphs(png_bytes, rect):
    """Count DARK (glyph) pixels in the clip — the paint evidence."""
    img = Image.open(io.BytesIO(png_bytes)).convert('RGB')
    dark = sum(1 for px in img.getdata()
               if px[0] + px[1] + px[2] < 300)
    counts = {}
    for px in img.getdata():
        counts[px] = counts.get(px, 0) + 1
    bg = max(counts, key=counts.get)
    return {'pixels': img.width * img.height, 'dark': dark,
            'bg': list(bg), 'rect': rect}

SAMPLE_JS = """
() => {
  const box = document.querySelector(
    'section#side-panel .mds-project-switcher--bar');
  if (!box) return null;
  box.scrollIntoView({block: 'center'});
  const name = box.querySelector('.mds-project-switcher-name');
  const role = box.querySelector('.mds-project-switcher-role');
  const hitAt = (el) => {
    const r = el.getBoundingClientRect();
    const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return {
      rect: {x: r.x, y: r.y, w: r.width, h: r.height},
      hitTag: hit ? hit.tagName.toLowerCase() : null,
      hitClass: hit ? String(hit.className) : null,
      hitIsEl: hit === el,
    };
  };
  return {
    name: name ? hitAt(name) : null,
    nameText: name ? name.textContent : null,
    role: role ? hitAt(role) : null,
    roleText: role ? role.textContent : null,
  };
}"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--phase', required=True, choices=['before', 'after'])
    args = parser.parse_args()

    server = LocalServer(str(STANDALONE.parent))
    server.start()
    url = server.url(STANDALONE.name) + '?view=catalog&tools=1'
    out = {'phase': args.phase, 'engines': {}}
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780})
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_selector('[data-ds-check="side-panel-entry"]',
                                       state='attached', timeout=15000)
                wait_lab_ready(page, timeout_ms=15000)
                page.wait_for_timeout(300)
                sample = page.evaluate(SAMPLE_JS)
                # the glyph evidence: clip the name's own rect
                clip = sample['name']['rect']
                png = page.screenshot(clip={
                    'x': clip['x'], 'y': clip['y'],
                    'width': clip['w'], 'height': clip['h']})
                sample['nameGlyphs'] = glyphs(png, clip)
                hit_ok = bool(sample['name'] and sample['name']['hitIsEl']
                              and (sample['role'] is None or sample['role']['hitIsEl']))
                paint_ok = sample['nameGlyphs']['dark'] > 20
                out['engines'][engine] = {
                    'ok': hit_ok and paint_ok,
                    'hit_ok': hit_ok, 'paint_ok': paint_ok,
                    'sample': sample,
                }
    finally:
        server.stop()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / f'account-paint-{args.phase}.json'
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    for engine, v in out['engines'].items():
        s = v['sample']
        g = s['nameGlyphs']
        print(f"[{engine}] hit_ok={v['hit_ok']} "
              f"paint_ok={v['paint_ok']} (dark glyph pixels {g['dark']}/{g['pixels']})")
    if all(v['ok'] for v in out['engines'].values()):
        print(f"PASS — the account box text paints above the tile ({args.phase}).")
        return 0
    print(f"FAIL — the account box text does not paint above the tile ({args.phase}).")
    return 1


if __name__ == '__main__':
    sys.exit(main())
