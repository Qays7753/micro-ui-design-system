#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-chips-press — the FilterChip's OWN box must paint the press (23.2).

The closure round's ds-states scan (both engines, 30 violations) caught
#24's restructure silent at the element: every press paint had moved onto
the ::after, so the chip's own box never changed a computed style while
held. The repair follows the owner-ratified AskButton pattern (the 48
box itself fills); this probe measures it LIVE — mouse down, hold, sample
the box's computed background beside the ::after's — and records the
before/after evidence for the commit.

Usage (from the repository root):
  uv run python tools/ds-gates/probe-chips-press.py --phase before|after
Writes reports/ds-delivery-1/chips-press-<phase>.json.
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

FIND_JS = """() => {
  const chip = Array.from(document.querySelectorAll('.mds-filter-chip')).find(
    b => (b.textContent || '').includes('داخل'));
  chip.scrollIntoView({block: 'center'});
  const r = chip.getBoundingClientRect();
  return {cx: r.x + r.width / 2, cy: r.y + r.height / 2};
}"""

SAMPLE_JS = """() => {
  const chip = Array.from(document.querySelectorAll('.mds-filter-chip')).find(
    b => (b.textContent || '').includes('داخل'));
  return {
    box: getComputedStyle(chip).backgroundColor,
    after: getComputedStyle(chip, '::after').backgroundColor,
    active: chip.matches(':active'),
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
                center = page.evaluate(FIND_JS)
                rest = page.evaluate(SAMPLE_JS)
                page.mouse.move(center['cx'], center['cy'])
                page.mouse.down()
                page.wait_for_timeout(150)
                held = page.evaluate(SAMPLE_JS)
                page.mouse.up()
                page.wait_for_timeout(120)
                released = page.evaluate(SAMPLE_JS)
                out['engines'][engine] = {'rest': rest, 'held': held, 'released': released}
    finally:
        server.stop()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / f'chips-press-{args.phase}.json'
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    for engine, v in out['engines'].items():
        box_changed = v['held']['box'] != v['rest']['box']
        after_changed = v['held']['after'] != v['rest']['after']
        print(f'{engine}: box {v["rest"]["box"]} -> {v["held"]["box"]} (changed={box_changed}), '
              f'after {v["rest"]["after"]} -> {v["held"]["after"]} (changed={after_changed}), '
              f':active={v["held"]["active"]}')
    print(f'wrote {path}')


if __name__ == '__main__':
    main()
