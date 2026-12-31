#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""measure-c3-item2 — قياس البند 2 (جولة المكوّنات، الثالث) قبل الإصلاح
وبعده على 360×740 chromium بلمس حقيقي، والمفاتيح مفتوحة محلياً:
  أ. صف الطلب في القائمة وفي التقويم (أصناف الصف، الفواصل، الوزن، نهاية السطر).
  ب. الهامش الداخلي: بطاقات قائمة الطلبات، و«مضى يومها»، و«يومك في».
  ج. طلب 1210 (وقت ومدة): عرض الاسم الظاهر مقابل محتواه، وعمود النهاية.
  د. الإشعارات: صورة السائق موجودة؟ وفي «التوصيل»؟
  هـ. صفحة الطلب: ارتفاع الورقة في أول إطار وبعد الاستقرار.
"""
import json
import os
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'reports' / 'c3-item2' / 'measure.json'
PORT = 5199


def tap(page, locator, wait=700):
    locator.scroll_into_view_if_needed()
    b = locator.bounding_box()
    page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
    page.wait_for_timeout(wait)


def box(page, js):
    return page.evaluate(js)


def save(out):
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')


def main():
    env = dict(os.environ)
    env['VITE_MARKET_NEXT'] = '1'
    env['VITE_MONEY_NEXT'] = '1'
    dev = subprocess.Popen(['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
                           cwd=str(ROOT / 'ds' / 'sim'), env=env,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
    out = {}
    try:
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
            ctx = browser.new_context(viewport={'width': 360, 'height': 740}, device_scale_factor=1,
                                      has_touch=True, is_mobile=True)
            page = ctx.new_page()
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.evaluate("() => localStorage.clear()")
            page.reload(wait_until='networkidle')
            tap(page, page.get_by_text('Zman Greens', exact=True).first, 1200)
            tap(page, page.get_by_role('tab', name='الطلبات'), 1300)

            row_js = """(sel) => {
              const rows = [...document.querySelectorAll(sel)];
              return rows.slice(0, 2).map((r) => {
                const t = r.querySelector('.mds-object-row-title');
                const cs = getComputedStyle(r);
                return {
                  classes: r.className,
                  rowPad: cs.paddingInlineStart + '/' + cs.paddingBlockStart,
                  rowH: Math.round(r.getBoundingClientRect().height),
                  title: t ? t.textContent : null,
                  titleFont: t ? getComputedStyle(t).fontSize + '/' + getComputedStyle(t).fontWeight : null,
                  titleScroll: t ? [t.scrollWidth, t.clientWidth] : null,
                  endW: Math.round((r.querySelector('.mds-object-row-end') ?? r.querySelector('.mds-order-row-end'))?.getBoundingClientRect().width ?? 0),
                  border: cs.borderBlockEndWidth + ' ' + cs.borderBlockEndColor,
                  dot: !!r.querySelector('[class*="attention"], .mds-order-row-dot'),
                };
              });
            }"""
            # التقويم
            out['calendar_rows'] = page.evaluate(row_js, '.sim-ordcal .mds-order-row')
            out['calendar_card'] = box(page, """() => {
              const s = document.querySelector('.sim-ordcal .mds-surface'); if (!s) return null;
              const cs = getComputedStyle(s); const r = s.querySelector('.mds-order-row, .mds-object-row');
              const text = r?.querySelector('.mds-object-row-title');
              return { surfacePad: cs.paddingInlineStart, surfaceW: Math.round(s.getBoundingClientRect().width),
                       textX: text ? Math.round(text.getBoundingClientRect().left) : null,
                       surfaceX: Math.round(s.getBoundingClientRect().left),
                       surfaceRight: Math.round(s.getBoundingClientRect().right) };
            }""")
            # القائمة
            tap(page, page.get_by_role('button', name='اعرض كقائمة'), 1200)
            out['list_rows'] = page.evaluate(row_js, '.sim-ordcal .mds-agenda-list .mds-object-row')
            out['list_card'] = box(page, """() => {
              const s = document.querySelector('.sim-ordcal .mds-agenda-list .mds-surface'); if (!s) return null;
              const cs = getComputedStyle(s); const r = s.querySelector('.mds-object-row');
              const text = r?.querySelector('.mds-object-row-title');
              return { surfacePad: cs.paddingInlineStart, surfaceW: Math.round(s.getBoundingClientRect().width),
                       textX: text ? Math.round(text.getBoundingClientRect().left) : null,
                       surfaceX: Math.round(s.getBoundingClientRect().left),
                       surfaceRight: Math.round(s.getBoundingClientRect().right) };
            }""")
            # طلب 1210 في القائمة
            out['order_1210_list'] = box(page, """() => {
              const r = [...document.querySelectorAll('.sim-ordcal .mds-agenda-list .mds-object-row')]
                .find((x) => (x.textContent ?? '').includes('طلب 1210'));
              if (!r) return null;
              const t = r.querySelector('.mds-object-row-title');
              const end = r.querySelector('.mds-object-row-end');
              return { title: t?.textContent, titleScroll: t ? [t.scrollWidth, t.clientWidth] : null,
                       titleH: t ? Math.round(t.getBoundingClientRect().height) : null,
                       endW: end ? Math.round(end.getBoundingClientRect().width) : null,
                       endText: end?.textContent };
            }""")
            # صفحة الطلب 1210: ارتفاع الورقة أول إطار وبعد الاستقرار
            r1210 = page.locator('.sim-ordcal .mds-agenda-list .mds-object-row', has_text='طلب 1210').first
            tap(page, r1210, 250)
            out['sheet_first'] = box(page, """() => { const p = document.querySelector('.mds-sheet-panel'); if (!p) return null;
              const b = p.getBoundingClientRect(); return { h: Math.round(b.height), top: Math.round(b.top), vh: innerHeight, cls: p.className.slice(0, 80) }; }""")
            page.wait_for_timeout(900)
            out['sheet_settled'] = box(page, """() => { const p = document.querySelector('.mds-sheet-panel'); if (!p) return null;
              const b = p.getBoundingClientRect(); return { h: Math.round(b.height), top: Math.round(b.top), vh: innerHeight }; }""")
            tap(page, page.locator('.mds-sheet button[aria-label="أغلق"]').last, 900)

            # التوصيل: «مضى يومها»
            tap(page, page.get_by_role('tab', name='التوصيل'), 1300)
            out['past_day'] = box(page, """() => {
              const h = [...document.querySelectorAll('h2, h3, h4')].find((e) => (e.textContent ?? '').includes('مضى يومها'));
              if (!h) return null;
              const card = h.closest('.mds-surface') ?? h.parentElement?.querySelector('.mds-surface');
              const r = card?.querySelector('.mds-object-row, .mds-order-row');
              const text = r?.querySelector('.mds-object-row-title');
              return { heading: h.textContent, cardPad: card ? getComputedStyle(card).paddingInlineStart : null,
                       rowPad: r ? getComputedStyle(r).paddingInlineStart : null,
                       textX: text ? Math.round(text.getBoundingClientRect().left) : null,
                       cardX: card ? Math.round(card.getBoundingClientRect().left) : null };
            }""")
            out['delivery_driver_photos'] = box(page, """() => [...document.querySelectorAll('[data-sim-screen-body="delivery"] img')].length""")
            # الإشعارات: «يومك في» والصور
            tap(page, page.get_by_role('tab', name='مشروعي الآن'), 1200)
            bell = page.get_by_role('button', name='الإشعارات').first
            if bell.count():
                tap(page, bell, 1300)
            else:
                page.evaluate("() => { const s = window.__sim; }")
            out['morning'] = box(page, """() => {
              const m = document.querySelector('.sim-morning-message'); if (!m) return null;
              const card = m.querySelector('.mds-surface'); const btn = m.querySelector('button');
              const title = m.querySelector('.sim-morning-message-title');
              return { cardPad: card ? getComputedStyle(card).paddingInlineStart : null,
                       btnPad: btn ? getComputedStyle(btn).paddingInlineStart : null,
                       titleX: title ? Math.round(title.getBoundingClientRect().left) : null,
                       cardX: card ? Math.round(card.getBoundingClientRect().left) : null };
            }""")
            out['notif_photos'] = box(page, """() => ({ imgs: [...document.querySelectorAll('.mds-sheet img, .mds-notifications img')].length,
                                                       letters: [...document.querySelectorAll('.mds-sheet .mds-entity-mark-letter, .mds-sheet [class*="avatar-letter"]')].length })""")
            browser.close()
      except Exception as e:  # noqa: BLE001
            out['error'] = str(e)[:300]
            save(out)
            raise
    finally:
        # المجموعة كلها (npm ← vite): إن تُرك vite يتيماً بقي المنفذ مفتوحاً
        # فاتصل القياس التالي بخادم الشجرة السابقة وحسبها «قبل» وهي «بعد».
        try:
            os.killpg(os.getpgid(dev.pid), 15)
        except Exception:  # noqa: BLE001
            dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:  # noqa: BLE001
            dev.kill()
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
