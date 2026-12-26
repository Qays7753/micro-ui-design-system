#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""find-states-slice.py — يحدد مواضع أزرار عينات محددة في قائمة ds-states
(ترتيب DOM في عرض catalog) لتشغيل شريحة البوابة على المكوّن المعدَّل فقط.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'

JS = """() => {
  const els = Array.from(document.querySelectorAll('button, [role="button"]'));
  const marks = ['context-bar-main', 'money-hero', 'money-md', 'before-after-changes', 'before-after-below', 'before-after-idle', 'before-after-hidden', 'period-card-current', 'period-card-far'];
  const out = [];
  els.forEach((el, i) => {
    const host = el.closest('[data-ds-check]');
    const mark = host ? host.getAttribute('data-ds-check') : null;
    if (mark && marks.includes(mark)) {
      out.push({idx: i, mark, text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24)});
    }
  });
  return {total: els.length, hits: out};
}"""


def main():
    server = LocalServer(str(STANDALONE.parent))
    server.start()
    try:
        with browser_session('chromium') as session:
            page = session.page(viewport={'width': 360, 'height': 780})
            page.goto(server.url(STANDALONE.name) + '?view=catalog&tools=1', wait_until='load', timeout=30000)
            wait_lab_ready(page, timeout_ms=15000)
            r = page.evaluate(JS)
            print('total interactive:', r['total'])
            for h in r['hits']:
                print(h)
    finally:
        server.stop()


if __name__ == '__main__':
    main()
