#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""find-h-overflow.py — يجد العناصر التي تتجاوز عرض 360 في عرض catalog
(تشخيص فحص K21: أي عنصر يمدّ scrollWidth المستند).
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

import os
STANDALONE = Path(os.environ.get('STANDALONE', ROOT / 'previews' / 'ds-lab' / 'standalone.html'))

JS = """() => {
  const wide = [];
  const W = 360;
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width > W + 1 || r.right > W + 1 || r.left < -1) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      wide.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className && el.className.baseVal !== undefined
              ? el.className.baseVal : el.className || '').toString().slice(0, 60),
        w: Math.round(r.width), left: Math.round(r.left), right: Math.round(r.right),
        text: (el.textContent || '').trim().slice(0, 24),
      });
    }
  });
  return {scrollW: document.documentElement.scrollWidth, n: wide.length,
          top: wide.sort((a, b) => b.right - a.right).slice(0, 12)};
}"""


def main():
    server = LocalServer(str(STANDALONE.parent))
    server.start()
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780})
                page.goto(server.url(STANDALONE.name) + '?view=catalog&tools=1',
                          wait_until='load', timeout=30000)
                wait_lab_ready(page, timeout_ms=15000)
                page.wait_for_timeout(400)
                r = page.evaluate(JS)
                print(f'== {engine}: scrollW={r["scrollW"]}')
                for e in r['top']:
                    print('  ', e)
    finally:
        server.stop()


if __name__ == '__main__':
    main()
