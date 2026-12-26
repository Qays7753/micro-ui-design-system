#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""logo-after-role.py — البند 223 (أمر المالك 26/12/2026): حركة الشعار
تعمل بعد اختيار الدور على Chromium (رآها المنسق بالصورة) — أعيد فحصها
على WebKit بصور كل 120 مث بعد الضغط على الدور، ويصحّح نص البند بما
يُرى.
"""
import glob
import json
import os
import time

sys_path = '/home/z/my-project/micro-ui-design-system/ds/sim/tools'
import sys
sys.path.insert(0, sys_path)
from playwright.sync_api import sync_playwright

URL = 'http://127.0.0.1:5077/micro-ui-design-system/'
OUT = '/home/z/my-project/micro-ui-design-system/reports/logo-webkit/after-role'


def wk_env():
    installs = sorted(glob.glob(os.path.expanduser('~/.cache/ms-playwright/webkit-*')))
    sysdir = os.path.join(installs[-1], 'minibrowser-wpe', 'sys')
    for k, v in {
        'PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS': '1',
        'EGL_PLATFORM': 'surfaceless',
        'LIBGL_ALWAYS_SOFTWARE': '1',
        'LIBGL_ALWAYS_INDIRECT': '0',
        '__EGL_VENDOR_LIBRARY_DIRS': os.path.join(sysdir, 'egl_vendor'),
        'LIBGL_DRIVERS_PATH': os.path.join(sysdir, 'lib', 'dri'),
    }.items():
        os.environ.setdefault(k, v)


def main():
    wk_env()
    os.makedirs(OUT, exist_ok=True)
    result = {'engine': 'webkit', 'shots': []}
    with sync_playwright() as pw:
        browser = pw.webkit.launch()
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True,
                                  is_mobile=True, device_scale_factor=3, locale='ar')
        page = ctx.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)[:200]))
        page.goto(URL, wait_until='networkidle')
        page.evaluate('async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }')
        page.reload(wait_until='networkidle')
        page.wait_for_selector('[data-sim-role-screen]', timeout=15000)

        # قبل الضغط: البوابة على شاشة الأدوار؟
        before = page.evaluate('''() => Boolean(document.querySelector('.mds-micro-logo-opening'))''')

        # الضغط على الدور ثم صور كل 120 مث
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
        t0 = time.time()
        gate_seen_at = None
        gate_gone_at = None
        i = 0
        while time.time() - t0 < 8.0:
            ms = round((time.time() - t0) * 1000)
            gate = page.evaluate('''() => Boolean(document.querySelector('.mds-micro-logo-opening'))''')
            if gate and gate_seen_at is None:
                gate_seen_at = ms
            if gate_seen_at is not None and not gate and gate_gone_at is None:
                gate_gone_at = ms
            try:
                page.screenshot(path=f'{OUT}/f{i:02d}_{ms:04d}ms_{"gate" if gate else "nogate"}.png')
            except Exception:
                pass
            i += 1
            time.sleep(0.12)

        after = page.evaluate('''() => ({
            screen: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen') ?? null,
            gate: Boolean(document.querySelector('.mds-micro-logo-opening')),
            ask: Boolean(document.querySelector('button[aria-label="اسأل مايكرو"]')),
        })''')
        result['gate_on_role_screen_before_tap'] = before
        result['gate_seen_after_tap_ms'] = gate_seen_at
        result['gate_gone_after_tap_ms'] = gate_gone_at
        result['after'] = after
        result['page_errors'] = errors
        result['ok'] = gate_seen_at is not None and after['screen'] == 'today' and not errors
        browser.close()

    print(json.dumps(result, ensure_ascii=False, indent=1))
    path = '/home/z/my-project/micro-ui-design-system/reports/logo-webkit/after-role.json'
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as fh:
        json.dump(result, fh, ensure_ascii=False, indent=1)
    print('PROVEN' if result['ok'] else 'CHECK-DETAILS')


if __name__ == '__main__':
    main()
