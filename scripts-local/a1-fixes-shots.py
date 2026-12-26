#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار صور إصلاحات 0.20.0 (الجزء 1) — لقطات قبل/بعد على 360 و320، webp.

Usage:
  uv run python scripts-local/a1-fixes-shots.py <before|after> <outdir>

The Playwright screenshot API paints blank in this sandbox; captures go
through the CDP Page.captureScreenshot instead (fromSurface both ways give
the same live frame). Each shot scrolls the section into view, waits, then
captures the viewport at the section's own rect (clipped in-process with PIL
to the section width/height) and writes webp.
"""
import base64
import io
import sys
from pathlib import Path

from PIL import Image

ROOT = Path('/home/z/my-project/micro-ui-main')
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))
from common import LocalServer, browser_session  # noqa: E402

SECTIONS = [
    # (defect label, section id)
    ('ع9', 'context-bar'),
    ('ع10', 'confirm-sheet'),
    ('ع12', 'chart-compare'),
    ('ع7-ع8', 'start-card'),
    ('ع7-ع8-step', 'step-list'),
]

WIDTHS = [360, 320]


def cdp_shot(page, clip=None) -> Image.Image:
    cdp = page.context.new_cdp_session(page)
    params = {'format': 'png'}
    if clip:
        params['clip'] = {**clip, 'scale': 1}
    r = cdp.send('Page.captureScreenshot', params)
    cdp.detach()
    return Image.open(io.BytesIO(base64.b64decode(r['data']))).convert('RGB')


def shots(kind: str, outdir: Path):
    outdir.mkdir(parents=True, exist_ok=True)
    srv = LocalServer(ROOT)
    base = srv.start()
    try:
        with browser_session('chromium') as session:
            for w in WIDTHS:
                page = session.page(viewport={'width': w, 'height': 640})
                page.goto(base + '/previews/ds-lab/standalone.html?view=catalog', wait_until='load', timeout=30000)
                page.wait_for_timeout(2500)
                for label, sec_id in SECTIONS:
                    box = page.evaluate(
                        """(id) => {
                          const s = document.querySelector('section#' + id);
                          if (!s) return null;
                          window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY - 4);
                          return null;
                        }""", sec_id)
                    page.wait_for_timeout(700)
                    rect = page.evaluate(
                        """(id) => {
                          const r = document.querySelector('section#' + id).getBoundingClientRect();
                          return { x: Math.max(0, Math.floor(r.x)), y: Math.max(0, Math.floor(r.y)),
                                   width: Math.ceil(r.width), height: Math.ceil(r.height) };
                        }""", sec_id)
                    # capture the viewport that holds the section top; crop the section box
                    full = cdp_shot(page)
                    h_avail = 640 - rect['y']
                    crop_h = min(rect['height'], h_avail)
                    if crop_h <= 0:
                        print(f'MISSING VIEW {label} {w}')
                        continue
                    sec_img = full.crop((rect['x'], rect['y'], rect['x'] + rect['width'], rect['y'] + crop_h))
                    # if the section is taller than the viewport, stitch a second viewport
                    if rect['height'] > h_avail:
                        page.evaluate("(id) => { window.scrollBy(0, " + str(int(crop_h)) + "); }", sec_id)
                        page.wait_for_timeout(500)
                        full2 = cdp_shot(page)
                        rem = int(rect['height'] - crop_h)
                        # second shot: the section continues at the top of the new viewport
                        take2 = min(rem, 640)
                        sec_img2 = full2.crop((rect['x'], 0, rect['x'] + rect['width'], take2))
                        canvas = Image.new('RGB', (rect['width'], int(rect['height'])), (246, 245, 242))
                        canvas.paste(sec_img, (0, 0))
                        canvas.paste(sec_img2, (0, int(crop_h)))
                        sec_img = canvas
                    out = outdir / f'{label}-{kind}-{w}.webp'
                    sec_img.save(out, 'WEBP', quality=85)
                    print(f'{out.name}: {out.stat().st_size} bytes')
    finally:
        srv.stop()


if __name__ == '__main__':
    kind = sys.argv[1] if len(sys.argv) > 1 else 'before'
    outdir = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(f'/home/z/my-project/logs/fixes-0.20.0-{kind}')
    shots(kind, outdir)
