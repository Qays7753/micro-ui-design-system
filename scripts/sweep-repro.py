#!/usr/bin/env python3
"""Replicate the gate's EXACT sweep (inventory once, press by index, toast
wait, cleanup between) and stop right before the week-strip/gallery/
day-timeline presses, dumping the overlay/scroll state at that moment."""
import os
import sys

os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
sys.path.insert(0, '/home/z/my-project/mb5b/tools/ds-gates')
from common import browser_session, DEFAULT_CONTEXT, LocalServer  # noqa: E402

SEL = 'button, [role="button"], a, input'
PRESS_FALLBACK_JS = """
(el) => {
  const opts = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'touch' };
  el.dispatchEvent(new PointerEvent('pointerdown', opts));
  el.dispatchEvent(new PointerEvent('pointerup', opts));
  el.dispatchEvent(new MouseEvent('click', opts));
}
"""
CLEANUP_JS = """
async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const vis = (el) => el.getClientRects().length > 0;
  const press = (el) => {
    const opts = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'touch' };
    el.dispatchEvent(new PointerEvent('pointerdown', opts));
    el.dispatchEvent(new PointerEvent('pointerup', opts));
    el.dispatchEvent(new MouseEvent('click', opts));
  };
  const pageSheets = () => Array.from(
    document.querySelectorAll('.mds-sheet, [class*="mds-confirm"]')
  ).filter(el => el.closest('.lab-sheet-stage') === null && vis(el));
  let rounds = 0;
  while (pageSheets().length && rounds < 5) {
    for (const sheet of pageSheets()) {
      const closer = sheet.querySelector('[class*="sheet-head"] .mds-icon-button, [class*="sheet"] > [class*="icon-button"]')
        || sheet.querySelector('.mds-icon-button')
        || Array.from(sheet.querySelectorAll('button'))
          .find(b => (b.textContent || '').trim() === 'رجوع');
      if (closer) press(closer);
    }
    await sleep(260);
    rounds++;
    if (pageSheets().length) {
      const scrim = Array.from(document.querySelectorAll('[class*="scrim"]'))
        .find(el => vis(el));
      if (scrim) press(scrim);
      await sleep(260);
    }
  }
  return pageSheets().length;
}
"""
TOAST_VISIBLE_JS = """
() => !!Array.from(document.querySelectorAll('.mds-toast'))
    .filter(el => el.closest('.lab-toast-stage') === null)
    .filter(el => el.getClientRects().length > 0).length
"""

srv = LocalServer('/home/z/my-project/mb5b/previews/ds-lab')
base = srv.start()
with browser_session('chromium') as session:
    ctx = dict(DEFAULT_CONTEXT)
    ctx['viewport'] = {'width': 360, 'height': 900}
    pg = session.page(**ctx)
    pg.goto(base + '/standalone.html?view=catalog', wait_until='load')
    pg.wait_for_timeout(1500)
    inventory = pg.evaluate("""
    (sel) => Array.from(document.querySelectorAll(sel)).map((el, i) => {
      const style = getComputedStyle(el);
      const href = el.getAttribute && el.getAttribute('href');
      const navLink = el.tagName === 'A' && href && /^[a-z][a-z0-9+.-]*:/i.test(href);
      const exempt = el.closest('[data-ds-exempt="view-toggle"]') !== null || navLink;
      const alreadyActive = el.getAttribute('aria-selected') === 'true'
        || el.getAttribute('aria-checked') === 'true'
        || el.getAttribute('aria-busy') === 'true'
        || (el.getAttribute('aria-current') !== null && el.getAttribute('aria-current') !== 'false')
        || (typeof el.className === 'string'
            && (el.className.includes('lab-key--on')
                || el.className.includes('--selected')
                || el.className.includes('--active')));
      const inStrip = el.closest('.lab-compose-top') !== null
        || (typeof el.className === 'string' && el.className.includes('lab-key'));
      const desc = el.tagName.toLowerCase()
        + (typeof el.className === 'string' && el.className
            ? '.' + el.className.split(/\\s+/).slice(0, 2).join('.') : '')
        + ' «' + (el.textContent || el.getAttribute('aria-label') || el.getAttribute('placeholder') || '')
            .trim().slice(0, 24) + '»';
      return { i, desc, disabled: el.disabled === true || el.getAttribute('aria-disabled') === 'true',
               exempt, alreadyActive, inStrip,
               offstage: style.display === 'none' || el.getClientRects().length === 0 };
    })""", SEL)
    handles = pg.query_selector_all(SEL)
    ordered = [e for e in inventory if not e.get('inStrip')] + [e for e in inventory if e.get('inStrip')]
    print('inventory:', len(inventory), 'handles:', len(handles))
    # the targets to watch
    watch = ('week-strip-day', 'gallery-nav', 'day-timeline-moment', 'quick-actions', 'choice-cell')
    for entry in ordered:
        if entry['disabled'] or entry['exempt'] or entry['offstage'] or entry.get('alreadyActive'):
            continue
        idx = entry['i']
        if idx >= len(handles):
            continue
        handle = handles[idx]
        try:
            if not handle.is_visible():
                continue
        except Exception:
            continue
        # wait toast
        waited = 0
        while waited < 4200 and pg.evaluate(TOAST_VISIBLE_JS):
            pg.wait_for_timeout(150)
            waited += 150
        is_target = any(w in entry['desc'] for w in watch)
        if is_target:
            state = pg.evaluate("""
            () => {
              const sheets = Array.from(document.querySelectorAll('.mds-sheet, [class*="mds-confirm"]'))
                .filter(el => el.closest('.lab-sheet-stage') === null && el.getClientRects().length > 0).length;
              const toasts = Array.from(document.querySelectorAll('.mds-toast'))
                .filter(el => el.closest('.lab-toast-stage') === null && el.getClientRects().length > 0).length;
              const el0 = document.querySelector('.mds-week-strip-day');
              const r = el0 ? el0.getBoundingClientRect() : null;
              const hit = r ? document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) : null;
              return { sheets, toasts, scrollY: Math.round(window.scrollY),
                       dayHit: hit ? (hit.className || '').toString().slice(0, 40) : 'null' };
            }""")
            print('TARGET', entry['desc'][:50], '| overlay state:', state)
        try:
            handle.click(timeout=1200)
        except Exception:
            try:
                handle.evaluate(PRESS_FALLBACK_JS)
            except Exception:
                pass
        pg.wait_for_timeout(280)
        rem = pg.evaluate(CLEANUP_JS)
        pg.wait_for_timeout(120)
    print('sweep done')
    pg.close()
srv.stop()
