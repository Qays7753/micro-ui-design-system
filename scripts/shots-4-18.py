"""shots-4-18.py — PhotoUploader designer-eye shots (unit 4.18).

Captures at 360×780 on BOTH engines: the catalog section (the 4-photo
grid with the cover badge and the pulse), and the more menu sheet open.

Usage: uv run python scripts/shots-4-18.py <out-prefix>
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

prefix = sys.argv[1] if len(sys.argv) > 1 else '4-18'
SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
REPORTS = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'
REPORTS.mkdir(parents=True, exist_ok=True)

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        el = page.locator('#photo-uploader')
        el.scroll_into_view_if_needed()
        page.wait_for_timeout(400)
        el.screenshot(path=str(REPORTS / f'{prefix}-section-{engine}.png'))
        # the more menu of the second photo
        page.locator('#photo-uploader [data-photo="p2"] .mds-icon-button').first.click()
        page.wait_for_timeout(600)
        page.screenshot(path=str(REPORTS / f'{prefix}-menu-{engine}.png'))
        page.click('.mds-sheet-scrim', position={'x': 180, 'y': 60})
        page.wait_for_timeout(900)
        print(f'{engine}: section + menu shots done')
