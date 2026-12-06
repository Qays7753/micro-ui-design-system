#!/usr/bin/env python3
"""Visual-review shooting v2: full_page clipped to the document's scroll
width (overflow included), plus automated per-section measurements:
overflow elements (beyond the section box), sub-48 touch targets, and
horizontally-clipped text leaves.
Usage: shoot2.py <engine> <width> <height> <scale100|200> <tag>"""
import json
import os
import pathlib
import sys

os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
os.environ.setdefault('EGL_PLATFORM', 'surfaceless')
os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE', '1')
os.environ.setdefault('GALLIUM_DRIVER', 'llvmpipe')
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/home/z/my-project/micro-ui-review')
LAB = ROOT / 'previews/ds-lab/standalone.html'
SHOTS = pathlib.Path('/home/z/my-project/review-shots')

SECTIONS = [
    'order-row', 'ledger-row', 'balance-row', 'insight-card', 'statement',
    'manage-options', 'manage-compose', 'chart-bars', 'chart-ranked',
    'chart-line', 'chart-stacked', 'chart-compare', 'charts-compose',
    'ask-context-chip', 'ask-user-message', 'ask-answer', 'ask-computed-result',
    'ask-nav-result', 'ask-limit', 'ask-thinking', 'ask-about-this',
    'ask-panel', 'ask-compose', 'movement-row', 'transfer-row', 'fund-card',
    'debt-card', 'debt-summary', 'payment-progress', 'finance-compose',
    'delivery-request-card', 'quote-card', 'status-track', 'job-track',
    'issue-proposal-card', 'contact-bar', 'evidence-slot', 'location-slot',
    'driver-job-card', 'driver-approval-status', 'delivery-compose',
    'listing-card', 'gallery', 'price-tier-table', 'supplier-header',
    'report-sheet', 'listing-editor', 'listing-status-badge', 'market-compose',
    'order-card', 'week-strip', 'day-timeline', 'agenda-list', 'slot-picker',
    'orders-compose', 'review-queue-item', 'decision-card',
    'driver-approval-card', 'report-item', 'review-compose',
]

MEASURE_JS = """
(secId) => {
  const s = document.querySelector('#' + secId);
  if (!s) return null;
  const sr = s.getBoundingClientRect();
  const out = { sec: [sr.x, sr.y, sr.width, sr.height], overflow: [], touch: [], clippedText: [] };
  const cls = (el) => (typeof el.className === 'string' ? el.className.split(/\\s+/).filter(c => c.startsWith('mds-')).slice(0, 2).join('.') : '');
  for (const el of s.querySelectorAll('*')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    // overflow beyond the section's box (2px tolerance)
    if (r.right > sr.right + 2 || r.left < sr.left - 2) {
      out.overflow.push({ el: el.tagName.toLowerCase() + (cls(el) ? '.' + cls(el) : ''),
        text: (el.textContent || '').trim().slice(0, 18),
        rect: [Math.round(r.left), Math.round(r.right), Math.round(r.width)] });
    }
    // touch floor (interactive, 23.2)
    if (el.matches('button, a, [role=button], input, [role=radio], [role=tab]')) {
      const interactive = !el.closest('[data-ds-exempt]');
      if (interactive && (r.width < 47 || r.height < 47)) {
        out.touch.push({ el: el.tagName.toLowerCase() + (cls(el) ? '.' + cls(el) : ''),
          text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 16),
          size: [Math.round(r.width), Math.round(r.height)] });
      }
    }
    // horizontally clipped text (scrollWidth beyond clientWidth with hidden overflow)
    if (el.children.length === 0 && (el.textContent || '').trim().length > 3) {
      const st = getComputedStyle(el);
      if ((st.overflowX === 'hidden' || st.textOverflow === 'ellipsis') && el.scrollWidth > el.clientWidth + 2) {
        out.clippedText.push({ el: el.tagName.toLowerCase() + (cls(el) ? '.' + cls(el) : ''),
          text: (el.textContent || '').trim().slice(0, 24),
          by: [el.scrollWidth - el.clientWidth] });
      }
    }
  }
  out.overflow = out.overflow.slice(0, 8);
  out.touch = out.touch.slice(0, 10);
  out.clippedText = out.clippedText.slice(0, 8);
  return out;
}
"""


def main() -> None:
    engine, width, height, scale, tag = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5]
    out = SHOTS / tag
    out.mkdir(parents=True, exist_ok=True)
    measures = {}
    mpath = SHOTS / f'measure-{tag}.json'
    if mpath.exists():
        measures = json.loads(mpath.read_text())
    url = LAB.as_uri() + '?view=catalog&tools=1'
    with sync_playwright() as p:
        browser = getattr(p, engine).launch()
        ctx = dict(viewport={'width': width, 'height': height},
                   device_scale_factor=2, reduced_motion='reduce', has_touch=True,
                   is_mobile=(engine == 'webkit'))
        page = browser.new_context(**ctx).new_page()
        page.goto(url, wait_until='load', timeout=30000)
        page.wait_for_timeout(400)
        if scale != '100':
            page.evaluate("document.documentElement.style.fontSize = '200%'")
            page.wait_for_timeout(250)
        doc_w = page.evaluate('Math.max(document.documentElement.scrollWidth, document.documentElement.clientWidth)')
        print('doc scrollWidth:', doc_w)
        for sec in SECTIONS:
            if sec in measures and (out / f'{sec}.png').exists():
                continue
            box = page.evaluate(f"""() => {{
              const s = document.querySelector('#{sec}');
              const r = s.getBoundingClientRect();
              return {{ x: r.x + window.scrollX, y: r.y + window.scrollY,
                       w: r.width, h: r.height }};
            }}""")
            page.evaluate(f"document.querySelector('#{sec}').scrollIntoView()")
            page.wait_for_timeout(180)
            clip = {'x': 0, 'y': max(0, box['y']), 'width': doc_w,
                    'height': min(box['h'] + 24, 3600)}
            try:
                page.screenshot(path=str(out / f'{sec}.png'), full_page=True, clip=clip, timeout=15000)
            except Exception as exc:
                print('FAIL', sec, repr(exc)[:100])
                continue
            measures[sec] = page.evaluate(MEASURE_JS, sec)
            print('shot', sec)
        browser.close()
    mpath.write_text(json.dumps(measures, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
