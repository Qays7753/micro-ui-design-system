"""shots-4-17.py — FundPicker designer-eye shots (unit 4.17).

Captures at 360×780 on BOTH engines: the catalog section (the four
gardens), the 3-funds chips garden alone (the balances and the negative),
and the 5+ field's sheet open.

Usage: uv run python scripts/shots-4-17.py <out-prefix>
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

prefix = sys.argv[1] if len(sys.argv) > 1 else '4-17'
SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
REPORTS = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'
REPORTS.mkdir(parents=True, exist_ok=True)

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        el = page.locator('#fund-picker')
        el.scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        el.screenshot(path=str(REPORTS / f'{prefix}-section-{engine}.png'))
        # 2. the chips garden (scroll it to show the third chip)
        chips = page.locator('#fund-picker .mds-fund-chips').first
        chips.scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        garden = page.locator('#fund-picker .lab-garden').first
        garden.screenshot(path=str(REPORTS / f'{prefix}-chips-{engine}.png'))
        # 3. the 5+ field's sheet (scroll its garden into view first)
        page.locator('#fund-picker .mds-fund-field').scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        page.locator('#fund-picker .mds-fund-field .mds-picker-field-box').first.click()
        page.wait_for_timeout(600)
        page.screenshot(path=str(REPORTS / f'{prefix}-sheet-{engine}.png'))
        page.click('.mds-sheet-scrim', position={'x': 180, 'y': 60})
        page.wait_for_timeout(900)
        print(f'{engine}: section + chips + sheet shots done')
