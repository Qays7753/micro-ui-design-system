#!/usr/bin/env python3
"""WebKit iPhone 13 (390x844, touch) — full catalog section shots.
Falls back to EGL-suppressed launch on failure; two clean attempts max."""
import os
import sys

os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
sys.path.insert(0, '/home/z/my-project/mb5b/tools/ds-gates')
from common import browser_session, DEFAULT_CONTEXT, LocalServer, apply_webkit_env  # noqa: E402

# The restricted-env WebKit fallback (the gate's own recipe): the EGL
# vendor + dri paths the bundled WebKit needs on this host.
apply_webkit_env()

OUT = '/home/z/my-project/fix-shots/webkit-iphone13'
os.makedirs(OUT, exist_ok=True)
srv = LocalServer('/home/z/my-project/mb5b/previews/ds-lab')
base = srv.start()
with browser_session('webkit') as session:
    ctx = dict(DEFAULT_CONTEXT)  # the gates' own base context (locale UA etc.)
    ctx.update({
        'viewport': {'width': 390, 'height': 844},
        'device_scale_factor': 3,
        'is_mobile': True,
        'has_touch': True,
    })
    pg = session.page(**ctx)
    pg.goto(base + '/standalone.html?view=catalog', wait_until='load')
    pg.wait_for_timeout(2500)
    ids = pg.evaluate("() => Array.from(document.querySelectorAll('[id]')).map(e => e.id).filter(i => i && i !== 'root' && !i.includes('symbol') && !i.includes('module') && !i.includes('shape'))")
    print('sections:', len(ids))
    for sid in ids:
        try:
            el = pg.query_selector(f'#{sid}')
            if el is None:
                continue
            el.scroll_into_view_if_needed()
            pg.wait_for_timeout(180)
            el.screenshot(path=f'{OUT}/{sid}.png')
        except Exception as e:
            print('shot fail:', sid, str(e)[:60])
    pg.close()
srv.stop()
print('done:', len(os.listdir(OUT)), 'shots in', OUT)
