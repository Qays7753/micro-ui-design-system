#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""لقطة سريعة لشاشة الطلبات (تقويم/قائمة) على chromium عبر Playwright."""
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path('/home/z/my-project/micro-ui-design-system')
SIM = ROOT / 'ds' / 'sim'
PORT = 5183
OUT = Path('/tmp/ord-shots')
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
            # شاشة اختيار الدور: ادخل كمالك
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
            page.wait_for_timeout(1200)
            # تبويب الطلبات
            page.get_by_role('tab', name='الطلبات').click(timeout=10000)
            page.wait_for_timeout(1200)
            page.screenshot(path=str(OUT / 'calendar.png'))
            # بدّل إلى عرض القائمة
            btn = page.locator('button[aria-label="اعرض كقائمة"]')
            if btn.count():
                btn.first.tap()
                page.wait_for_timeout(1200)
                page.screenshot(path=str(OUT / 'list.png'))
            # عُد للتقويم (للعمليات اللاحقة)
            print('shots done:', sorted(p.name for p in OUT.iterdir()))
        return 0
    finally:
        proc.terminate()


if __name__ == '__main__':
    sys.exit(main())
