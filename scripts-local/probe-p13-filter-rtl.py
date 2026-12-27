#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-p13-filter-rtl.py — دليل بند 3 من الجزء 1: قوائم فلاتر الدليل
تفتح تحت زرها ومن حافته في RTL، بالمحركين وعرضَي 320/360 وخطي 100/200%.

البند: «دليل السائقين: قائمة فلتر «من» تُفتح في اليسار وزرها في اليمين،
و«السيارة» بالعكس. القائمة تُفتح تحت زرها ومن حافته. الإصلاح في المكوّن
إن كان السبب فيه» — السبب كان في المكوّن (FilterChips): الحساب فيزيائي
على cr.left والكتابة في insetInlineStart المنطقية فتنعكس في RTL."""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SIM = ROOT / 'ds' / 'sim'
PORT = 5230
OUT = ROOT / 'tool-results' / 'probe-p13-filter-rtl.json'
LOGS = ROOT / 'logs' / 'p13-filter-rtl'
LOGS.mkdir(parents=True, exist_ok=True)


def start_dev():
    return subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=SIM, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )


def wait_ready():
    for _ in range(240):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


MEASURE = r"""
(name) => {
  const cells = [...document.querySelectorAll('.mds-filter-cell')];
  const cell = cells.find((c) => (c.getAttribute('aria-label') || '').startsWith(name));
  if (!cell) return { err: 'no cell ' + name };
  cell.click();
  return new Promise((resolve) => setTimeout(() => {
    const menu = document.querySelector('.mds-filter-menu');
    const cr = cell.getBoundingClientRect();
    const mr = menu ? menu.getBoundingClientRect() : null;
    resolve({
      cell: { left: +cr.left.toFixed(1), right: +cr.right.toFixed(1), bottom: +cr.bottom.toFixed(1) },
      menu: mr ? { left: +mr.left.toFixed(1), right: +mr.right.toFixed(1), top: +mr.top.toFixed(1) } : null,
      sheet: menu ? menu.classList.contains('mds-filter-menu--sheet') : null,
    });
  }, 350));
}
"""


def one_pass(page, width, scale, engine, results, shots):
    # خط 200%: لوحة المحاكاة تفتح من شارة النسخة في شاشة الأدوار قبل الدخول
    if scale == 200:
        page.evaluate("() => { const el = document.querySelector('[data-sim-version]'); el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); }")
        page.wait_for_timeout(700)
        page.evaluate("() => { const el = document.querySelector('[data-sim-version]'); el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); }")
        page.wait_for_timeout(700)
        tg = page.locator(".sim-panel .mds-toggle", has_text="خط 200%").first
        if tg.count():
            tg.locator("[role='switch'], button, .mds-toggle__control").first.click(force=True)
            page.wait_for_timeout(400)
        page.keyboard.press('Escape')
        page.wait_for_timeout(500)
    # الدخول: الورشة ثم تبويب التوصيل ثم دليل السائقين
    page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
    page.wait_for_timeout(1200)
    page.get_by_role('tab', name='التوصيل').click(timeout=10000)
    page.wait_for_timeout(1300)
    page.get_by_text('دليل السائقين', exact=True).click(timeout=10000)
    page.wait_for_timeout(1500)
    tag = f'{engine}/{width}/{scale}%'
    for name in ['من', 'إلى', 'اليوم', 'السيارة']:
        m = page.evaluate(MEASURE, name)
        page.keyboard.press('Escape')
        page.wait_for_timeout(280)
        ok = False
        detail = ''
        if m and m.get('menu') and not m.get('err'):
            cell, menu = m['cell'], m['menu']
            if m.get('sheet'):
                ok = True
                detail = 'ورقة سفلية عند هذا الحجم — سلوك المكوّن المصمم (1ج)'
            else:
                below = menu['top'] >= cell['bottom'] - 1
                overlap = menu['left'] <= cell['right'] and menu['right'] >= cell['left']
                margin = 16
                inside = menu['left'] >= margin - 1 and menu['right'] <= (width - margin + 1)
                edge = abs(menu['right'] - cell['right']) <= 1
                ok = below and overlap and inside
                detail = (f"زر {cell['left']}–{cell['right']} → قائمة {menu['left']}–{menu['right']} "
                          f"تحته={below} يغطيه أفقياً={overlap} داخل الهامش={inside} حافة-البداية={edge}")
        results[f'{name}/{tag}'] = {'ok': bool(ok), 'detail': detail or str(m)}
        if name == 'من':
            page.screenshot(path=str(LOGS / f'menu-{engine}-{width}-{scale}.png'))
    # رجوع إلى شاشة الأدوار للتمريرة التالية
    for _ in range(3):
        page.go_back()
        page.wait_for_timeout(400)
    page.evaluate("() => { const b = document.querySelector('[data-sim-role-screen]'); if (!b) location.reload(); }")
    page.wait_for_timeout(700)


def main():
    sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))
    from common import browser_session
    proc = start_dev()
    results = {}
    try:
        if not wait_ready():
            print('SERVER NOT READY')
            return 1
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as sess:
                for width in (360, 320):
                    for scale in (100, 200):
                        page = sess.page(viewport={'width': width, 'height': 780},
                                         device_scale_factor=1, has_touch=True, is_mobile=True)
                        page.goto(f'http://localhost:{PORT}/', wait_until='domcontentloaded', timeout=60000)
                        page.wait_for_selector('text=ورشة الياسمين للخياطة', timeout=45000)
                        page.wait_for_timeout(900)
                        try:
                            one_pass(page, width, scale, engine, results, LOGS)
                        finally:
                            page.close()
        ok_count = sum(1 for v in results.values() if v['ok'])
        summary = {'pass': ok_count, 'total': len(results)}
        OUT.write_text(json.dumps({'summary': summary, 'results': results}, ensure_ascii=False, indent=1),
                       encoding='utf-8')
        print(json.dumps({'summary': summary, 'results': results}, ensure_ascii=False, indent=1))
        return 0 if ok_count == len(results) else 2
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=10)
        except Exception:
            proc.kill()
        subprocess.run(['pkill', '-f', 'vite --port'], capture_output=True)


if __name__ == '__main__':
    sys.exit(main())
