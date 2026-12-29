#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-3-debt-computed — دليل «الدَّين يُحسب ولا يُحفظ» (أمر المالك
29/12/2026، البند 2 والدليل): لمس حقيقي على 360 chromium — قبض ثم
إلغاؤه، ثم تعديله، ومقارنة «لك» والكاش في الشاشة نفسها بالفلس.

العيب المثبت كان: الإلغاء والتعديل يغيّران الصندوق ولا يغيّران الدين.
الآن كل خطوة يقارن المسبار «لك» (مجموع المتبقي من خطوط «مين عليه لك»)
والكاش في «المالية» نفسها:
  1. قبض 25.000 من سلمى الحوراني: «لك» ينقص 25.000 والكاش يزيد 25.000.
  2. إلغاء حركة القبض من «الحركات»: الاثنان يعودان كما كانا بالفلس.
  3. قبض ثانٍ 25.000 ثم تعديله إلى 40.000: «لك» ينقص 40 والكاش يزيد 40.
  4. تعديله إلى 10.000: «لك» ينقص 10 والكاش يزيد 10.
  5. التراجع (تراجع قطعة «تم الحفظ») بعد القبض يعيد الاثنين كذلك.
"""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

OUT = ROOT / 'reports' / 'debt-computed' / 'probe.json'
PORT = 5189

READ_JS = """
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
  const forYou = [...body.querySelectorAll('#finance-for-you .mds-balance-row .mds-money')]
    .reduce((acc, m) => acc + (num(m.textContent ?? '') ?? 0), 0);
  return { cash: cell('الكاش'), forYouTile: cell('لك'), forYouList: Math.round(forYou * 1000) / 1000 };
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
    """لمسة حقيقية بإحداثيات — مع رفع الصف فوق شريط التبويبات عند الحاجة
    (الصف الأخير في مجموعته يهبط تحت الشريط فتُبتلع لمسته)."""
    locator.scroll_into_view_if_needed()
    if lift > 0:
        page.evaluate(f'window.scrollBy(0, {lift})')
        page.wait_for_timeout(250)
    b = locator.bounding_box()
    page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
    page.wait_for_timeout(450)


def set_amount(page, text):
    """كتابة مبلغ في حقل المبلغ — في الورقة العليا وحدها (ورقة الحركة
    تحت ورقة التعديل تحمل هي الأخرى ما يحمل الاسم)، والحقل يُعبَّأ مسبقاً
    (المتبقي) وfill يُدرج عند المؤشر، فالتحديد ثم الكتابة بمفاتيح حقيقية."""
    field = page.locator('.mds-sheet').last.get_by_label('المبلغ')
    field.click()
    field.select_text()
    page.keyboard.type(text)
    page.wait_for_timeout(350)


def close_sheet(page):
    """إغلاق الورقة العليا بزر ✕ (أو زر الرجوع إن ظهر) ثم انتظار الخروج."""
    close = page.locator('.mds-sheet button[aria-label="أغلق"], .mds-sheet [aria-label="إغلاق"]').first
    if page.locator('.mds-sheet').count() > 0 and close.count() > 0:
        tap(page, close)
    page.wait_for_timeout(600)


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

            def screen_now():
                return page.evaluate("() => document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body')")

            def read():
                page.wait_for_timeout(1400)  # البلاطات تهبط بعد إغلاق الورقة (ح26)
                return page.evaluate(READ_JS)

            base = read()
            check('base-read', base['cash'] is not None and base['forYouTile'] is not None,
                  f"cash={base['cash']} لك={base['forYouTile']} (قائمة {base['forYouList']})")
            check('tile-equals-list', abs(base['forYouTile'] - base['forYouList']) < 0.0005,
                  f"القطعة {base['forYouTile']} vs القائمة {base['forYouList']}")

            def collect(amount, wait_piece=True):
                """قبض من سلمى الحوراني من الدرج السريع على الكاش (وسؤال
                الناقص «يبقى مستحقاً»). قطعة «تم الحفظ» تظهر 5 ثوانٍ فوق
                أسفل الشاشة — تُنتظر قبل أي لمسة تحتها (أو يُتراجع منها)."""
                tap(page, page.locator('button[aria-label="تحصيل من زبون"]').first)
                page.wait_for_timeout(600)
                page.get_by_label('الاسم').fill('سلمى الحوراني')
                page.wait_for_timeout(350)
                set_amount(page, amount)
                # الصندوق: الافتراضي آخر مستعمل (الحساب) — نختار الكاش.
                tap(page, page.locator('.mds-sheet button', has_text='الكاش').first)
                page.wait_for_timeout(250)
                save = page.locator('.mds-sheet .mds-action-bar button').first
                tap(page, save)
                page.wait_for_timeout(1200)
                # سؤال التحصيل الناقص (P-71): «يبقى مستحقاً» — الحفظ تم قبله.
                keep = page.locator('.mds-sheet button', has_text='يبقى مستحقاً')
                if page.locator('.mds-sheet').count() > 0 and keep.count() > 0:
                    tap(page, keep.first)
                page.wait_for_timeout(400)
                if wait_piece:
                    for _ in range(24):
                        if page.locator('[data-ds-check="saved-notice"]').count() == 0:
                            break
                        page.wait_for_timeout(400)
                    page.wait_for_timeout(300)

            def go_movements():
                """من المالية إلى «الحركات» عبر «الكل» في قسم آخر الحركات —
                ومع دخولها يعود توست «تراجع» الإلغاء (V05 يعيد مؤقته مع كل
                تركيب) فيُنتظر زواله قبل لمس الصفوف تحته."""
                all_link = page.locator('[data-section-kind="history"] button, [data-section-kind="history"] [role="button"]', has_text='الكل').first
                tap(page, all_link)
                page.wait_for_timeout(1100)
                for _ in range(18):
                    if page.locator('.mds-toast').count() == 0:
                        break
                    page.wait_for_timeout(400)
                page.wait_for_timeout(250)

            def back_to_finance():
                back = page.locator('button[aria-label="رجوع"], .mds-context-bar button').first
                tap(page, back)
                page.wait_for_timeout(900)

            # (1) قبض 25.000: «لك» ينقص والكاش يزيد
            collect('25.000')
            after_collect = read()
            check('collect-cash', abs(after_collect['cash'] - (base['cash'] + 25)) < 0.0005,
                  f"{base['cash']} → {after_collect['cash']}")
            check('collect-for-you', abs(after_collect['forYouTile'] - (base['forYouTile'] - 25)) < 0.0005,
                  f"{base['forYouTile']} → {after_collect['forYouTile']}")
            check('collect-list-matches', abs(after_collect['forYouList'] - (base['forYouList'] - 25)) < 0.0005,
                  f"القائمة {base['forYouList']} → {after_collect['forYouList']}")

            # (2) إلغاء حركة القبض من «الحركات»: يعيد الاثنين كما كانا بالفلس
            go_movements()
            row = page.locator('.mds-movement-row', has_text='سلمى الحوراني').filter(has_not_text='ملغاة').first
            tap(page, row, lift=170)
            page.wait_for_timeout(700)
            # زر «ألغِ الحركة» في ورقة الحركة يفتح ورقة التأكيد فوقها —
            # وزر التأكيد هو الأخير في الDOM (الورقة العليا).
            tap(page, page.locator('.mds-sheet button', has_text='ألغِ الحركة').first)
            page.wait_for_timeout(700)
            tap(page, page.locator('.mds-sheet button', has_text='ألغِ الحركة').last)
            page.wait_for_timeout(900)
            close_sheet(page)
            back_to_finance()
            after_cancel = read()
            check('cancel-cash-restored', abs(after_cancel['cash'] - base['cash']) < 0.0005,
                  f"{after_collect['cash']} → {after_cancel['cash']} (قبل: {base['cash']})")
            check('cancel-for-you-restored', abs(after_cancel['forYouTile'] - base['forYouTile']) < 0.0005,
                  f"{after_collect['forYouTile']} → {after_cancel['forYouTile']} (قبل: {base['forYouTile']})")

            # (3) قبض ثانٍ ثم تعديله إلى 40.000 (أكثر): الديون تتبع الجديد
            collect('25.000')
            go_movements()
            row = page.locator('.mds-movement-row', has_text='سلمى الحوراني').filter(has_not_text='ملغاة').first
            tap(page, row, lift=170)
            page.wait_for_timeout(700)
            tap(page, page.locator('.mds-sheet button', has_text='عدّل').first)
            page.wait_for_timeout(700)
            page.wait_for_timeout(700)
            set_amount(page, '40.000')
            tap(page, page.locator('.mds-sheet button', has_text='احفظ التعديل').first)
            page.wait_for_timeout(900)
            close_sheet(page)
            back_to_finance()
            after_edit_more = read()
            check('edit-more-cash', abs(after_edit_more['cash'] - (base['cash'] + 40)) < 0.0005,
                  f"{after_cancel['cash']} → {after_edit_more['cash']}")
            check('edit-more-for-you', abs(after_edit_more['forYouTile'] - (base['forYouTile'] - 40)) < 0.0005,
                  f"{after_cancel['forYouTile']} → {after_edit_more['forYouTile']}")

            # (4) تعديله إلى 10.000 (أقل): يعكس القديم ويسجل الجديد
            go_movements()
            row = page.locator('.mds-movement-row', has_text='سلمى الحوراني').filter(has_not_text='ملغاة').first
            tap(page, row, lift=170)
            page.wait_for_timeout(700)
            tap(page, page.locator('.mds-sheet button', has_text='عدّل').first)
            page.wait_for_timeout(700)
            page.wait_for_timeout(700)
            set_amount(page, '10.000')
            tap(page, page.locator('.mds-sheet button', has_text='احفظ التعديل').first)
            page.wait_for_timeout(900)
            close_sheet(page)
            back_to_finance()
            after_edit_less = read()
            check('edit-less-cash', abs(after_edit_less['cash'] - (base['cash'] + 10)) < 0.0005,
                  f"{after_edit_more['cash']} → {after_edit_less['cash']}")
            check('edit-less-for-you', abs(after_edit_less['forYouTile'] - (base['forYouTile'] - 10)) < 0.0005,
                  f"{after_edit_more['forYouTile']} → {after_edit_less['forYouTile']}")

            # (5) التراجع (قطعة «تم الحفظ») يعكس القبض كاملاً — التراجع
            # داخل نافذة الخمس ثوانٍ (بلا انتظار زوالها). القاعدة هنا:
            # ما قبل القبض الأخير (بعد تعديله إلى 10).
            collect('25.000', wait_piece=False)
            piece = page.locator('[data-ds-check="saved-notice"] button', has_text='تراجع').first
            tap(page, piece)
            after_undo = read()
            check('undo-cash', abs(after_undo['cash'] - after_edit_less['cash']) < 0.0005,
                  f"{after_edit_less['cash']} → (+25 قبض) → {after_undo['cash']}")
            check('undo-for-you', abs(after_undo['forYouTile'] - after_edit_less['forYouTile']) < 0.0005,
                  f"{after_edit_less['forYouTile']} → {after_undo['forYouTile']}")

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
    print('PROBE-3-DEBT-COMPUTED: ' + ('PASS' if not failed else 'FAIL'))
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
