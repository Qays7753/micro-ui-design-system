"""shots-4-24.py — Disclosure designer-eye shots (unit 4.24)."""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

prefix = sys.argv[1] if len(sys.argv) > 1 else '4-24'
SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
REPORTS = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        section = page.locator('#disclosure')
        section.scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        # Closed state: the header row with the count.
        section.screenshot(path=str(REPORTS / f'{prefix}-closed-{engine}.png'))
        # Press the header: the content appears under it (fade, no height
        # animation) and the icon rotates.
        page.locator('#disclosure .mds-disclosure-head').click()
        page.wait_for_timeout(350)
        section.screenshot(path=str(REPORTS / f'{prefix}-open-{engine}.png'))
        print(f'{engine}: done')
