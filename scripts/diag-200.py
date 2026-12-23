#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تشخيص: من يلتقط النقر عند خلية 28/11 بخط 200%."""
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path('/home/z/micro-ui-design-system')
SIM = ROOT / 'ds' / 'sim'
PORT = 5184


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
            page.wait_for_timeout(600)
            badge = page.locator('.sim-version').first
            badge.dispatch_event('pointerdown')
            page.wait_for_timeout(700)
            page.get_by_role('switch', name='خط 200%').click()
            page.wait_for_timeout(600)
            page.keyboard.press('Escape')
            page.wait_for_timeout(400)
            if page.locator('.mds-sheet').count() > 0:
                try:
                    page.locator('.mds-sheet-scrim').first.click(timeout=1500)
                except Exception:
                    pass
                page.wait_for_timeout(400)
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
            page.wait_for_timeout(900)
            page.get_by_role('tab', name='الطلبات').click(timeout=10000)
            page.wait_for_timeout(2500)
            info = page.evaluate("""() => {
                const cell = document.querySelector('.mds-month-cell-button[data-day="28/11/2026"]');
                if (!cell) return {cell: null};
                const r = cell.getBoundingClientRect();
                const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
                const el = document.elementFromPoint(cx, cy);
                const grid = document.querySelector('.mds-month-grid--tile');
                const cal = document.querySelector('.sim-ordcal-cal');
                const gr = grid.getBoundingClientRect();
                const cs = getComputedStyle(grid);
                const calCS = getComputedStyle(cal);
                return {
                    cell: {t: r.top, b: r.bottom, l: r.left},
                    hit: el ? (el.className || el.tagName) : null,
                    hitInCell: el ? cell.contains(el) : null,
                    hitChain: (() => { const p = []; let n = el; while (n && p.length < 5) { p.push(n.className || n.tagName); n = n.parentElement; } return p; })(),
                    grid: {t: gr.top, b: gr.bottom, clip: grid.style.getPropertyValue('--mds-month-clip'), clipPath: cs.clipPath, pe: cs.pointerEvents},
                    cal: {pe: calCS.pointerEvents, pos: calCS.position},
                    scrollY: window.scrollY,
                    docH: document.documentElement.scrollHeight,
                };
            }""")
            import json
            print(json.dumps(info, ensure_ascii=False, indent=1))
            page.screenshot(path='/tmp/dbg-200.png')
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
