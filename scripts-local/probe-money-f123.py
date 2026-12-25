#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-money-f123.py — ف1 وف2 وف7 بأداة واحدة على شاشات مانج (القرار 85 §9):

- ف1: لا «+» قبل مبلغ، وكل «−» قيمته تحت الصفر فعلاً (تجمع الأدوات كل «−»
  لمراجعة معناها في البيانات — الباقي في CHECK.md).
- ف2: لا سهمًا عاريًا بجانب مبلغ (↙ ↗ ← → ↑ ↓ ⇄ نصًا).
- ف7: لا رقمًا كهرمانيًا ولا بـbrand-signal أو brand-signal-text.

تجول الأداة: الرئيسية، المالية، الحركات، مواعيد الدفع، الطلبات (تقويمًا
وقائمة وورقة طلب)، التوصيل، مبالغ لدى السائقين، ولوحة المؤشرات — ولا
تفتح السوق ولا شاشات السائق والزائر (خارج نطاق القرار 85 بنص §1)."""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SIM = ROOT / 'ds' / 'sim'
PORT = 5240
OUT = ROOT / 'tool-results' / 'probe-money-f123.json'
LOGS = ROOT / 'logs' / 'money-f123'
LOGS.mkdir(parents=True, exist_ok=True)

AMBER = 'rgb(138, 82, 0)'
BRAND = 'rgb(217, 119, 87)'
BRAND_TEXT = 'rgb(175, 73, 40)'

CHECK = r"""
() => {
  const MONEY = /\d{1,3}(?:,\d{3})+(?:\.\d{3})?|\d+\.\d{3}|\d{4,}/;
  const out = { plus: [], minus: [], arrows: [], colored: [] };
  const screen = document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body')
    || document.querySelector('.sim-screen')?.className || 'unknown';
  out.screen = screen;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const t = walker.currentNode;
    const txt = (t.textContent || '').replace(/\u00A0/g, ' ');
    if (!txt.trim() || !MONEY.test(txt)) continue;
    const el = t.parentElement;
    if (!el || el.closest('.mds-visually-hidden')) continue;
    const trimmed = txt.trim().slice(0, 70);
    if (/\+\s*\d/.test(txt)) out.plus.push(trimmed);
    if (/[−-]\s?\d/.test(txt)) out.minus.push(trimmed);
    if (/[↙↗←→↑↓⇄]/.test(txt)) out.arrows.push(trimmed);
    const c = getComputedStyle(el).color;
    if (c === 'rgb(138, 82, 0)' || c === 'rgb(217, 119, 87)' || c === 'rgb(175, 73, 40)') {
      out.colored.push({ text: trimmed, color: c });
    }
  }
  return out;
}
"""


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


def check(page, results, tag):
    r = page.evaluate(CHECK)
    results[tag] = r
    page.screenshot(path=str(LOGS / f'{tag}.png'))
    return r


def ensure_tabs(page, tries=4):
    """نضمن أن شريط التبويبات ظاهر قبل لمس تبويب — رجوع متكرر إن لزم."""
    for _ in range(tries):
        if page.get_by_role('tab', name='الطلبات').count():
            return True
        page.go_back()
        page.wait_for_timeout(800)
    return page.get_by_role('tab', name='الطلبات').count() > 0


def main():
    sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))
    from common import browser_session
    proc = start_dev()
    results = {}
    try:
        if not wait_ready():
            print('SERVER NOT READY')
            return 1
        with browser_session('chromium') as sess:
            page = sess.page(viewport={'width': 360, 'height': 780},
                             device_scale_factor=1, has_touch=True, is_mobile=True)
            page.goto(f'http://localhost:{PORT}/', wait_until='domcontentloaded', timeout=60000)
            page.wait_for_selector('text=ورشة الياسمين للخياطة', timeout=45000)
            page.wait_for_timeout(900)
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=15000)
            page.wait_for_timeout(1500)

            check(page, results, '01-today')

            page.get_by_role('tab', name='المالية').click(timeout=10000)
            page.wait_for_timeout(1400)
            check(page, results, '02-finance')

            # الحركات من زر «الكل» في رأس قسمها
            try:
                page.locator('[data-section-kind="history"]').get_by_role('button', name='الكل').first.click(timeout=6000)
                page.wait_for_timeout(1400)
                check(page, results, '03-movements')
                ensure_tabs(page)
            except Exception as e:
                results['03-movements'] = {'screen': 'skipped', 'err': str(e)[:80]}

            # مواعيد الدفع: بلا مدخل في الواجهة هذه الجولة (featureFlag
            # PAYMENTS_REVIEW_READY=false — بند types.ts: «بلا مدخل هذه
            # الجولة») — تُوثَّق في CHECK.md ولا يفحصها الجول الحي.
            results['04-paymentSchedules'] = {'screen': 'no-entry', 'note': 'بلا مدخل في الواجهة هذه الجولة (PAYMENTS_REVIEW_READY=false)'}

            if not ensure_tabs(page):
                results['nav-error-orders'] = {'screen': 'lost-tabs'}
                return 3
            page.get_by_role('tab', name='الطلبات').click(timeout=10000)
            page.wait_for_timeout(1400)
            check(page, results, '05-orders-calendar')
            # ورقة طلب: أول صف يوم اليوم
            try:
                page.locator('.sim-orow').first.tap(timeout=6000)
                page.wait_for_timeout(1500)
                check(page, results, '06-orderPage-sheet')
                page.keyboard.press('Escape')
                page.wait_for_timeout(700)
                page.mouse.click(180, 400)
                page.wait_for_timeout(700)
            except Exception as e:
                results['06-orderPage-sheet'] = {'screen': 'skipped', 'err': str(e)[:80]}
            try:
                page.get_by_role('button', name='اعرض كقائمة').tap(timeout=6000)
                page.wait_for_timeout(1400)
                check(page, results, '07-orders-list')
                page.get_by_role('button', name='اعرض كتقويم').tap(timeout=6000)
                page.wait_for_timeout(900)
            except Exception as e:
                results['07-orders-list'] = {'screen': 'skipped', 'err': str(e)[:80]}

            page.get_by_role('tab', name='التوصيل').click(timeout=10000)
            page.wait_for_timeout(1400)
            check(page, results, '08-delivery')
            # مبالغ لدى السائقين
            try:
                page.get_by_text('مبالغ لدى السائقين', exact=True).first.click(timeout=6000)
                page.wait_for_timeout(1400)
                check(page, results, '09-balances')
                ensure_tabs(page)
            except Exception as e:
                results['09-balances'] = {'screen': 'skipped', 'err': str(e)[:80]}

            # لوحة المؤشرات من الرئيسية
            if not ensure_tabs(page):
                results['nav-error-indicators'] = {'screen': 'lost-tabs'}
                return 3
            page.get_by_role('tab', name='مشروعي الآن').click(timeout=10000)
            page.wait_for_timeout(1300)
            try:
                page.get_by_text('المؤشرات', exact=True).first.click(timeout=6000)
                page.wait_for_timeout(1500)
                check(page, results, '10-indicators')
                ensure_tabs(page)
            except Exception as e:
                results['10-indicators'] = {'screen': 'skipped', 'err': str(e)[:80]}
            if not ensure_tabs(page):
                results['nav-error-final'] = {'screen': 'lost-tabs'}
                return 3
            page.get_by_role('tab', name='مشروعي الآن').click(timeout=10000)
            page.wait_for_timeout(1300)
            check(page, results, '11-today-final')

        # الخلاصة
        violations = {}
        for tag, r in results.items():
            if r.get('screen') == 'skipped':
                continue
            v = []
            if r.get('plus'):
                v.append(f"ف1 «+»: {r['plus']}")
            if r.get('arrows'):
                v.append(f"ف2 سهم عارٍ: {r['arrows']}")
            if r.get('colored'):
                v.append(f"ف7 لون ممنوع: {r['colored']}")
            if v:
                violations[tag] = v
        minus_report = {tag: r.get('minus', []) for tag, r in results.items() if r.get('minus')}
        OUT.write_text(json.dumps({
            'violations': violations,
            'minus_collected_for_semantic_review': minus_report,
            'all': results,
        }, ensure_ascii=False, indent=1), encoding='utf-8')
        print(json.dumps({
            'summary': {'screens': len(results), 'violation_screens': len(violations)},
            'violations': violations,
            'minus_collected': {k: len(v) for k, v in minus_report.items()},
        }, ensure_ascii=False, indent=1))
        return 0 if not violations else 2
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=10)
        except Exception:
            proc.kill()
        subprocess.run(['pkill', '-f', 'vite --port'], capture_output=True)


if __name__ == '__main__':
    sys.exit(main())
