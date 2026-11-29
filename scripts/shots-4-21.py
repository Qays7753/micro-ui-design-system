"""shots-4-21.py — PriceTierBuilder designer-eye shots (unit 4.21)."""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

prefix = sys.argv[1] if len(sys.argv) > 1 else '4-21'
SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
REPORTS = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        section = page.locator('#price-tier-builder')
        section.scroll_into_view_if_needed()
        page.wait_for_timeout(300)

        # 1 — both gardens at rest: §1.14-10's data (open tail, no add)
        #    and the closed-tail garden with the add button.
        section.screenshot(path=str(REPORTS / f'{prefix}-section-{engine}.png'))

        # 2 — the edit sheet: press the SECOND row (10 إلى 49).
        rows = page.locator('#price-tier-builder .mds-price-tier-row')
        rows.nth(1).click()
        page.wait_for_timeout(600)
        page.screenshot(path=str(REPORTS / f'{prefix}-sheet-{engine}.png'))
        # The header trash leads to the ConfirmSheet (12.x).
        trash = page.locator('#price-tier-builder .mds-sheet-actions .mds-icon-button')
        if trash.count():
            trash.first.click()
            page.wait_for_timeout(500)
            page.screenshot(path=str(REPORTS / f'{prefix}-confirm-{engine}.png'))
            # dismiss it through «رجوع», then close the sheet itself.
            back = page.locator('#price-tier-builder .mds-confirm-sheet-back')
            if back.count():
                back.first.click()
            page.wait_for_timeout(400)
            close = page.locator('#price-tier-builder .mds-sheet-close .mds-icon-button')
            if close.count():
                close.first.click()
            page.wait_for_timeout(600)

        # 3 — the add flow from the CLOSED-tail garden: locked «من» = 10.
        section.scroll_into_view_if_needed()
        page.wait_for_timeout(150)
        add = page.locator('#price-tier-builder .mds-price-tier-add')
        if add.count():
            add.first.click()
            page.wait_for_timeout(600)
            page.screenshot(path=str(REPORTS / f'{prefix}-add-{engine}.png'))
            close = page.locator('#price-tier-builder .mds-sheet-close .mds-icon-button')
            if close.count():
                close.first.click()
        print(f'{engine}: done')
