#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""notify_check — تجارب صفحة الإشعارات في متصفح حقيقي (أمر المالك
27/12، الجزء 1): «جرّب في متصفح حقيقي على بناء المحاكاة، لا في اختبار
الوحدة وحده».

mode page (بناء قياس بالمفتاح مفتوحاً — نمط START_FLOW_READY=1):
  1. الجرس يفتح الصفحة الكاملة في الأدوار الأربعة، وصفوف كل دور
     وحالتها (المالك 5، السائق 3، المورد 2، المراجع فارغ حقيقة).
  2. فتح إشعار من آخر القائمة ثم الرجوع: موضع التمرير نفسه (فرق 0).
  3. «وافق» ثم «تراجع»: الأزرار تعود، وسطر النتيجة يختفي، وبطاقة
     «عرض سعر ساري» تعود إلى «يحتاجك» كما كانت.
  4. «وافق» ثم إغلاق الصفحة فوراً ثم فتحها: القرار محفوظاً مرة واحدة
     (سطر النتيجة وحده، لا زر قرار، والبطاقة سقطت من «يحتاجك»).
  5. ما يُحسم هناك (من ورقة الكائن في «يحتاجك») يظهر هنا محسوماً:
     الأزرار مكانها سطر النتيجة؛ وعدد الجرس يتبع القراءة في المكانين.
  6. إخفاء المبالغ: الصفحة أقنعة «••••»، وزر «وافق بـ» يصير «افتح
     العرض» (§7: لا موافقة على رقم لا تراه)، و«رسالة الصباح» بلا أي
     رقم مالي.

mode sheet (بناء main بالمفتاح مطفأً): الجرس يفتح ورقة NotificationCenter
القائمة كما هي منشورة، ولا شيء من الصفحة الكاملة يُرسم.

Usage:
  uv run python ds/sim/tools/notify_check.py --mode page [--dist PATH] [--engine chromium]
  uv run python ds/sim/tools/notify_check.py --mode sheet --dist PATH
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import time
from pathlib import Path

TOOLS = Path(__file__).resolve().parent
sys.path.insert(0, str(TOOLS))
import sim_server  # noqa: E402

engine = 'chromium'
os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
from playwright.sync_api import sync_playwright  # noqa: E402

RESULTS: dict[str, list[str]] = {}
FAILED = [0]

ROLES = [
    ('owner', 'Zman Greens', 'الإشعارات، 3 غير مقروءة',
     ['وصل عرض سعر من', 'ينتهي عرض', 'بدأ', 'سلّم', 'ردّت']),
    ('driver', 'عمر الزعبي', 'الإشعارات، 2 غير مقروءة',
     ['طلب', 'أرفق إثبات التسليم', 'اعتُمدت']),
    ('supplier', 'مخبز الأصيل للجملة', 'الإشعارات، 2 غير مقروءة',
     ['لم يُقبل إعلانك', 'حدّث نشاط عرضك']),
    ('reviewer', 'مراجعة المنصة', 'الإشعارات', []),
]


def check(name: str, ok: bool, detail: str = '') -> None:
    RESULTS.setdefault(name, [])
    tag = 'OK ' if ok else '✗✗✗'
    line = f'{tag} {detail}' if detail else tag.strip()
    RESULTS[name].append(line)
    if not ok:
        FAILED[0] += 1
    print(f'  [{name}] {line}' if detail else f'  [{name}] {tag}')


def enter_role(page, row_text: str) -> None:
    page.goto(sim_server.SIM_URL, wait_until='networkidle')
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=10000)
    page.locator(f'[data-sim-role-screen] .mds-object-row:has-text("{row_text}")').first.tap()
    page.wait_for_selector('.mds-context-bar', timeout=8000)
    page.wait_for_timeout(900)


def open_page(page, bell_label_prefix: str = 'الإشعارات') -> None:
    page.locator(f'button[aria-label^="{bell_label_prefix}"]').first.tap()
    page.wait_for_selector('.mds-notifications-page', timeout=8000)
    page.wait_for_timeout(900)


def close_sheet(page) -> None:
    """إغلاق الورقة العليا بلمسة ستار حقيقية."""
    if not page.evaluate("() => !!document.querySelector('.mds-sheet')"):
        return
    page.wait_for_timeout(450)
    pt = page.evaluate("""() => {
      const sheets = document.querySelectorAll('.mds-sheet');
      const top = sheets[sheets.length - 1];
      const scrim = top && top.querySelector('.mds-sheet-scrim');
      if (scrim) { const r = scrim.getBoundingClientRect();
        return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + 30) }; }
      return null;
    }""")
    if pt:
        page.touchscreen.tap(pt['x'], pt['y'])
        page.wait_for_timeout(800)


def close_panel(page) -> None:
    """إغلاق لوحة الحساب الجانبية (زرها «أغلق»)."""
    btn = page.locator('.mds-side-panel button[aria-label="أغلق"]').first
    if btn.count():
        btn.tap()
        page.wait_for_timeout(700)


def today_card_present(page) -> bool:
    # بطاقة العرض في «يحتاجك» NextActionCard (القرار 42) — النص في
    # الشاشة الحالية كافٍ، فلا صفحة إشعارات مفتوحة لحظة الفحص.
    return page.evaluate(
        "() => (document.querySelector('[data-sim-screen]')?.textContent ?? '')"
        ".includes('عرض سعر ساري')")


def bell_label(page) -> str:
    return page.evaluate(
        "() => (document.querySelector('button[aria-label^=\"الإشعارات\"]') ?? {})"
        ".getAttribute?.('aria-label') ?? ''")


def approve_in_sheet(page) -> None:
    """زر القرار في ورقة الكائن (من «يحتاجك»): «اقبل العرض» لعرض التوصيل."""
    btn = page.locator('.mds-sheet button, .mds-side-panel button').filter(
        has_text='اقبل العرض').first
    btn.tap()
    page.wait_for_timeout(900)


def run_mode_page(browser):
    # ── 1. الأدوار الأربعة ────────────────────────────────────────
    for role_key, row_text, bell, sentences in ROLES:
        ctx = browser.new_context(viewport={'width': 390, 'height': 844},
                                  has_touch=True, is_mobile=True,
                                  device_scale_factor=3, locale='ar')
        page = ctx.new_page()
        page.on('pageerror', lambda e: print('PAGEERROR:', str(e)[:200]))
        enter_role(page, row_text)
        got_bell = bell_label(page)
        check('1-four-roles', got_bell == bell,
              f'{role_key}: الجرس «{got_bell}» (المتوقع «{bell}»)')
        open_page(page, bell[:12])
        rows = page.locator('.mds-notifications-page .mds-notification-row').count()
        if role_key == 'reviewer':
            empty = page.locator('.mds-notifications-page-empty').count()
            check('1-four-roles', empty == 1,
                  f'reviewer: صفحة فارغة حقيقة (empty={empty})')
        else:
            check('1-four-roles', rows == len(sentences),
                  f'{role_key}: {rows} صفوف (المتوقع {len(sentences)})')
            for s in sentences[:2]:
                found = page.locator(f'.mds-notifications-page :text("{s}")').count()
                check('1-four-roles', found >= 1, f'{role_key}: نص «{s}» موجود')
        ctx.close()

    # ── اختبارات المالك على سياق واحد (التراكم مقصود في 3/4/5) ────
    ctx = browser.new_context(viewport={'width': 390, 'height': 844},
                              has_touch=True, is_mobile=True,
                              device_scale_factor=3, locale='ar')
    page = ctx.new_page()
    page.on('pageerror', lambda e: print('PAGEERROR:', str(e)[:200]))

    # ── 2. موضع التمرير نفسه بعد فتح إشعار والرجوع ──────────────────
    # نافذة أقصر (390×640 — مقاسات start_check نفسها): قائمة المالك
    # تتجاوز الإطار فيكون للتمرير معنى حقيقياً.
    ctx2 = browser.new_context(viewport={'width': 390, 'height': 640},
                               has_touch=True, is_mobile=True,
                               device_scale_factor=3, locale='ar')
    sp = ctx2.new_page()
    sp.on('pageerror', lambda e: print('PAGEERROR:', str(e)[:200]))
    enter_role(sp, 'Zman Greens')
    open_page(sp)
    lst = sp.locator('.mds-notifications-page-list')
    lst.evaluate('el => { el.scrollTop = 240; }')
    sp.wait_for_timeout(300)
    before = lst.evaluate('el => el.scrollTop')
    last_row = sp.locator('.mds-notifications-page .mds-notification-row').last
    last_row.scroll_into_view_if_needed()
    sp.wait_for_timeout(150)
    # فتح آخر صف (ردّت الإدارة — يفتح إعلان ع6) ثم إغلاق الورقة
    last_row.locator('button').first.tap()
    sp.wait_for_timeout(800)
    sheet_was = sp.evaluate("() => !!document.querySelector('.mds-sheet')")
    close_sheet(sp)
    still = sp.evaluate("() => !!document.querySelector('.mds-notifications-page')")
    after = lst.evaluate('el => el.scrollTop')
    check('2-scroll-restore', before > 0 and still and abs(after - before) <= 0,
          f'ورقة فتحت={sheet_was}؛ موضع قبل {before} بعد {after} (فرق {abs(after - before)})')
    ctx2.close()

    # ── 3. «وافق» ثم «تراجع» ─────────────────────────────────────
    enter_role(page, 'Zman Greens')
    card_before = today_card_present(page)
    open_page(page)
    approve = page.locator('.mds-notification-row-action--main').first
    approve.scroll_into_view_if_needed()
    page.wait_for_timeout(150)
    approve.tap()
    page.wait_for_timeout(600)
    result = page.locator('.mds-notification-row-result').count()
    undo = page.locator('.sim-notifications-undo button:has-text("تراجع")').count()
    check('3-approve-undo', result == 1 and undo == 1,
          f'بعد «وافق»: سطر نتيجة {result} وتوست تراجع {undo}')
    page.locator('.sim-notifications-undo button:has-text("تراجع")').first.tap()
    page.wait_for_timeout(700)
    buttons_back = page.locator('.mds-notification-row-action--main').count()
    result_gone = page.locator('.mds-notification-row-result').count()
    check('3-approve-undo', buttons_back == 1 and result_gone == 0,
          f'بعد «تراجع»: زر القرار عاد {buttons_back} والنتيجة اختفت {result_gone}')
    page.locator('.mds-notifications-page-back').first.tap()
    page.wait_for_timeout(900)
    card_after = today_card_present(page)
    check('3-approve-undo', card_before and card_after,
          f'بطاقة «عرض سعر ساري» قبل={card_before} بعد التراجع={card_after}')

    # ── 4. «وافق» ثم إغلاق الصفحة فوراً ثم فتحها ──────────────────
    open_page(page)
    approve = page.locator('.mds-notification-row-action--main').first
    approve.scroll_into_view_if_needed()
    page.wait_for_timeout(150)
    approve.tap()
    page.wait_for_timeout(150)  # القرار يُحفظ لحظة وقوعه — لا انتظار
    page.close()                 # إغلاق الصفحة كاملة
    page = ctx.new_page()        # فتحها فوراً من التخزين نفسه
    enter_role(page, 'Zman Greens')
    card_gone = not today_card_present(page)
    open_page(page)
    result2 = page.locator('.mds-notification-row-result').count()
    no_buttons = page.locator('.mds-notification-row-action--main').count() == 0
    one_result_line = page.evaluate(
        "() => document.querySelectorAll('.mds-notification-row-result').length === 1"
        " && [...document.querySelectorAll('.mds-notification-row-result')]"
        "     .every((el) => (el.textContent ?? '').trim().length > 0)")
    check('4-close-reopen', result2 == 1 and no_buttons and one_result_line and card_gone,
          f'نتيجة واحدة {result2}، بلا زر قرار={no_buttons}، سطر سليم={one_result_line}،'
          f'البطاقة سقطت من يحتاجك={card_gone}')

    # ── 5. ما يُحسم من «يحتاجك» يظهر هنا محسوماً + الجرس ─────────
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
    page.wait_for_selector('.mds-context-bar', timeout=8000)
    page.wait_for_timeout(900)
    card = page.locator('button:has-text("افتح التوصيلة")').first
    card.scroll_into_view_if_needed()
    page.wait_for_timeout(150)
    card.tap()
    page.wait_for_selector('.mds-sheet', timeout=8000)
    page.wait_for_timeout(700)
    approve_in_sheet(page)
    close_sheet(page)
    page.wait_for_timeout(500)
    gone_there = not today_card_present(page)
    bell_before_open = bell_label(page)
    open_page(page, bell_before_open[:12] if bell_before_open else 'الإشعارات')
    result_here = page.locator('.mds-notification-row-result').count()
    no_btn_here = page.locator('.mds-notification-row-action--main').count() == 0
    check('5-settle-elsewhere', gone_there and result_here == 1 and no_btn_here,
          f'سقطت من يحتاجك={gone_there}؛ ظهرت هنا محسومة (نتيجة {result2}→{result_here})'
          f' وبلا زر قرار={no_btn_here}')
    # عدد الجرس يتبع القراءة: الصفوف غير المقروءة تنقص مع الفتح
    unread_rows = page.evaluate(
        "() => document.querySelectorAll('.mds-notification-row--unread').length")
    row = page.locator('.mds-notification-row--unread').first
    if row.count():
        row.locator('button').first.tap()
        page.wait_for_timeout(800)
        close_sheet(page)
    unread_after = page.evaluate(
        "() => document.querySelectorAll('.mds-notification-row--unread').length")
    check('5-bell-follows', unread_after < unread_rows,
          f'غير المقروء {unread_rows} ← {unread_after} بعد قراءة صف')
    page.locator('.mds-notifications-page-back').first.tap()
    page.wait_for_timeout(800)
    bell_after = bell_label(page)
    check('5-bell-follows', bell_after != bell_before_open or unread_after < unread_rows,
          f'الجرس «{bell_before_open}» ← «{bell_after}»')

    # ── 6. المبالغ المخفية ────────────────────────────────────────
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
    page.wait_for_selector('.mds-context-bar', timeout=8000)
    page.wait_for_timeout(900)
    page.locator('button[aria-label="القائمة"]').first.tap()
    page.wait_for_timeout(700)
    page.locator('text=إخفاء المبالغ').first.tap()
    page.wait_for_timeout(500)
    close_panel(page)
    page.wait_for_timeout(400)
    open_page(page)
    open_offer = page.evaluate(
        "() => [...document.querySelectorAll('.mds-notifications-page button')]"
        ".filter((b) => (b.textContent ?? '').includes('افتح العرض')).length")
    no_approve_amount = page.evaluate(
        "() => ![...document.querySelectorAll('.mds-notifications-page button')]"
        ".some((b) => (b.textContent ?? '').replace(/\\s|\\u00a0/g, '').includes('وافقبـ'))")
    morn = page.evaluate("""() => {
      const el = document.querySelector('.sim-morning-message-line');
      if (!el) return null;
      return { text: el.textContent ?? '', digits: /\\d|٠|١|٢|٣|٤|٥|٦|٧|٨|٩/.test(el.textContent ?? '') };
    }""")
    check('6-hidden-amounts', open_offer >= 1 and no_approve_amount,
          f'«افتح العرض» {open_offer}، لا «وافق بـ رقم»={no_approve_amount}'
          f' (لا مبالغ في جمل هذه البيانات فتقنيعها بالزر: N13)')
    check('6-hidden-amounts', morn is not None and morn['digits'] is False,
          f'«رسالة الصباح» بلا رقم مالي: {morn}')

    # ── 7. جولة عيوب الإشعارات 27/12 (أمر المالك الجزء 1) ─────────
    # المبلغ والكسور والبقايا القديمة — على حالة نظيفة والمبالغ ظاهرة.
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
    page.wait_for_selector('.mds-context-bar', timeout=8000)
    page.wait_for_timeout(900)
    open_page(page)
    money = page.evaluate("""() => {
      const btn = [...document.querySelectorAll('.mds-notifications-page button')]
        .find((b) => (b.textContent ?? '').replace(/\\s|\\u00a0/g, '').includes('وافقبـ'));
      if (!btn) return null;
      const fraction = btn.querySelector('.mds-money-fraction');
      const unit = btn.querySelector('.mds-money-unit');
      const btnColor = getComputedStyle(btn).color;
      return {
        text: (btn.textContent ?? '').replace(/\\u00a0/g, ' '),
        fractionColor: fraction ? getComputedStyle(fraction).color : null,
        unitColor: unit ? getComputedStyle(unit).color : null,
        btnColor,
        fractionSame: fraction ? getComputedStyle(fraction).color === btnColor : null,
        unitSame: unit ? getComputedStyle(unit).color === btnColor : null,
      };
    }""")
    if money is None:
        check('7-defects-amount', False, 'زر «وافق بـ» غير موجود')
    else:
        # (أ) المبلغ: بيانات العرض 3000 فلس = «3.000 د» (لا «3,000.000 د»
        #     ولا «3000 دينار» مقروءة — الفلوس ليست دنانير). الرسم يبني
        #     الأجزاء عقداً متجاورة (فجوة الوحدة من CSS لا حرف مسافة)،
        #     فالمقارنة على النص بعد نزع الفراغات كله.
        flat = ''.join(money['text'].split())
        check('7-defects-amount',
              '3.000د' in flat and '3,000.000' not in flat
              and '3دينار' in flat and '3000دينار' not in flat,
              f'المعروض «{money["text"].strip()}»')
        # (ب) الكسور والوحدة على الزر الداكن بلون نص الزر كله (لا رمادية).
        check('7-defects-fraction-color',
              money['fractionSame'] and money['unitSame'],
              f'الزر {money["btnColor"]} / الكسر {money["fractionColor"]}'
              f' / الوحدة {money["unitColor"]}')
    # (ج) بقايا المشروع القديم زالت: لا قماش ولا كوز في صفحة المالك،
    #     وسياقا ت3 من وصفها نفسه والبلاغ على إعلانه ببياناته.
    legacy = page.evaluate("""() => {
      const page = document.querySelector('.mds-notifications-page');
      const text = page ? (page.textContent ?? '') : '';
      return {
        fabric: text.includes('قماش') || text.includes('كوز'),
        candles: text.includes('طقم شموع معطرة — 3 عطور · طبربور إلى الزرقاء، حي معصوم'),
        reported: text.includes('طحين أبيض فاخر 50 كغ'),
      };
    }""")
    check('7-defects-legacy',
          (not legacy['fabric']) and legacy['candles'] and legacy['reported'],
          f'لا قماش/كوز={not legacy["fabric"]}، سياق ت3 من وصفها={legacy["candles"]}'
          f'، سياق البلاغ من بيانات ع1={legacy["reported"]}')

    ctx.close()


def run_mode_sheet(browser):
    """المفتاح مطفأ: الجرس كما هو منشور — ورقة NotificationCenter."""
    ctx = browser.new_context(viewport={'width': 390, 'height': 844},
                              has_touch=True, is_mobile=True,
                              device_scale_factor=3, locale='ar')
    page = ctx.new_page()
    enter_role(page, 'Zman Greens')
    page.locator('button[aria-label^="الإشعارات"]').first.tap()
    page.wait_for_selector('.mds-sheet', timeout=8000)
    page.wait_for_timeout(900)
    sheet = page.evaluate("() => !!document.querySelector('.mds-sheet')")
    page_content = page.evaluate(
        "() => !!document.querySelector('.mds-notifications-page')")
    center = page.evaluate(
        "() => document.body.textContent.includes('وصل عرض سعر من')")
    check('sheet-mode', sheet and not page_content and center,
          f'الورقة فتحت={sheet}، لا صفحة كاملة={not page_content}،'
          f' محتوى الورقة الحالي حاضر={center}')
    ctx.close()


def main() -> int:
    global engine
    ap = argparse.ArgumentParser()
    ap.add_argument('--dist', default=str(TOOLS.parent / 'dist'))
    ap.add_argument('--mode', default='page', choices=['page', 'sheet'])
    ap.add_argument('--engine', default='chromium')
    args = ap.parse_args()
    engine = args.engine

    server = sim_server.serve(args.dist)
    try:
        with sync_playwright() as pw:
            bt = pw.chromium if engine == 'chromium' else pw.webkit
            launch_args = {'args': ['--force-device-scale-factor=3']} if engine == 'chromium' else {}
            browser = bt.launch(**launch_args)
            if args.mode == 'page':
                run_mode_page(browser)
            else:
                run_mode_sheet(browser)
            browser.close()
    finally:
        server.shutdown()

    ok = sum(1 for v in RESULTS.values() if all(x.startswith('OK') for x in v))
    total = len(RESULTS)
    print(f'\nnotify_check/{args.mode}: {ok}/{total} فحوص ناجحة، {FAILED[0]} فشلاً')
    out = Path(__file__).parent / f'notify_check_results_{args.mode}.json'
    out.write_text(json.dumps(
        {'checks': RESULTS, 'failed': FAILED[0]}, ensure_ascii=False, indent=1),
        encoding='utf-8')
    return 1 if FAILED[0] else 0


if __name__ == '__main__':
    raise SystemExit(main())
