"""probe-4-32.py — numeric verification of the NotificationCenter gardens.

Opens the real sheet from the bell and measures (both engines):
- the fixed 92% frame (ت6) with the canvas anatomy
- the pinned group titles, their counts, the stuck border on scroll
- the rows: mark 44, the dot 8 (+2 ring) in the end column alone
  top-aligned with the title, the time in the caption line, height 72
- the read row: no dot, the body-WEIGHT title
- the press: the dot extinguishes, the count stays true, the object
  opens as sheet-2, the bell's name equals the dots (ق2)
- the payment line's Money node under hidden amounts (§1.23-6)
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
OUT = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'

JS = """
(stage) => {
  const panel = document.querySelector('.mds-notification-center .mds-sheet-panel');
  const body = document.querySelector('.mds-notification-center .mds-sheet-body');
  const vh = window.innerHeight;
  const out = { stage };
  if (panel) {
    const r = panel.getBoundingClientRect();
    out.panel = { h: Math.round(r.height), pct: Math.round((r.height / vh) * 100),
                  bg: getComputedStyle(panel).backgroundColor };
  }
  if (body) out.bodyScroll = body.scrollTop;
  const heads = Array.from(document.querySelectorAll('.mds-notification-center .mds-notification-head')).map((h) => {
    const r = h.getBoundingClientRect();
    return { title: h.querySelector('.mds-notification-head-title')?.textContent,
             count: h.querySelector('.mds-notification-head-count')?.textContent,
             y: Math.round(r.y), h: Math.round(r.height),
             bg: getComputedStyle(h).backgroundColor,
             border: getComputedStyle(h).borderBottomWidth + ' ' + getComputedStyle(h).borderBottomColor,
             stuck: h.className.includes('--stuck') };
  });
  out.heads = heads;
  const rows = Array.from(document.querySelectorAll('.mds-notification-center .mds-notification-row')).map((row) => {
    const r = row.getBoundingClientRect();
    const mark = row.querySelector('.mds-entity-mark')?.getBoundingClientRect();
    const dot = row.querySelector('.mds-notification-dot')?.getBoundingClientRect();
    const dotStyle = row.querySelector('.mds-notification-dot') ? getComputedStyle(row.querySelector('.mds-notification-dot')) : null;
    const cap = row.querySelector('.mds-object-row-caption')?.getBoundingClientRect();
    const title = row.querySelector('.mds-object-row-title');
    const val = row.querySelector('.mds-object-row-value')?.getBoundingClientRect();
    return { label: title?.textContent, h: Math.round(r.height),
             mark: mark ? Math.round(mark.width) : null,
             titleWeight: title ? getComputedStyle(title).fontWeight : null,
             titleFont: title ? getComputedStyle(title).fontFamily.split(',')[0] : null,
             dot: dot ? { w: Math.round(dot.width), h: Math.round(dot.height),
                          y: Math.round(dot.y), shadow: dotStyle ? dotStyle.boxShadow.slice(0, 40) : null,
                          opacity: dotStyle ? dotStyle.opacity : null } : null,
             valueY: val ? Math.round(val.y) : null,
             cap: cap ? { y: Math.round(cap.y), text: row.querySelector('.mds-object-row-caption')?.textContent } : null,
             timeGone: !row.querySelector('.mds-object-row-time'),
             aria: row.getAttribute('aria-label') };
  });
  out.rows = rows;
  const money = document.querySelector('.mds-notification-center .mds-money');
  out.money = money ? { text: money.textContent, hidden: money.getAttribute('data-ds-check') } : null;
  out.bell = (() => {
    const b = document.querySelector('#notifications-button [data-ds-check="notifications-button"]');
    return b ? { label: b.getAttribute('aria-label'), dots: document.querySelectorAll('.mds-notification-dot:not(.mds-notification-dot--out)').length } : null;
  })();
  out.level2 = !!document.querySelector('[data-ds-sheet-level="2"]');
  out.docOverflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  return out;
}
"""

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        # Hide amounts so the Money node proves §1.23-6.
        toggle = page.locator('[data-ds-check="amount-visibility-toggle"]').first
        toggle.click()
        page.wait_for_timeout(250)
        # Open the real center from the bell garden.
        page.locator('#notifications-button [data-ds-check="notifications-button"]').first.click()
        page.wait_for_timeout(450)
        # The designer-eye shot FIRST (fresh open, no stacking yet).
        page.locator('.mds-notification-center').screenshot(path=str(OUT / f'4-32-center-{engine}.png'))
        rest = page.evaluate(JS, 'rest')
        # Scroll inside the sheet to pin the group titles.
        page.evaluate("() => { const b = document.querySelector('.mds-notification-center .mds-sheet-body'); b.scrollTop = 60; }")
        page.wait_for_timeout(250)
        scrolled = page.evaluate(JS, 'scrolled60')
        # Press the first notification row: it opens sheet-2 and reads it.
        page.locator('.mds-notification-center .mds-notification-row').first.click()
        page.wait_for_timeout(600)
        pressed = page.evaluate(JS, 'pressed')
        object_sheet = page.evaluate("""() => {
          const os = document.querySelector('.mds-object-sheet .mds-sheet-title');
          return os ? os.textContent : null;
        }""")
        print(f'=== {engine} ===')
        print(json.dumps({'rest': {k: rest[k] for k in ('panel', 'heads', 'rows', 'money', 'bell', 'docOverflow')},
                          'scrolled': {k: scrolled[k] for k in ('bodyScroll', 'heads')},
                          'pressed': {k: pressed[k] for k in ('rows', 'bell', 'level2')},
                          'objectSheet': object_sheet}, ensure_ascii=False, indent=1)[:3800])
