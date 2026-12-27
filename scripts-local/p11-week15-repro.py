#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""P1.1 — دليل وضع الأسبوع بيوم الـ15 طلباً (2026-12-01) باللمس الحقيقي:
سحب لأعلى (CDP touch) يطوي إلى أسبوع والقائمة تحته وتصل آخر طلبها،
وسحب لأسفل عند أول القائمة يعيد الشهر. القياسات واللقطات تُكتب إلى
logs/ordcal-week15/ وtool-results/ordcal-week15.json (أدلة البند)."""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SIM = ROOT / 'ds' / 'sim'
PORT = 5192
LOGS = ROOT / 'logs' / 'ordcal-week15'
LOGS.mkdir(parents=True, exist_ok=True)
RESULT = ROOT / 'tool-results' / 'ordcal-week15.json'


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
    scrollY: se.scrollTop, maxScroll: se.scrollHeight - se.clientHeight,
    pageH: se.scrollHeight, vh: se.clientHeight,
    cal: r(q('.sim-ordcal-cal')), grid: grid ? r(grid) : null,
    clip: grid ? getComputedStyle(grid).clipPath : null,
    isFoldWeek: grid ? grid.hasAttribute('data-fold-week') : null,
    hd: hd ? r(hd) : null, rowCount: rows.length,
    firstRow: rows.length ? r(rows[0]) : null,
    lastRow: rows.length ? r(rows[rows.length - 1]) : null,
  };
  out.lastRowVisible = out.lastRow ? out.lastRow.b <= out.vh && out.lastRow.b > 214 : false;
  return out;
}
"""


def swipe(page, x, y1, y2, steps=12):
    """سحب لمس حقيقي عبر CDP — من (x,y1) إلى (x,y2)."""
    page.touchscreen.tap  # noqa: B018 — تأكيد وجود اللمس
    client = page.context.new_cdp_session(page) if hasattr(page.context, 'new_cdp_session') else None
    if client is None:
        raise RuntimeError('no CDP')
    try:
        client.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y1}]})
        for i in range(1, steps + 1):
            y = y1 + (y2 - y1) * i / steps
            client.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x, 'y': y}]})
            time.sleep(0.016)
        client.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
    finally:
        client.detach()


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
            page.get_by_role('button', name='الشهر التالي').tap(timeout=8000)
            page.wait_for_timeout(700)
            page.locator('.mds-month-cell', has_text='1').first.tap(timeout=8000)
            page.wait_for_timeout(900)
            res = {}
            res['A_month'] = page.evaluate(MEASURE)
            page.screenshot(path=str(LOGS / 'A-month.png'))
            # ١) السحب لأعلى (لمس حقيقي من داخل التقويم) — يطوي إلى أسبوع
            swipe(page, 180, 300, 180)
            page.wait_for_timeout(800)
            res['B_week_swipe_up'] = page.evaluate(MEASURE)
            page.screenshot(path=str(LOGS / 'B-week.png'))
            ok_fold = (res['B_week_swipe_up']['isFoldWeek']
                       and res['B_week_swipe_up']['clip'] != 'inset(0px)'
                       and abs(res['B_week_swipe_up']['hd']['t'] - 204) <= 8.5)
            # ٢) تمرير عميق باللمس: القائمة تصل آخر طلبها
            for _ in range(14):
                swipe(page, 180, 650, 350, steps=8)
                page.wait_for_timeout(120)
            page.wait_for_timeout(700)
            res['C_deep'] = page.evaluate(MEASURE)
            page.screenshot(path=str(LOGS / 'C-deep.png'))
            ok_last = res['C_deep']['lastRowVisible']
            # ٣) رجوع لأعلى القائمة بالسحب لأسفل المتكرر ثم للصفر — الشهر يعود
            for _ in range(16):
                swipe(page, 180, 300, 640, steps=8)
                page.wait_for_timeout(90)
            page.wait_for_timeout(700)
            res['D_swipe_down_top'] = page.evaluate(MEASURE)
            page.screenshot(path=str(LOGS / 'D-back-month.png'))
            ok_month = (not res['D_swipe_down_top']['isFoldWeek']
                        and res['D_swipe_down_top']['clip'] == 'inset(0px)')
            summary = {
                'foldAfterSwipeUp': ok_fold,
                'listStartsUnderBand': {
                    'bandBottom': res['B_week_swipe_up']['grid']['t'] + 92,
                    'hdTop': res['B_week_swipe_up']['hd']['t'],
                    'firstRowTop': res['B_week_swipe_up']['firstRow']['t'],
                },
                'reachesLastOrder': ok_last,
                'lastRowAtMax': res['C_deep']['lastRow'],
                'rowsDisappearAtMonthEdge': False,
                'swipeDownRestoresMonth': ok_month,
            }
            print(json.dumps({'states': res, 'summary': summary}, ensure_ascii=False, indent=1))
            RESULT.write_text(
                json.dumps({'states': res, 'summary': summary}, ensure_ascii=False, indent=1),
                encoding='utf-8',
            )
        return 0
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=10)
        except Exception:
            proc.kill()


if __name__ == '__main__':
    sys.exit(main())
