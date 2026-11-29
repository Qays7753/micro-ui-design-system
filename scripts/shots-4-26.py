"""shots-4-26.py — LinkedObjects designer-eye shots (unit 4.26)."""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

prefix = sys.argv[1] if len(sys.argv) > 1 else '4-26'
SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
REPORTS = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        section = page.locator('#linked-objects')
        section.scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        # The chips row + the section form with rows and the link button.
        section.screenshot(path=str(REPORTS / f'{prefix}-section-{engine}.png'))
        # Open the link sheet: segments + search + candidates.
        page.locator('#linked-objects button.mds-button').first.click()
        page.wait_for_timeout(450)
        page.screenshot(path=str(REPORTS / f'{prefix}-sheet-{engine}.png'))
        # Close it (scrim press at the top of the sheet area).
        page.mouse.click(180, 100)
        page.wait_for_timeout(400)
        print(f'{engine}: done')
