#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-c3-order-journey — جولة المكوّنات (الوكيل الثالث): رحلة الطلب
بلمس حقيقي على 360×740 chromium وخط 100%، والمفاتيح مطفأة محلياً.

  1. طلب بوقت (4:00 م) ومدة (45 دقيقة) وسعر 30.
  2. تعديله من «إجراءات» ← «تعديل» إلى سعر 35 — فيرجع إلى صفحة الطلب
     مرة واحدة (البند 264).
  3. تسليمه بدين: الاسم مطلوب في شاشة التسليم، فيصير «مُسلّم – بانتظار
     الدفع» وباقٍ 35.
  4. تحصيل 5: «تم الحفظ» ومعها «تراجع»، المدفوع 35 والباقي يختفي.
  5. إلغاء التحصيل بـ«تراجع»: المدفوع 30 والباقي 5.
  6. مرتجع 5 بردّ الآن: حركة مرتجع في السجل المالي ولا خط ردّ مفتوح.
كل خطوة: لا overflow أفقي، وعيب يُنسَب إلى أصله (مكوّن أم شاشة).
"""
import json
import re
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

OUT = ROOT / 'reports' / 'c3-order-journey' / 'probe.json'
PORT = 5196

results = []


def check(name, ok, detail=''):
    results.append({'check': name, 'ok': bool(ok), 'detail': str(detail)[:300]})
    print(('OK  ' if ok else 'FAIL') + ' ' + name + ((' - ' + str(detail)) if detail else ''))


def start_dev():
    import os
    env = dict(os.environ)
    env.pop('VITE_MONEY_NEXT', None)
    env.pop('VITE_MARKET_NEXT', None)
    return subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=str(ROOT / 'ds' / 'sim'), env=env,
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )


def tap(page, locator, wait=450):
    """لمسة حقيقية بإحداثيات (لا click من JS)."""
    locator.scroll_into_view_if_needed()
    b = locator.bounding_box()
    page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
    page.wait_for_timeout(wait)


def top_sheet_text(page):
    return page.evaluate(
        """() => { const s = [...document.querySelectorAll('.mds-sheet')].pop(); return s ? (s.textContent ?? '') : ''; }"""
    )


def status_word(page):
    return page.evaluate(
        """() => { const b = [...document.querySelectorAll('.mds-sheet')].pop()?.querySelector('.mds-status-badge'); return b ? (b.textContent ?? '') : null; }"""
    )


def row_value(page, label):
    """قيمة صف ObjectRow بعنوانه داخل الورقة العليا."""
    return page.evaluate(
        """(label) => {
          const sheet = [...document.querySelectorAll('.mds-sheet')].pop();
          const row = [...(sheet?.querySelectorAll('.mds-object-row') ?? [])]
            .find((r) => (r.querySelector('.mds-object-row-title')?.textContent ?? '').trim() === label);
          if (!row) return null;
          const end = row.querySelector('.mds-object-row-value, .mds-object-row-end');
          return end ? (end.textContent ?? '').trim() : '';
        }""",
        label,
    )


def overflow(page):
    return page.evaluate(
        """() => Math.max(
             document.documentElement.scrollWidth,
             document.body ? document.body.scrollWidth : 0,
             ...[...document.querySelectorAll('.mds-screen, [data-sim-screen-body], .mds-sheet')]
               .map((el) => el.scrollWidth),
           )"""
    )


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
            errors = []
            def on_console(m):
                if m.type != 'error':
                    return
                parts = []
                for a in m.args:
                    try:
                        parts.append(str(a.evaluate('x => typeof x === "string" ? x : String(x)')))
                    except Exception:  # noqa: BLE001
                        parts.append('')
                errors.append(' '.join(parts))
            page.on('console', on_console)
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.get_by_text('Zman Greens', exact=True).click(timeout=20000)
            page.wait_for_timeout(900)
            page.get_by_role('tab', name='الطلبات').click(timeout=10000)
            page.wait_for_timeout(1300)

            # ── 1. طلب بوقت ومدة ──
            tap(page, page.get_by_role('button', name='أضف طلباً ليوم 27/11/2026'), 900)
            tap(page, page.locator('.mds-sheet').last.locator('button', has_text='إضافة منتج'), 700)
            page.get_by_placeholder('اكتب اسم المنتج أو الوصف').click()
            page.keyboard.type('تقصير عباءة')
            page.wait_for_timeout(900)
            tap(page, page.locator('.mds-sheet').last.locator('button', has_text='تقصير عباءة').first, 700)
            page.get_by_label('سعر البيع للوحدة').fill('30')
            page.wait_for_timeout(300)
            tap(page, page.locator('.mds-sheet').last.locator('button', has_text='حفظ'), 700)
            tap(page, page.get_by_role('radio', name=re.compile('غداً')), 500)
            # الوقت: زر «أي ساعة؟» يفتح لوح الساعات (ضغطة تختار وتغلق).
            tap(page, page.locator('.mds-sheet').last.get_by_role('button', name=re.compile('أضف وقتاً')), 800)
            check('1-time-quick-sheet', page.get_by_role('radio', name=re.compile(r'^4:00')).count() > 0)
            tap(page, page.get_by_role('radio', name=re.compile(r'^4:00')).last, 900)
            # المدة تظهر بعد الوقت فقط.
            dur = page.locator('.mds-sheet').last.get_by_role('button', name=re.compile('المدة|أضف مدة'))
            check('1-duration-after-time', dur.count() > 0)
            tap(page, dur, 800)
            tap(page, page.get_by_role('radio', name='45 دقيقة').last, 500)
            tap(page, page.get_by_role('button', name='اعتمد المدة').last, 900)
            check('1-form-no-overflow', overflow(page) <= 360, f'{overflow(page)}px')
            tap(page, page.get_by_role('button', name='حفظ', exact=True), 1200)
            check('1-saved-notice', page.locator('[data-ds-check="saved-notice"]').count() > 0)
            tap(page, page.get_by_role('button', name='عرض', exact=True), 1100)
            m = re.search(r'طلب (\d+)', top_sheet_text(page))
            num = m.group(1) if m else None
            check('1-order-page-open', num is not None, f'طلب {num}')
            check('1-time-row', '4:00' in (row_value(page, 'وقت التسليم المخطط') or ''),
                  row_value(page, 'وقت التسليم المخطط'))
            check('1-duration-row', '45' in (row_value(page, 'المدة') or ''),
                  row_value(page, 'المدة'))
            check('1-paid-30-full', '30' in (row_value(page, 'المدفوع') or ''), row_value(page, 'المدفوع'))
            check('1-no-overflow', overflow(page) <= 360, f'{overflow(page)}px')
            baseline_errors = len([e for e in errors if 'Failed to load resource' not in e and 'non-boolean attribute' not in e])

            # ── 2. تعديل ──
            tap(page, page.get_by_role('button', name='إجراءات'), 800)
            tap(page, page.locator('.mds-sheet').last.locator('button', has_text='تعديل'), 1000)
            check('2-edit-form-open', page.get_by_label('السعر النهائي').count() > 0)
            price = page.get_by_label('السعر النهائي').first
            price.fill('35')
            page.wait_for_timeout(300)
            tap(page, page.get_by_role('button', name='حفظ', exact=True), 1200)
            sheets = page.evaluate("() => document.querySelectorAll('.mds-sheet').length")
            check('2-back-to-order-page-once', sheets == 1 and 'بيع أو طلب' not in top_sheet_text(page),
                  f'{sheets} ورقة')
            prog = page.evaluate(
                """() => [...document.querySelectorAll('.mds-sheet')].pop()?.querySelector('.mds-payment-progress')?.textContent ?? ''"""
            )
            check('2-remaining-5-after-edit', '5' in (row_value(page, 'الباقي على الزبون') or ''),
                  row_value(page, 'الباقي على الزبون'))
            check('2-no-render-error', not any('Cannot update a component' in e for e in errors),
                  [e[:80] for e in errors if 'Cannot update' in e])

            # ── 3. تسليم بدين ──
            tap(page, page.get_by_role('button', name='تم التسليم', exact=True).last, 900)
            check('3-name-asked', page.get_by_label('اسم الزبون').count() > 0)
            page.get_by_label('اسم الزبون').click()
            page.keyboard.type('سلمى الحوراني')
            page.wait_for_timeout(300)
            tap(page, page.locator('.mds-sheet').last.locator('button', has_text='تم التسليم').last, 1100)
            check('3-delivered-unpaid', 'بانتظار الدفع' in (status_word(page) or ''), status_word(page))
            check('3-remaining-5', '5' in (row_value(page, 'الباقي على الزبون') or ''),
                  row_value(page, 'الباقي على الزبون'))
            check('3-no-overflow', overflow(page) <= 360, f'{overflow(page)}px')

            # ── 4. تحصيل 10 ──
            tap(page, page.locator('.mds-sheet').last.locator('button', has_text='تحصيل').last, 900)
            check('4-collect-sheet', 'المتبقي' in top_sheet_text(page), top_sheet_text(page)[-60:])
            page.locator('.mds-sheet').last.get_by_label('المبلغ').fill('5')
            page.wait_for_timeout(300)
            tap(page, page.locator('.mds-sheet').last.locator('button', has_text='تحصيل').last, 1200)
            notice_text = page.evaluate("() => document.querySelector('[data-ds-check=\"saved-notice\"]')?.textContent ?? ''")
            check('4-saved-notice', 'تم الحفظ' in notice_text, notice_text[:60])
            check('4-paid-35', '35' in (row_value(page, 'المدفوع') or ''), row_value(page, 'المدفوع'))
            check('4-remaining-gone', row_value(page, 'الباقي على الزبون') is None,
                  row_value(page, 'الباقي على الزبون'))

            # ── 5. إلغاء التحصيل ──
            undo = page.locator('[data-ds-check="saved-notice"] button', has_text='تراجع')
            check('5-undo-present', undo.count() > 0)
            tap(page, undo.first, 1200)
            check('5-remaining-5', '5' in (row_value(page, 'الباقي على الزبون') or ''),
                  row_value(page, 'الباقي على الزبون'))
            check('5-paid-30', '30' in (row_value(page, 'المدفوع') or ''), row_value(page, 'المدفوع'))

            # ── 6. مرتجع 5 ──
            tap(page, page.get_by_role('button', name='إجراءات'), 800)
            tap(page, page.locator('.mds-sheet').last.locator('button', has_text='مرتجع'), 1000)
            check('6-return-sheet', page.get_by_label('المبلغ').count() > 0)
            page.locator('.mds-sheet').last.get_by_label('المبلغ').fill('5')
            page.wait_for_timeout(300)
            tap(page, page.locator('.mds-sheet').last.locator('button', has_text='تأكيد').last, 1200)
            # الرد الآن (الافتراضي): حركة مرتجع 5 في السجل المالي، ولا خط ردّ مفتوح.
            log5 = page.evaluate(
                """() => [...[...document.querySelectorAll('.mds-sheet')].pop().querySelectorAll('.mds-movement-row')]
                     .map((r) => r.textContent ?? '').filter((t) => t.includes('مرتجع') && t.includes('5'))"""
            )
            check('6-return-logged-5', len(log5) > 0, log5[:1])
            check('6-no-open-refund', row_value(page, 'مستحق للزبون') is None, row_value(page, 'مستحق للزبون'))
            check('6-no-overflow', overflow(page) <= 360, f'{overflow(page)}px')
            # لا خطأ جديد خلال الرحلة: ما ظهر قبل أول لمسة (موارد خارجية محجوبة
            # في الصندوق بلا شبكة، وتحذير React قائم في شاشة البداية) ليس من الرحلة.
            # الموارد الخارجية محجوبة في الصندوق (403) — ليست عيب التطبيق.
            # تحذير React «non-boolean attribute» قائم على main قبل أي لمسة
            # (البند DIAGNOSIS المسجَّل) — يُعدّ ويُكتب، ولا يُحسب عيب الرحلة.
            def is_known(e):
                return 'Failed to load resource' in e or 'non-boolean attribute' in e
            react_warn = [e for e in errors if 'non-boolean attribute' in e]
            app_errors = [e for e in errors if not is_known(e)]
            check('6-no-new-console-error', len(app_errors) == baseline_errors,
                  f'{len(app_errors) - baseline_errors} جديد: ' + ' | '.join(e[:120] for e in app_errors[baseline_errors:])[:300])
            results.append({'check': 'known-react-non-boolean-warning', 'ok': True,
                            'detail': f'{len(react_warn)} مرة (قائم على main)'})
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
