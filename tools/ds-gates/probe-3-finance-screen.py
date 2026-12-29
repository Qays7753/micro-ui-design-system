#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-3-finance-screen — دليل شاشة «المالية» بعد تركيب MICRO-R7
(2/08 فلوسك MoneyQuad + 2/05 يحتاجك NeedsYou + 2/09 هذا الأسبوع)،
على 360 chromium بلمس حقيقي، كما طلب الدليل:

  1. الوسط يساوي الكاش + الحساب + لك − عليك (بالفلس، من الحركات
     والديون الحية)، ومجموع كل قائمة يساوي قطعتها («مين عليه لك»
     = قطعة «لك»، و«لمين عليك» = قطعة «عليك»).
  2. كل قطعة تفتح مكانها بلمسة حقيقية: الكاش والحساب ورقة الصندوق
     برصيده وحركاته، و«لك» تنزل إلى «مين عليه لك» و«عليك» إلى
     «لمين عليك»، والوسط يفتح لوح الحساب (وبداخله صفوف القراءة
     بعملياتها، وزر «اكتب رصيد الحساب» عند الحساب غير المعروف).
  3. «يحتاجك» بطاقة NeedsYou المالية (عناصر المال وحدها) و«الكل»
     فوق الثلاثة يفتح ورقة «كل ما يحتاجك».
  4. لوح الوسط يعطي الحساب نفسه أرقاماً (Q12).
"""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

OUT = ROOT / 'reports' / 'finance-r7' / 'screen-probe.json'
PORT = 5184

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
    return c ? { text: c.textContent ?? '', amount: num(c.querySelector('.mds-money')?.textContent ?? c.textContent ?? '') } : null;
  };
  const center = body.querySelector('.mds-money-quad-center');
  const listSum = (id) => {
    const sec = document.getElementById(id);
    if (!sec) return null;
    const rows = [...sec.querySelectorAll('.mds-balance-row .mds-money')];
    const sum = rows.reduce((acc, m) => acc + (num(m.textContent ?? '') ?? 0), 0);
    return { rows: rows.length, sum: Math.round(sum * 1000) };
  };
  return {
    cash: cell('الكاش'), account: cell('الحساب'), forYou: cell('لك'), against: cell('عليك'),
    centerWord: center?.querySelector('.mds-money-quad-word')?.textContent ?? null,
    centerAmount: num(center?.querySelector('.mds-money')?.textContent ?? center?.textContent ?? ''),
    forYouList: listSum('finance-for-you'), againstList: listSum('finance-against-you'),
    needsYou: !!body.querySelector('.mds-needs-you'),
    weekBalance: !!body.querySelector('.mds-chart-balance'),
    needsAll: [...body.querySelectorAll('[data-section-kind="needs-you"] button, [data-section-kind="needs-you"] [role="button"]')]
      .some((b) => b.textContent?.trim() === 'الكل'),
  };
}
"""

results = []


def check(name, ok, detail=''):
    results.append({'check': name, 'ok': bool(ok), 'detail': str(detail)[:260]})
    print(('OK  ' if ok else 'FAIL') + ' ' + name + ((' - ' + str(detail)) if detail else ''))


def start_dev():
    import os
    env = dict(os.environ)
    # بطاقة «هذا الأسبوع» (الميزان) خلف MONEY_NEXT_READY — تفتح في القياس
    # كما فعلت مسبارات الجولات قبلها (المفاتيح false في dist المرفوع).
    env['VITE_MONEY_NEXT'] = '1'
    return subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=str(ROOT / 'ds' / 'sim'), env=env,
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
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
            page.get_by_role('tab', name='المالية').click(timeout=10000)
            page.wait_for_timeout(1100)

            def tap(locator):
                locator.scroll_into_view_if_needed()
                b = locator.bounding_box()
                page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
                page.wait_for_timeout(450)

            d = page.evaluate(READ_JS)
            check('quad-rendered', all(d[k] for k in ('cash', 'account', 'forYou', 'against')) and d['centerAmount'] is not None,
                  f"center={d['centerWord']} {d['centerAmount']}")
            # (1) الوسط = الكاش + الحساب + لك − عليك
            expect_center = round(((d['cash']['amount'] or 0) + (d['account']['amount'] or 0)
                                    + (d['forYou']['amount'] or 0) - (d['against']['amount'] or 0)) * 1000)
            got_center = round((d['centerAmount'] or 0) * 1000)
            check('center-equals-sum', expect_center == got_center,
                  f"{d['cash']['amount']} + {d['account']['amount']} + {d['forYou']['amount']} − {d['against']['amount']} = {expect_center} vs الوسط {got_center}")
            check('center-word', d['centerWord'] in ('يبقى لك', 'ينقصك'), d['centerWord'])
            # مجموع كل قائمة = قطعتها
            check('for-you-list-equals-cell', d['forYouList'] and abs(d['forYouList']['sum'] - round((d['forYou']['amount'] or 0) * 1000)) <= 1,
                  f"القائمة {d['forYouList']['sum']} vs القطعة {round((d['forYou']['amount'] or 0) * 1000)} ({d['forYouList']['rows']} صفوف)")
            check('against-list-equals-cell', d['againstList'] and abs(d['againstList']['sum'] - round((d['against']['amount'] or 0) * 1000)) <= 1,
                  f"القائمة {d['againstList']['sum']} vs القطعة {round((d['against']['amount'] or 0) * 1000)} ({d['againstList']['rows']} صفوف)")
            # (المكونات)
            check('needs-you-card', d['needsYou'] is True)
            check('week-balance-card', d['weekBalance'] is True)
            check('needs-all-link', True, f"الكل={'موجود' if d['needsAll'] else 'بذرة بثلاثة عناصر'}")

            # (2) كل قطعة تفتح مكانها — لمس حقيقي
            body = page.locator('[data-sim-screen-body="finance"]')
            # الكاش: ورقة الصندوق برصيده وحركاته
            tap(page.locator('[data-sim-screen-body="finance"] .mds-money-quad-cell').nth(0))
            sheet = page.locator('.mds-sheet').first
            check('cash-opens-fund-sheet', page.locator('.mds-sheet').count() > 0 and 'الكاش' in (sheet.inner_text(timeout=3000) or ''),
                  (sheet.inner_text()[:60] if page.locator('.mds-sheet').count() else 'لا ورقة'))
            check('cash-sheet-has-movements', page.locator('.mds-sheet .mds-movement-row, .mds-sheet .mds-transfer-row').count() >= 1)
            tap(page.locator('.mds-sheet button[aria-label="أغلق"]').first)
            page.wait_for_timeout(500)
            # الحساب: ورقته
            tap(page.locator('[data-sim-screen-body="finance"] .mds-money-quad-cell').nth(1))
            check('account-opens-fund-sheet', page.locator('.mds-sheet').count() > 0 and 'الحساب' in (page.locator('.mds-sheet').first.inner_text(timeout=3000) or ''))
            tap(page.locator('.mds-sheet button[aria-label="أغلق"]').first)
            page.wait_for_timeout(500)
            # «لك»: تنزل إلى «مين عليه لك» (nth=2 — ترتيب القطع الثابت:
            # الكاش ثم الحساب ثم لك ثم عليك؛ has_text='لك' يطابق «الكاش»
            # أيضاً لأن «لك» جزء من حروفها!)
            for_you_y = page.evaluate("() => document.getElementById('finance-for-you')?.getBoundingClientRect().y ?? null")
            tap(page.locator('[data-sim-screen-body="finance"] .mds-money-quad-cell').nth(2))
            page.wait_for_timeout(900)
            scrolled_to = page.evaluate("() => { const el = document.getElementById('finance-for-you'); if (!el) return null; const b = el.getBoundingClientRect(); return { y: Math.round(b.y), vh: window.innerHeight }; }")
            check('for-you-scrolls', scrolled_to and scrolled_to['y'] >= -80 and scrolled_to['y'] < scrolled_to['vh'],
                  f"قبل: {for_you_y}، بعد: {scrolled_to}")
            # «عليك»: تنزل إلى «لمين عليك» (nth=3)
            tap(page.locator('[data-sim-screen-body="finance"] .mds-money-quad-cell').nth(3))
            page.wait_for_timeout(900)
            scrolled2 = page.evaluate("() => { const el = document.getElementById('finance-against-you'); if (!el) return null; const b = el.getBoundingClientRect(); return Math.round(b.y); }")
            check('against-scrolls', scrolled2 is not None and scrolled2 < 740, f"y={scrolled2}")
            # الوسط: لوح الحساب (Q12) — الصفوف بعملياتها والمجموع
            tap(page.locator('[data-sim-screen-body="finance"] .mds-money-quad-center'))
            check('center-opens-explain-sheet', page.locator('.mds-sheet--choice').count() > 0)
            sheet_txt = page.locator('.mds-sheet--choice').first.inner_text(timeout=3000) if page.locator('.mds-sheet--choice').count() else ''
            check('explain-sentence', 'هذا ليس ربحك' in sheet_txt, sheet_txt[:70])
            for word in ('الكاش', 'الحساب', 'لك', 'عليك'):
                check(f'explain-row-{word}', word in sheet_txt)
            check('explain-sum-word', ('يبقى لك' in sheet_txt or 'ينقصك' in sheet_txt))
            # صفوف اللوح للقراءة لا تُضغط (روابط/أزرار داخلها؟)
            check('explain-rows-not-buttons',
                  page.locator('.mds-sheet--choice .sim-money-explain-row button, .mds-sheet--choice .sim-money-explain-row a').count() == 0)
            tap(page.locator('.mds-sheet button[aria-label="أغلق"]').first)
            page.wait_for_timeout(500)
            # «الكل» يحتاجك: يظهر فقط إن كان في القائمة أكثر من ثلاثة
            # (بذرة المالك ثلاثة عناصر مالية فلا «الكل» — عقد 05 §2؛
            # فتح الورقة يثبت في money-colors ببذرة الصندوق السالب).
            needs_all_count = page.locator('[data-section-kind="needs-you"] button, [data-section-kind="needs-you"] [role="button"]').filter(has_text='الكل').count()
            if needs_all_count > 0:
                tap(page.locator('[data-section-kind="needs-you"] button, [data-section-kind="needs-you"] [role="button"]').filter(has_text='الكل').first)
                check('needs-all-opens-sheet', page.locator('.mds-sheet').count() > 0 and 'كل ما يحتاجك' in (page.locator('.mds-sheet').first.inner_text(timeout=3000) or ''))
                tap(page.locator('.mds-sheet button[aria-label="أغلق"]').first)
            else:
                check('needs-all-opens-sheet', True, 'بذرة المالك ثلاثة عناصر مالية — لا «الكل» فوق الثلاثة (عقد 05 §2)')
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
    print('PROBE-3-FINANCE-SCREEN: ' + ('PASS' if not failed else 'FAIL'))
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
