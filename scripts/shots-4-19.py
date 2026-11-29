"""shots-4-19.py — VoiceInput designer-eye shots (unit 4.19)."""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

prefix = sys.argv[1] if len(sys.argv) > 1 else '4-19'
SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
REPORTS = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        el = page.locator('#voice-input')
        el.scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        el.screenshot(path=str(REPORTS / f'{prefix}-section-{engine}.png'))
        # the recording bar: press the mic
        page.locator('#voice-input .mds-icon-button').first.click()
        page.wait_for_timeout(700)
        page.locator('#voice-input').first.screenshot(path=str(REPORTS / f'{prefix}-recording-{engine}.png'))
        # stop and the review with the data
        page.locator('#voice-input .mds-voice-bar .mds-icon-button').first.click()
        page.wait_for_timeout(600)
        page.locator('#voice-input').first.screenshot(path=str(REPORTS / f'{prefix}-review-{engine}.png'))
        print(f'{engine}: done')
