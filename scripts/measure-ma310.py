#!/usr/bin/env python3
"""measure-ma310.py — measure the month-title row: are the day-name
spans fully inside the viewport (no edge clipping), and does the title
read «11/2026»?"""
import os
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, resolve_page_target, wait_lab_ready  # noqa: E402


def main() -> None:
    os.environ['DS_VIEW'] = 'catalog'
    kind, value = resolve_page_target('')
    server, url = value
    try:
        with browser_session('chromium') as s:
            page = s.page(viewport={'width': 360, 'height': 780},
                          device_scale_factor=1)
            page.goto(url, wait_until='load', timeout=30000)
            wait_lab_ready(page)
            page.locator('[data-ds-check="month-title"]').scroll_into_view_if_needed()
            page.wait_for_timeout(200)
            result = page.evaluate(
                """() => {
                  const row = document.querySelector('[data-ds-check="month-title"]');
                  const names = [...row.querySelectorAll('.mds-month-day-name')];
                  const boxes = names.map((el) => {
                    const r = el.getBoundingClientRect();
                    return { text: el.textContent, left: r.left, right: r.right,
                             vw: window.innerWidth };
                  });
                  const title = row.querySelector('.mds-period-label-text');
                  const ring = row.querySelector('.mds-month-cell-button--today, [class*="today"]');
                  const cells = [...row.querySelectorAll('.mds-month-cell')].map((c) => c.textContent.trim());
                  return { title: title ? title.textContent : null,
                           ringClass: ring ? ring.className : null,
                           ringText: ring ? ring.textContent.trim() : null,
                           lastRows: cells.slice(-14), cellCount: cells.length,
                           rowWidth: row.getBoundingClientRect().width,
                           gridWidth: row.querySelector('.mds-month-grid').getBoundingClientRect().width,
                           vw: window.innerWidth };
                }""")
            print('title:', result['title'])
            print('ring:', result['ringText'], '|', result['ringClass'])
            print('cells:', result['cellCount'], '| last 14:', result['lastRows'])
            print('viewport:', result['vw'], 'row w:', round(result['rowWidth'], 1),
                  'grid w:', round(result['gridWidth'], 1))
            for b in result['boxes']:
                clipped = b['left'] < 0 or b['right'] > result['vw']
                print(f"  {b['text']}: left={b['left']:.1f} right={b['right']:.1f} "
                      f"{'CLIPPED' if clipped else 'inside'}")
    finally:
        server.stop()


if __name__ == '__main__':
    main()
