#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار صور البند 204 (نصيب الأول): Sheet وToast تحت «تقليل الحركة».

Usage: uv run python scripts-local/a1-motion-shots.py <before|after> <outdir>

With prefers-reduced-motion emulated, opens a lab sheet and captures the
panel mid-entry (t=60ms) and after settle; does the same for a toast
(t=60ms). BEFORE: the panel/toast animate (mid-fade). AFTER: they appear
instantly (no animation under reduce). The ds-motion gate's Pass B is the
hard evidence; these images make the motion difference visible.
"""
import base64
import io
import sys
from pathlib import Path

from PIL import Image

ROOT = Path('/home/z/my-project/micro-ui-main')
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))
from common import LocalServer, browser_session  # noqa: E402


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
            for w in (360, 320):
                page = session.page(viewport={'width': w, 'height': 640}, reduced_motion='reduce')
                page.goto(base + '/previews/ds-lab/standalone.html?view=catalog', wait_until='load', timeout=30000)
                page.wait_for_timeout(2500)
                # ── Sheet: open the section's first sheet opener and capture mid-entry
                page.evaluate("""() => {
                  const sec = document.querySelector('section#sheet');
                  window.scrollTo(0, sec.getBoundingClientRect().top + window.scrollY - 8);
                }""")
                page.wait_for_timeout(600)
                opener = page.evaluate("""() => {
                  const sec = document.querySelector('section#sheet');
                  const btn = Array.from(sec.querySelectorAll('button')).find(b => {
                    const r = b.getBoundingClientRect();
                    return r.width > 0 && r.height > 0 && /mds-button/.test(b.className);
                  });
                  if (!btn) return null;
                  const r = btn.getBoundingClientRect();
                  return { x: r.x + r.width / 2, y: r.y + r.height / 2, text: btn.textContent.slice(0, 16) };
                }""")
                if opener:
                    page.mouse.click(opener['x'], opener['y'])
                    page.wait_for_timeout(60)  # mid-entry frame
                    img = cdp_shot(page)
                    img.save(outdir / f'204-sheet-{kind}-mid-{w}.webp', 'WEBP', quality=85)
                    page.wait_for_timeout(900)
                    img = cdp_shot(page)
                    img.save(outdir / f'204-sheet-{kind}-settle-{w}.webp', 'WEBP', quality=85)
                    # measure opacity at mid and settle
                    r = page.evaluate("""() => {
                      const p = document.querySelector('.mds-sheet-panel');
                      if (!p) return null;
                      const cs = getComputedStyle(p);
                      return { animationName: cs.animationName, playState: cs.animationPlayState, opacity: cs.opacity };
                    }""")
                    print(f'sheet panel style (settle, {w}):', r)
                    # close it the user's way
                    page.keyboard.press('Escape')
                    page.wait_for_timeout(700)
                # ── Toast: the undo button in the toast section REMOUNTS the
                # toast sample (setToastUndoKey) — press it under reduce and
                # capture the remount's first painted frame.
                page.evaluate("""() => {
                  const sec = document.querySelector('section#toast');
                  window.scrollTo(0, sec.getBoundingClientRect().top + window.scrollY - 8);
                }""")
                page.wait_for_timeout(600)
                r = page.evaluate("""() => {
                  const sec = document.querySelector('section#toast');
                  const b = Array.from(sec.querySelectorAll('button')).find(x => x.textContent.trim() === 'تراجع');
                  if (!b) return null;
                  const r = b.getBoundingClientRect();
                  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
                }""")
                if r:
                    page.mouse.click(r['x'], r['y'])
                    page.wait_for_timeout(60)
                    m = page.evaluate("""() => {
                      const stages = Array.from(document.querySelectorAll('.lab-toast-stage'));
                      const t = stages[1] ? stages[1].querySelector('.mds-toast') : document.querySelector('.mds-toast');
                      if (!t) return null;
                      const cs = getComputedStyle(t);
                      return { animationName: cs.animationName, playState: cs.animationPlayState, opacity: cs.opacity };
                    }""")
                    print(f'toast style (mid, {w}):', m)
                    box = page.evaluate("""() => {
                      const stages = Array.from(document.querySelectorAll('.lab-toast-stage'));
                      const r = stages[1].getBoundingClientRect();
                      return { x: r.x, y: r.y, width: r.width, height: r.height };
                    }""")
                    img = cdp_shot(page)
                    crop = img.crop((max(0, box['x']), max(0, box['y']), min(img.size[0], box['x'] + box['width']), min(img.size[1], box['y'] + box['height'])))
                    crop.save(outdir / f'204-toast-{kind}-mid-{w}.webp', 'WEBP', quality=85)
                    page.wait_for_timeout(900)
                    m2 = page.evaluate("""() => {
                      const stages = Array.from(document.querySelectorAll('.lab-toast-stage'));
                      const t = stages[1] ? stages[1].querySelector('.mds-toast') : document.querySelector('.mds-toast');
                      if (!t) return null;
                      const cs = getComputedStyle(t);
                      return { animationName: cs.animationName, playState: cs.animationPlayState, opacity: cs.opacity };
                    }""")
                    print(f'toast style (settle, {w}):', m2)
    finally:
        srv.stop()


if __name__ == '__main__':
    kind = sys.argv[1] if len(sys.argv) > 1 else 'before'
    outdir = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(f'/home/z/my-project/logs/204-motion-{kind}')
    shots(kind, outdir)
