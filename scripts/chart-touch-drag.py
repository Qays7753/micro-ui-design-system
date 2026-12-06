#!/usr/bin/env python3
"""Fix 7's proof: a REAL touch drag on a chart (Chromium, hasTouch) — the
page must scroll vertically while the finger is on the chart, and the
horizontal drag alone must read the value (ChartBars' tracker/labels)."""
import os
import sys

os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
sys.path.insert(0, '/home/z/my-project/mb5b/tools/ds-gates')
from common import browser_session, DEFAULT_CONTEXT, LocalServer  # noqa: E402

srv = LocalServer('/home/z/my-project/mb5b/previews/ds-lab')
base = srv.start()
with browser_session('chromium') as session:
    ctx = dict(DEFAULT_CONTEXT)
    ctx['viewport'] = {'width': 360, 'height': 780}
    ctx['has_touch'] = True
    pg = session.page(**ctx)
    pg.goto(base + '/standalone.html?view=catalog', wait_until='load')
    pg.wait_for_timeout(1200)
    # jump to the chart-bars section
    pg.evaluate("() => { const el = document.getElementById('chart-bars'); if (el) el.scrollIntoView(); }")
    pg.wait_for_timeout(400)
    chart = pg.query_selector('#chart-bars .mds-chart-bars, #chart-bars svg')
    if chart is None:
        print('chart-bars root not found')
        sys.exit(1)
    b = chart.bounding_box()
    cx = b['x'] + b['width'] / 2
    cy = b['y'] + b['height'] / 2
    # the CSS contract under the finger
    ta = pg.evaluate("""(pt) => { const el = document.elementFromPoint(pt.x, pt.y); return el ? getComputedStyle(el).touchAction : 'n/a'; }""", {'x': cx, 'y': cy})
    print('touch-action under the finger:', ta)
    # vertical scroll while the finger is ON the chart (the م3 regression test)
    before = pg.evaluate('() => window.scrollY')
    cdp = pg.context.new_cdp_session(pg)
    cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': cx, 'y': cy}]})
    for i in range(1, 7):
        cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': cx, 'y': cy - i * 40}]})
    cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
    pg.wait_for_timeout(300)
    after = pg.evaluate('() => window.scrollY')
    print(f'vertical drag on the chart: scrollY {before} -> {after} (delta {after - before})')
    # the horizontal drag alone reads the value (no page scroll)
    hz = pg.evaluate('() => window.scrollY')
    cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': b['x'] + 10, 'y': cy}]})
    for i in range(1, 7):
        cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': b['x'] + 10 + i * 25, 'y': cy + 1}]})
    cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
    pg.wait_for_timeout(300)
    hz2 = pg.evaluate('() => window.scrollY')
    tracker = pg.evaluate("""() => { const el = document.getElementById('chart-bars'); const t = el && (el.querySelector('.mds-chart-bars-tracker, [class*=tracker], [class*=value-badge], [data-ds-scrub]')); return t ? ((t.textContent || '').trim().slice(0, 30) + ' | scrub:' + (t.hasAttribute('data-ds-scrub') ? 'yes' : 'no')) : null; }""")
    print(f'horizontal drag: scrollY {hz} -> {hz2} (delta {hz2 - hz}); tracker/value text: {tracker!r}')
    pg.close()
srv.stop()
