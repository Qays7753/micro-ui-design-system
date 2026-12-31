#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-c3-photo-sheet — ورقة «صورة المشروع» (K04) في اللوحة الحية بلمس
حقيقي على 360×740 chromium (جولة المكوّنات، الثالث، البند 3): الصفوف
الثلاثة تعمل — الاختيار يضع صورة نموذجية ويغلق الورقة، والحذف مع صورة فقط
وبتأكيد ويعيد الرسم. المدخل ‎?panel=k04 (PANEL_NEXT_READY مفتوح محلياً).
الاستعمال: uv run python tools/ds-gates/probe-c3-photo-sheet.py --port 5196 --out reports/c3-item3/photo-sheet.json
"""
import argparse
import json
import os
import subprocess
import sys
import time
import urllib.request
from pathlib import Path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--root', default=None)
    ap.add_argument('--port', type=int, required=True)
    ap.add_argument('--out', required=True)
    args = ap.parse_args()
    root = Path(args.root) if args.root else Path(__file__).resolve().parents[2]
    env = dict(os.environ)
    env['VITE_MARKET_NEXT'] = '1'
    env['VITE_MONEY_NEXT'] = '1'
    dev = subprocess.Popen(['npm', 'run', 'dev', '--', '--port', str(args.port), '--strictPort'],
                           cwd=str(root / 'ds' / 'sim'), env=env,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
    checks = []

    def check(name, ok, detail=None):
        checks.append({'check': name, 'ok': bool(ok), 'detail': detail})

    try:
        for _ in range(60):
            try:
                urllib.request.urlopen(f'http://localhost:{args.port}/', timeout=2)
                break
            except Exception:  # noqa: BLE001
                time.sleep(1)
        else:
            raise SystemExit('dev server did not come up')
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            ctx = browser.new_context(viewport={'width': 360, 'height': 740}, device_scale_factor=1,
                                      has_touch=True, is_mobile=True)
            page = ctx.new_page()
            page.goto(f'http://localhost:{args.port}/?panel=k04', wait_until='networkidle')
            page.evaluate('() => localStorage.clear()')
            page.reload(wait_until='networkidle')
            page.wait_for_timeout(1200)

            def tap_text(name, wait=900):
                loc = page.locator('.mds-sheet button', has_text=name).first
                loc.scroll_into_view_if_needed()
                b = loc.bounding_box()
                page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
                page.wait_for_timeout(wait)

            def rows():
                return page.evaluate("() => [...document.querySelectorAll('.mds-sheet button')].map((b) => (b.textContent || '').trim()).filter(Boolean)")

            def logo_img():
                return page.evaluate("() => { const i = document.querySelector('.sim-apanel-avatar img, .sim-ppage-photo-lg img, .sim-apanel-photo-head img'); return i ? (i.getAttribute('src') || '').slice(0, 30) : null; }")

            r0 = rows()
            check('1-rows-present', 'صوّر الآن' in r0 and 'اختر من الصور' in r0, r0)
            check('2-no-delete-without-photo', 'احذف الصورة' not in r0, r0)
            tap_text('اختر من الصور')
            page.wait_for_timeout(400)
            check('3-sheet-closed-after-pick', page.evaluate("() => !document.querySelector('.sim-apanel-photo-card')"))
            # مدخل القياس بلا دور (الحرف في الأفاتار) — الصورة الموضوعة يثبتها
            # صف الحذف في الورقة عند إعادة فتحها (الفحص 5) وعودتها إلى الرسم (8).
            # K08 ← «غيّر الصورة» يعيد فتح الورقة؛ الآن صف الحذف موجود
            loc = page.locator('.mds-side-panel button', has_text='إعدادات المشروع').first
            loc.scroll_into_view_if_needed()
            b = loc.bounding_box()
            page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
            page.wait_for_timeout(1300)
            loc = page.locator('button', has_text='غيّر الصورة').first
            loc.scroll_into_view_if_needed()
            b = loc.bounding_box()
            page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
            page.wait_for_timeout(1000)
            r1 = rows()
            check('4-delete-row-with-photo (الصورة وُضعت)', 'احذف الصورة' in r1, r1)
            tap_text('احذف الصورة')
            confirm_text = page.evaluate("() => (document.querySelector('.mds-confirm-sheet')?.textContent || '')")
            check('5-confirm-shown', 'احذف الصورة؟' in confirm_text, confirm_text[:80])
            tap_text('احذف الصورة')
            page.wait_for_timeout(600)
            check('6-confirm-gone', page.evaluate("() => !document.querySelector('.mds-confirm-sheet') && !document.querySelector('.sim-apanel-photo-card')"))
            check('7-photo-back-to-drawing', logo_img() is None, logo_img())
            # يعود رسم الحرف: العلامة بلا img
            check('8-no-overflow', page.evaluate("() => document.documentElement.scrollWidth <= innerWidth"))
            browser.close()
    except Exception as e:  # noqa: BLE001
        checks.append({'check': 'error', 'ok': False, 'detail': str(e)[:300]})
    finally:
        try:
            os.killpg(os.getpgid(dev.pid), 15)
        except Exception:  # noqa: BLE001
            dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:  # noqa: BLE001
            dev.kill()
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    passed = sum(1 for c in checks if c['ok'])
    out.write_text(json.dumps({'passed': passed, 'total': len(checks), 'checks': checks}, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({'passed': passed, 'total': len(checks), 'failed': [c for c in checks if not c['ok']]}, ensure_ascii=False, indent=1))
    return 0 if passed == len(checks) and checks else 1


if __name__ == '__main__':
    sys.exit(main())
