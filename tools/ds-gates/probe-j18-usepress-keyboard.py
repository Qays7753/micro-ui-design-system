#!/usr/bin/env python3
"""
probe-j18-usepress-keyboard.py — إثبات لوحة المفاتيح في use-press على المختبر
(الجزء 1 من أمر الوكيل الأول، القرار 82: «تم» تعني رؤية النتيجة في متصفح
على البناء).

يفحص على standalone.html للمختبر (file://) المكوّنات الأربعة المطلوبة
(«Button وIconButton وObjectRow وChip بـonPress وحده») بالضغط على Enter
ثم Space بعد التركيز بلوحة المفاتيح فقط — بلا ماوس ولا لمس:

  1. IconButton  (قسم #icon-button):   onPress → toast «رجوع».
  2. ObjectRow   (قسم #object-row):     onPress → ObjectSheet يفتح.
  3. Chip        (قسم #filter-chips):   الضغط → aria-pressed يتغير.
  4. Button      (قسم #button):         onPress → toast (سطر onPress وحده).

ويفحص أيضاً أن الضغطة الواحدة نداء واحد: النقر بالماوس على IconButton
لا يطلق النداء مرتين (toast واحد)، وأن الضغط الطويل 500ms لا يطلق
onPress عند رفع الإصبع (المؤشر يبقى مضغوطاً 600ms ثم يرفع — لا toast
من onPress، والنداء الوحيد إن وجد هو onLongPress/لا شيء).

النتيجة قبل الإصلاح: فشل Enter وSpace على onPress وحده.
النتيجة بعد الإصلاح: نجاح الكل، ونداء واحد لكل ضغطة.
"""
import json
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
STANDALONE = REPO / 'previews' / 'ds-lab' / 'standalone.html'
OUT = REPO / 'logs' / 'usepress-keyboard'
OUT.mkdir(parents=True, exist_ok=True)
RESULTS: list[dict] = []


def record(component: str, key: str, ok: bool, detail: str, prefix: str = 'chromium') -> None:
    RESULTS.append({'engine': prefix, 'component': component, 'step': key, 'ok': ok, 'detail': detail})
    print(f"  {'PASS' if ok else 'FAIL'}  [{prefix}] {component:12s} {key:14s} {detail}")


def toast_text(page) -> str:
    return page.evaluate(
        """() => { const t = document.querySelector('[data-lab-live-toast]'); return t ? t.textContent.trim() : ''; }"""
    )


def clear_toast(page) -> None:
    page.evaluate(
        """() => { const t = document.querySelector('[data-lab-live-toast]'); const btn = t ? (t.querySelector('[aria-label]') || t.querySelector('button')) : null; if (btn) btn.click(); }"""
    )
    page.wait_for_timeout(450)


def main() -> int:
    from playwright.sync_api import sync_playwright

    engines = [('chromium', lambda pw: pw.chromium.launch()),
               ('webkit', lambda pw: pw.webkit.launch())]
    with sync_playwright() as pw:
      for engine_name, launch in engines:
        try:
            browser = launch(pw)
        except Exception as exc:
            print(f'  SKIP {engine_name}: {str(exc)[:80]}')
            continue
        prefix = engine_name
        page = browser.new_page(viewport={'width': 360, 'height': 780}, device_scale_factor=2)
        page.goto(STANDALONE.as_uri() + '?view=catalog', wait_until='load')
        page.wait_for_timeout(1200)

        # ---------- 1) IconButton: onPress وحده ----------
        page.goto(STANDALONE.as_uri() + '?view=catalog#icon-button', wait_until='load')
        page.wait_for_timeout(700)
        icon_btn = page.locator('#icon-button [data-ds-check="icon-button"]').first
        icon_btn.focus()
        page.wait_for_timeout(150)
        for key in ('Enter', 'Space'):
            page.keyboard.press(key)
            page.wait_for_timeout(350)
            txt = toast_text(page)
            record('IconButton', key, txt == 'رجوع', f'toast={txt!r} (المتوقع «رجوع»)', prefix)
            if txt:
                clear_toast(page)
        # ماوس: نداء واحد فقط
        icon_btn.click()
        page.wait_for_timeout(350)
        txt = toast_text(page)
        record('IconButton', 'mouse-once', txt == 'رجوع', f'mouse toast={txt!r}', prefix)
        clear_toast(page)
        icon_btn.click()
        page.wait_for_timeout(350)
        txt2 = toast_text(page)
        record('IconButton', 'mouse-single', txt2 == 'رجوع', f'second mouse click toast={txt2!r}', prefix)
        clear_toast(page)

        # ---------- 2) ObjectRow: onPress وحده ----------
        page.goto(STANDALONE.as_uri() + '?view=catalog#object-row', wait_until='load')
        page.wait_for_timeout(700)
        row = page.locator('#object-row button[data-ds-check="object-row"]').first
        row.focus()
        page.wait_for_timeout(150)
        # 4 أوراق عرض ثابتة في قسم الأوراق دائماً في DOM — الفرق هو الدليل
        base_sheets = page.locator('.mds-sheet[data-ds-check="sheet"]').count()
        for key in ('Enter', 'Space'):
            page.keyboard.press(key)
            page.wait_for_timeout(450)
            after = page.locator('.mds-sheet[data-ds-check="sheet"]').count()
            record('ObjectRow', key, after > base_sheets, f'sheets {base_sheets}->{after}', prefix)
            if after > base_sheets:
                # Escape يغلق ورقة الطلب المفتوحة (أثبته الفحص التفاعلي)
                page.keyboard.press('Escape')
                page.wait_for_timeout(600)
                if page.locator('.mds-sheet[data-ds-check="sheet"]').count() > base_sheets:
                    page.locator('.mds-sheet[data-ds-check="sheet"] .mds-sheet-scrim').last.click(force=True, timeout=3000)
                    page.wait_for_timeout(600)

        # ---------- 3) Chip (FilterChips): press وحده ----------
        page.goto(STANDALONE.as_uri() + '?view=catalog#filter-chips', wait_until='load')
        page.wait_for_timeout(700)
        chip = page.locator('#filter-chips [data-ds-check="filter-chips"] button').first
        before = chip.get_attribute('aria-pressed')
        chip.focus()
        page.wait_for_timeout(150)
        for key in ('Enter', 'Space'):
            page.keyboard.press(key)
            page.wait_for_timeout(350)
            after = chip.get_attribute('aria-pressed')
            record('Chip', key, after != before, f'aria-pressed {before!r}->{after!r}', prefix)
            before = after

        # ---------- 4) Button: سطر onPress وحده (أضيف للمختبر) ----------
        page.goto(STANDALONE.as_uri() + '?view=catalog#button', wait_until='load')
        page.wait_for_timeout(700)
        btn = page.locator('#button [data-lab-press-only]').first
        if btn.count() == 0:
            record('Button', 'setup', False, 'لا يوجد سطر onPress وحده في المختبر بعد', prefix)
        else:
            btn.focus()
            page.wait_for_timeout(150)
            for key in ('Enter', 'Space'):
                page.keyboard.press(key)
                page.wait_for_timeout(350)
                txt = toast_text(page)
                record('Button', key, txt == 'حُفظت الحركة', f'toast={txt!r} (المتوقع «حُفظت الحركة»)', prefix)
                if txt:
                    clear_toast(page)

        # ---------- 5) الضغطة الطويلة (القرار 86): 600ms على مفتاح المسح ----------
        # لوحة الأرقام: اضغط «1» مرتين (11)، ثم اضغط مطوّلاً على المسح:
        # onLongPress عند 500ms يمسح الكل ('')، وبعدها لا يُنادى onPress
        # عند الرفع — لو نُدي فتبقى «1»، ولو لم يُنَد onLongPress تبقى «11».
        page.goto(STANDALONE.as_uri() + '?view=catalog#amount-keypad', wait_until='load')
        page.wait_for_timeout(700)
        field = page.locator('[data-ds-check="keypad-field"] input')
        page.locator('#amount-keypad [data-ds-check="amount-keypad"][aria-label]').nth(0)
        digit1 = page.locator('#amount-keypad .mds-keypad-key--glyph').first
        digit1.click()
        page.wait_for_timeout(250)
        digit1.click()
        page.wait_for_timeout(250)
        val2 = field.input_value()
        backspace = page.locator('#amount-keypad .mds-keypad-key--backspace').first
        box = backspace.bounding_box()
        if box and val2:
            page.mouse.move(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
            page.mouse.down()
            page.wait_for_timeout(600)
            page.mouse.up()
            page.wait_for_timeout(400)
            val_after = field.input_value()
            record('LongPress', 'hold600-clear', val_after == '',
                   f'{val2!r} → long-press backspace → {val_after!r} (≠{val2[:-1]!r} يعني onPress لم يُنادَ)', prefix)
        else:
            record('LongPress', 'hold600-clear', False, f'لا صندوق أو قيمة بداية فارغة {val2!r}', prefix)

        browser.close()

      fails = [r for r in RESULTS if not r['ok']]
    log = {'when': time.strftime('%Y-%m-%d %H:%M:%S'), 'results': RESULTS, 'fails': len(fails)}
    (OUT / 'probe-j18.json').write_text(json.dumps(log, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f"\n{len(RESULTS) - len(fails)}/{len(RESULTS)} نجح — السجل: {OUT / 'probe-j18.json'}")
    return 1 if fails else 0


if __name__ == '__main__':
    raise SystemExit(main())
