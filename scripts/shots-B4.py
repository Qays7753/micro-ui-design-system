"""shots-B4.py — the market wing's designer-eye shots (unit B4 close-out).

Captures at 360×780 on BOTH engines: every market catalog section, the
gallery's fullscreen viewer (opened by a real press), and the market
compose page. Saved to reports/ds-domains/ (agent-2's own shots folder).

Usage: uv run python scripts/shots-B4.py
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
    'listing-card', 'gallery', 'price-tier-table', 'supplier-header',
    'report-sheet', 'listing-editor', 'listing-status-badge',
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
            el.screenshot(path=str(OUT / f'B4-{sec}-{engine}.png'))
        # The gallery's fullscreen viewer: the app's own trigger (the
        # photos Button — the spec pins no inline-press prop).
        page.locator('#gallery button', has_text='الصور').first.click()
        page.wait_for_timeout(700)
        page.screenshot(path=str(OUT / f'B4-gallery-viewer-{engine}.png'))
        page.keyboard.press('Escape')
        page.wait_for_timeout(600)
        # The market compose page (the compose view's market wing).
        page.goto(SRC.as_uri() + '?view=compose')
        wait_lab_ready(page)
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUT / f'B4-market-compose-{engine}.png'))
        print(f'{engine}: 7 sections + viewer + compose shots done')
