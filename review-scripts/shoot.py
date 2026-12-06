#!/usr/bin/env python3
"""Visual-review shooting: element screenshots of every scoped lab section.
Usage: shoot.py <engine> <width> <height> <scale100|200> <tag>
Shots land in /home/z/my-project/review-shots/<tag>/<id>.png (dsf=2)."""
import os
import pathlib
import sys

# tools/README.md: Playwright's host check cannot see libs inside the browser
# package (the ldconfig false positive) — skip it; the real launch is the judge.
os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
os.environ.setdefault('EGL_PLATFORM', 'surfaceless')
os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE', '1')
os.environ.setdefault('LIBGL_ALWAYS_INDIRECT', '0')
os.environ.setdefault('GALLIUM_DRIVER', 'llvmpipe')
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/home/z/my-project/micro-ui-review')
LAB = ROOT / 'previews/ds-lab/standalone.html'
SHOTS = pathlib.Path('/home/z/my-project/review-shots')

SECTIONS = [
    # MB1-MB4 manage
    'order-row', 'ledger-row', 'balance-row', 'insight-card', 'statement',
    'manage-options', 'manage-compose',
    # B7 charts
    'chart-bars', 'chart-ranked', 'chart-line', 'chart-stacked',
    'chart-compare', 'charts-compose',
    # B6 ask
    'ask-context-chip', 'ask-user-message', 'ask-answer', 'ask-computed-result',
    'ask-nav-result', 'ask-limit', 'ask-thinking', 'ask-about-this',
    'ask-panel', 'ask-compose',
    # B6 finance
    'movement-row', 'transfer-row', 'fund-card', 'debt-card', 'debt-summary',
    'payment-progress', 'finance-compose',
    # B6 delivery
    'delivery-request-card', 'quote-card', 'status-track', 'job-track',
    'issue-proposal-card', 'contact-bar', 'evidence-slot', 'location-slot',
    'driver-job-card', 'driver-approval-status', 'delivery-compose',
    # B6 market
    'listing-card', 'gallery', 'price-tier-table', 'supplier-header',
    'report-sheet', 'listing-editor', 'listing-status-badge', 'market-compose',
    # B6 orders
    'order-card', 'week-strip', 'day-timeline', 'agenda-list', 'slot-picker',
    'orders-compose',
    # B6 review
    'review-queue-item', 'decision-card', 'driver-approval-card', 'report-item',
    'review-compose',
]


def main() -> None:
    engine = sys.argv[1]
    width, height = int(sys.argv[2]), int(sys.argv[3])
    scale = sys.argv[4]
    tag = sys.argv[5]
    out = SHOTS / tag
    out.mkdir(parents=True, exist_ok=True)
    done = {p.stem for p in out.glob('*.png')}
    todo = [s for s in SECTIONS if s not in done]
    url = LAB.as_uri() + '?view=catalog&tools=1'
    with sync_playwright() as p:
        browser = getattr(p, engine).launch()
        ctx = dict(viewport={'width': width, 'height': height},
                   device_scale_factor=2, reduced_motion='reduce')
        if engine == 'webkit':
            ctx.update(has_touch=True, is_mobile=True)   # iPhone 13
        else:
            ctx.update(has_touch=True, is_mobile=False)  # Pixel-ish
        page = browser.new_context(**ctx).new_page()
        for sec in todo:
            page.goto(url, wait_until='load', timeout=30000)
            page.wait_for_timeout(350)
            if scale != '100':
                page.evaluate(
                    "document.documentElement.style.fontSize = arguments.length && '200%' || '200%'" if False
                    else "document.documentElement.style.fontSize = '200%'" if scale == '200'
                    else "document.documentElement.style.fontSize = '100%'")
                page.wait_for_timeout(150)
            el = page.locator(f'#{sec}')
            try:
                el.scroll_into_view_if_needed(timeout=4000)
                page.wait_for_timeout(200)
                el.screenshot(path=str(out / f'{sec}.png'), timeout=8000)
                print('shot', sec)
            except Exception as exc:
                print('FAIL', sec, repr(exc)[:120])
        browser.close()


if __name__ == '__main__':
    main()
