#!/usr/bin/env python3
"""shots-ma313.py — MA3.13 designer's eye: the PageHeader manage row —
the «عملية جديدة» creation button (secondary sm canvas + plus 20) in
the title line's end, on both engines."""
import os
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, resolve_page_target, wait_lab_ready  # noqa: E402

OUT = pathlib.Path('/tmp/ma313')
OUT.mkdir(parents=True, exist_ok=True)


def main() -> None:
    os.environ['DS_VIEW'] = 'catalog'
    kind, value = resolve_page_target('')
    if kind != 'server':
        raise SystemExit(f'cannot open view catalog: {value}')
    server, url = value
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as s:
                page = s.page(viewport={'width': 360, 'height': 780},
                              device_scale_factor=1)
                page.goto(url, wait_until='load', timeout=30000)
                wait_lab_ready(page)
                sec = page.locator('#page-header')
                sec.scroll_into_view_if_needed()
                page.wait_for_timeout(250)
                sec.screenshot(path=str(OUT / f'ph-{engine}.png'))
                print(f'{engine}: shot done')
    finally:
        server.stop()


if __name__ == '__main__':
    main()
