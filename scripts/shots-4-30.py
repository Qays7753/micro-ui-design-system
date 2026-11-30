"""shots-4-30.py — GoogleSignInSlot designer-eye shots (unit 4.30)."""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

prefix = sys.argv[1] if len(sys.argv) > 1 else '4-30'
SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
REPORTS = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'

PROBE = """
() => {
  const sec = document.querySelector('#google-sign-in-slot');
  const out = { docScrollW: document.documentElement.scrollWidth };
  const rect = (el) => { const b = el.getBoundingClientRect();
    return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; };
  out.roots = Array.from(sec.querySelectorAll('.mds-google-slot')).map((el) => {
    const box = el.querySelector('.mds-google-slot-box');
    const sk = el.querySelector('.mds-google-slot-skeleton');
    return { box: box ? rect(box) : null, skeleton: sk ? rect(sk) : null,
             busy: el.getAttribute('aria-busy') };
  });
  return out;
}
"""

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        section = page.locator('#google-sign-in-slot')
        section.scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        section.screenshot(path=str(REPORTS / f'{prefix}-section-{engine}.png'))
        print(f'===== {engine} =====')
        print(json.dumps(page.evaluate(PROBE), ensure_ascii=False, indent=1))
        # Walk to the error state and shoot it (the line + the retry).
        for _ in range(3):
            page.locator('#google-sign-in-slot button.mds-button').first.click()
            page.wait_for_timeout(150)
        page.wait_for_timeout(250)
        section.screenshot(path=str(REPORTS / f'{prefix}-error-{engine}.png'))
        print(f'{engine}: done')
