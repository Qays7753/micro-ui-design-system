#!/usr/bin/env python3
"""probe-merged-stage.py — reproduce/verify the merged-tree stage geometry
(the REPORT's «للدمج الكبير» entry: the union's
`.lab-sheet-stage .mds-sheet-panel { block-size: 480px }` vs the --full
420 frame). Measures the full-sheet stage's panel bounds and whether the
header «رجوع» is hit-testable, in ANY worktree of this repo.

Usage: uv run python scripts/probe-merged-stage.py [worktree-root]
"""
import pathlib
import sys

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))
import os  # noqa: E402
from common import browser_session, resolve_page_target, wait_lab_ready  # noqa: E402


def main() -> None:
    os.chdir(ROOT)
    os.environ['DS_VIEW'] = 'catalog'
    kind, val = resolve_page_target('')
    if kind != 'server':
        raise SystemExit(f'cannot open catalog: {val}')
    server, url = val
    try:
        with browser_session('chromium') as s:
            page = s.page(viewport={'width': 360, 'height': 780},
                          device_scale_factor=1)
            page.goto(url, wait_until='load', timeout=30000)
            wait_lab_ready(page)
            r = page.evaluate("""() => {
              const st = document.querySelector('[data-ds-check="full-sheet-stage"]');
              if (!st) return { missing: true };
              st.scrollIntoView({block: 'center'});
              const panel = st.querySelector('.mds-sheet-panel');
              const b = st.querySelector('button');
              const sr = st.getBoundingClientRect();
              const pr = panel.getBoundingClientRect();
              const br = b.getBoundingClientRect();
              const topEl = document.elementFromPoint(br.x + br.width/2, br.y + br.height/2);
              return { stage: {y: Math.round(sr.y), h: Math.round(sr.height)},
                       panel: {y: Math.round(pr.y), h: Math.round(pr.height)},
                       btn: {y: Math.round(br.y), text: b.textContent.trim().slice(0,8)},
                       covered: topEl !== b && !b.contains(topEl),
                       top: topEl ? topEl.tagName + '.' + (topEl.className||'').toString().slice(0,24) : null };
            }""")
            print(r)
            ok = (not r.get('missing')) and not r['covered'] and r['panel']['y'] >= r['stage']['y']
            print('VERDICT:', 'OK — panel inside the frame, رجوع hit-testable'
                  if ok else 'BROKEN — panel escapes the frame / رجوع covered')
    finally:
        server.stop()


if __name__ == '__main__':
    main()
