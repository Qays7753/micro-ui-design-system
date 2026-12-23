#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تشخيص مسار نموذج «بيع أو طلب» خطوة بخطوة على يوم ماضٍ."""
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path('/home/z/micro-ui-design-system')
SIM = ROOT / 'ds' / 'sim'
PORT = 5181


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


def shot(page, name):
    page.screenshot(path=f'/tmp/form-{name}.png')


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
            # إلى فبراير 2026 ثم 10/02
            for _ in range(9):
                page.locator('button[aria-label="الشهر السابق"]').first.click()
                page.wait_for_timeout(120)
            page.wait_for_timeout(400)
            page.locator('.mds-month-cell-button[data-day="10/02/2026"]').first.click()
            page.wait_for_timeout(400)
            shot(page, '0-day')
            # +
            page.locator('button[aria-label^="أضف طلباً"]').first.click()
            page.wait_for_timeout(700)
            shot(page, '1-form-open')
            print('ورقة:', page.locator('.mds-sheet').count(), 'اسمها:',
                  (page.locator('.mds-sheet__title').first.inner_text() if page.locator('.mds-sheet__title').count() else '?'))
            # إضافة منتج
            page.get_by_role('button', name='إضافة منتج', exact=True).click()
            page.wait_for_timeout(500)
            shot(page, '2-picking')
            page.get_by_label('البحث').fill('مسبار طي 1')
            page.wait_for_timeout(250)
            shot(page, '3-query')
            page.get_by_role('button', name='مسبار طي 1 — وصف نصي', exact=True).click()
            page.wait_for_timeout(600)
            shot(page, '4-editline')
            page.get_by_label('سعر البيع للوحدة').fill('10')
            page.wait_for_timeout(200)
            print('حفظ ActionBar عدد:', page.get_by_role('button', name='حفظ', exact=True).count())
            page.get_by_role('button', name='حفظ', exact=True).first.click()
            page.wait_for_timeout(600)
            shot(page, '5-after-line')
            print('حقل اسم العميل عدد:', page.get_by_label('اسم العميل').count())
            print('نص الورقة:', page.locator('.mds-sheet').first.inner_text()[:500].replace('\n', ' | '))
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
