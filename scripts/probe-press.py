"""probe-press.py — a focused lens: does a button in MY sections change
style under a real press when the page is FRESH? And what covers the
viewport right after the gallery's «الصور» press (the stuck-overlay
hypothesis)?

Usage: uv run python /home/z/my-project/scripts/probe-press.py
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path('/home/z/my-project/micro-ui-design-system/tools/ds-gates')))
from common import browser_session  # noqa: E402

SRC = pathlib.Path('/home/z/my-project/micro-ui-design-system/previews/ds-lab/standalone.html')

PROBE = r"""
(args) => {
  const sec = document.getElementById(args.sec);
  if (!sec) return { error: 'no section' };
  const el = sec.querySelector('button' + (args.text ? '' : ''));
  const buttons = Array.from(sec.querySelectorAll('button'));
  const target = buttons[args.idx] || buttons[0];
  if (!target) return { error: 'no button' };
  target.scrollIntoView({ block: 'center' });
  const r = target.getBoundingClientRect();
  const before = getComputedStyle(target).backgroundColor + '|' + getComputedStyle(target).transform;
  // what sits at the press point?
  const at = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
  return {
    label: target.textContent.trim().slice(0, 24),
    before,
    rect: { x: r.x, y: r.y, w: r.width, h: r.height },
    hit: at ? at.tagName + '.' + String(at.className).slice(0, 60) : 'NOTHING',
    hitIsTarget: at === target,
  };
}
"""

PRESS = r"""
(args) => {
  const sec = document.getElementById(args.sec);
  const buttons = Array.from(sec.querySelectorAll('button'));
  const target = buttons[args.idx] || buttons[0];
  target.scrollIntoView({ block: 'center' });
  const before = getComputedStyle(target).backgroundColor + '|' + getComputedStyle(target).transform;
  return { before };
}
"""

with browser_session('chromium') as s:
    page = s.page()
    page.set_viewport_size({'width': 360, 'height': 780})
    page.goto(SRC.as_uri() + '?view=catalog')
    page.wait_for_timeout(1500)
    page.evaluate("""async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 400) {
        scrollTo(0, y); await new Promise(r => setTimeout(r, 50));
      }
      scrollTo(0, 0);
    }""")

    # 1) a FRESH page: press a review row and a finance row (control)
    for sec in ['review-queue-item', 'fund-card', 'report-item', 'ask-user-message']:
        info = page.evaluate(PROBE, {'sec': sec, 'idx': 0, 'text': ''})
        print(sec, '->', info)

    # 2) the gallery trigger press, then what covers the viewport?
    g = page.evaluate("""() => {
      const sec = document.getElementById('gallery');
      const btn = Array.from(sec.querySelectorAll('button')).find(b => b.textContent.trim().includes('الصور'));
      if (!btn) return { error: 'no trigger' };
      btn.scrollIntoView({ block: 'center' });
      const r = btn.getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2, label: btn.textContent.trim().slice(0, 20) };
    }""")
    print('gallery trigger:', g)
    if 'x' in g:
        page.mouse.move(g['x'], g['y'])
        page.mouse.down()
        page.wait_for_timeout(120)
        page.mouse.up()
        page.wait_for_timeout(700)
        cover = page.evaluate("""() => {
          const els = [];
          for (const [x, y] of [[180, 200], [180, 600], [180, 400]]) {
            const el = document.elementFromPoint(x, y);
            els.push(el ? el.tagName + '.' + String(el.className).slice(0, 50) : 'NOTHING');
          }
          const overlays = Array.from(document.querySelectorAll('.mds-sheet, [role="dialog"]'))
            .filter(el => !el.closest('.lab-sheet-stage'))
            .map(el => String(el.className).slice(0, 60));
          return { samples: els, openOverlays: overlays };
        }""")
        print('after gallery press, cover:', cover)
        # 3) NOW press a review row — does the press still land?
        info = page.evaluate(PROBE, {'sec': 'review-queue-item', 'idx': 0, 'text': ''})
        print('review row AFTER the gallery press ->', info)
