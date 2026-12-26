#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""logo-webkit-probe.py — حركة الشعار على WebKit (أمر المالك 26/12/2026،
الجزء 3): لم تُفحص 0.20.2 عليه —
1. الفتح: بوابة الشعار (LogoGate — MicroLogo open-*) تركب عند التحميل
   البارد وتنتهي (onEnd) وتختفي، وشاشة الأدوار تعمل بعدها.
2. زر «اسأل»: علامة الشعار على زر اسأل مايكرو في الشريط — حية (عنصر
   الرسم موجود) واللمسة تفتح المحادثة.
3. العودة من المحادثة: الإغلاق يعيد الشاشة، والبوابة لا تعود، وعلامة
   الزر باقية، وبلا أخطاء صفحة في الرحلة كلها.
"""
import glob
import json
import os
import sys
import time

sys.path.insert(0, '/home/z/my-project/micro-ui-design-system/ds/sim/tools')
from playwright.sync_api import sync_playwright

URL = 'http://127.0.0.1:5077/micro-ui-design-system/'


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
    out = {'engine': 'webkit', 'steps': []}
    with sync_playwright() as pw:
        browser = pw.webkit.launch()
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True,
                                  is_mobile=True, device_scale_factor=3, locale='ar',
                                  reduced_motion='no-preference')
        page = ctx.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)[:200]))

        # ── 1. الفتح ────────────────────────────────────────────────
        # سياق جديد بلا تسجيل خدمة ولا تخزين: أول تحميل بارد هو الفتح
        # الحقيقي (open-first) — لا goto قبله يستهلك زيارة الأول.
        t0 = time.time()
        page.goto(URL, wait_until='domcontentloaded')
        gate_at_start = None
        # أول إطار: البوابة فوق شاشة الأدوار (الطبقة نفسها لا تمسك اللمس)
        for _ in range(160):
            gate_at_start = page.evaluate('''() => Boolean(
                document.querySelector('.mds-micro-logo--lockup'))''')
            if gate_at_start:
                break
            page.wait_for_timeout(25)
        gate_ms = round((time.time() - t0) * 1000)
        # تنتهي وحدها (onEnd) — بلا نقر: أقصى مدة الحركة الكاملة + سماحة
        ended = False
        for _ in range(100):
            ended = not page.evaluate('''() => Boolean(
                document.querySelector('.mds-micro-logo--lockup'))''')
            if ended:
                break
            page.wait_for_timeout(100)
        end_ms = round((time.time() - t0) * 1000)
        roles_ok = page.evaluate('''() => Boolean(
            document.querySelector('[data-sim-role-screen]')) &&
            [...document.querySelectorAll('[data-sim-role-screen] .mds-object-row')].length >= 5''')
        out['steps'].append({
            'step': 'الفتح: البوابة تركب فوق شاشة الأدوار',
            'ok': bool(gate_at_start) and roles_ok,
            'detail': f'البوابة ظهرت بعد {gate_ms}مث — شاشة الأدوار تحتها بصفوفها ({roles_ok})',
        })
        out['steps'].append({
            'step': 'الفتح: الحركة تنتهي وتختفي البوابة وحدها',
            'ok': bool(ended) and end_ms < 10000,
            'detail': f'انتهت بعد {end_ms}مث من التحميل (الحركة المصممة ≈3ث + سماحة البطء 10ث)',
        })

        # ── 2. زر «اسأل» ────────────────────────────────────────────
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
        page.wait_for_selector('.mds-context-bar', timeout=10000)
        time.sleep(3.2)
        page.evaluate('() => { const s = document.querySelector(".mds-sheet"); if (s) { const b = s.querySelector(".mds-sheet-close button") || [...s.querySelectorAll("button")].find((x) => /إغلاق|رجوع/.test(x.textContent)); if (b) b.click(); } }')
        time.sleep(0.5)
        ask_state = page.evaluate('''() => {
            const btn = document.querySelector('button[aria-label="اسأل مايكرو"]');
            if (!btn) return { found: false };
            const mark = btn.querySelector('.mds-micro-logo, svg');
            const r = btn.getBoundingClientRect();
            return { found: true, hasMark: Boolean(mark), w: Math.round(r.width), h: Math.round(r.height) };
        }''')
        out['steps'].append({
            'step': 'زر «اسأل»: علامة الشعار حية على الزر في الشريط',
            'ok': bool(ask_state.get('found') and ask_state.get('hasMark')),
            'detail': f"الزر موجود ({ask_state.get('found')}) وعلامته ({ask_state.get('hasMark')}) بمقاس {ask_state.get('w')}×{ask_state.get('h')}",
        })
        # اللمسة تفتح المحادثة
        page.locator('button[aria-label="اسأل مايكرو"]').first.tap()
        time.sleep(1.2)
        chat_open = page.evaluate('''() => Boolean(
            document.querySelector('.mds-ask-panel, [role="dialog"][aria-label*="اسأل"]')) ||
            Boolean([...document.querySelectorAll('.mds-sheet')].length)''')
        out['steps'].append({
            'step': 'زر «اسأل»: اللمسة تفتح المحادثة',
            'ok': bool(chat_open),
            'detail': f'المحادثة مفتوحة ({chat_open})',
        })

        # ── 3. العودة من المحادثة ───────────────────────────────────
        page.locator('button[aria-label="أغلق اسأل مايكرو"], .mds-sheet button:has-text("أغلق")').first.tap(timeout=4000)
        time.sleep(1.2)
        after = page.evaluate('''() => ({
            screen: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen') ?? null,
            gate: Boolean(document.querySelector('.mds-micro-logo--lockup')),
            ask: Boolean(document.querySelector('button[aria-label="اسأل مايكرو"]')),
            sheets: document.querySelectorAll('.mds-sheet').length,
        })''')
        out['steps'].append({
            'step': 'العودة من المحادثة: الشاشة عادت والبوابة لم تعد وعلامة الزر باقية',
            'ok': after['screen'] == 'today' and not after['gate'] and after['ask'] and after['sheets'] == 0,
            'detail': f"الشاشة {after['screen']} · البوابة {after['gate']} · زر اسأل {after['ask']} · أوراق {after['sheets']}",
        })
        out['page_errors'] = errors
        out['ok'] = all(s['ok'] for s in out['steps']) and not errors
        browser.close()

    print(json.dumps(out, ensure_ascii=False, indent=1))
    path = '/home/z/my-project/micro-ui-design-system/reports/logo-webkit/probe.json'
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1)
    print('PROVEN' if out['ok'] else 'FAILED')


if __name__ == '__main__':
    main()
