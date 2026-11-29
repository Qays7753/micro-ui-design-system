"""shots-4-20.py — SlideToConfirm designer-eye shots (unit 4.20)."""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

prefix = sys.argv[1] if len(sys.argv) > 1 else '4-20'
SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
REPORTS = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        section = page.locator('#slide-to-confirm')
        section.scroll_into_view_if_needed()
        page.wait_for_timeout(300)

        # 1 — the resting section: the pill track, the label, the handle.
        section.screenshot(path=str(REPORTS / f'{prefix}-section-{engine}.png'))

        track = page.locator('#slide-to-confirm .mds-slide-confirm')
        knob = page.locator('#slide-to-confirm .mds-slide-confirm-handle')
        box = track.bounding_box()
        kbox = knob.bounding_box()

        # 2 — the hold's ring filling (press, no move): mid-fill at ~300ms.
        page.mouse.move(kbox['x'] + kbox['width'] / 2, kbox['y'] + kbox['height'] / 2)
        page.mouse.down()
        page.wait_for_timeout(300)
        page.locator('#slide-to-confirm').screenshot(path=str(REPORTS / f'{prefix}-hold-{engine}.png'))
        page.wait_for_timeout(450)  # the hold completes on its own (600ms)
        page.mouse.up()
        # the lab cycle: loading 800ms then done 1600ms — rest again.
        page.wait_for_timeout(2600)

        # 3 — the a11y activation's ConfirmSheet (criterion 3). The
        # selectors are scoped to THIS section: the catalog's own
        # confirm-sheet specimens answer the bare class names too.
        page.mouse.click(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
        page.wait_for_timeout(500)
        page.screenshot(path=str(REPORTS / f'{prefix}-sheet-{engine}.png'))
        # dismiss through «رجوع» so the garden rests.
        back = page.locator('#slide-to-confirm .mds-confirm-sheet-back')
        if back.count():
            back.first.click()
        page.wait_for_timeout(500)

        # 4 — the drag to confirm: loading (spinner) then done (✓ draw).
        # The sheet's dismissal scrolls the page — re-anchor first.
        section.scroll_into_view_if_needed()
        page.wait_for_timeout(150)
        box = track.bounding_box()
        kbox = knob.bounding_box()
        page.mouse.move(kbox['x'] + kbox['width'] / 2, kbox['y'] + kbox['height'] / 2)
        page.mouse.down()
        travel = (box['width'] - kbox['width']) * 0.9
        page.mouse.move(kbox['x'] + kbox['width'] / 2 - travel, kbox['y'] + kbox['height'] / 2, steps=14)
        page.wait_for_timeout(120)
        page.locator('#slide-to-confirm').screenshot(path=str(REPORTS / f'{prefix}-drag-{engine}.png'))
        page.mouse.up()
        page.wait_for_timeout(200)
        page.locator('#slide-to-confirm').screenshot(path=str(REPORTS / f'{prefix}-loading-{engine}.png'))
        page.wait_for_timeout(900)
        page.locator('#slide-to-confirm').screenshot(path=str(REPORTS / f'{prefix}-done-{engine}.png'))
        print(f'{engine}: done')
