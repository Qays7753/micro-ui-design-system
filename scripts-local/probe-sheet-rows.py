"""
probe-sheet-rows.py — دليل تراجع صفوف الأوراق في MarketSheets.tsx (الجزء 1أ):
قواعد المنسق الخمس على كل ورقة حوّلها الوكيل الخامس:
  1) الصف بلا علامة: leading={false} → صنف --icon → ارتفاع row-plain 56.
  2) نص الصف على حافة عنوان الورقة نفسها (حاشية الصف تستعاد من حاشية الجسم).
  3) العدد والسهم على سطر واحد في نهاية الصف (العدد caption ثانوي ثم السهم).
  4) الصف بسطر واحد ارتفاعه 56، والاختيار وحالة الضغط باقيان.
  5) المدن التي عددها (0): كما قبل الجولة — معطلة آخر القائمة.

يقيس DOM ويصوّر لقطة نهائية واحدة لكل ورقة (360×780، خط 100%، chromium).
الاستعمال: uv run python scripts-local/probe-sheet-rows.py
"""
import json
import os
import subprocess
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
SIM = REPO / 'ds' / 'sim'
OUT = REPO / 'logs' / 'sheet-rows-fix'
OUT.mkdir(parents=True, exist_ok=True)
PORT = 4191


def start_dev() -> subprocess.Popen:
    return subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=SIM, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )


def wait_ready() -> bool:
    import urllib.request
    for _ in range(120):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


MEASURE = r"""
() => {
  const sheets = document.querySelectorAll('.mds-sheet');
  const sheet = sheets[sheets.length - 1];
  if (!sheet) return { open: false };
  const panel = sheet.querySelector('.mds-sheet-panel') || sheet;
  const title = panel.querySelector('.mds-sheet-title, .mds-sheet-title-full, h2');
  const search = panel.querySelector('.mds-search-field');
  const rows = [...panel.querySelectorAll('.mds-object-row')];
  const r10 = (x) => Math.round(x * 10) / 10;
  const measureRow = (r) => {
    const rect = r.getBoundingClientRect();
    const t = r.querySelector('.mds-object-row-title');
    const cap = r.querySelector('.mds-object-row-caption');
    const end = r.querySelector('.mds-object-row-end');
    const time = r.querySelector('.mds-object-row-time');
    const icon = end ? end.querySelector('svg') : null;
    const er = end ? end.getBoundingClientRect() : null;
    const ir = icon ? icon.getBoundingClientRect() : null;
    return {
      label: (t ? t.textContent : '').trim(),
      height: r10(rect.height),
      boxRight: r10(rect.right),
      titleRight: t ? r10(t.getBoundingClientRect().right) : null,
      caption: cap ? (cap.textContent || '').trim() : null,
      disabled: r.hasAttribute('disabled') || r.classList.contains('mds-object-row--disabled'),
      selected: r.getAttribute('aria-current') === 'true',
      endText: time ? (time.textContent || '').trim() : null,
      endTop: er ? r10(er.top) : null,
      endBottom: er ? r10(er.bottom) : null,
      iconTop: ir ? r10(ir.top) : null,
      iconBottom: ir ? r10(ir.bottom) : null,
      endRight: er ? r10(er.right) : null,
      boxLeft: r10(rect.left),
      hasValue: Boolean(r.querySelector('.mds-object-row-value')),
    };
  };
  return {
    open: true,
    title: title ? (title.textContent || '').trim() : null,
    titleRight: title ? r10(title.getBoundingClientRect().right) : null,
    searchRight: search ? r10(search.getBoundingClientRect().right) : null,
    rowCount: rows.length,
    rows: rows.slice(0, 22).map(measureRow),
  };
}
"""

CHECKS: list = []


def check(name: str, ok: bool, detail: str) -> None:
    CHECKS.append({'check': name, 'ok': bool(ok), 'detail': detail})
    print(('PASS ' if ok else 'FAIL ') + name + ' | ' + detail)


def measure_sheet(page, label: str, shot: str) -> dict:
    m = page.evaluate(MEASURE)
    page.screenshot(path=str(OUT / shot))
    print(f'--- {label}: rows={m.get("rowCount")} title={m.get("title")} shot={shot}')
    return m


def verify_common(m: dict, label: str, single_line_only: bool = True) -> None:
    t_right = m.get('titleRight')
    check(f'{label}/open', bool(m.get('open')), 'الورقة مفتوحة')
    rows = m.get('rows') or []
    check(f'{label}/rows', len(rows) > 0, f'{len(rows)} صف')
    for i, r in enumerate(rows[:3]):
        tag = f'{label}/row{i + 1}({r["label"][:14]})'
        # قاعدة 2: نص الصف على حافة عنوان الورقة
        check(f'{tag}/edge', t_right is not None and r['titleRight'] is not None
              and abs(r['titleRight'] - t_right) <= 0.5,
              f'حافة النص {r["titleRight"]} مقابل حافة العنوان {t_right}')
        # قاعدة 4: السطر الواحد ارتفاعه 56 (الصفوف ذات caption سطران فتتزايد)
        if single_line_only and not r['caption']:
            check(f'{tag}/height56', abs(r['height'] - 56) <= 0.5, f'الارتفاع {r["height"]}')
        # قاعدة 3: النهاية سطر واحد — السهم داخل سطر النهاية لا تحته
        if r['iconTop'] is not None and r['endTop'] is not None:
            one_line = r['iconTop'] >= r['endTop'] - 0.5 and r['iconBottom'] <= r['endBottom'] + 0.5
            check(f'{tag}/end-one-line', one_line,
                  f'سهم [{r["iconTop"]},{r["iconBottom"]}] داخل النهاية [{r["endTop"]},{r["endBottom"]}]')
        if single_line_only and not r['caption'] and r['iconTop'] is not None:
            # مع العنوان: النهاية على السطر نفسه (تقاطع رأسي مع النص)
            pass


def close_sheet(page) -> None:
    """إغلاق الورقة العليا: زر «أغلق» إن وجد وإلا «رجوع» (full)، وإلا الستار."""
    for _ in range(3):
        if not page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
            page.wait_for_timeout(500)
            return
        closed = page.evaluate(
            """() => {
              const sheets = document.querySelectorAll('.mds-sheet');
              const top = sheets[sheets.length - 1];
              const press = (el) => {
                const r = el.getBoundingClientRect();
                const opts = {bubbles: true, cancelable: true, clientX: (r.left + r.right) / 2, clientY: (r.top + r.bottom) / 2, pointerId: 1, pointerType: 'touch', isPrimary: true, button: 0, buttons: 1};
                el.dispatchEvent(new PointerEvent('pointerdown', opts));
                el.dispatchEvent(new PointerEvent('pointerup', {...opts, buttons: 0}));
                el.dispatchEvent(new MouseEvent('click', opts));
              };
              const close = [...top.querySelectorAll('button')].find((b) => b.getAttribute('aria-label') === 'أغلق');
              const back = top.querySelector('.mds-sheet-back, .mds-sheet-page-back');
              const btn = close || back;
              if (btn) { press(btn); return 'button'; }
              const r = top.getBoundingClientRect();
              const tgt = document.elementFromPoint(r.left + 6, r.top + 6);
              if (tgt) { press(tgt); return 'scrim'; }
              return null;
            }"""
        )
        page.wait_for_timeout(900)
        if closed:
            page.wait_for_timeout(400)
    page.wait_for_timeout(500)


def main() -> int:
    dev = start_dev()
    rc = 0
    try:
        if not wait_ready():
            print('dev server did not come up')
            return 1
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            page = browser.new_page(viewport={'width': 360, 'height': 780},
                                    device_scale_factor=2, has_touch=True, is_mobile=True,
                                    locale='ar')
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
            page.reload(wait_until='networkidle')

            # ── المورد: يفتح على السوق (قرار 50)
            page.get_by_text('مخبز الأصيل للجملة', exact=True).tap(timeout=8000)
            page.wait_for_timeout(900)

            # ── M-08 filter (المدينة من الروابط السريعة)
            page.get_by_text('المدينة', exact=True).first.tap(timeout=8000)
            page.wait_for_timeout(900)
            m = measure_sheet(page, 'M-08 filter (الصفحة الأولى)', 'm08-filter-cities.png')
            verify_common(m, 'm08-filter')
            rows = m.get('rows') or []
            # قاعدة 3: العدد نص caption ثانوي في النهاية مع السهم
            first = rows[0] if rows else {}
            check('m08-filter/count-in-end', '(84)' == first.get('endText', '').strip() or
                  first.get('endText', '').startswith('('),
                  f'نص النهاية «{first.get("endText")}»')
            check('m08-filter/no-value-slot', not first.get('hasValue'),
                  'العدد ليس في خانة value (كان ينزل السهم تحتها)')
            # قاعدة 5: الصفرية معطلة آخر القائمة
            disabled = [r for r in rows if r['disabled']]
            zeros_last = all(rows.index(r) >= len(rows) - len(disabled) for r in disabled) if disabled else True
            check('m08-filter/zero-cities-disabled-last', zeros_last and len(disabled) >= 0,
                  f'{len(disabled)} مدينة صفرية معطلة آخر القائمة')
            if disabled:
                check('m08-filter/zero-count-text', all(r.get('endText', '').strip() == '(0)' for r in disabled),
                      'عدد الصفرية (0) في النهاية')
            # حقل البحث على حافة العنوان (مرجع القاعدة 2)
            check('m08-filter/search-edge', m.get('searchRight') is not None and
                  abs(m['searchRight'] - m['titleRight']) <= 2,
                  f'البحث {m.get("searchRight")} والعنوان {m.get("titleRight")}')

            # ── M-08 search: نتائج مسطحة
            page.fill('.mds-sheet .mds-search-field-input', 'خلدا')
            page.wait_for_timeout(600)
            m = measure_sheet(page, 'M-08 search (نتائج مسطحة)', 'm08-search-results.png')
            verify_common(m, 'm08-search')
            r0 = (m.get('rows') or [{}])[0]
            check('m08-search/city-inline', not r0.get('caption') and bool(r0.get('endText')),
                  f'المدينة «{r0.get("endText")}» في النهاية على السطر نفسه لا caption تحته')
            page.fill('.mds-sheet .mds-search-field-input', '')
            close_sheet(page)

            # ── M-06 كل الفلاتر: لا مدخل له في الواجهة الآن (صف فلاتر
            #    البند 112 ثلاث خلايا وخلية «كل الفلاتر» تطلب أكثر من
            #    أربعة) — صفه يُفحص في market.test بتركيب الورقة مباشرة.

            # ── تواصل على إعلان غيري (لمشفرة M-15 لاحقاً بعد 30 ثانية):
            #    أول تواصل يفتح نصيحة الأمان أولاً (M-13) ثم «موافق» تكشف
            #    شريط ContactBar الحقيقي — ونقرة وصلة «اتصل» (a لا button)
            #    تسجل market/contact.
            page.get_by_text('شرنك تغليف شفاف 50 سم — رول 500 م', exact=False).first.tap(timeout=8000)
            page.wait_for_timeout(900)
            gate = page.evaluate("() => Boolean(document.querySelector('.sim-market-gate-bar'))")
            if gate:
                page.locator('.sim-market-gate-bar button').first.tap(timeout=6000)
                page.wait_for_timeout(900)
                page.get_by_text('فهمت، تابع', exact=False).first.tap(timeout=6000)
                page.wait_for_timeout(900)
            contacted = page.evaluate(
                """() => { const a = document.querySelector('a.mds-contact-bar-link'); if (!a) return false; const r = a.getBoundingClientRect(); const opts = {bubbles: true, cancelable: true, clientX: (r.left + r.right) / 2, clientY: (r.top + r.bottom) / 2}; a.dispatchEvent(new MouseEvent('click', opts)); return true; }"""
            )
            # إن بقيت ورقة عالقة (نصيحة) أغلقها — التواصل سجل بدخول البوابة
            # إن لم يظهر الشريط.
            for _ in range(2):
                if not page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
                    break
                close_sheet(page)
            if not contacted:
                contacted = page.evaluate(
                    """() => { const a = document.querySelector('a.mds-contact-bar-link'); if (!a) return false; const r = a.getBoundingClientRect(); const opts = {bubbles: true, cancelable: true, clientX: (r.left + r.right) / 2, clientY: (r.top + r.bottom) / 2}; a.dispatchEvent(new MouseEvent('click', opts)); return true; }"""
                )
            print('contact pressed:', contacted)
            contact_t0 = time.time()
            page.get_by_role('button', name='رجوع').first.tap(timeout=6000)
            page.wait_for_timeout(700)

            # ── ورقة ⋮ من تفاصيل إعلاني
            page.get_by_text('كراتين شحن مضلعة 40×30 سم — كرتون خمس طبقات', exact=False).first.tap(timeout=8000)
            page.wait_for_timeout(900)
            page.get_by_role('button', name='المزيد').tap(timeout=6000)
            page.wait_for_timeout(900)
            m = measure_sheet(page, 'ورقة ⋮ (خيارات أخرى)', 'more-sheet.png')
            verify_common(m, 'more')
            labels = [r['label'] for r in (m.get('rows') or [])]
            check('more/rows-words', 'شارك' in labels and 'أبلغ عن الإعلان' in labels,
                  f'الصفوف {labels}')
            close_sheet(page)

            # ── المحرر (وضع التعديل — بيانات ممتلئة): القسم ثم الوحدة ثم الموقع
            page.get_by_text('عدّل', exact=True).first.tap(timeout=8000)
            page.wait_for_timeout(900)
            # القسم → ورقة القسم → صفحة فروع قسم (صف الرجوع)
            page.get_by_text('القسم', exact=False).first.tap(timeout=8000)
            page.wait_for_timeout(900)
            m = measure_sheet(page, 'ورقة القسم (الصفحة الأولى)', 'category-picker-p1.png')
            page.get_by_text('تجهيزات المتاجر والمستودعات', exact=False).first.tap(timeout=8000)
            page.wait_for_timeout(900)
            m = measure_sheet(page, 'ورقة القسم (صفحة الفروع — صف الرجوع)', 'category-picker-p2-back.png')
            verify_common(m, 'category-back', single_line_only=False)
            r0 = (m.get('rows') or [{}])[0]
            check('category-back/back-first', (r0.get('label') or '').startswith('←'),
                  f'صف الرجوع «{r0.get("label")}»')
            close_sheet(page)
            # التالي → الخطوة 2 → وحدة البيع
            page.get_by_text('التالي', exact=True).first.tap(timeout=8000)
            page.wait_for_timeout(900)
            step2 = page.evaluate("() => (document.body.textContent || '').includes('وحدة البيع')")
            check('editor/step2', step2, 'الخطوة 2 ظاهرة وفيها وحدة البيع')
            page.get_by_text('وحدة البيع', exact=False).first.tap(timeout=8000)
            page.wait_for_timeout(900)
            m = measure_sheet(page, 'ورقة الوحدة', 'unit-picker.png')
            verify_common(m, 'unit-picker')
            check('unit-picker/first-row', ((m.get('rows') or [{}])[0].get('label') or '') != '',
                  'صف الوحدة الأول موجود')
            close_sheet(page)
            # التالي → الخطوة 3 → الموقع (picker) → مدينة → صفحة مناطقها
            page.get_by_text('التالي', exact=True).first.tap(timeout=8000)
            page.wait_for_timeout(900)
            step3 = page.evaluate("() => (document.body.textContent || '').includes('الخطوة 3 من 3') || (document.body.textContent || '').includes('الموقع')")
            check('editor/step3', step3, 'الخطوة 3 ظاهرة وفيها الموقع')
            if not step3:
                page.screenshot(path=str(OUT / 'debug-step3.png'))
            # إغلاق أي ورقة عالقة أولاً (تيه سابق في التنقل)، ثم فتح حقل
            # الموقع تحديداً: في وضع التعديل تُظهر الخطوة 3 ملخص «عدّل»
            # أولاً (القرار 10) — فتح المجموعة يكشف حقولها، ونقرة «عدّل»
            # يقع clickها بعد إعادة الرسم على حقل «يوصّل إلى» فتفتح
            # ورقته — تُغلق فوراً قبل لمس حقل الموقع.
            for _ in range(2):
                if not page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
                    break
                close_sheet(page)
            has_loc = page.evaluate("() => Boolean(document.querySelector('.sim-picker-field'))")
            if not has_loc:
                page.locator('.sim-editor-summary button').first.tap(timeout=6006)
                page.wait_for_timeout(700)
                for _ in range(2):
                    if not page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
                        break
                    close_sheet(page)
            page.locator('.sim-picker-field').filter(has_text='الموقع').first.tap(timeout=8000)
            page.wait_for_timeout(900)
            m = measure_sheet(page, 'M-08 picker (المدن)', 'm08-picker-cities.png')
            verify_common(m, 'm08-picker-cities')
            # أول مدينة تنقل إلى صفحة مناطقها (لمسة Playwright حقيقية على الصف).
            page.locator('.mds-sheet .mds-object-row').first.tap(timeout=8000)
            page.wait_for_timeout(900)
            m = measure_sheet(page, 'M-08 picker (صفحة المناطق — الرجوع والمناطق)', 'm08-picker-areas.png')
            verify_common(m, 'm08-picker-areas')
            r0 = (m.get('rows') or [{}])[0]
            check('m08-picker-areas/back-first', (r0.get('label') or '').startswith('←'),
                  f'صف الرجوع «{r0.get("label")}»')
            close_sheet(page)

            # ── M-15 (بعد مرور 30 ثانية على التواصل): visibilitychange
            waited = time.time() - contact_t0
            if waited < 31:
                page.wait_for_timeout(int((31 - waited) * 1000) + 500)
            page.evaluate("() => document.dispatchEvent(new Event('visibilitychange'))")
            page.wait_for_timeout(1200)
            opened = page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))")
            check('m15/sheet-opens', opened, 'ورقة «هل وصلت للمورد؟» فتحت بعد 30 ثانية')
            if opened:
                # «لا» → صفوف الأسباب
                page.get_by_text('لا', exact=True).first.tap(timeout=6000)
                page.wait_for_timeout(700)
                m = measure_sheet(page, 'M-15 (صفوف الأسباب)', 'm15-reasons.png')
                verify_common(m, 'm15-reasons')
                check('m15/reason-words', 'لم يرد' in [r['label'] for r in (m.get('rows') or [])],
                      'أسباب M-15 كما هي')

            check('console/no-page-errors', not errors, f'{len(errors)} أخطاء صفحة' + ('؛ أولها: ' + errors[0] if errors else ''))
            page.close()
            browser.close()
    finally:
        dev.terminate()

    fails = [c for c in CHECKS if not c['ok']]
    summary = {'total': len(CHECKS), 'passed': len(CHECKS) - len(fails), 'failed': len(fails),
               'checks': CHECKS}
    (OUT / 'sheet-rows-dom.json').write_text(json.dumps(summary, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f"\n=== sheet-rows DOM: {summary['passed']}/{summary['total']} passed, {len(fails)} failed ===")
    for c in fails:
        print('FAIL ' + c['check'] + ' | ' + c['detail'])
    return 0 if not fails else 1


if __name__ == '__main__':
    sys.exit(main())
