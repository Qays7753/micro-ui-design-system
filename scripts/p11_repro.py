#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""P1.1 — إعادة إنتاج عطل الوضع الأسبوعي في شاشة الطلبات:
حد حركة القائمة يبقى عند حد الشهر بعد الطيّ (يوم الـ15 طلباً 2026-12-01).
قياسات كاملة قبل وبعد الطيّ ولقطات."""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path('/home/z/my-project/mu')
SIM = ROOT / 'ds' / 'sim'
PORT = 5191
OUT = Path('/tmp/p11')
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
() => {
  const r = (el) => { const b = el.getBoundingClientRect(); return {t: +b.top.toFixed(1), b: +b.bottom.toFixed(1), h: +b.height.toFixed(1)}; };
  const q = (s) => document.querySelector(s);
  const grid = q('.mds-month-grid--tile');
  const rows = [...document.querySelectorAll('.sim-ordcal-list .sim-orow')];
  const se = document.scrollingElement;
  const hd = q('.sim-ordcal-hd');
  const out = {
    scrollY: se.scrollTop,
    maxScroll: se.scrollHeight - se.clientHeight,
    pageH: se.scrollHeight,
    vh: se.clientHeight,
    cal: r(q('.sim-ordcal-cal')),
    grid: grid ? r(grid) : null,
    gridClip: grid ? getComputedStyle(grid).clipPath : null,
    foldVar: grid ? grid.style.getPropertyValue('--mds-month-clip') : null,
    isFoldWeek: grid ? grid.hasAttribute('data-fold-week') : null,
    hd: hd ? r(hd) : null,
    rowCount: rows.length,
    firstRow: rows.length ? r(rows[0]) : null,
    lastRow: rows.length ? r(rows[rows.length - 1]) : null,
    visBelowBand: rows.filter((x) => { const b = x.getBoundingClientRect(); return b.bottom > 214 && b.top < se.clientHeight; }).length,
    topmostVisibleRowTop: null,
  };
  const vis = rows.filter((x) => { const b = x.getBoundingClientRect(); return b.bottom > 214 && b.top < se.clientHeight; });
  if (vis.length) out.topmostVisibleRowTop = +vis[0].getBoundingClientRect().top.toFixed(1);
  return out;
}
"""


def shot(page, name):
    page.screenshot(path=str(OUT / f'{name}.png'))


def main():
    sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))
    from common import browser_session
    proc = start_dev()
    try:
        if not wait_ready():
            print('SERVER NOT READY')
            return 1
        with browser_session('chromium') as sess:
            page = sess.page(viewport={'width': 360, 'height': 780},
                             device_scale_factor=1, has_touch=True, is_mobile=True)
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.wait_for_timeout(1500)
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=25000)
            page.wait_for_timeout(1100)
            page.get_by_role('tab', name='الطلبات').click(timeout=10000)
            page.wait_for_timeout(1100)
            # إلى ديسمبر ثم يوم 1 (يوم الـ15 طلباً)
            page.get_by_role('button', name='الشهر التالي').tap(timeout=8000)
            page.wait_for_timeout(700)
            page.locator('.mds-month-cell', has_text='1').first.tap(timeout=8000)
            page.wait_for_timeout(900)
            res = {}
            res['A_month_top'] = page.evaluate(MEASURE)
            shot(page, 'A-month-top')
            # الطيّ: كبسة المقبض أولاً (ب1: يطوي أو يفتح)
            page.locator('.mds-month-collapse').first.tap(timeout=6000)
            page.wait_for_timeout(900)
            res['B_week_handle'] = page.evaluate(MEASURE)
            shot(page, 'B-week-handle')
            # تمرير عميق داخل القائمة (متجاوز الطيّ)
            for y in (400, 700, 1100, 1600):
                page.evaluate(f"() => {{ document.scrollingElement.scrollTop = {y}; }}")
                page.wait_for_timeout(350)
                res[f'C_scroll_{y}'] = page.evaluate(MEASURE)
            # آخر تمرير ممكن
            page.evaluate("() => { const d = document.scrollingElement; d.scrollTop = d.scrollHeight; }")
            page.wait_for_timeout(400)
            res['D_max'] = page.evaluate(MEASURE)
            shot(page, 'D-max-scroll')
            # هل آخر صف مرئي؟
            page.evaluate("() => { const d = document.scrollingElement; d.scrollTop = d.scrollHeight - d.clientHeight; }")
            page.wait_for_timeout(400)
            res['E_at_max'] = page.evaluate(MEASURE)
            shot(page, 'E-at-max')
            # عودة للأعلى: السحب لأسفل يعيد الشهر؟ (كبسة المقبض مجدداً)
            page.evaluate("() => { document.scrollingElement.scrollTop = 0; }")
            page.wait_for_timeout(500)
            page.locator('.mds-month-collapse').first.tap(timeout=6000)
            page.wait_for_timeout(900)
            res['F_back_month'] = page.evaluate(MEASURE)
            shot(page, 'F-back-month')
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
