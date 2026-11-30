"""shots-4-31.py — LockedDetails designer-eye shots (unit 4.31)."""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

prefix = sys.argv[1] if len(sys.argv) > 1 else '4-31'
SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'
REPORTS = pathlib.Path(__file__).resolve().parents[1] / 'reports' / 'ds-addendum-1.7'

PROBE = """
() => {
  const sec = document.querySelector('#locked-details');
  const rect = (el) => { const b = el.getBoundingClientRect();
    return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; };
  const sm = sec.querySelector('.mds-locked--sm');
  const out = { docScrollW: document.documentElement.scrollWidth };
  out.compact = sm ? { root: rect(sm), price: rect(sm.querySelector('.mds-locked-shape--price')),
    icon: rect(sm.querySelector('svg.mds-locked-icon')) } : null;
  return out;
}
"""

SHEET_PROBE = """
() => {
  const sheet = document.querySelector('.mds-sheet .mds-locked--md');
  if (!sheet) return { open: false };
  const rect = (el) => { const b = el.getBoundingClientRect();
    return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; };
  const cs = (el) => getComputedStyle(el);
  return {
    open: true,
    icon: rect(sheet.querySelector('svg.mds-locked-icon')),
    iconSize: sheet.querySelector('svg.mds-locked-icon')?.getAttribute('width'),
    sentence: rect(sheet.querySelector('.mds-locked-sentence')),
    slot: rect(sheet.querySelector('.mds-google-slot')),
    skeleton: rect(sheet.querySelector('.mds-google-slot-skeleton')),
    shapes: Array.from(sheet.querySelectorAll('.mds-locked-shape')).map(rect),
    shapeAnim: cs(sheet.querySelector('.mds-locked-shape')).animationName,
    gapAfterSentence: Math.round(sheet.querySelector('.mds-locked-slot').getBoundingClientRect().top -
      sheet.querySelector('.mds-locked-sentence').getBoundingClientRect().bottom),
  };
}
"""

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        section = page.locator('#locked-details')
        section.scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        section.screenshot(path=str(REPORTS / f'{prefix}-section-{engine}.png'))
        print(f'===== {engine} compact =====')
        print(json.dumps(page.evaluate(PROBE), ensure_ascii=False, indent=1))
        # Open the details sheet (the full form).
        page.locator('#locked-details .mds-object-row').first.click()
        page.wait_for_timeout(500)
        print(f'===== {engine} full =====')
        print(json.dumps(page.evaluate(SHEET_PROBE), ensure_ascii=False, indent=1))
        page.locator('.mds-sheet[aria-label="تفاصيل العرض"] .mds-sheet-panel').screenshot(path=str(REPORTS / f'{prefix}-sheet-{engine}.png'))
        page.keyboard.press('Escape')
        page.wait_for_timeout(450)
        print(f'{engine}: done')
