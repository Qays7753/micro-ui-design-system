#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تشخيص وضع الأسبوع: قياس الشريط اللاصق وقص جذر الشبكة تحت حافة الطيّ."""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path('/home/z/micro-ui-design-system')
SIM = ROOT / 'ds' / 'sim'
PORT = 5173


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
  const r = (el) => { const b = el.getBoundingClientRect(); return {t: +b.top.toFixed(1), b: +b.bottom.toFixed(1), h: +b.height.toFixed(1), w: +b.width.toFixed(1)}; };
  const bar = document.querySelector('.sim-screen > .mds-context-bar');
  const tools = document.querySelector('.sim-ordcal-tools');
  const cal = document.querySelector('.sim-ordcal-cal');
  const grid = document.querySelector('.mds-month-grid--tile');
  const names = grid?.querySelector('.mds-month-days');
  const rows = grid ? Array.from(grid.querySelectorAll('.mds-month-week')) : [];
  const handle = grid?.querySelector('.mds-month-collapse');
  const hd = document.querySelector('.sim-ordcal-hd');
  const firstRow = document.querySelector('.sim-orow');
  const out = {
    scrollY: window.scrollY,
    bar: bar ? r(bar) : null,
    tools: tools ? r(tools) : null,
    cal: cal ? r(cal) : null,
    grid: grid ? r(grid) : null,
    names: names ? r(names) : null,
    rows: rows.length ? rows.map(r) : [],
    handle: handle ? r(handle) : null,
    hd: hd ? r(hd) : null,
    firstRow: firstRow ? r(firstRow) : null,
    clip: grid ? grid.style.getPropertyValue('--mds-month-clip') : null,
    bodyClip: grid ? getComputedStyle(grid.querySelector('.mds-month-body')).clipPath : null,
    rootClip: grid ? getComputedStyle(grid).clipPath : null,
    foldWeek: grid ? grid.hasAttribute('data-fold-week') : null,
    computedVars: {},
  };
  const body = document.querySelector('.sim-ordcal');
  if (body) {
    const cs = getComputedStyle(body);
    out.computedVars = {
      barH: cs.getPropertyValue('--sim-ordcal-bar-h').trim(),
      toolsH: cs.getPropertyValue('--sim-ordcal-tools-h').trim(),
      bandH: cs.getPropertyValue('--sim-ordcal-band-h').trim(),
    };
  }
  if (hd) {
    const b = hd.getBoundingClientRect();
    const el = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
    out.hitTitle = el ? (el.className && typeof el.className === 'string' ? el.className : el.tagName) : null;
    out.hitTitleInGrid = el ? !!el.closest('.mds-month-grid, .sim-ordcal-cal') : null;
  }
  if (firstRow) {
    const b = firstRow.getBoundingClientRect();
    const el = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
    out.hitRow = el ? (el.className && typeof el.className === 'string' ? el.className : el.tagName) : null;
    out.hitRowInGrid = el ? !!el.closest('.mds-month-grid, .sim-ordcal-cal') : null;
  }
  return out;
}
"""


def main():
    dev = start_dev()
    try:
        if not wait_ready():
            print('dev server did not come up')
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
            page.get_by_text('الطلبات', exact=True).click(timeout=10000)
            page.wait_for_timeout(900)
            result = {}
            result['open'] = page.evaluate(MEASURE)
            page.evaluate("() => { const d = document.scrollingElement; d.scrollTop = d.scrollHeight; }")
            page.wait_for_timeout(400)
            result['deep'] = page.evaluate(MEASURE)
            page.evaluate("() => { document.scrollingElement.scrollTop = 0; }")
            page.wait_for_timeout(500)
            result['top'] = page.evaluate(MEASURE)
            page.locator('.mds-month-collapse').first.click(timeout=5000)
            page.wait_for_timeout(900)
            result['week'] = page.evaluate(MEASURE)
            print(json.dumps(result, ensure_ascii=False, indent=1))
            page.screenshot(path='/tmp/diag-week.png')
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
