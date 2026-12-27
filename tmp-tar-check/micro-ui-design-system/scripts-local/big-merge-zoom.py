#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تدقيق بصري موصول — لقطات محكمة للعناصر التي أشار إليها المراجع البصري."""
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project/ds-work')
OUT = ROOT / 'reports' / 'ds-big-merge' / 'visual' / 'zoom'
OUT.mkdir(parents=True, exist_ok=True)
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import browser_session, DEFAULT_CONTEXT, LocalServer, wait_lab_ready  # noqa: E402

srv = LocalServer(ROOT / 'previews' / 'ds-lab')
base = srv.start()
try:
    for engine in ('chromium', 'webkit'):
        with browser_session(engine) as session:
            page = session.page(**DEFAULT_CONTEXT)
            page.goto(base + '/standalone.html?view=catalog', wait_until='load', timeout=30000)
            wait_lab_ready(page)

            # 1) B's ReviewCard specimen — the «العودة بعد الانقطاع» card in
            #    their manage-compose page (the VLM flagged the «تم التسليم»
            #    choice chip's second line as clipped).
            page.evaluate("""() => {
              const sec = document.querySelector('#manage-compose');
              sec && sec.scrollIntoView();
            }""")
            page.wait_for_timeout(300)
            card = page.locator('#manage-compose .mds-review-card').first
            card.scroll_into_view_if_needed(timeout=10000)
            page.wait_for_timeout(300)
            card.screenshot(path=str(OUT / f'{engine}-review-card.png'))

            # 2) the sheet section's FIRST specimen header (the claim: the
            #    big sheet title overlaps the small caption above it).
            page.evaluate("""() => {
              const sec = document.querySelector('#sheet');
              sec && sec.scrollIntoView();
            }""")
            page.wait_for_timeout(300)
            first_stage = page.locator('#sheet .lab-sheet-stage').first
            first_stage.scroll_into_view_if_needed(timeout=10000)
            page.wait_for_timeout(250)
            first_stage.screenshot(path=str(OUT / f'{engine}-sheet-first-stage.png'))

            # 3) B's quick-actions row (the claim: «مصروف» clipped at the left
            #    without a scroll affordance) — element shot of the strip.
            qa = page.locator('#manage-compose .mds-quick-actions').first
            if qa.count():
                qa.scroll_into_view_if_needed(timeout=10000)
                page.wait_for_timeout(200)
                qa.screenshot(path=str(OUT / f'{engine}-quick-actions.png'))
            print(engine, 'zoom shots done')
finally:
    srv.stop()
print('DONE')
