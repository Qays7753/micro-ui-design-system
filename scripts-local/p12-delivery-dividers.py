#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""P1.2 — قياس فاصل الصفوف في قوائم التوصيل مقابل المالية."""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SIM = ROOT / 'ds' / 'sim'
PORT = 5193
OUT = ROOT / 'logs' / 'delivery-dividers'
OUT.mkdir(parents=True, exist_ok=True)


def start_dev():
    return subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=SIM, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )


def wait_ready():
    for _ in range(180):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


MEASURE = r"""
(sectionSel) => {
  const section = document.querySelector(sectionSel);
  if (!section) return null;
  const surface = section.querySelector('.mds-surface');
  const rowsAll = [...section.querySelectorAll('[data-ds-row]')];
  const rows = rowsAll.slice(0, 3);
  return {
    section: sectionSel,
    surfaceCls: surface ? surface.className : null,
    directChildren: surface ? [...surface.children].map((c) => c.tagName + '.' + (typeof c.className === 'string' ? c.className : '')) : [],
    rowCount: rowsAll.length,
    rows: rows.map((r) => {
      const pb = getComputedStyle(r, '::before');
      const b = r.getBoundingClientRect();
      return {
        tag: r.tagName, cls: r.className.slice(0, 60),
        top: +b.top.toFixed(1), bottom: +b.bottom.toFixed(1),
        beforeContent: pb.content, beforeBorder: pb.borderTopWidth + ' ' + pb.borderTopStyle + ' ' + pb.borderTopColor,
        beforeTop: pb.top, beforeInsetStart: pb.insetInlineStart ?? pb.left, beforeWidth: pb.inlineSize ?? pb.width,
      };
    }),
    gapBetween: rows.length > 1 ? +(rows[1].getBoundingClientRect().top - rows[0].getBoundingClientRect().bottom).toFixed(1) : null,
  };
}
"""


def main():
    sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))
    from common import browser_session
    proc = start_dev()
    try:
        if not wait_ready():
            print('SERVER NOT READY')
            return 1
        with browser_session('chromium') as sess:
            page = sess.page(viewport={'width': 360, 'height': 780}, device_scale_factor=1)
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.wait_for_timeout(1500)
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=25000)
            page.wait_for_timeout(1100)
            page.get_by_role('tab', name='التوصيل').click(timeout=10000)
            page.wait_for_timeout(1300)
            res = {}
            for key, sel in [
                ('needs', '[data-section-kind="needs-you"]'),
                ('past', 'section:nth-of-type(2)'),
            ]:
                res[f'delivery_{key}'] = page.evaluate(MEASURE, sel)
            # أقسام عامة: كل Section في الشاشة
            res['delivery_all_sections'] = page.evaluate("""
() => [...document.querySelectorAll('.mds-section')].map((s) => ({
  label: s.getAttribute('data-section-kind') || (s.querySelector('.mds-section__label, [class*=label]')?.textContent || '').slice(0, 30),
  rows: [...s.querySelectorAll('[data-ds-row]')].length,
  hasSurface: !!s.querySelector('.mds-surface'),
  wrapper: s.querySelector('.sim-rows') ? 'sim-rows' : (s.querySelector('.mds-surface')?.firstElementChild?.className || 'direct').slice(0, 40),
}))
""")
            page.screenshot(path=str(OUT / 'delivery-top.png'), full_page=True)
            # المالية للمقارنة (الحركات)
            page.get_by_role('tab', name='المالية').click(timeout=10000)
            page.wait_for_timeout(1300)
            res['finance_sections'] = page.evaluate("""
() => [...document.querySelectorAll('.mds-section')].map((s) => ({
  kind: s.getAttribute('data-section-kind') || '',
  rows: [...s.querySelectorAll('[data-ds-row]')].length,
  wrapper: s.querySelector('.sim-rows') ? 'sim-rows' : (s.querySelector('.mds-surface')?.firstElementChild?.className || 'direct').slice(0, 40),
}))
""")
            hist = page.evaluate(MEASURE, '[data-section-kind="history"]')
            if not hist:
                hist = page.evaluate(MEASURE, '.mds-section:last-of-type')
            res['finance_history'] = hist
            page.screenshot(path=str(OUT / 'finance.png'), full_page=False)
            print(json.dumps(res, ensure_ascii=False, indent=1))
        return 0
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=10)
        except Exception:
            proc.kill()


if __name__ == '__main__':
    sys.exit(main())
