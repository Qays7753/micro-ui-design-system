"""shots-4-29.py — ObjectSheet designer-eye shots (unit 4.29).

Opens the sheet from the row (the connected morph), waits out the
animation, measures the header geometry (the mark 64, the two-line
title, the meta row below the close/actions corner), then shoots the
panel and the state forms.
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

prefix = sys.argv[1] if len(sys.argv) > 1 else '4-29'
SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
REPORTS = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'

PROBE = """
() => {
  const panel = document.querySelector('.mds-object-sheet .mds-sheet-panel');
  if (!panel) return { open: false };
  const r = panel.getBoundingClientRect();
  const out = { open: true, panel: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) } };
  const rect = (el) => { const b = el.getBoundingClientRect();
    return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height), end: Math.round(b.right), bottom: Math.round(b.bottom) }; };
  const mark = panel.querySelector('.mds-object-header-mark .mds-entity-mark');
  const title = panel.querySelector('.mds-object-header-title');
  const meta = panel.querySelector('.mds-object-header-meta');
  const value = meta?.querySelector('.mds-money');
  const badge = meta?.querySelector('.mds-status-badge');
  const close = panel.querySelector('.mds-sheet-close');
  const actions = panel.querySelector('.mds-sheet-actions');
  const bar = panel.querySelector('.mds-action-bar');
  out.mark = mark ? rect(mark) : null;
  out.title = title ? rect(title) : null;
  out.value = value ? rect(value) : null;
  out.badge = badge ? rect(badge) : null;
  out.close = close ? rect(close) : null;
  out.actions = actions ? rect(actions) : null;
  out.actionBar = bar ? rect(bar) : null;
  // Overlap checks: title vs close/actions; badge vs close.
  const overlap = (a, b) => !!a && !!b && a.x < b.end && b.x < a.end && a.y < b.bottom && b.y < a.bottom;
  out.overlaps = {
    titleClose: overlap(out.title, out.close),
    titleActions: overlap(out.title, out.actions),
    badgeClose: overlap(out.badge, out.close),
    markClose: overlap(out.mark, out.close),
  };
  out.docScrollW = document.documentElement.scrollWidth;
  out.bodyScroll = (() => { const b = panel.querySelector('.mds-sheet-body'); return b ? { sw: b.scrollWidth, cw: b.clientWidth, sh: b.scrollHeight, ch: b.clientHeight } : null; })();
  return out;
}
"""

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        section = page.locator('#object-sheet')
        section.scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        section.screenshot(path=str(REPORTS / f'{prefix}-section-{engine}.png'))
        # Open the full anatomy from the row (the connected morph rides
        # the row's own EntityMark).
        page.locator('#object-sheet .mds-object-row').first.click()
        page.wait_for_timeout(550)
        probe = page.evaluate(PROBE)
        print(f'===== {engine} idle =====')
        print(json.dumps(probe, ensure_ascii=False, indent=1))
        page.locator('.mds-object-sheet .mds-sheet-panel').screenshot(path=str(REPORTS / f'{prefix}-sheet-{engine}.png'))
        # Close, then open the locked form (the header stays).
        page.keyboard.press('Escape')
        page.wait_for_timeout(450)
        page.get_by_role('button', name='مقفل').click()
        page.wait_for_timeout(450)
        page.locator('.mds-object-sheet .mds-sheet-panel').screenshot(path=str(REPORTS / f'{prefix}-locked-{engine}.png'))
        page.keyboard.press('Escape')
        page.wait_for_timeout(450)
        # The error form.
        page.get_by_role('button', name='خطأ').click()
        page.wait_for_timeout(450)
        page.locator('.mds-object-sheet .mds-sheet-panel').screenshot(path=str(REPORTS / f'{prefix}-error-{engine}.png'))
        page.keyboard.press('Escape')
        page.wait_for_timeout(450)
        print(f'{engine}: done')
