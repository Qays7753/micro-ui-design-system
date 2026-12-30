#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-c3-panel-roles — جولة المكوّنات (الثالث، البند 1): كل دور يرى
اسمه هو في لوحة «حسابي» (MICRO-PANEL-2.0 §6)، ولا يظهر لغير صاحب
المشروع مشروع ليس له. تُشغَّل والمفاتيح مفتوحة محلياً (لا تُرفع).

لكل دور (المالك والسائق والمورد والمراجع والزائر) بلمس حقيقي على 360:
دخول الدور من صفحة السيناريوهات ← زر القائمة ← عنوان بطاقة الحساب
وسطرها وصفوف بطاقتها ← «مشاريعي وأعمالي» ← صفوف «مشاريعك».
"""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'reports' / 'c3-panel-roles' / 'probe.json'
PORT = 5198
results = []

ROWS = [
    ('owner', 'Zman Greens', 'Zman Greens', 'مها الفايز، مالك'),
    ('driver', 'عمر الزعبي', 'عمر الزعبي', 'السائق 1042'),
    ('supplier', 'مخبز الأصيل للجملة', 'مخبز الأصيل للجملة', 'مورد'),
    ('reviewer', 'مراجعة المنصة', 'يزن القضاة', 'مراجعة المنصة'),
    ('guest', 'بلا حساب', None, None),
]


def check(name, ok, detail=''):
    results.append({'check': name, 'ok': bool(ok), 'detail': str(detail)[:300]})
    print(('OK  ' if ok else 'FAIL') + ' ' + name + ((' - ' + str(detail)) if detail else ''))


def tap(page, locator, wait=600):
    locator.scroll_into_view_if_needed()
    b = locator.bounding_box()
    page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
    page.wait_for_timeout(wait)


def panel_text(page, sel):
    return page.evaluate(
        """(sel) => { const p = document.querySelector('.mds-side-panel'); return p ? [...p.querySelectorAll(sel)].map((e) => (e.textContent ?? '').trim()) : null; }""",
        sel,
    )


def main():
    import os
    env = dict(os.environ)
    env['VITE_MARKET_NEXT'] = '1'
    env['VITE_MONEY_NEXT'] = '1'
    dev = subprocess.Popen(['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
                           cwd=str(ROOT / 'ds' / 'sim'), env=env,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(60):
            try:
                urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
                break
            except Exception:  # noqa: BLE001
                time.sleep(1)
        else:
            raise SystemExit('dev server did not come up')
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            for role, row, title, sub in ROWS:
                ctx = browser.new_context(viewport={'width': 360, 'height': 740}, device_scale_factor=1,
                                          has_touch=True, is_mobile=True)
                page = ctx.new_page()
                page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
                page.evaluate("() => localStorage.clear()")
                page.reload(wait_until='networkidle')
                tap(page, page.get_by_text(row, exact=True).first, 1200)
                menu = page.get_by_role('button', name='القائمة')
                if menu.count() == 0:
                    check(f'{role}: لا مدخل للوحة (الزائر بلا لسان)', role == 'guest', 'no menu button')
                    ctx.close()
                    continue
                tap(page, menu.first, 900)
                got = panel_text(page, '.sim-apanel-account-name, .sim-apanel-account-sub')
                check(f'{role}: عنوان البطاقة «{title}»', got and got[0] == title, got)
                check(f'{role}: السطر «{sub}»', got and len(got) > 1 and got[1] == sub, got)
                rows = panel_text(page, '.sim-apanel-card--first .sim-apanel-row-title') or []
                if role == 'owner':
                    check('owner: صفوف البطاقة إعدادات المشروع وأدواتي', 'إعدادات المشروع' in rows and 'أدواتي' in rows, rows)
                elif role == 'driver':
                    check('driver: صف البطاقة «ملفي كسائق»', rows == ['ملفي كسائق'], rows)
                elif role == 'supplier':
                    check('supplier: صف البطاقة «إعلاناتي» وحده', rows == ['إعلاناتي'], rows)
                elif role == 'reviewer':
                    check('reviewer: بلا صفوف في البطاقة', rows == [], rows)
                # كل أسماء المشاريع لا تظهر في اللوحة لغير صاحب المشروع
                names = panel_text(page, '.sim-apanel-row-title, .sim-apanel-account-name') or []
                if role != 'owner':
                    check(f'{role}: لا اسم مشروع ليس له في اللوحة',
                          not any(n in ('Zman Greens', 'حلويات بيت الريف') for n in names), names)
                # K07
                tap(page, page.locator('.mds-side-panel button', has_text='مشاريعي وأعمالي').first, 900)
                k07 = page.evaluate(
                    """() => { const p = document.querySelector('.sim-ppage') ?? document.querySelector('.mds-side-panel'); if (!p) return null;
                             return { sections: [...p.querySelectorAll('.sim-ppage-section')].map((e) => (e.textContent ?? '').trim()),
                                      rows: [...p.querySelectorAll('.sim-ppage-row .sim-apanel-row-title')].map((e) => (e.textContent ?? '').trim()) }; }"""
                )
                if role == 'owner':
                    check('owner: K07 فيها مشاريعك والمشروعان', k07 is not None and 'مشاريعك' in k07['sections']
                          and 'Zman Greens' in k07['rows'] and 'حلويات بيت الريف' in k07['rows'], k07)
                else:
                    check(f'{role}: K07 بلا «مشاريعك» وبلا مشروع ليس له', k07 is not None and 'مشاريعك' not in k07['sections']
                          and not any(r in ('Zman Greens', 'حلويات بيت الريف') for r in k07['rows'])
                          and 'أعمال أخرى' in k07['sections'], k07)
                ctx.close()
            browser.close()
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:  # noqa: BLE001
            dev.kill()
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding='utf-8')
    bad = [r for r in results if not r['ok']]
    print(f'\n{len(results) - len(bad)} ok, {len(bad)} failed')
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
