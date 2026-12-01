#!/usr/bin/env python3
"""shots-ma314.py — MA3.14 designer's eye: the manage form sample in the
checkbox section on both engines — two checkboxes (f.track checked,
f.personal_money unchecked) + the primary save button."""
import os
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, resolve_page_target, wait_lab_ready  # noqa: E402

OUT = pathlib.Path('/tmp/ma314')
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
                row = page.locator('[data-ds-check="manage-form-checkbox"]')
                row.scroll_into_view_if_needed()
                page.wait_for_timeout(250)
                row.screenshot(path=str(OUT / f'form-{engine}.png'))
                # also press the save button to show the lifecycle
                save = row.locator('button', has_text='حفظ').first
                save.click()
                page.wait_for_timeout(200)
                row.screenshot(path=str(OUT / f'form-sending-{engine}.png'))
                page.wait_for_timeout(400)
                row.screenshot(path=str(OUT / f'form-saved-{engine}.png'))
                print(f'{engine}: shots done')
    finally:
        server.stop()


if __name__ == '__main__':
    main()
