"""shots-B6.py — the Ask wing's designer-eye shots (unit B6).

Captures at 360×780 on BOTH engines: every Ask catalog section and the
ask compose page. Saved to reports/ds-domains/.

Usage: uv run python scripts/shots-B6.py
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[1]
SRC = ROOT / 'previews' / 'ds-lab' / 'standalone.html'
OUT = ROOT / 'reports' / 'ds-domains'
OUT.mkdir(parents=True, exist_ok=True)

SECTIONS = [
    'ask-context-chip', 'ask-user-message', 'ask-answer', 'ask-computed-result',
    'ask-nav-result', 'ask-limit', 'ask-thinking', 'ask-about-this', 'ask-panel',
]

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        for sec in SECTIONS:
            el = page.locator('#' + sec)
            el.scroll_into_view_if_needed()
            page.wait_for_timeout(250)
            el.screenshot(path=str(OUT / f'B6-{sec}-{engine}.png'))
        page.goto(SRC.as_uri() + '?view=compose')
        wait_lab_ready(page)
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUT / f'B6-ask-compose-{engine}.png'))
        print(f'{engine}: 9 sections + compose shots done')
