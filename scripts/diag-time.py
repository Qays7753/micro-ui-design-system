#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""قياس تشريح الوقت في عرضي التقويم والقائمة + موضع نقطة البلاطة."""
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path('/home/z/micro-ui-design-system')
SIM = ROOT / 'ds' / 'sim'
PORT = 5182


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


MEASURE = r"""
(sel) => {
  const el = document.querySelector(sel);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const cs = getComputedStyle(el);
  return { t: +r.top.toFixed(1), b: +r.bottom.toFixed(1), l: +r.left.toFixed(1),
           w: +r.width.toFixed(1), h: +r.height.toFixed(1),
           font: cs.fontFamily.slice(0, 20), size: cs.fontSize, weight: cs.fontWeight,
           dir: cs.direction, text: el.textContent };
}
"""

GRID = r"""
() => {
  const grid = document.querySelector('.mds-month-grid--tile');
  if (!grid) return null;
  const cell = grid.querySelector('.mds-month-cell');
  const tile = grid.querySelector('.mds-month-tile');
  const num = tile ? tile.querySelector('.mds-month-mark-number') : null;
  const dots = tile ? tile.querySelector('.mds-month-dots') : null;
  const dot = tile ? tile.querySelector('.mds-month-dot') : null;
  const r = (el) => el ? el.getBoundingClientRect() : null;
  const cellR = r(cell), tileR = r(tile), numR = r(num), dotsR = r(dots), dotR = r(dot);
  const numCS = num ? getComputedStyle(num) : null;
  const out = {};
  if (cellR) out.cell = { h: +cellR.height.toFixed(1), t: +cellR.top.toFixed(1) };
  if (tileR) out.tile = { t: +tileR.top.toFixed(1), b: +tileR.bottom.toFixed(1), h: +tileR.height.toFixed(1) };
  if (numR) out.num = { t: +numR.top.toFixed(1), b: +numR.bottom.toFixed(1), h: +numR.height.toFixed(1), line: numCS.lineHeight, size: numCS.fontSize };
  if (dotsR) out.dots = { t: +dotsR.top.toFixed(1), b: +dotsR.bottom.toFixed(1) };
  if (dotR) out.dot = { t: +dotR.top.toFixed(1), b: +dotR.bottom.toFixed(1), d: +dotR.width.toFixed(1) };
  if (tileR && dotR) out.dotToEdge = +(tileR.bottom - dotR.bottom).toFixed(1);
  return out;
}
"""


def main():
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
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
            page.wait_for_timeout(900)
            page.get_by_role('tab', name='الطلبات').click(timeout=10000)
            page.wait_for_timeout(900)
            # عرض التقويم: وقت أول صف في قائمة اليوم
            cal_time = page.evaluate(MEASURE, '.sim-orow-time')
            print('وقت التقويم:', cal_time)
            print('شبكة اليوم:', page.evaluate(GRID))
            # اذهب إلى 28/11 (يوم 1192)
            page.locator('.mds-month-cell-button[data-day="28/11/2026"]').first.click()
            page.wait_for_timeout(500)
            rows = page.evaluate("""() => Array.from(document.querySelectorAll('.sim-orow')).map((r) => {
                const t = r.querySelector('.sim-orow-time');
                const label = r.querySelector('.mds-order-row-text__label, .mds-order-row-text');
                return { id: r.getAttribute('data-flip-key'), timeText: t ? t.textContent : null,
                         timeTop: t ? t.getBoundingClientRect().top : null,
                         labelTop: label ? label.getBoundingClientRect().top : null,
                         rowH: r.getBoundingClientRect().height };
            })""")
            print('صفوف التقويم 28/11:', rows)
            # إلى عرض القائمة
            page.locator('button[aria-label="اعرض كقائمة"]').first.click()
            page.wait_for_timeout(800)
            # صف 1192 في القائمة
            row = page.evaluate("""() => {
                const rows = Array.from(document.querySelectorAll('.mds-object-row'));
                for (const r of rows) {
                    if (r.textContent.includes('1192')) {
                        const value = r.querySelector('.mds-object-row-value');
                        const label = r.querySelector('.mds-object-row-text__label, [class*="label"]');
                        const cap = r.querySelector('.mds-object-row-caption, [class*="caption"]');
                        return {
                            rowH: r.getBoundingClientRect().height,
                            value: value ? { text: value.textContent, top: value.getBoundingClientRect().top,
                                             left: value.getBoundingClientRect().left,
                                             weight: getComputedStyle(value).fontWeight,
                                             size: getComputedStyle(value).fontSize } : null,
                            labelTop: label ? label.getBoundingClientRect().top : null,
                            labelText: label ? label.textContent : null,
                            capTop: cap ? cap.getBoundingClientRect().top : null,
                            text: r.textContent.slice(0, 80),
                        };
                    }
                }
                return null;
            }""")
            print('صف 1192 في القائمة:', row)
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
