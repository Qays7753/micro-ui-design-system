#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-segmented-48 — SegmentedControl: the 48 touch floor + the centering
+ the 48-high track contract (the closure round's live finding).

Two real, element-level defects were measured on this branch (ds-measure
plus the second agent's recorded REPORT-B evidence):
  (1) every segment's ACTUAL touch region was the drawn 40 pill — under
      size.touch-min 48 (the owner's standing ruling: judge by the ACTUAL
      region, keep the drawn size);
  (2) the manage-operations garden's control measured 50 high against its
      size.segmented 48 contract — a wrapping label grew a segment to 42.

The probe measures, per [data-ds-check="segmented-control"] root in the
lab catalog view, on BOTH engines:
  - the track height (contract: size.segmented 48),
  - one segment's drawn box (stays 40),
  - the label center deltas against its segment (72/ج1: dy 0; the
    icon-prefixed group case rides the group, documented),
  - the segment's ACTUAL touch region — elementFromPoint scanning outward
    from the center in 0.5px steps (a pseudo box's hits resolve to its
    originating element),
  - the manage-operations root's track height specifically (the 50 case).

Usage (from the repository root):
  uv run python tools/ds-gates/probe-segmented-48.py --phase before|after
Writes reports/ds-delivery-1/segmented-48-<phase>.json.
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'
OUT_DIR = ROOT / 'reports' / 'ds-delivery-1'

INSPECT_JS = """
() => {
  const roots = Array.from(document.querySelectorAll('[data-ds-check="segmented-control"]'));
  return roots.map((root) => {
    const r = root.getBoundingClientRect();
    const seg = root.querySelector('.mds-segmented-segment');
    const s = seg ? seg.getBoundingClientRect() : null;
    const labels = Array.from(root.querySelectorAll('.mds-segmented-segment-label'));
    const labelCenters = labels.map((label) => {
      const c = label.getBoundingClientRect();
      const p = label.parentElement.getBoundingClientRect();
      return { dx: +((c.x + c.width / 2) - (p.x + p.width / 2)).toFixed(2),
               dy: +((c.y + c.height / 2) - (p.y + p.height / 2)).toFixed(2),
               lineCount: Math.round(c.height / 20) };
    });
    const iconSeg = root.querySelector('.mds-segmented-segment-icon');
    return {
      track: { w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
      segmentBox: s ? { w: +s.width.toFixed(1), h: +s.height.toFixed(1) } : null,
      labelCenters,
      hasIconSeg: !!iconSeg,
      segmentCount: root.querySelectorAll('.mds-segmented-segment').length,
    };
  });
}
"""

# The manage-operations garden root — REPORT-B's recorded 50px case is the
# SECOND control there («مصدر الدفع» — نقدي/حساب/مصروفي الشخصي).
MANAGE_JS = """
() => {
  const host = document.querySelector('[data-ds-check="manage-box-and-source"]');
  const controls = host ? Array.from(host.querySelectorAll('[data-ds-check="segmented-control"]')) : [];
  const root = controls.length ? controls[controls.length - 1] : null;
  const seg = root ? root.querySelector('.mds-segmented-segment') : null;
  return root ? {
    track: +root.getBoundingClientRect().height.toFixed(1),
    segmentBox: seg ? +seg.getBoundingClientRect().height.toFixed(1) : null,
    labels: Array.from(root.querySelectorAll('.mds-segmented-segment-label')).map(
      (l) => l.getBoundingClientRect().height),
  } : null;
}
"""

REGION_JS = """
(sel) => {
  const el = typeof sel === 'string' ? document.querySelector(sel) : sel;
  if (!el) return null;
  el.scrollIntoView({ block: 'center', inline: 'center' });
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const hit = (x, y) => {
    const at = document.elementFromPoint(x, y);
    return at === el || (at !== null && el.contains(at));
  };
  let top = cy;
  while (top > 0 && hit(cx, top - 0.5)) top -= 0.5;
  let bottom = cy;
  while (bottom < innerHeight && hit(cx, bottom + 0.5)) bottom += 0.5;
  let left = cx;
  while (left > 0 && hit(left - 0.5, cy)) left -= 0.5;
  let right = cx;
  while (right < innerWidth && hit(right + 0.5, cy)) right += 0.5;
  return {
    box: { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 },
    region: { w: Math.round((right - left) * 10) / 10,
              h: Math.round((bottom - top) * 10) / 10 },
  };
}
"""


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
                out['engines'][engine] = {
                    'roots': page.evaluate(INSPECT_JS),
                    'manage_operations': page.evaluate(MANAGE_JS),
                    'first_segment_region': page.evaluate(
                        REGION_JS, page.query_selector('[data-ds-check="segmented-control"] .mds-segmented-segment')),
                }
    finally:
        server.stop()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / f'segmented-48-{args.phase}.json'
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'wrote {path}')
    tracks = {e: [r['track']['h'] for r in v['roots']] for e, v in out['engines'].items()}
    print('track heights per engine:', json.dumps(tracks))
    print('manage-operations:', json.dumps({e: v['manage_operations'] for e, v in out['engines'].items()}, ensure_ascii=False))
    print('first segment region:', json.dumps({e: v['first_segment_region'] for e, v in out['engines'].items()}))


if __name__ == '__main__':
    main()
