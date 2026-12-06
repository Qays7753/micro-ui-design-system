#!/usr/bin/env python3
"""The WebKit wave: all 60 lab sections on WebKit (iPhone 13: 390×844, touch,
mobile) through the gates' shared browser_session (the documented launch path —
plain launch first, the EGL fallback retry). Shots + the same measurements as
the chromium waves."""
import json
import pathlib
import sys
sys.path.insert(0, '/home/z/my-project/micro-ui-fix/tools/ds-gates')
from common import browser_session  # noqa: E402

LAB = pathlib.Path('/home/z/my-project/micro-ui-fix/previews/ds-lab/standalone.html').as_uri() + '?view=catalog&tools=1'
OUT = pathlib.Path('/home/z/my-project/fix-shots/wk-wave')
OUT.mkdir(parents=True, exist_ok=True)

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
  const out = { sec: [Math.round(sr.left), Math.round(sr.width)], overflow: 0, worst: null };
  const cls = (el) => (typeof el.className === 'string' ? el.className.split(/\\s+/).filter(c => c.startsWith('mds-')).slice(0, 2).join('.') : '');
  for (const el of s.querySelectorAll('*')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.right > sr.right + 2 || r.left < sr.left - 2) {
      out.overflow += 1;
      if (!out.worst || r.left < out.worst[0]) out.worst = [Math.round(r.left), el.tagName.toLowerCase() + '.' + cls(el)];
    }
  }
  return out;
}
"""

with browser_session('webkit') as session:
    page = session.page(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                        has_touch=True, is_mobile=True)
    page.goto(LAB, wait_until='load', timeout=30000)
    page.wait_for_timeout(500)
    print('doc scrollWidth (webkit 390):', page.evaluate('document.documentElement.scrollWidth'))
    measures = {}
    for sec in SECTIONS:
        box = page.evaluate(f"""() => {{
          const s = document.querySelector('#{sec}');
          const r = s.getBoundingClientRect();
          return {{ y: r.y + window.scrollY, h: r.height }};
        }}""")
        page.evaluate(f"document.querySelector('#{sec}').scrollIntoView()")
        page.wait_for_timeout(160)
        clip = {'x': 0, 'y': max(0, box['y']), 'width': page.evaluate('Math.max(document.documentElement.scrollWidth, document.documentElement.clientWidth)'),
                'height': min(box['h'] + 24, 3600)}
        try:
            page.screenshot(path=str(OUT / f'{sec}.png'), full_page=True, clip=clip, timeout=15000)
            measures[sec] = page.evaluate(MEASURE_JS, sec)
            print('shot', sec)
        except Exception as exc:
            print('FAIL', sec, repr(exc)[:100])
    pathlib.Path('/home/z/my-project/fix-shots/wk-measures.json').write_text(
        json.dumps(measures, ensure_ascii=False, indent=1))
    bad = {k: v for k, v in measures.items() if v and (v['overflow'] or v['sec'][0] < 0)}
    print('webkit sections with overflow:', json.dumps({k: v['overflow'] for k, v in bad.items()}))
