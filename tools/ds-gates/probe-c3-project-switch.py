#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-c3-project-switch — البند 5 (جولة المكوّنات، الثالث): تبديل المشروع
بلمس حقيقي على 360×740 chromium مع PROJECT_SWITCH_READY مفتوح محلياً:
يدخل المالك، يفتح القائمة، يبدّل إلى المشروع الثاني من مبدّل المشروع،
ويمرّ على «مشروعي الآن» و«المالية» و«الطلبات» و«التوصيل» و«السوق» والبحث
و«اسأل» والإشعارات: كل شاشة تعرض بيانات المشروع المختار وحده، ثم يعود
إلى الأول فتُستعاد بياناته.
الاستعمال: uv run python tools/ds-gates/probe-c3-project-switch.py --port 5194 --out reports/c3-item5/switch.json
"""
import argparse
import json
import os
import re
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

P1 = 'Zman Greens'
P2 = 'حلويات بيت الريف'
# أسماء لا تظهر إلا في بيانات أحد المشروعين (البذرة)
YASMINE_ONLY = ['سلمى الحوراني', 'ورشة الياسمين', 'أم أحمد']
REEF_ONLY = ['الريف', 'حلويات']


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
    out = {}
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

            def tap(loc, wait=900):
                loc.scroll_into_view_if_needed()
                b = loc.bounding_box()
                page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
                page.wait_for_timeout(wait)

            def snap():
                return page.evaluate("""(names) => {
                  const body = document.querySelector('[data-sim-screen-body]') || document.body;
                  const text = body.innerText || '';
                  const sheet = document.querySelector('.mds-sheet-panel, .mds-side-panel');
                  const sheetText = sheet ? (sheet.innerText || '') : '';
                  const all = text + '\\n' + sheetText;
                  const count = (s) => (all.split(s).length - 1);
                  return { screen: body.getAttribute('data-sim-screen-body'), p1: count(names.p1), p2: count(names.p2),
                           yasmineOnly: names.y.filter((s) => all.includes(s)), reefOnly: names.r.filter((s) => all.includes(s)),
                           head: text.slice(0, 160).replace(/\\n/g, ' / ') };
                }""", {'p1': P1, 'p2': P2, 'y': YASMINE_ONLY, 'r': REEF_ONLY})

            def close_overlays():
                # أغلق أي ورقة/لوحة مفتوحة بزر الإغلاق إن وُجد
                for sel in ['.mds-side-panel button[aria-label="أغلق"]', '.mds-sheet button[aria-label="أغلق"]', 'button[aria-label="رجوع"]']:
                    loc = page.locator(sel).first
                    if loc.count():
                        try:
                            tap(loc, 700)
                        except Exception:  # noqa: BLE001
                            pass

            def visit(label):
                res = {}
                for tab in ['مشروعي الآن', 'المالية', 'الطلبات', 'التوصيل', 'السوق']:
                    close_overlays()
                    tap(page.get_by_role('tab', name=tab), 1300)
                    res[tab] = snap()
                # البحث
                close_overlays()
                tap(page.get_by_role('tab', name='مشروعي الآن'), 1000)
                field = page.locator('input[type="search"], input[aria-label^="ابحث"], input[placeholder^="ابحث"]').first
                if field.count():
                    tap(field, 700)
                    field.fill('سلمى')
                    page.wait_for_timeout(700)
                    res['البحث'] = snap()
                    cancel = page.get_by_role('button', name='إلغاء').first
                    if cancel.count():
                        tap(cancel, 600)
                else:
                    res['البحث'] = {'missing': True}
                # اسأل
                ask = page.get_by_role('button', name=re.compile('اسأل مايكرو')).first
                if ask.count():
                    tap(ask, 1100)
                    res['اسأل'] = snap()
                    back = page.get_by_role('button', name=re.compile('رجوع|أغلق')).first
                    if back.count():
                        tap(back, 800)
                else:
                    res['اسأل'] = {'missing': True}
                # الإشعارات
                bell = page.get_by_role('button', name='الإشعارات').first
                if bell.count():
                    tap(bell, 1100)
                    res['الإشعارات'] = snap()
                    close_overlays()
                else:
                    res['الإشعارات'] = {'missing': True}
                out[label] = res

            page.goto(f'http://localhost:{args.port}/', wait_until='networkidle')
            page.evaluate('() => localStorage.clear()')
            page.reload(wait_until='networkidle')
            tap(page.get_by_text('Zman Greens', exact=True).first, 1300)
            visit('project1')
            # بدّل من القائمة
            tap(page.get_by_role('button', name='القائمة').first, 1200)
            entry = page.locator('.mds-side-panel button', has_text='Zman Greens').first
            out['switcher_entry_found'] = entry.count() > 0
            if entry.count():
                tap(entry, 1000)
                out['k01_header'] = page.evaluate("""() => {
                  const card = document.querySelector('.sim-apanel-card--first'); if (!card) return null;
                  const photo = card.querySelector('.sim-apanel-photo'); const av = card.querySelector('.sim-apanel-avatar');
                  const sw = card.querySelector('.mds-project-switcher'); const name = card.querySelector('.mds-project-switcher-name'); const cap = card.querySelector('.mds-project-switcher-role'); const caret = card.querySelector('.mds-project-switcher-caret');
                  const r = (e) => e ? { x: Math.round(e.getBoundingClientRect().left), y: Math.round(e.getBoundingClientRect().top), w: Math.round(e.getBoundingClientRect().width), h: Math.round(e.getBoundingClientRect().height) } : null;
                  return { card: r(card), photo: r(photo), avatar: r(av), switcher: r(sw), name: r(name), nameFont: name ? getComputedStyle(name).fontSize + '/' + getComputedStyle(name).fontWeight : null, nameText: name?.textContent, cap: cap?.textContent, caret: !!caret, caretOpen: caret ? (caret.getAttribute('class') || '').includes('--open') : null };
                }""")
                out['panel_after_entry'] = page.evaluate("() => (document.querySelector('.mds-side-panel')?.innerText || 'NO PANEL').slice(0, 300).replace(/\\n/g, ' / ')")
                out['picker_buttons'] = page.evaluate("() => [...document.querySelectorAll('.mds-side-panel button')].map((b) => (b.textContent || '').trim().slice(0, 40)).slice(0, 16)")
                other = page.locator('.mds-side-panel button, .mds-side-panel [role=option]', has_text=P2).first
                out['other_project_row_found'] = other.count() > 0
                if other.count():
                    tap(other, 1100)
                    out['panel_after_switch'] = page.evaluate("() => (document.querySelector('.mds-side-panel')?.innerText || '').slice(0, 120).replace(/\\n/g, ' / ')")
                    close_overlays()
                    visit('project2')
                    # عُد إلى الأول
                    tap(page.get_by_role('button', name='القائمة').first, 1200)
                    tap(page.locator('.mds-side-panel .mds-project-switcher').first, 900)
                    back_row = page.locator('.sim-apanel-picker button', has_text=P1).first
                    out['back_row_found'] = back_row.count() > 0
                    if back_row.count():
                        tap(back_row, 1100)
                        close_overlays()
                        visit('back_to_project1')
            browser.close()
    except Exception as e:  # noqa: BLE001
        out['error'] = str(e)[:400]
    finally:
        try:
            os.killpg(os.getpgid(dev.pid), 15)
        except Exception:  # noqa: BLE001
            dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:  # noqa: BLE001
            dev.kill()
    path = Path(args.out)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
    # ملخص
    for label in ('project1', 'project2', 'back_to_project1'):
        if label in out:
            print('==', label)
            for k, v in out[label].items():
                print('  ', k, json.dumps(v, ensure_ascii=False)[:220])
    print('flags:', {k: v for k, v in out.items() if k.endswith('_found') or k in ('error', 'panel_after_switch')})
    return 0 if 'error' not in out else 1


if __name__ == '__main__':
    sys.exit(main())
