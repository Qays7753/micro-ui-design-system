"""shots-MB.py — the manage wing's shots (section ب).

Captures at 360×780 on BOTH engines: the seven manage catalog sections.
Saved to reports/ds-domains/.
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[1]
SRC = ROOT / 'previews' / 'ds-lab' / 'standalone.html'
OUT = ROOT / 'reports' / 'ds-domains'
OUT.mkdir(parents=True, exist_ok=True)

SECTIONS = ['order-row', 'ledger-row', 'balance-row', 'insight-card', 'statement', 'manage-options', 'manage-compose']

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        for sec in SECTIONS:
            el = page.locator('#' + sec)
            el.scroll_into_view_if_needed()
            page.wait_for_timeout(400)
            el.screenshot(path=str(OUT / f'MB-{sec}-{engine}.png'))
        print(f'{engine}: 7 section shots done')
