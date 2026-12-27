#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار صور البند 204 (أيام DatePicker/MonthGrid): أشكال الضغط والتعطيل.

Usage: uv run python scripts-local/a1-days-shots.py <outdir>

Opens the lab's month-grid garden, holds a real mouse press on a day cell
(the pressed shape) and disables a neighbor cell (the disabled shape),
capturing both states at 360 and 320 — the evidence that the day buttons
carry their :active/:disabled shapes (with the ds-states slice PASS and
the measured color changes in measurements.json).
"""
import base64
import io
import sys
from pathlib import Path

from PIL import Image

ROOT = Path('/home/z/my-project/micro-ui-main')
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))
from common import LocalServer, browser_session  # noqa: E402


def cdp_shot(page) -> Image.Image:
    cdp = page.context.new_cdp_session(page)
    r = cdp.send('Page.captureScreenshot', {'format': 'png'})
    cdp.detach()
    return Image.open(io.BytesIO(base64.b64decode(r['data']))).convert('RGB')


def shots(outdir: Path):
    outdir.mkdir(parents=True, exist_ok=True)
    srv = LocalServer(ROOT)
    base = srv.start()
    try:
        with browser_session('chromium') as session:
            for w in (360, 320):
                page = session.page(viewport={'width': w, 'height': 640})
                page.goto(base + '/previews/ds-lab/standalone.html?view=catalog', wait_until='load', timeout=30000)
                page.wait_for_timeout(2500)
                page.evaluate("""() => {
                  const sec = document.querySelector('section#month-grid');
                  window.scrollTo(0, sec.getBoundingClientRect().top + window.scrollY - 8);
                }""")
                page.wait_for_timeout(600)
                # disable day #12 (the disabled shape) and press day #13 (real mouse hold)
                info = page.evaluate("""() => {
                  const cells = Array.from(document.querySelectorAll('section#month-grid .mds-month-cell-button')).filter(c => c.getBoundingClientRect().width > 0);
                  const dis = cells[11], press = cells[12];
                  if (!dis || !press) return null;
                  dis.disabled = true;
                  const r = press.getBoundingClientRect();
                  return { px: r.x + r.width / 2, py: r.y + r.height / 2,
                           disColor: getComputedStyle(dis).color, restColor: getComputedStyle(press).color };
                }""")
                print(f'{w}:', info)
                page.mouse.move(info['px'], info['py'])
                page.mouse.down()
                page.wait_for_timeout(120)
                during = page.evaluate("""() => {
                  const cells = Array.from(document.querySelectorAll('section#month-grid .mds-month-cell-button')).filter(c => c.getBoundingClientRect().width > 0);
                  const cs = getComputedStyle(cells[12]);
                  return { pressBg: cs.backgroundColor, pressColor: cs.color, cls: cells[12].className };
                }""")
                print(f'{w} pressed:', during)
                img = cdp_shot(page)
                img.save(outdir / f'204-days-{w}.webp', 'WEBP', quality=85)
                page.mouse.up()
    finally:
        srv.stop()


if __name__ == '__main__':
    outdir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('/home/z/my-project/logs/204-days')
    shots(outdir)
