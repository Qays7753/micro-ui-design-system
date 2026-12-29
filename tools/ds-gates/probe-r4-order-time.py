#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-r4-order-time — دليل البند 3 (الجولة 4): وقت التسليم ومدته
حقلان اختياريان في نموذج البيع، ويظهران في القائمة وصفحة الطلب
و«مشروعي الآن». لمس حقيقي على 360 chromium وخط 100%.

الخطوات:
  1. «الطلبات»: فحص هيكل الشاشة (لا overflow أفقي) وفتح النموذج.
  2. في النموذج: بند بسعر 30 ثم غداً ثم «وقت التسليم» 4:30 م —
     حقل «المدة» يظهر بعد اختيار الوقت فقط، والمسح فيهما متاح.
  3. المدة 45 دقيقة ثم «حفظ».
  3ب. البند 4: «تم الحفظ» فوق Toast بعد الحفظ، و«عرض» فيها تفتح
      صفحة الطلب المحفوظ نفسه وتخفي القطعة.
  3ج. البند 5: النموذج شاشة كتابة كاملة (size=full) و✕ فوق كتابة
      غير محفوظة يسأل أولاً (W07) — «أكمل الكتابة» يبقيها و«اتركه»
      يغلقها، والمختصرات (إجراءات/لن يُحصَّل) ألواح قصيرة choice.
  4. القائمة: الصف يحمل «4:30 م · 45 دقيقة»، والطلب بلا وقت يظهر
     «بلا وقت».
  5. صفحة الطلب: سطرا «وقت التسليم المخطط» و«المدة» في التواريخ.
  6. «مشروعي الآن»: صف «طلبات غداً» يحمل الوقت والمدة.
  7. لا overflow أفقي في الشاشات والورقات المعدّلة.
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

OUT = ROOT / 'reports' / 'order-time' / 'probe.json'
PORT = 5192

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


def overflow(page):
    """عرض المحتوى الأفقي الفعلي مقابل 360 — الصفحة نفسها لا تتمرر
    أفقياً (قاعدة screen: المحتوى يتمرر داخلياً)."""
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
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.get_by_text('Zman Greens', exact=True).click(timeout=20000)
            page.wait_for_timeout(900)

            # ── (1) «الطلبات»: هيكل الشاشة ثم فتح النموذج ──
            page.get_by_role('tab', name='الطلبات').click(timeout=10000)
            page.wait_for_timeout(1300)
            check('orders-screen-ready', page.locator('.sim-ordcal-hd__today').count() > 0)
            w = overflow(page)
            check('orders-no-overflow', w <= 360, f'عرض المحتوى {w}px')
            add_btn = page.get_by_role('button', name='أضف طلباً ليوم 27/11/2026')
            check('orders-add-button', add_btn.count() > 0)
            tap(page, add_btn)
            page.wait_for_timeout(900)
            check('form-open', page.locator('.mds-sheet', has_text='بيع أو طلب').count() > 0)

            # ── (2) بند بسعر 30، ثم غداً، ثم الوقت 4:30 م ──
            # الورقة العليا هي الأخيرة في الDOM — أزرار «حفظ» موجودة في
            # ورقة البند وفي النموذج معاً فالاختيار محصور بالعلية.
            tap(page, page.locator('.mds-sheet').last.locator('button', has_text='إضافة منتج'))
            page.wait_for_timeout(700)
            search = page.get_by_placeholder('اكتب اسم المنتج أو الوصف')
            search.click()
            page.keyboard.type('تقصير عباءة')
            page.wait_for_timeout(900)
            sug = page.locator('.mds-sheet').last.locator('button', has_text='تقصير عباءة').first
            tap(page, sug)
            page.wait_for_timeout(700)
            # السعر: حقل AmountField يستبدل قيمته كلها — fill يمسح ثم يكتب
            price = page.get_by_label('سعر البيع للوحدة')
            price.fill('30')
            page.wait_for_timeout(300)
            tap(page, page.locator('.mds-sheet').last.locator('button', has_text='حفظ'))
            page.wait_for_timeout(700)
            # البند محفوظ: سعره ظاهر في النموذج
            check('line-saved', page.locator('.mds-sheet').last.locator('text=30').count() > 0)
            # غداً: رقاقة التاريخ (اسمها «غداً، 28/11/2026» — اليوم المثبت 27/11)
            import re as _re
            tomorrow = page.get_by_role('radio', name=_re.compile('غداً'))
            check('tomorrow-chip-found', tomorrow.count() > 0)
            tap(page, tomorrow)
            page.wait_for_timeout(500)

            # الوقت: حقل «وقت التسليم» في النموذج (البند 3)؛ المدة لا تظهر قبله
            time_btn = page.get_by_role('button', name='وقت التسليم')
            check('time-field-present', time_btn.count() > 0)
            check('duration-hidden-before-time',
                  page.get_by_role('button', name='المدة').count() == 0)
            tap(page, time_btn)
            page.wait_for_timeout(700)
            tap(page, page.get_by_role('radio', name='4', exact=True))
            tap(page, page.get_by_role('radio', name='30', exact=True))
            tap(page, page.get_by_role('button', name='م', exact=True))
            tap(page, page.get_by_role('button', name='اعتمد الوقت'))
            page.wait_for_timeout(900)
            # بعد الوقت: المدة تظهر، وحقل الوقت يحمل القيمة (مسافة U+00A0)
            time_now = page.get_by_role('button', name='وقت التسليم')
            check('time-field-value', '4:30' in (time_now.text_content() or ''),
                  time_now.text_content())
            dur_btn = page.get_by_role('button', name='المدة')
            check('duration-visible-after-time', dur_btn.count() > 0)

            # ── (3) المدة 45 دقيقة ثم «حفظ» ──
            tap(page, dur_btn)
            page.wait_for_timeout(700)
            tap(page, page.get_by_role('radio', name='45 دقيقة'))
            tap(page, page.get_by_role('button', name='اعتمد المدة'))
            page.wait_for_timeout(900)
            w = overflow(page)
            check('form-no-overflow', w <= 360, f'عرض المحتوى {w}px')

            # ── (3ج) البند 5: شاشة كتابة و✕ يسأل (W07) ──
            # النموذج كامل الشاشة لا 92% (متغير form المهجور زال)
            check('form-is-fullscreen',
                  page.locator('.mds-sheet--size-full').count() > 0
                  and page.locator('.mds-sheet--form').count() == 0)
            # ✕ فوق بنود مكتوبة: يسأل أولاً — «أكمل الكتابة» يبقيها
            close_btn = page.locator('.mds-sheet-contextbar button[aria-label="أغلق"]').first
            tap(page, close_btn)
            page.wait_for_timeout(900)
            ask = page.locator('.mds-sheet', has_text='تترك ما كتبته؟')
            check('w07-ask-shown', ask.count() > 0 and 'لم يُحفظ بعد.' in (ask.last.text_content() or ''))
            tap(page, page.locator('.mds-sheet button', has_text='أكمل الكتابة').last)
            page.wait_for_timeout(900)
            check('w07-stay-keeps-writing',
                  page.locator('.mds-sheet', has_text='تقصير عباءة').count() > 0
                  and page.locator('.mds-sheet', has_text='تترك ما كتبته؟').count() == 0)
            # زر الحفظ الأساسي للطلب المستقبلي: «حفظ» وحده (لكن يوجد
            # «حفظ فقط» الثانوي قبله فالاسم محصور بالمطابقة التامة).
            tap(page, page.get_by_role('button', name='حفظ', exact=True))
            page.wait_for_timeout(1200)

            # ── (3ب) البند 4: «تم الحفظ» بعد الحفظ، و«عرض» تفتح الطلب ──
            notice = page.evaluate(
                """() => {
                  const n = document.querySelector('[data-ds-check="saved-notice"]');
                  if (!n) return null;
                  const box = n.getBoundingClientRect();
                  return { text: n.textContent ?? '', w: Math.round(box.width), h: Math.round(box.height) };
                }"""
            )
            check('saved-notice-shown', notice is not None and 'تم الحفظ' in (notice or {}).get('text', ''),
                  f"{(notice or {}).get('text', '')} · {(notice or {}).get('w')}×{(notice or {}).get('h')}")
            check('saved-notice-has-view', notice is not None and 'عرض' in (notice or {}).get('text', ''))
            check('saved-notice-fits', notice is not None and (notice or {}).get('w', 999) <= 360,
                  f"عرض القطعة {(notice or {}).get('w')}px")
            saved_num = None
            tap(page, page.get_by_role('button', name='عرض', exact=True))
            page.wait_for_timeout(1100)
            page_text = page.evaluate(
                """() => {
                  const sheet = [...document.querySelectorAll('.mds-sheet')].pop();
                  const notice = document.querySelector('[data-ds-check="saved-notice"]');
                  return { sheet: sheet ? (sheet.textContent ?? '') : null, notice: notice !== null };
                }"""
            )
            m = re.search(r'طلب (\d+)', page_text['sheet'] or '')
            saved_num = m.group(1) if m else None
            check('view-opens-order-page', page_text['sheet'] is not None and saved_num is not None,
                  f"صفحة الطلب رقم {saved_num}")
            check('view-opens-same-content', page_text['sheet'] is not None
                  and 'تقصير عباءة' in (page_text['sheet'] or ''))
            check('view-hides-notice', page_text['notice'] is False)

            # ── (3ج2) البند 5: «إجراءات» في صفحة الطلب لوح قصير (choice) ──
            tap(page, page.get_by_role('button', name='إجراءات'))
            page.wait_for_timeout(900)
            cls = page.evaluate(
                """() => ([...document.querySelectorAll('.mds-sheet')].pop()?.className) ?? ''"""
            )
            check('actions-sheet-is-choice', 'mds-sheet--choice' in cls and 'mds-sheet--form' not in cls,
                  cls[:80])
            # إغلاق لوح الإجراءات ثم صفحة الطلب والعودة إلى القائمة
            tap(page, page.locator('.mds-sheet button[aria-label="أغلق"]').last)
            page.wait_for_timeout(800)
            close = page.locator('.mds-sheet button[aria-label="أغلق"]').last
            tap(page, close)
            page.wait_for_timeout(900)

            # ── (4) القائمة: الصف يحمل الوقت والمدة؛ وبلا وقت لغيره ──
            tap(page, page.get_by_role('button', name='اعرض كقائمة'))
            page.wait_for_timeout(1000)
            rows = page.evaluate(
                """() => [...document.querySelectorAll('[data-ds-row]')].map((r) => r.textContent ?? '')"""
            )
            mine = [t for t in rows if 'تقصير عباءة' in t]
            check('list-row-saved', len(mine) > 0, mine[:1])
            # نفس الطلب الذي فتحته «عرض»: رقمه ظاهر في صف القائمة (نص
            # الصف يلصق الوقت برقم الطلب بلا فاصل فالمطابقة بالبداية).
            check('list-row-same-order', bool(mine) and saved_num is not None
                  and f'طلب {saved_num}' in mine[0], f"الصفحة {saved_num} في الصف")
            check('list-row-has-time', any('4:30' in t and '45 دقيقة' in t for t in mine), mine[:1])
            no_time = [t for t in rows if 'بلا وقت' in t]
            check('list-no-time-label', len(no_time) > 0, f'{len(no_time)} صف بلا وقت')
            w = overflow(page)
            check('list-no-overflow', w <= 360, f'عرض المحتوى {w}px')

            # ── (5) صفحة الطلب: سطرا الوقت والمدة ──
            row = page.locator('[data-ds-row]', has_text='تقصير عباءة').first
            tap(page, row)
            page.wait_for_timeout(1100)
            sheet = page.evaluate(
                """() => {
                  const sheet = [...document.querySelectorAll('.mds-sheet')].pop();
                  if (!sheet) return null;
                  const rows = [...sheet.querySelectorAll('.mds-object-row')].map((r) => r.textContent ?? '');
                  return {
                    text: sheet.textContent ?? '',
                    hasTimeRow: rows.some((t) => t.includes('وقت التسليم المخطط')),
                    hasDurationRow: rows.some((t) => t.includes('المدة')),
                    overflow: sheet.scrollWidth,
                  };
                }"""
            )
            check('order-page-time-row', sheet and sheet['hasTimeRow'])
            check('order-page-duration-row', sheet and sheet['hasDurationRow'])
            check('order-page-time-value', sheet and '4:30' in sheet['text'])
            check('order-page-duration-value', sheet and '45 دقيقة' in sheet['text'])
            check('order-page-no-overflow', sheet and sheet['overflow'] <= 360,
                  f"عرض الورقة {sheet['overflow'] if sheet else '?'}px")
            close = page.locator('.mds-sheet button[aria-label="أغلق"]').last
            tap(page, close)
            page.wait_for_timeout(900)

            # ── (6) «مشروعي الآن»: صف غداً يحمل الوقت والمدة ──
            page.get_by_role('tab', name='مشروعي الآن').click(timeout=10000)
            page.wait_for_timeout(1600)
            today_rows = page.evaluate(
                """() => [...document.querySelectorAll('.mds-order-row')].map((r) => r.textContent ?? '')"""
            )
            mine = [t for t in today_rows if 'تقصير عباءة' in t]
            check('today-row-saved', len(mine) > 0, f'{len(today_rows)} صف')
            check('today-row-has-time', any('4:30' in t and '45 دقيقة' in t for t in mine), mine[:1])
            w = overflow(page)
            check('today-no-overflow', w <= 360, f'عرض المحتوى {w}px')

            browser.close()

        OUT.parent.mkdir(parents=True, exist_ok=True)
        OUT.write_text(json.dumps({'results': results}, ensure_ascii=False, indent=2), encoding='utf-8')
        failed = [r for r in results if not r['ok']]
        print(f"\n{len(results) - len(failed)}/{len(results)} PASS")
        if failed:
            raise SystemExit(1)
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:  # noqa: BLE001
            dev.kill()


if __name__ == '__main__':
    main()
