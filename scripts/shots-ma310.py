#!/usr/bin/env python3
"""shots-ma310.py — MA3.10 designer's eye: the month title row
(#month-grid section) on both engines — the month-only PeriodSwitcher
title «11/2026» over a view-mode grid, plus a stepped month (press the
forward arrow once) to prove the title and the grid really move.
"""
import os
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, resolve_page_target, wait_lab_ready  # noqa: E402

OUT = pathlib.Path('/tmp/ma310')
OUT.mkdir(parents=True, exist_ok=True)


def main() -> None:
    os.environ['DS_VIEW'] = 'catalog'
    kind, value = resolve_page_target('')
    if kind != 'server':
        raise SystemExit(f'cannot open view catalog: {value}')
    server, url = value
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as s:
                page = s.page(viewport={'width': 360, 'height': 780},
                              device_scale_factor=1)
                page.goto(url, wait_until='load', timeout=30000)
                wait_lab_ready(page)
                row = page.locator('[data-ds-check="month-title"]')
                row.scroll_into_view_if_needed()
                page.wait_for_timeout(300)
                row.screenshot(path=str(OUT / f'title-{engine}.png'))
                # zoom crop of the title row alone (first ~90px)
                # then step the month forward once and re-shoot
                fwd = page.locator(
                    '[data-ds-check="month-title"] '
                    'button[aria-label*="التالي"]').first
                fwd.click()
                page.wait_for_timeout(400)
                row.screenshot(path=str(OUT / f'title-stepped-{engine}.png'))
                print(f'{engine}: shots done')
    finally:
        server.stop()


if __name__ == '__main__':
    main()
