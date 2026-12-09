#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-chips-paint — the chip LABEL must paint above the drawn pill.

DIAGNOSIS-PHONE (the repair round): the FilterChip's ::after pill is a
positioned layer painted after the in-flow content, so the static label
sat UNDER it — every chip rendered an EMPTY pill in the lab and the
simulation. The repair raises the label (and the ✓ check) above the
::after. This probe measures it LIVE: elementFromPoint at the label's own
center must return the label itself (the pill belongs to the chip's
button; while the label sits under, the point returns the BUTTON, never
the label). Both engines, before/after evidence for the commit.

Usage (from the repository root, against the CURRENT standalone):
  uv run python tools/ds-gates/probe-chips-paint.py --phase before|after
Writes reports/ds-repair-1/chips-paint-<phase>.json.
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'
OUT_DIR = ROOT / 'reports' / 'ds-repair-1'

# The label's own center, then the topmost element at that point.
SAMPLE_JS = """
() => {
  const chip = Array.from(document.querySelectorAll('.mds-filter-chip')).find(
    b => (b.textContent || '').includes('داخل'));
  if (!chip) return null;
  chip.scrollIntoView({block: 'center'});
  const label = chip.querySelector('.mds-filter-chip-label');
  const r = label.getBoundingClientRect();
  const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
  const hit = document.elementFromPoint(cx, cy);
  return {
    labelRect: {x: r.x, y: r.y, w: r.width, h: r.height},
    hitTag: hit ? hit.tagName.toLowerCase() : null,
    hitClass: hit ? hit.className : null,
    hitIsLabel: hit === label,
    hitInsideChip: !!hit && chip.contains(hit),
    labelText: label.textContent,
  };
}"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--phase', required=True, choices=['before', 'after'])
    args = parser.parse_args()

    server = LocalServer(str(STANDALONE.parent))
    server.start()
    base = server.url(STANDALONE.name) + '?view=catalog&tools=1'
    out = {'phase': args.phase, 'engines': {}}
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780})
                page.goto(base, wait_until='load', timeout=30000)
                wait_lab_ready(page, timeout_ms=15000)
                page.wait_for_timeout(300)
                sample = page.evaluate(SAMPLE_JS)
                ok = bool(sample and sample['hitIsLabel'])
                out['engines'][engine] = {'ok': ok, 'sample': sample}
    finally:
        server.stop()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / f'chips-paint-{args.phase}.json'
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    for engine, v in out['engines'].items():
        print(f"[{engine}] hitIsLabel={v['ok']} "
              f"hit={v['sample']['hitTag']}.{v['sample']['hitClass'] if v['sample'] else ''}")
    if all(v['ok'] for v in out['engines'].values()):
        print(f"PASS — the label paints above the drawn pill ({args.phase}).")
        return 0
    print(f"FAIL — the label does not own its own center point ({args.phase}).")
    return 1


if __name__ == '__main__':
    sys.exit(main())
