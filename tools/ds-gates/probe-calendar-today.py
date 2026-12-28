#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-calendar-today — the pinned today ring and the jump's month (#36).

DIAGNOSIS-PHONE #36 (the repair round): MonthGrid and PeriodSwitcher read
the DEVICE clock with no interface for the host to pin «today» — a frozen
simulation (its calendar pinned to الجمعة 27/11/2026) could neither show
the today ring in its own month nor keep «هذا الشهر» in November. The
repair adds WeekStrip's own `today` prop (ISO date key; the device clock
when omitted) to both, and the lab's November gardens now pin their
promised state.

Measured live on both engines (the device clock sits in December 2026 —
a real «wrong month» day for the frozen calendar):
  - RING: the month-grid single garden's 27/11/2026 cell carries the
    today class (missing before: the ring followed the device's December);
  - ORDERS STRIP: the square grid's month IS 11/2026 with the ring on
    27 (before: the device's December), and the strip's PeriodSwitcher
    shows the SAME 11/2026 — «هذا الشهر» keeps the pinned month (before:
    December, a month with no orders data).

Usage (from the repository root, against the CURRENT standalone):
  uv run python tools/ds-gates/probe-calendar-today.py --phase before|after
Writes reports/ds-repair-1/calendar-today-<phase>.json.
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

RING_JS = """
() => {
  const grid = document.querySelector(
    'section#month-grid [data-ds-check="month-grid"]');
  if (!grid) return null;
  const cell27 = grid.querySelector('[data-day="27/11/2026"]');
  const todayCells = Array.from(
    grid.querySelectorAll('.mds-month-cell-button--today'));
  return {
    cell27HasRing: !!cell27 && cell27.className.includes('--today'),
    ringCount: todayCells.length,
    ringDays: todayCells.map((c) => c.getAttribute('data-day')),
  };
}"""

ORDERS_JS = """
() => {
  const strip = document.querySelector('.lab-month-orders');
  if (!strip) return null;
  const grid = strip.querySelector('.mds-month-grid');
  // MICRO-R7 (2/09 §ب): الحجم الواحد صار شريط mds-period-bar — نص الشهر
  // من وسط الشريط (.mds-period-bar-now) بعد أن كانت تسمية السطر.
  const label = strip.querySelector('.mds-period-value, .mds-period-label, .mds-period-bar-now');
  const ringCells = grid
    ? Array.from(grid.querySelectorAll('.mds-month-cell-button--today'))
    : [];
  const monthNumbers = grid
    ? Array.from(grid.querySelectorAll('.mds-month-mark-number'))
    : [];
  return {
    periodText: label ? label.textContent : null,
    gridDays: monthNumbers.length,
    ringDays: ringCells.map((c) => c.getAttribute('data-day')),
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
                wait_lab_ready(page, timeout_ms=15000)
                page.wait_for_timeout(400)
                ring = page.evaluate(RING_JS)
                orders = page.evaluate(ORDERS_JS)
                ok = bool(
                    ring and ring['cell27HasRing']
                    and orders and orders['ringDays'] == ['27/11/2026']
                    and '11/2026' in (orders['periodText'] or '')
                )
                out['engines'][engine] = {
                    'ok': ok, 'ring': ring, 'orders': orders,
                }
    finally:
        server.stop()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / f'calendar-today-{args.phase}.json'
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    for engine, v in out['engines'].items():
        r, o = v['ring'], v['orders']
        print(f"[{engine}] ring27={r and r['cell27HasRing']} "
              f"ordersPeriod={o and o['periodText']} "
              f"ordersRingDays={o and o['ringDays']}")
    if all(v['ok'] for v in out['engines'].values()):
        print(f"PASS — the pinned today shows its ring in its month ({args.phase}).")
        return 0
    print(f"FAIL — the calendar still reads the device clock ({args.phase}).")
    return 1


if __name__ == '__main__':
    sys.exit(main())
