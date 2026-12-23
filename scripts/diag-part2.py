#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تحقق الجزء 2: النقطة والعنوان والوقت وترتيب صف 1192 — قياس حي ولقطات."""
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path('/home/z/micro-ui-design-system')
SIM = ROOT / 'ds' / 'sim'
PORT = 5183
OUT = Path('/tmp/part2')


def start_dev():
    return subprocess.Popen(['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
                            cwd=SIM, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def wait_ready():
    for _ in range(150):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


TILE = r"""
() => {
  const grid = document.querySelector('.mds-month-grid--tile');
  if (!grid) return null;
  let tile = null; let dot = null;
  for (const t of grid.querySelectorAll('.mds-month-tile')) {
    const d = t.querySelector('.mds-month-dot');
    if (d) { tile = t; dot = d; break; }
  }
  tile = tile || grid.querySelector('.mds-month-tile');
  const num = tile.querySelector('.mds-month-mark-number');
  const cell = grid.querySelector('.mds-month-cell');
  const row = grid.querySelector('.mds-month-week');
  const r = (el) => el ? el.getBoundingClientRect() : null;
  const t = r(tile), n = r(num), d = r(dot), c = r(cell), w = r(row);
  return {
    cellH: c ? +c.height.toFixed(1) : null,
    rowH: w ? +w.height.toFixed(1) : null,
    tileH: t ? +t.height.toFixed(1) : null,
    numH: n ? +n.height.toFixed(1) : null,
    numLine: num ? getComputedStyle(num).lineHeight : null,
    dotD: d ? +d.width.toFixed(1) : null,
    dotBottom: (t && d) ? +(t.bottom - d.bottom).toFixed(1) : null,
    dotTop: (t && d) ? +(d.top - t.top).toFixed(1) : null,
    dotRatio: (t && d) ? +((t.bottom - d.bottom) / t.height).toFixed(3) : null,
    numInkTop: (t && n) ? +(n.top - t.top).toFixed(1) : null,
  };
}
"""

TITLE = r"""
() => {
  const main = document.querySelector('.sim-ordcal-hd__main');
  if (!main) return null;
  return { text: main.textContent, hasSep: !!document.querySelector('.sim-ordcal-hd__sep'),
           sepCharInText: main.textContent.includes('·') };
}
"""

TIME_LIST = r"""
() => {
  // في عرض القائمة: أول صف فيه وقت — قياس الترتيب البصري والوزن
  const rows = Array.from(document.querySelectorAll('.mds-object-row'));
  for (const r of rows) {
    const v = r.querySelector('.mds-object-row-value .mds-agenda-list-time');
    if (v) {
      const bdi = v.querySelector('bdi');
      const cs = getComputedStyle(v);
      const vr = v.getBoundingClientRect();
      const br = bdi ? bdi.getBoundingClientRect() : null;
      const label = r.querySelector('.mds-object-row-title');
      const cap = r.querySelector('.mds-object-row-caption');
      return {
        text: v.textContent,
        weight: cs.fontWeight, size: cs.fontSize, color: cs.color,
        // الأرقام (bdi) في RTL الصحيح تكون في أقصى اليمين داخل الفترة:
        digitsAtEnd: br ? (vr.right - br.right) < (br.left - vr.left) : null,
        digitsRight: br ? +br.right.toFixed(1) : null, spanRight: +vr.right.toFixed(1),
        spanLeft: +vr.left.toFixed(1), digitsLeft: br ? +br.left.toFixed(1) : null,
        valueTop: +r.querySelector('.mds-object-row-value').getBoundingClientRect().top.toFixed(1),
        labelTop: label ? +label.getBoundingClientRect().top.toFixed(1) : null,
        capTop: cap ? +cap.getBoundingClientRect().top.toFixed(1) : null,
        rowH: +r.getBoundingClientRect().height.toFixed(1),
      };
    }
  }
  return null;
}
"""

TIME_CAL = r"""
(id) => {
  const rows = Array.from(document.querySelectorAll('.sim-orow'));
  for (const r of rows) {
    if (r.getAttribute('data-flip-key') === id) {
      const time = r.querySelector('.sim-orow-time');
      const label = r.querySelector('.mds-order-row-text');
      const first = r.querySelector('.mds-order-row-first, .mds-order-row-name');
      return {
        timeTop: time ? +time.getBoundingClientRect().top.toFixed(1) : null,
        timeText: time ? time.textContent : null,
        timeWeight: time ? getComputedStyle(time).fontWeight : null,
        labelTop: label ? +label.getBoundingClientRect().top.toFixed(1) : null,
        nameTop: first ? +first.getBoundingClientRect().top.toFixed(1) : null,
        rowH: +r.getBoundingClientRect().height.toFixed(1),
      };
    }
  }
  return null;
}
"""


def main():
    OUT.mkdir(exist_ok=True)
    dev = start_dev()
    try:
        if not wait_ready():
            print('no dev')
            return 1
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            ctx = browser.new_context(viewport={'width': 360, 'height': 740},
                                      device_scale_factor=1, has_touch=True, is_mobile=True)
            page = ctx.new_page()
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            # المالك + لوحة المحاكاة لتشغيل خط 200%
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
            page.wait_for_timeout(900)
            page.get_by_role('tab', name='الطلبات').click(timeout=10000)
            page.wait_for_timeout(900)
            result = {}
            result['tile100'] = page.evaluate(TILE)
            result['title'] = page.evaluate(TITLE)
            # صف 1192 في التقويم (اليوم 28/11)
            page.locator('.mds-month-cell-button[data-day="28/11/2026"]').first.click()
            page.wait_for_timeout(500)
            result['cal1192'] = page.evaluate(TIME_CAL, '1192')
            result['cal1198'] = page.evaluate(TIME_CAL, '1198')
            page.screenshot(path=str(OUT / 'cal-28-100.png'))
            # عرض القائمة
            page.locator('button[aria-label="اعرض كقائمة"]').first.click()
            page.wait_for_timeout(800)
            result['listTime'] = page.evaluate(TIME_LIST)
            # صف 1192 في القائمة تحديداً
            result['list1192'] = page.evaluate(TIME_LIST.replace(
                'const rows = Array.from(document.querySelectorAll(\'.mds-object-row\'));',
                "const rows = Array.from(document.querySelectorAll('.mds-object-row')).filter(r => r.textContent.includes('1192'));"))
            page.screenshot(path=str(OUT / 'list-100.png'))
            # خط 200%: صفحة جديدة (شاشة الأدوار) — الضغطة المطولة على
            # رقم النسخة تعمل هناك وحدها، ثم نعيد الدخول بالمالك
            page2 = ctx.new_page()
            page2.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page2.wait_for_timeout(600)
            badge = page2.locator('.sim-version').first
            badge.dispatch_event('pointerdown')
            page2.wait_for_timeout(700)
            sw = page2.get_by_role('switch', name='خط 200%')
            if sw.count():
                sw.click()
                page2.wait_for_timeout(600)
            page2.keyboard.press('Escape')
            page2.wait_for_timeout(400)
            if page2.locator('.mds-sheet').count() > 0:
                try:
                    page2.locator('.mds-sheet-scrim').first.click(timeout=1500)
                except Exception:
                    pass
                page2.wait_for_timeout(400)
            page2.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
            page2.wait_for_timeout(900)
            page2.get_by_role('tab', name='الطلبات').click(timeout=10000)
            page2.wait_for_timeout(900)
            # العرض محفوظ من الصفحة الأولى (قائمة) — عد إلى التقويم
            if page2.locator('.mds-month-grid--tile').count() == 0:
                page2.locator('button[aria-label="اعرض كتقويم"]').first.click()
                page2.wait_for_timeout(800)
            page2.locator('.mds-month-cell-button[data-day="28/11/2026"]').first.click()
            page2.wait_for_timeout(500)
            result['tile200'] = page2.evaluate(TILE)
            result['cal1192at200'] = page2.evaluate(TIME_CAL, '1192')
            page2.screenshot(path=str(OUT / 'cal-28-200.png'))
            page2.locator('button[aria-label="اعرض كقائمة"]').first.click()
            page2.wait_for_timeout(800)
            result['list1192at200'] = page2.evaluate(TIME_LIST.replace(
                'const rows = Array.from(document.querySelectorAll(\'.mds-object-row\'));',
                "const rows = Array.from(document.querySelectorAll('.mds-object-row')).filter(r => r.textContent.includes('1192'));"))
            page2.screenshot(path=str(OUT / 'list-200.png'))
            page2.close()
            import json
            print(json.dumps(result, ensure_ascii=False, indent=1))
            browser.close()
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:
            dev.kill()
    return 0


if __name__ == '__main__':
    sys.exit(main())
