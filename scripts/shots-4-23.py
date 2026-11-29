"""shots-4-23.py — DataTable designer-eye shots (unit 4.23)."""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

prefix = sys.argv[1] if len(sys.argv) > 1 else '4-23'
SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
REPORTS = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        section = page.locator('#data-table')
        section.scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        # All four gardens: the tiers table, the wide sticky-column table
        # (scrolled left so the sticky pin and its END hairline show), the
        # loading skeletons, and the empty «—» row.
        section.screenshot(path=str(REPORTS / f'{prefix}-section-{engine}.png'))
        # The wide garden alone, scrolled, for the sticky-column detail.
        wide = page.locator('#data-table .mds-data-table-scroll').nth(1)
        wide.evaluate('(el) => { el.scrollLeft = -80; }')
        page.wait_for_timeout(300)
        wide.screenshot(path=str(REPORTS / f'{prefix}-wide-scrolled-{engine}.png'))
        print(f'{engine}: done')
