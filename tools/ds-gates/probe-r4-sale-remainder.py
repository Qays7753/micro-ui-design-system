#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-r4-sale-remainder — دليل «المتبقي على كل طلب مسلَّم يُحسب من
العمليات» (أمر المالك — الجولة الرابعة، البند 1 والدليل): لمس حقيقي
على 360 chromium.

العيب المثبت كان: إلغاء قبض على طلب مسلَّم مدفوع كاملاً بلا سطر دين
(ح1ب · طلب 1180 · رنا العبادي 450.000) يلغي الحركة وحدها — الكاش ينقص
450.000 والطلب يبقى «مكتمل» ولا يظهر دين ولا يُقرأ المبلغ في أي مكان.

المسبار يقرأ قبل الإلغاء وبعده، ثم يتراجع:
  1. الكاش و«لك» (القطعة والقائمة) في «المالية» قبل الإلغاء.
  2. صفحة الطلب 1180 قبل: «مكتمل» والمدفوع 450.000 ولا سطر باقٍ.
  3. إلغاء ح1ب من سجل الحركات.
  4. بعده: الكاش نقص 450.000 و«لك» زاد 450.000 (القطعة والقائمة)،
     وفي «مين عليه لك» سطر رنا العبادي بمبلغ 450.000، وصفحة الطلب
     1180 صارت «مُسلّم – بانتظار الدفع» وسطر «الباقي على الزبون»
     450.000.
  5. «تراجع» (توست الإلغاء): كل رقم يعود كما كان — الكاش و«لك»
     وصفحة الطلب «مكتمل» بلا باقٍ.
"""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

OUT = ROOT / 'reports' / 'sale-remainder' / 'probe.json'
PORT = 5191

READ_FINANCE_JS = """
() => {
  const body = document.querySelector('[data-sim-screen-body="finance"]');
  if (!body) return null;
  const num = (txt) => {
    const m = /([\\d,]+)\\.?(\\d{3})?/.exec(txt.replace(/,/g, ''));
    return m ? parseFloat(m[1].replace(/,/g, '') + (m[2] ? '.' + m[2] : '')) : null;
  };
  const cell = (name) => {
    const c = [...body.querySelectorAll('.mds-money-quad-cell')]
      .find((el) => el.querySelector('.mds-money-quad-name')?.textContent === name);
    return c ? num(c.querySelector('.mds-money')?.textContent ?? '') : null;
  };
  const forYouRows = [...body.querySelectorAll('#finance-for-you .mds-balance-row')].map((r) => ({
    text: r.textContent ?? '',
    amount: num(r.querySelector('.mds-money')?.textContent ?? ''),
  }));
  const forYou = forYouRows.reduce((acc, r) => acc + (r.amount ?? 0), 0);
  return {
    cash: cell('الكاش'),
    forYouTile: cell('لك'),
    forYouList: Math.round(forYou * 1000) / 1000,
    ranaRow: forYouRows.find((r) => r.text.includes('رنا العبادي')) ?? null,
  };
}
"""

results = []


def check(name, ok, detail=''):
    results.append({'check': name, 'ok': bool(ok), 'detail': str(detail)[:300]})
    print(('OK  ' if ok else 'FAIL') + ' ' + name + ((' - ' + str(detail)) if detail else ''))


def start_dev():
    import os
    env = dict(os.environ)
    env['VITE_MONEY_NEXT'] = '1'
    return subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=str(ROOT / 'ds' / 'sim'), env=env,
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )


def tap(page, locator, lift=0):
    """لمسة حقيقية بإحداثيات — مع رفع الصف فوق شريط التبويبات عند الحاجة."""
    locator.scroll_into_view_if_needed()
    if lift > 0:
        page.evaluate(f'window.scrollBy(0, {lift})')
        page.wait_for_timeout(250)
    b = locator.bounding_box()
    page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
    page.wait_for_timeout(450)


def close_sheet(page):
    close = page.locator('.mds-sheet button[aria-label="أغلق"], .mds-sheet [aria-label="إغلاق"]').first
    if page.locator('.mds-sheet').count() > 0 and close.count() > 0:
        tap(page, close)
    page.wait_for_timeout(700)


def main():
    dev = start_dev()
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
            ctx = browser.new_context(viewport={'width': 360, 'height': 740},
                                      device_scale_factor=1, has_touch=True, is_mobile=True)
            page = ctx.new_page()
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.get_by_text('Zman Greens', exact=True).click(timeout=20000)
            page.wait_for_timeout(900)
            page.get_by_role('tab', name='المالية').click(timeout=10000)
            page.wait_for_timeout(1300)

            def read_finance():
                page.wait_for_timeout(1400)  # البلاطات تهبط بعد إغلاق الورقة (ح26)
                return page.evaluate(READ_FINANCE_JS)

            def close_search(page):
                """طيّ البحث (إلغاء): شريط التبويبات يعود."""
                cancel = page.get_by_role('button', name='إلغاء').first
                if cancel.count() > 0:
                    cancel.click()
                    page.wait_for_timeout(800)

            def go_tab(name):
                page.get_by_role('tab', name=name).click(timeout=10000)
                page.wait_for_timeout(1200)

            def open_order_1180():
                """من «الطلبات»: البحث في الشاشة نفسها (كل صفحة تبحث في
                نفسها) يجد الطلب 1180 فيفتح صفحته — الطلب القديم ليس في
                يوم التقويم المختار."""
                go_tab('الطلبات')
                search = page.get_by_text('اضغط للبحث في الطلبات').first
                search.click()
                page.wait_for_timeout(900)
                page.keyboard.type('1180')
                page.wait_for_timeout(1200)
                result = page.get_by_text('طلب 1180').first
                result.click()
                page.wait_for_timeout(1000)

            def read_order_1180():
                """قراءة صفحة الطلب 1180 المفتوحة: الحالة والمبلغ الباقي."""
                data = page.evaluate(
                    """() => {
                      const sheet = [...document.querySelectorAll('.mds-sheet')].pop();
                      if (!sheet) return null;
                      const num = (txt) => {
                        const m = /([\\d,]+)\\.?(\\d{3})?/.exec((txt ?? '').replace(/,/g, ''));
                        return m ? parseFloat(m[1] + (m[2] ? '.' + m[2] : '')) : null;
                      };
                      const rows = [...sheet.querySelectorAll('.mds-object-row')];
                      const find = (label) => rows.find((r) => (r.textContent ?? '').includes(label));
                      const moneyOf = (row) => (row ? num(row.querySelector('.mds-money')?.textContent) : null);
                      return {
                        status: sheet.querySelector('.mds-status-badge-label')?.textContent ?? '',
                        paid: moneyOf(find('المدفوع')),
                        remaining: moneyOf(find('الباقي على الزبون')),
                      };
                    }"""
                )
                page.wait_for_timeout(300)
                return data

            def go_movements():
                """من المالية إلى «الحركات» عبر «الكل» في قسم آخر الحركات."""
                go_tab('المالية')
                all_link = page.locator(
                  '[data-section-kind="history"] button, [data-section-kind="history"] [role="button"]',
                  has_text='الكل',
                ).first
                tap(page, all_link)
                page.wait_for_timeout(1200)

            def back_from_movements():
                back = page.locator('button[aria-label="رجوع"], .mds-context-bar button').first
                tap(page, back)
                page.wait_for_timeout(900)

            # ── (1) قبل: الكاش و«لك» ──
            base = read_finance()
            check('base-finance-read', base['cash'] is not None and base['forYouTile'] is not None,
                  f"cash={base['cash']} لك={base['forYouTile']} (قائمة {base['forYouList']})")
            check('base-tile-equals-list', abs(base['forYouTile'] - base['forYouList']) < 0.0005,
                  f"القطعة {base['forYouTile']} vs القائمة {base['forYouList']}")
            check('base-no-rana-debt', base['ranaRow'] is None,
                  f"سطر رنا: {base['ranaRow']}")

            # ── (2) قبل: صفحة الطلب 1180 «مكتمل» والمدفوع 450.000 ──
            open_order_1180()
            before_order = read_order_1180()
            check('order-before-status', before_order['status'].strip() == 'مكتمل',
                  f"الحالة: {before_order['status']}")
            check('order-before-paid', before_order['paid'] is not None and abs(before_order['paid'] - 450) < 0.0005,
                  f"المدفوع: {before_order['paid']}")
            check('order-before-no-remainder', before_order['remaining'] is None,
                  f"الباقي: {before_order['remaining']}")
            close_sheet(page)
            close_search(page)

            # ── (3) إلغاء ح1ب من سجل الحركات ──
            # صف الحركة في القائمة يحمل الاسم والصندوق والمبلغ (الملاحظة
            # داخل الورقة وحدها): رنا العبادي · الكاش · 450.000 هو ح1ب وحده
            # (ح1 تسليم في الحساب).
            go_movements()
            row = (
                page.locator('.mds-movement-row', has_text='رنا العبادي')
                .filter(has_text='450')
                .filter(has_text='الكاش')
                .first
            )
            tap(page, row, lift=170)
            page.wait_for_timeout(700)
            sheet_text = page.locator('.mds-sheet').last.text_content() or ''
            check('movement-sheet-is-h1b', 'تحصيل كامل' in sheet_text and '1180' in sheet_text,
                  'ورقة الحركة تحمل «تحصيل كامل · طلب 1180»')
            # زر «ألغِ الحركة» في ورقة الحركة يفتح ورقة التأكيد فوقها —
            # وزر التأكيد هو الأخير في الDOM (الورقة العليا).
            tap(page, page.locator('.mds-sheet button', has_text='ألغِ الحركة').first)
            page.wait_for_timeout(700)
            tap(page, page.locator('.mds-sheet button', has_text='ألغِ الحركة').last)
            page.wait_for_timeout(900)
            close_sheet(page)
            back_from_movements()

            # ── (4) بعد: الكاش نقص و«لك» زاد بالفلس ──
            after = read_finance()
            check('cancel-cash-drops', abs(after['cash'] - (base['cash'] - 450)) < 0.0005,
                  f"{base['cash']} → {after['cash']} (ناقص 450.000)")
            check('cancel-for-you-rises', abs(after['forYouTile'] - (base['forYouTile'] + 450)) < 0.0005,
                  f"{base['forYouTile']} → {after['forYouTile']} (زائد 450.000)")
            check('cancel-list-matches', abs(after['forYouList'] - (base['forYouList'] + 450)) < 0.0005,
                  f"القائمة {base['forYouList']} → {after['forYouList']}")
            check('cancel-rana-row-appears', after['ranaRow'] is not None
                  and abs((after['ranaRow']['amount'] if after['ranaRow'] else 0) - 450) < 0.0005,
                  f"سطر رنا: {after['ranaRow']}")

            # ── (4ب) بعد: صفحة الطلب «مُسلّم – بانتظار الدفع» والباقي 450.000 ──
            open_order_1180()
            after_order = read_order_1180()
            check('order-after-status', 'بانتظار الدفع' in after_order['status'],
                  f"الحالة: {after_order['status']}")
            check('order-after-remainder', after_order['remaining'] is not None
                  and abs(after_order['remaining'] - 450) < 0.0005,
                  f"الباقي على الزبون: {after_order['remaining']}")
            check('order-after-no-paid-row', after_order['paid'] is None,
                  f"المدفوع: {after_order['paid']}")
            close_sheet(page)
            close_search(page)

            # ── (5) «تراجع» من توست الإلغاء (يعود مع دخول «الحركات»): ──
            # كل رقم يعود كما كان.
            go_tab('المالية')
            go_movements()
            undo = page.locator('.mds-toast button', has_text='تراجع').first
            undo.wait_for(state='visible', timeout=8000)
            tap(page, undo)
            page.wait_for_timeout(900)
            back_from_movements()
            restored = read_finance()
            check('undo-cash-restored', abs(restored['cash'] - base['cash']) < 0.0005,
                  f"{after['cash']} → {restored['cash']} (قبل: {base['cash']})")
            check('undo-for-you-restored', abs(restored['forYouTile'] - base['forYouTile']) < 0.0005,
                  f"{after['forYouTile']} → {restored['forYouTile']} (قبل: {base['forYouTile']})")
            check('undo-rana-row-gone', restored['ranaRow'] is None,
                  f"سطر رنا: {restored['ranaRow']}")
            open_order_1180()
            undone_order = read_order_1180()
            check('undo-order-status', undone_order['status'].strip() == 'مكتمل',
                  f"الحالة: {undone_order['status']}")
            check('undo-order-no-remainder', undone_order['remaining'] is None,
                  f"الباقي: {undone_order['remaining']}")
            close_sheet(page)

            ctx.close()
            browser.close()
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:  # noqa: BLE001
            dev.kill()

    OUT.parent.mkdir(parents=True, exist_ok=True)
    failed = [r for r in results if not r['ok']]
    OUT.write_text(json.dumps({'results': results, 'failed': len(failed)}, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'total: {len(results)} ok={len(results) - len(failed)} failed={len(failed)}')
    print('PROBE-R4-SALE-REMAINDER: ' + ('PASS' if not failed else 'FAIL'))
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
