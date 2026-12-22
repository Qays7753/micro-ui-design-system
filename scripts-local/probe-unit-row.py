#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
probe-unit-row.py — الجزء 4: تحقق في المتصفح أن اختيار الوحدة «طقم» في
محرر الإعلان (S-05 خطوة 2) يغيّر تسمية حقل السعر إلى «سعر الطقم» — قبل
لمس الاختبار (السبب المرجح: صف الوحدة صار ObjectRow يستجيب لأحداث
المؤشر والاختبار يضغطه بـfireEvent.click).
"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / 'tools' / 'ds-gates'))
import importlib.util  # noqa: E402

spec = importlib.util.spec_from_file_location('probe_ghost', REPO / 'tools' / 'ds-gates' / 'probe-ghost-frames.py')
probe_ghost = importlib.util.module_from_spec(spec)
spec.loader.exec_module(probe_ghost)

from playwright.sync_api import sync_playwright  # noqa: E402

PORT = 4177


def main() -> int:
    dev = probe_ghost.start_dev()
    try:
        if not probe_ghost.wait_ready():
            print('dev server did not come up')
            return 1
        probe_ghost.apply_webkit_env()
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            ctx = browser.new_context(viewport={'width': 360, 'height': 780}, device_scale_factor=1)
            page = ctx.new_page()
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            # دور المورد الموثوق.
            page.get_by_text('مخبز الأصيل للجملة', exact=True).click(timeout=20000)
            page.wait_for_timeout(900)
            page.get_by_role('tab', name='إعلاناتي').click()
            page.wait_for_timeout(700)
            page.get_by_role('button', name='أضف إعلاناً').click()
            page.wait_for_timeout(800)
            # الخطوة 1: صورة وعنوان وقسم وحالة ووصف.
            page.get_by_role('button', name='أضف صورة (0)').click()
            page.wait_for_timeout(400)
            page.get_by_label('العنوان').fill('قوالب كيك ألمنيوم مقاس 8 بوصة')
            page.get_by_text('القسم', exact=True).click()
            page.wait_for_timeout(600)
            page.get_by_text('التغليف والتعبئة', exact=True).click()
            page.wait_for_timeout(400)
            page.get_by_text('أكواب وأوعية', exact=True).click()
            page.wait_for_timeout(400)
            page.get_by_text('جديد', exact=True).first.click()
            page.wait_for_timeout(300)
            page.get_by_label('الوصف').fill('قوالب ألمنيوم لخبز الكيك مقاس 8 بوصة، طقم 100 قالب.')
            page.get_by_role('button', name='التالي').click()
            page.wait_for_timeout(700)
            assert page.get_by_text('الخطوة 2 من 3').count() > 0, 'لم تصل الخطوة 2'
            # الخطوة 2: سعر ثابت ثم فتح ورقة الوحدات واختيار «طقم».
            page.get_by_text('سعر ثابت — سعر واحد للوحدة').click()
            page.wait_for_timeout(300)
            label_before = page.evaluate(
                "() => [...document.querySelectorAll('.mds-amount-field label, .mds-text-field label, .mds-amount-field [class*=label]')]"
                ".map((n) => n.textContent.trim())")
            page.get_by_text('وحدة البيع', exact=True).click()
            page.wait_for_timeout(600)
            # صف الوحدة «طقم» — نقرة حقيقية واحدة (click من playwright
            # يرسل أحداث مؤشر كاملة).
            page.get_by_role('button', name='طقم').first.click()
            page.wait_for_timeout(600)
            label_after = page.evaluate(
                "() => [...document.querySelectorAll('.mds-amount-field label, .mds-text-field label, .mds-amount-field [class*=label]')]"
                ".map((n) => n.textContent.trim())")
            sheet_open = page.evaluate("() => document.querySelector('.mds-sheet') !== null")
            unit_in_row = page.evaluate(
                "() => { const el = [...document.querySelectorAll('[role=button], button')]"
                ".find((n) => (n.textContent || '').includes('وحدة البيع'));"
                " return el ? el.textContent.trim() : null; }")
            print(f'label_before={label_before!r}')
            print(f'label_after={label_after!r}')
            print(f'unit_row={unit_in_row!r}')
            print(f'sheet_still_open={sheet_open}')
            ok = any('سعر الطقم' in t for t in (label_after or []))
            print('OK   اختيار «طقم» يغيّر التسمية إلى «سعر الطقم»' if ok else 'FAIL التسمية لم تتغير')
            ctx.close()
            browser.close()
            return 0 if ok else 2
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:
            dev.kill()


if __name__ == '__main__':
    sys.exit(main())
