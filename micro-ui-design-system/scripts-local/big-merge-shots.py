#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""المراجعة البصرية للدمج الكبير — لقطات للمختبر المدموج على المحركين.

Captures (both engines, RTL, 100% type):
  - the compose view (صفحة التركيب) — the first phone screen;
  - MY side's key pages: the sheet specimens section (incl. the --full stage)
    and MA5's manage-operations page («تركيب مانج»);
  - AGENT-2's key pages: their manage-compose («تركيب مالية مانج» — the
    finance tab with their six MB5 components), finance, orders, ask;
  - the sheets specifically: B's fullSheetOpen garden (Sheet size="full"
    cover) open on their manage page, and my MA5 real overlay form sheet
    open inside the manage-operations page.
Shots land in reports/ds-big-merge/visual/<engine>-*.png (committed
evidence).
"""
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project/ds-work')
OUT = ROOT / 'reports' / 'ds-big-merge' / 'visual'
OUT.mkdir(parents=True, exist_ok=True)
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import browser_session, DEFAULT_CONTEXT, LocalServer, wait_lab_ready  # noqa: E402

SECTIONS = [
    # my side's pages
    ('sheet', '#sheet'),
    ('manage-operations', '#manage-operations'),
    # agent-2's domains-wing pages (their section ids)
    ('manage-compose', '#manage-compose'),
    ('fund-card', '#fund-card'),
    ('order-card', '#order-card'),
    ('ask-panel', '#ask-panel'),
]

srv = LocalServer(ROOT / 'previews' / 'ds-lab')
base = srv.start()
try:
    for engine in ('chromium', 'webkit'):
        with browser_session(engine) as session:
            page = session.page(**DEFAULT_CONTEXT)
            # --- compose view (صفحة التركيب) ---
            page.goto(base + '/standalone.html?view=compose', wait_until='load', timeout=30000)
            wait_lab_ready(page)
            page.wait_for_timeout(500)
            page.screenshot(path=str(OUT / f'{engine}-compose.png'))
            print('shot', f'{engine}-compose.png')

            # --- catalog sections ---
            page.goto(base + '/standalone.html?view=catalog', wait_until='load', timeout=30000)
            wait_lab_ready(page)
            for name, sel in SECTIONS:
                el = page.locator(sel).first
                el.scroll_into_view_if_needed(timeout=15000)
                page.wait_for_timeout(250)
                el.screenshot(path=str(OUT / f'{engine}-{name}.png'))
                print('shot', f'{engine}-{name}.png')

            # --- MY real full-sheet overlay (MA3.5): press the documented
            # opener in the sheet section ---
            page.evaluate("""() => {
              const sec = document.querySelector('#sheet');
              sec && sec.scrollIntoView();
            }""")
            page.wait_for_timeout(300)
            try:
                page.click('[data-ds-check="full-sheet-opener"] button, [data-ds-check="full-sheet-opener"]', timeout=5000)
            except Exception as e:
                print('full-sheet opener issue:', str(e)[:120])
            page.wait_for_timeout(900)
            page.screenshot(path=str(OUT / f'{engine}-realfullsheet.png'))
            print('shot', f'{engine}-realfullsheet.png')
            try:
                page.keyboard.press('Escape')
                page.wait_for_timeout(700)
            except Exception:
                pass

            # --- MY MA5 real form-sheet overlay open on manage-operations ---
            page.evaluate("""() => {
              const sec = document.querySelector('#manage-operations');
              sec && sec.scrollIntoView();
            }""")
            page.wait_for_timeout(300)
            try:
                page.click('#manage-operations button:has-text("عملية جديدة")', timeout=5000)
                page.wait_for_timeout(900)
                page.screenshot(path=str(OUT / f'{engine}-manage-operations-formsheet.png'))
                print('shot', f'{engine}-manage-operations-formsheet.png')
                page.keyboard.press('Escape')
                page.wait_for_timeout(700)
            except Exception as e:
                print('MA5 form sheet opener issue:', str(e)[:120])
finally:
    srv.stop()
print('DONE')
