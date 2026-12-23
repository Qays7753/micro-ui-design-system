#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""لقطات الجزء 2.4: الشهر ومنتصف الطيّ والأسبوع — بجانب صورة المرجع."""
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path('/home/z/micro-ui-design-system')
SIM = ROOT / 'ds' / 'sim'
PORT = 5200
OUT = ROOT / 'logs' / 'ordcal-image'


def start_dev():
    return subprocess.Popen(['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
                            cwd=SIM, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def wait_ready():
    for _ in range(200):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


def main():
    OUT.mkdir(parents=True, exist_ok=True)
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
            page.wait_for_timeout(1200)
            page.evaluate("() => window.scrollTo(0, 0)")
            page.wait_for_timeout(600)
            # 1) الشهر
            page.screenshot(path=str(OUT / 'month-360.png'))
            # 2) منتصف الطيّ: إصبع ممسوك بالـCDP يرفع نصف D ثم لقطة تحت الإصبع
            cdp = ctx.new_cdp_session(page)
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': 180, 'y': 600}]})
            for i in range(1, 11):
                cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': 180, 'y': 600 - i * 10}]})
                page.wait_for_timeout(16)
            page.wait_for_timeout(200)
            page.screenshot(path=str(OUT / 'midfold-360.png'))
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
            cdp.detach()
            page.wait_for_timeout(700)
            # 3) الأسبوع (اكتمال الاكتئاب بعد الإفلات)
            page.screenshot(path=str(OUT / 'week-360.png'))
            browser.close()
        print('OK:', list(x.name for x in OUT.glob('*.png')))
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:
            dev.kill()
    return 0


if __name__ == '__main__':
    sys.exit(main())
