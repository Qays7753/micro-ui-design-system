"""shots-4-22.py — KeyValueList designer-eye shots (unit 4.22)."""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

prefix = sys.argv[1] if len(sys.argv) > 1 else '4-22'
SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
REPORTS = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        section = page.locator('#key-value-list')
        section.scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        # Both gardens: the well with the pairs (string, missing, Money)
        # and the loading skeletons.
        section.screenshot(path=str(REPORTS / f'{prefix}-section-{engine}.png'))
        print(f'{engine}: done')
