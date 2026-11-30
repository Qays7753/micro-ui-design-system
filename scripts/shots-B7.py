"""shots-B7.py — the charts wing's designer-eye shots (unit B7).

Captures at 360×780 on BOTH engines: the six chart catalog sections and
the charts compose page. Saved to reports/ds-domains/.

Usage: uv run python scripts/shots-B7.py
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[1]
SRC = ROOT / 'previews' / 'ds-lab' / 'standalone.html'
OUT = ROOT / 'reports' / 'ds-domains'
OUT.mkdir(parents=True, exist_ok=True)

SECTIONS = ['chart-bars', 'chart-ranked', 'chart-line', 'chart-stacked', 'chart-compare', 'charts-compose']

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        for sec in SECTIONS:
            el = page.locator('#' + sec)
            el.scroll_into_view_if_needed()
            page.wait_for_timeout(500)
            el.screenshot(path=str(OUT / f'B7-{sec}-{engine}.png'))
        print(f'{engine}: 6 section shots done')
