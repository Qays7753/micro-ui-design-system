#!/usr/bin/env python3
"""Live rects of the NET_WEEKS (negative) ChartBars: zero line vs bars."""
import os
import sys

os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
os.environ.setdefault('EGL_PLATFORM', 'surfaceless')
os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE', '1')
os.environ.setdefault('GALLIUM_DRIVER', 'llvmpipe')
sys.path.insert(0, '/home/z/my-project/mb5b/tools/ds-gates')
from common import browser_session, LocalServer, wait_lab_ready  # noqa: E402

PROBE = r"""() => {
  const secs = Array.from(document.querySelectorAll('section[id]'));
  const sec = secs.find(s => s.querySelector('.mds-chart-bars-zero'));
  if (!sec) return {err: 'no negative chart'};
  const zero = sec.querySelector('.mds-chart-bars-zero');
  const plot = zero.parentElement;
  const pr = plot.getBoundingClientRect();
  const zr = zero.getBoundingClientRect();
  const bars = Array.from(sec.querySelectorAll('.mds-chart-bars-bar')).map(b => {
    const r = b.getBoundingClientRect();
    const slot = b.closest('.mds-chart-bars-slot');
    const zone = b.closest('.mds-chart-bars-barzone');
    return {neg: b.className.includes('negative'),
            barTop: +r.top.toFixed(1), barBottom: +r.bottom.toFixed(1), barH: +r.height.toFixed(1),
            zoneTop: +(zone.getBoundingClientRect().top).toFixed(1),
            zoneBottom: +(zone.getBoundingClientRect().bottom).toFixed(1)};
  });
  return {plotTop: +pr.top.toFixed(1), plotBottom: +pr.bottom.toFixed(1), plotH: +pr.height.toFixed(1),
          zeroTop: +zr.top.toFixed(1), zeroBottom: +zr.bottom.toFixed(1), bars};
}"""

srv = LocalServer('/home/z/my-project/mb5b/previews/ds-lab')
base = srv.start()
with browser_session('chromium') as session:
    pg = session.page(viewport={'width': 390, 'height': 844}, device_scale_factor=3)
    pg.goto(base + '/standalone.html?view=catalog&tools=1', wait_until='load')
    wait_lab_ready(pg)
    pg.wait_for_timeout(500)
    sec = pg.locator('#chart-bars')
    sec.scroll_into_view_if_needed()
    pg.wait_for_timeout(400)
    print(pg.evaluate(PROBE))
    pg.close()
srv.stop()
