#!/usr/bin/env python3
"""shots-ma38.py — MA3.8 designer's eye: SegmentedControl + Radio reveal
on both engines. Sections #segmented-control and #radio; the radio shot is
taken twice: collapsed (default «المبلغ كاملاً») and revealed (press «جزء»).
"""
import os
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, resolve_page_target, wait_lab_ready  # noqa: E402

OUT = pathlib.Path('/tmp/ma38')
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

                # 1) SegmentedControl section (with the new box pick row).
                page.locator('#segmented-control').scroll_into_view_if_needed()
                page.wait_for_timeout(250)
                page.locator('#segmented-control').screenshot(
                    path=str(OUT / f'seg-{engine}.png'))

                # 2) Radio section collapsed (default «المبلغ كاملاً»).
                page.locator('#radio').scroll_into_view_if_needed()
                page.wait_for_timeout(250)
                page.locator('#radio').screenshot(
                    path=str(OUT / f'radio-collapsed-{engine}.png'))

                # 3) Press «جزء» — the reveal mounts under its row.
                part = page.locator('[data-ds-check="manage-payment-radio"]'
                                    ' .mds-radio-row', has_text='جزء').first
                part.click()
                page.wait_for_timeout(500)  # let the sweep + fade finish
                page.locator('#radio').screenshot(
                    path=str(OUT / f'radio-revealed-{engine}.png'))

                # 4) The revealed AmountField alone, tight crop.
                reveal = page.locator('[data-ds-check="manage-payment-radio"]'
                                      ' .mds-radio-reveal').first
                if reveal.count():
                    reveal.screenshot(path=str(OUT / f'reveal-{engine}.png'))

                overflow = page.evaluate(
                    'document.documentElement.scrollWidth - document.documentElement.clientWidth')
                print(f'{engine}: shots done, h-overflow={overflow}px')
    finally:
        server.stop()


if __name__ == '__main__':
    main()
