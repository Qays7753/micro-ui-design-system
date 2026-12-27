#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
probe-review-fixes.py — الجزء 2 (أعطال «راجع فلوسك» السبعة): التجربة في
متصفح حقيقي على البناء (vite preview يخدم ds/sim/dist) بعد خضوع السبعة
لاختبارات فاشلة أولاً ثم خضراء — واللقطات النهائية الثلاث: قبل الأجوبة،
وبعدها، وبعد الرجوع.

الاستعمال: uv run python scripts-local/probe-review-fixes.py
الخارج: logs/review-fixes/ (تقرير + لقطات الثلاث)
"""
import json
import os
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
SIM = REPO / 'ds' / 'sim'
OUT = REPO / 'logs' / 'review-fixes'
OUT.mkdir(parents=True, exist_ok=True)
PORT = 4188

from playwright.sync_api import sync_playwright  # noqa: E402

REPORT = {}


def start_preview() -> subprocess.Popen:
    return subprocess.Popen(
        ['npx', 'vite', 'preview', '--port', str(PORT), '--strictPort'],
        cwd=SIM,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def wait_ready():
    for _ in range(120):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


def shot(page, name):
    page.evaluate('document.fonts.ready')
    page.wait_for_timeout(500)
    page.screenshot(path=str(OUT / f'{name}.png'))
    print(f'shot: {name}.png')


def main() -> int:
    dev = start_preview()
    try:
        if not wait_ready():
            print('preview server did not come up')
            return 1
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            ctx = browser.new_context(viewport={'width': 360, 'height': 780}, device_scale_factor=2, has_touch=True, is_mobile=True)
            page = ctx.new_page()
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))

            # البذرة قبل تحميل التطبيق: تُكتب فوق حالة الخادم ثم يُعاد
            # التحميل لتحميلها (نمط اختبارات الشاشة نفسه).
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            orders = page.evaluate("""
              () => {
                const raw = localStorage.getItem('micro-sim:v3');
                if (!raw) return null;
                return JSON.parse(raw).state.orders;
              }
            """)
            page.evaluate("""
              ([orders]) => {
                const patched = orders.map((o) =>
                  o.id === '1175' ? { ...o, dueDate: '2026-11-25' }
                  : o.id === '1192' ? { ...o, dueDate: '2026-11-25', price: null }
                  : o,
                );
                const patch = {
                  orders: patched,
                  reviews: { orders: {}, debts: {}, lastDone: '2026-11-25', lastClean: true, lastResult: [], simAbsenceDays: 20 },
                };
                localStorage.setItem('micro-sim:v3', JSON.stringify({ version: 3, state: patch }));
              }
            """, [orders])
            page.reload(wait_until='networkidle')
            page.wait_for_selector('[data-sim-role-screen]', timeout=20000)

            # دور المالك ثم بطاقة العودة ← «راجع فلوسك».
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
            page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
            page.get_by_text('ابدأ', exact=True).first.tap()
            page.wait_for_selector('[data-sim-screen-body="moneyReview"]', timeout=15000)
            page.wait_for_timeout(900)

            # ── ق1: المبالغ بالدينار — النص الظاهر لا الحالة. ──────────
            body_text = page.evaluate('() => document.body.innerText')
            REPORT['q1_amounts'] = {
                'has_45_dinar': '45.000' in body_text,
                'no_45000_raw': '45,000.000' not in body_text,
                'has_1280_dinar': '1,280.000' in body_text,
                'no_1280_raw': '1,280,000.000' not in body_text,
            }
            # ── ق6: الرأس على الخلفية والعدد بجانب الاسم و«ابدأ» وحده. ──
            REPORT['q6_shape'] = page.evaluate("""
              () => {
                const cards = document.querySelector('[data-review-step-cards="debts"]');
                const headLabel = [...document.querySelectorAll('.mds-object-row-title')]
                  .map((el) => el.textContent).find((t) => t && t.includes('ديون مفتوحة'));
                const head = headLabel ? [...document.querySelectorAll('.mds-object-row')].find((r) => r.textContent.includes('ديون مفتوحة')) : null;
                return {
                  cardsNotInSurface: cards ? cards.closest('.mds-surface') === null : null,
                  headNotInSurface: head ? head.closest('.mds-surface') === null : null,
                  headText: headLabel ?? null,
                  countBesideName: headLabel ? headLabel.includes('(7)') : false,
                  headButtons: head ? head.querySelectorAll('button').length : null,
                  headValueCell: head ? head.querySelector('.mds-object-row-value') !== null : null,
                };
              }
            """)
            # ── ق7: المنتج أولاً. ────────────────────────────────────────
            REPORT['q7_product_first'] = page.evaluate("""
              () => {
                const cards = [...document.querySelectorAll('.mds-review-card')];
                const byTitle = (t) => cards.find((c) => c.querySelector('.mds-review-card-title')?.textContent === t);
                const order = byTitle('فستان سهرة — بتالة كتف');
                const noPrice = byTitle('فستان خطوبة مقاس 38');
                return {
                  orderTitleIsProduct: !!order,
                  orderCaption: order?.querySelector('.mds-review-card-caption')?.textContent ?? null,
                  noPriceHasNoAmount: noPrice ? noPrice.querySelector('.mds-review-card-amount') === null : null,
                  debtTitle: byTitle('سلمى الحوراني') ? 'سلمى الحوراني' : null,
                  debtCaption: byTitle('سلمى الحوراني')?.querySelector('.mds-review-card-caption')?.textContent ?? null,
                  noBdunIsm: !document.body.innerText.includes('بدون اسم'),
                };
              }
            """)

            shot(page, '1-before-answers')

            # ── ق5: طلب بلا سعر ← صفحة الطلب نفسها فوق المراجعة. ─────────
            no_price_card = page.locator('.mds-review-card', has_text='فستان خطوبة مقاس 38').first
            no_price_card.scroll_into_view_if_needed()
            no_price_card.get_by_role('button', name='تم التسليم').tap()
            page.wait_for_selector('.mds-sheet', timeout=8000)
            page.wait_for_timeout(700)
            REPORT['q5_no_price'] = {
                'sheet_open': page.locator('.mds-sheet').count() > 0,
                'sheet_is_order_page': 'رنا العبادي' in (page.locator('.mds-sheet').first.inner_text()),
                'still_on_review': page.evaluate("() => document.querySelector('main.sim-shell-screen')?.getAttribute('data-sim-screen')") == 'moneyReview',
            }
            page.locator('.mds-sheet-close button').first.tap()
            page.wait_for_timeout(800)
            REPORT['q5_no_price']['card_still_open'] = (
                page.locator('.mds-review-card', has_text='فستان خطوبة مقاس 38').first.get_by_role('button', name='تم التسليم').count() > 0
            )

            # ── ق3 + ق4: تسديد بورقة الصندوق ثم «تراجع». ────────────────
            page.locator('[data-review-step-cards="debts"] .mds-review-card', has_text='سلمى الحوراني').first.scroll_into_view_if_needed()
            page.locator('[data-review-step-cards="debts"] .mds-review-card', has_text='سلمى الحوراني').first.get_by_role('button', name='حُصِّل أو سُدِّد').tap()
            page.wait_for_selector('.mds-sheet', timeout=8000)
            page.wait_for_timeout(600)
            sheet_text = page.locator('.mds-sheet').first.inner_text()
            REPORT['q4_p14'] = {
                'sheet_title': 'حُصِّل أو سُدِّد' in sheet_text,
                'name_and_amount': 'سلمى الحوراني' in sheet_text and '45.000' in sheet_text,
                'no_amount_input': page.locator('.mds-sheet input').count() == 0,
                'fund_chips': page.locator('.mds-sheet .mds-fund-picker button').count(),
            }
            page.locator('.mds-sheet').get_by_text('الحساب', exact=True).first.tap()
            page.wait_for_timeout(300)
            page.locator('.mds-sheet').get_by_text('تأكيد', exact=True).tap()
            page.wait_for_timeout(900)
            undo_visible = page.get_by_role('button', name='تراجع').count() > 0
            REPORT['q3_toast'] = {'undo_button_after_settle': undo_visible}
            settled_count = page.get_by_role('button', name='حُصِّل أو سُدِّد').count()
            if undo_visible:
                page.get_by_role('button', name='تراجع').first.tap()
                page.wait_for_timeout(900)
                reopened = page.get_by_role('button', name='حُصِّل أو سُدِّد').count()
                REPORT['q3_toast'].update({
                    'settle_buttons_before_undo': settled_count,
                    'settle_buttons_after_undo': reopened,
                    'undo_reopened_card': reopened == settled_count + 1,
                })

            # ── الأجوبة كلها (قبل «بعدها») ──────────────────────────────
            order1175 = page.locator('.mds-review-card', has_text='فستان سهرة — بتالة كتف').first
            order1175.scroll_into_view_if_needed()
            order1175.get_by_role('button', name='تم التسليم').tap()
            page.wait_for_timeout(900)
            page.locator('.mds-review-card', has_text='فستان خطوبة مقاس 38').first.scroll_into_view_if_needed()
            page.locator('.mds-review-card', has_text='فستان خطوبة مقاس 38').first.get_by_role('button', name='ما زال قائماً').tap()
            page.wait_for_timeout(700)
            # دين سلمى: سدد على النقد هذه المرة (P-14 ثم تأكيد بالافتراضي).
            page.locator('[data-review-step-cards="debts"] .mds-review-card', has_text='سلمى الحوراني').first.scroll_into_view_if_needed()
            page.locator('[data-review-step-cards="debts"] .mds-review-card', has_text='سلمى الحوراني').first.get_by_role('button', name='حُصِّل أو سُدِّد').tap()
            page.wait_for_selector('.mds-sheet', timeout=8000)
            page.locator('.mds-sheet').get_by_text('تأكيد', exact=True).tap()
            page.wait_for_timeout(900)
            # الباقي «ما زال قائماً» حتى لا يبقى زر.
            for _ in range(20):
                btn = page.get_by_role('button', name='ما زال قائماً')
                if btn.count() == 0:
                    break
                btn.first.scroll_into_view_if_needed()
                btn.first.tap()
                page.wait_for_timeout(650)

            REPORT['after_answers'] = page.evaluate("""
              () => ({
                doneBadges: [...document.querySelectorAll('.mds-status-badge')].filter((b) => b.textContent.includes('تمّ')).length,
                collapsed: document.querySelectorAll('.mds-review-card-collapsed-result').length,
                openButtons: document.querySelectorAll('.mds-review-card-buttons button').length,
                headsText: [...document.querySelectorAll('.mds-object-row')].map((r) => r.textContent).filter((t) => t.includes('موعدها') || t.includes('ديون')),
              })
            """)
            shot(page, '2-after-answers')

            # ── الخروج والرجوع ─────────────────────────────────────────
            page.get_by_role('button', name='رجوع إلى مشروعي الآن').tap()
            page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
            page.wait_for_timeout(900)
            page.get_by_text('ابدأ', exact=True).first.tap()
            page.wait_for_selector('[data-sim-screen-body="moneyReview"]', timeout=15000)
            page.wait_for_timeout(900)
            REPORT['after_return'] = page.evaluate("""
              () => ({
                doneBadges: [...document.querySelectorAll('.mds-status-badge')].filter((b) => b.textContent.includes('تمّ')).length,
                collapsed: document.querySelectorAll('.mds-review-card-collapsed-result').length,
                headsText: [...document.querySelectorAll('.mds-object-row')].map((r) => r.textContent).filter((t) => t.includes('موعدها') || t.includes('ديون')),
              })
            """)
            shot(page, '3-after-return')

            REPORT['page_errors'] = [e for e in errors if 'ResizeObserver' not in e]
            (OUT / 'report.json').write_text(json.dumps(REPORT, ensure_ascii=False, indent=2), encoding='utf-8')
            print(json.dumps(REPORT, ensure_ascii=False, indent=2))
            browser.close()
    finally:
        dev.terminate()
    return 0


if __name__ == '__main__':
    sys.exit(main())
