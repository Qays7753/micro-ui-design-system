#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-s5b-probejs.py — run the part-13 tool's own PROBE_JS (from the
debug copy with the DEBUG-HTML dump appended) on the sim orders screen,
then print the RAW marksInRows so the «mds-object-row يحمل 4» violation
shows exactly which element/row it is. Mirrors the tool's sim walk:
role entry (tap), tab press, scope `.sim-screen-layer:not(--leaving) main,
[data-sim-screen]`."""
import os
import sys
import tempfile
import time as _t
from pathlib import Path

sys.path.insert(0, '/home/z/my-project/tools/ds-gates')
from common import browser_session, LocalServer  # noqa: E402

# The debug copy's PROBE_JS (with my DEBUG-HTML append) — read at runtime
# so it always matches the debug tool.
import re
src = open('/home/z/my-project/ds/tools/dsc-debug.py', encoding='utf-8').read()
PROBE_JS = re.search(r'PROBE_JS = r"""(.*?)"""', src, re.S).group(1)

OPERATIONAL_ROWS = [
    "mds-movement-row", "mds-transfer-row", "mds-balance-row", "mds-ledger-row",
    "mds-order-row", "mds-line-item-row", "mds-object-row", "mds-review-card-row",
]
OPERATIONAL_CARDS = ["mds-debt-card", "mds-fund-card", "mds-order-card"]

# minimal probe_args mirror (probe_args builds a bigger dict; PROBE_JS reads
# a few keys — supply all defaults from the tool's probe_args).
import json as _json
tokens = _json.load(open('/home/z/my-project/docs/design-system/tokens.json', encoding='utf-8'))
_hex = lambda node, path: str(node[path[0]][path[1]])
pargs = {
    "scopeSelector": ".sim-screen-layer:not(.sim-screen-layer--leaving) main, [data-sim-screen]",
    "tokens": {
        "signal": _hex(tokens, ["color", "brand-signal"]),
        "signalText": _hex(tokens, ["color", "brand-signal-text"]),
        "signalTint": _hex(tokens, ["color", "brand-signal-tint"]),
        "surfaceToSurface": tokens["layout"]["surface-to-surface"],
        "sectionToSection": tokens["layout"]["section-to-section"],
        "emptyMark": tokens["size"]["empty-mark"],
        "screenMargin": tokens["layout"]["screen-margin-phone"],
        "contentMax": tokens["breakpoint"]["content-max"],
        "scrollPeekMin": tokens["layout"]["scroll-peek-min"],
        "touchMin": tokens["size"]["touch-min"],
    },
    "operationalRows": ["." + c for c in OPERATIONAL_ROWS],
    "rowClasses": ["." + c for c in OPERATIONAL_ROWS],
    "cardRoots": ["." + c for c in OPERATIONAL_CARDS],
    "rowTitleClasses": [".mds-object-row-title", ".mds-movement-row", ".mds-order-row"],
    "componentRoots": ["mds-action-bar", "mds-activity-log", "mds-agenda-list", "mds-amount-field", "mds-amount-keypad", "mds-amount-visibility-toggle", "mds-ask-about-this", "mds-ask-answer", "mds-ask-button", "mds-ask-computed-result", "mds-ask-context-chip", "mds-ask-limit", "mds-ask-nav-result", "mds-ask-panel", "mds-ask-thinking", "mds-ask-user-message", "mds-balance-row", "mds-button", "mds-chart-bars", "mds-chart-card", "mds-chart-compare", "mds-chart-line", "mds-chart-ranked", "mds-chart-stacked", "mds-checkbox", "mds-choice-grid", "mds-confirm-sheet", "mds-contact-bar", "mds-context-bar", "mds-data-table", "mds-date-line", "mds-date-picker", "mds-date-quick-chips", "mds-day-timeline", "mds-debt-card", "mds-debt-summary", "mds-decision-card", "mds-delivery-request-card", "mds-disclosure", "mds-driver-approval-card", "mds-driver-approval-status", "mds-driver-card", "mds-driver-job-card", "mds-duration-picker", "mds-empty-state", "mds-entity-mark", "mds-error-state", "mds-evidence-slot", "mds-filter-chips", "mds-fund-card", "mds-fund-picker", "mds-gallery", "mds-google-sign-in-slot", "mds-guest-shell", "mds-hero-surface", "mds-icon-button", "mds-inline-banner", "mds-insight-card", "mds-issue-proposal-card", "mds-job-track", "mds-key-value-list", "mds-ledger-row", "mds-line-item-row", "mds-linked-objects", "mds-listing-card", "mds-listing-editor", "mds-listing-status-badge", "mds-location-slot", "mds-locked-details", "mds-metric", "mds-metric-small", "mds-money", "mds-month-grid", "mds-movement-row", "mds-movement-type-control", "mds-name-field", "mds-next-action-card", "mds-notification-center", "mds-notifications-button", "mds-object-card", "mds-object-row", "mds-object-sheet", "mds-order-card", "mds-order-row", "mds-page-header", "mds-party-picker", "mds-payment-progress", "mds-period-switcher", "mds-permission-notice", "mds-photo-uploader", "mds-price-tier-builder", "mds-price-tier-table", "mds-project-switcher", "mds-quantity-stepper", "mds-quick-actions", "mds-quote-card", "mds-radio", "mds-rating-stars", "mds-report-item", "mds-report-sheet", "mds-review-card", "mds-review-queue-item", "mds-route-line", "mds-save-state", "mds-search-field", "mds-section", "mds-segmented-control", "mds-sheet", "mds-side-panel", "mds-skeleton", "mds-slide-to-confirm", "mds-slot-picker", "mds-statement", "mds-status-badge", "mds-status-track", "mds-supplier-header", "mds-surface", "mds-tab-bar", "mds-text-area", "mds-text-field", "mds-tile", "mds-time-picker", "mds-toast", "mds-toggle", "mds-transfer-row", "mds-voice-input", "mds-week-strip", "mds-well"],
    "sim": True,
    "guest": False,
    "noInviteRole": None,
    "expectedTabs": [],
    "subScreen": False,
    "tablet": False,
    "maxSegments": tokens.get("quality", {}).get("max-segments", 4),
}


def main():
    serve_root = Path(tempfile.mkdtemp(prefix='ds-sim-serve-'))
    link = serve_root / 'micro-ui-design-system'
    os.symlink(Path('/home/z/my-project/ds/sim/dist').resolve(), link)
    server = LocalServer(serve_root)
    url = server.start() + '/micro-ui-design-system/'
    try:
        with browser_session('chromium') as s:
            page = s._browser.new_context(viewport={"width": 360, "height": 780},
                                           device_scale_factor=3, has_touch=True,
                                           is_mobile=True).new_page()
            page.goto(url, wait_until='load', timeout=30000)
            page.evaluate('() => window.localStorage.clear()')
            page.reload(wait_until='load')
            page.wait_for_selector('[data-sim-role-screen]', timeout=15000)
            page.wait_for_timeout(600)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
            page.wait_for_selector('[data-sim-screen]', timeout=10000)
            t0 = _t.time()
            while _t.time() - t0 < 12:
                if not page.evaluate("() => Boolean(document.querySelector('[data-sim-splash]'))"):
                    break
                page.wait_for_timeout(200)
            page.wait_for_timeout(3500)
            if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
                page.evaluate("""() => { const s = document.querySelector('.mds-sheet');
                  const b = s && (s.querySelector('.mds-sheet-close button') || s.querySelector('button[aria-label]'));
                  if (b) b.click(); }""")
            page.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap()
            page.wait_for_timeout(800)
            # open the NEW ORDER form (the actions row's primary) and let
            # the PartyPicker sheet mount — the suspected mark carrier
            page.locator('button:has-text("أضف طلباً لليوم")').first.tap()
            page.wait_for_timeout(1200)
            # open the customer picker (PartyPicker trigger button)
            page.evaluate("""() => {
              const b = [...document.querySelectorAll('button')].find(x => /العميل/.test(x.getAttribute('aria-label') || x.textContent || ''));
              if (b) b.click();
            }""")
            page.wait_for_timeout(1200)
            print('SCREEN:', page.evaluate("() => document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')"))
            print('SHEET OPEN:', page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"))
            data = page.evaluate(PROBE_JS, pargs)
            print('signalUnits (%s):' % len(data.get('signalUnits', [])))
            for u in data.get('signalUnits', []):
                print('  UNIT:', u[:120])
            print('signalPerComponent:', data.get('signalPerComponent', []))
    finally:
        server.stop()


if __name__ == '__main__':
    main()
