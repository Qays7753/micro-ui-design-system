#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""قياس مصدر الفواصل في عرضي التقويم والقائمة لشاشة الطلبات."""
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path('/home/z/my-project/micro-ui-design-system')
SIM = ROOT / 'ds' / 'sim'
PORT = 5184
OUT = Path('/tmp/ord-measure')
OUT.mkdir(parents=True, exist_ok=True)


def start_dev():
    return subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=SIM, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )


def wait_ready():
    for _ in range(150):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


MEASURE = r"""
() => {
  const out = { view: document.querySelector('.sim-ordcal')?.getAttribute('data-sim-orders-view') };
  // عرض التقويم: صفوف اليوم
  const calRows = [...document.querySelectorAll('.sim-ordcal-list .sim-orow')];
  out.calSurface = document.querySelector('.sim-ordcal-list .mds-surface')?.className || null;
  out.calRowCount = calRows.length;
  out.calRows = calRows.slice(0, 2).map((r) => {
    const pb = getComputedStyle(r, '::before');
    const orow = r.querySelector('.mds-order-row');
    return {
      cls: r.className,
      hasDsRow: r.hasAttribute('data-ds-row'),
      parentCls: r.parentElement.className,
      before: { content: pb.content, borderTop: pb.borderTopWidth + ' ' + pb.borderTopStyle + ' ' + pb.borderTopColor },
      gapToNext: r.nextElementSibling ? (r.nextElementSibling.getBoundingClientRect().top - r.getBoundingClientRect().bottom) : null,
      orowLabel: orow?.querySelector('.mds-order-row-label, .mds-order-row-title')?.textContent || null,
    };
  });
  // عرض القائمة: صفوف AgendaList
  const groups = [...document.querySelectorAll('.mds-agenda-list-group')];
  out.listGroups = groups.slice(0, 2).map((g) => {
    const surface = g.querySelector('.mds-surface');
    const rows = [...g.querySelectorAll('.mds-object-row')];
    return {
      surfaceCls: surface?.className,
      rowCount: rows.length,
      firstRow: rows[0] ? {
        cls: rows[0].className,
        parentCls: rows[0].parentElement.className,
        parentTag: rows[0].parentElement.tagName,
        before: (() => { const pb = getComputedStyle(rows[0], '::before'); return pb.content + ' | ' + pb.borderTopWidth + ' ' + pb.borderTopStyle; })(),
        title: rows[0].querySelector('.mds-object-row-title')?.textContent || null,
        caption: rows[0].querySelector('.mds-object-row-caption')?.textContent || null,
      } : null,
      secondRowBefore: rows[1] ? (() => { const pb = getComputedStyle(rows[1], '::before'); return pb.content + ' | ' + pb.borderTopWidth + ' ' + pb.borderTopStyle + ' ' + pb.borderTopColor; })() : null,
      secondRowParent: rows[1] ? rows[1].parentElement.tagName + '.' + rows[1].parentElement.className : null,
      gapBetween: rows[1] ? (rows[1].getBoundingClientRect().top - rows[0].getBoundingClientRect().bottom) : null,
    };
  });
  return out;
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
            page = sess.page(viewport={'width': 360, 'height': 740},
                             device_scale_factor=2, has_touch=True, is_mobile=True)
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.wait_for_timeout(1500)
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
            page.wait_for_timeout(1200)
            page.get_by_role('tab', name='الطلبات').click(timeout=10000)
            page.wait_for_timeout(1200)
            cal = page.evaluate(MEASURE)
            print('=== CALENDAR ===')
            print(cal)
            btn = page.locator('button[aria-label="اعرض كقائمة"]')
            btn.first.tap()
            page.wait_for_timeout(1200)
            lst = page.evaluate(MEASURE)
            print('=== LIST ===')
            print(lst)
        return 0
    finally:
        proc.terminate()


if __name__ == '__main__':
    sys.exit(main())
