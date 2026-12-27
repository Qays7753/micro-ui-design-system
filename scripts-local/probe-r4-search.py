#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-r4-search.py — البحث الجديد (micro-r4/2-search، أمر المالك
27/12 الجزء 2) على بناء المحاكاة بالمفتاح مفتوحاً (SEARCH_NEXT_READY=1)،
على 390 و360 كروميوم: هندسة المربع (مغلق/مفتوح بهوامش 12)، والفتح
والكتابة والنتائج بجدول مجموعتها، وبلا نتائج، و«بحث» ينزل الكلمة شارة
تحت الشريط ويعيد المربع اسم الصفحة، و«إلغاء» يبقيها، ومسح الشارة يعيد
الصفحة، و«إلغاء» بعد الفتح يعيد موضع تمرير الصفحة كما كان.

Usage: uv run python scripts-local/probe-r4-search.py
"""
import json
import os
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / 'ds/sim/tools'))
import sim_server  # noqa: E402

os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
from playwright.sync_api import sync_playwright  # noqa: E402

OUT = REPO / 'reports/r4-search/probe-r4-search.json'
RESULTS = []
FAILED = [0]


def check(name, ok, detail=''):
    RESULTS.append({'name': name, 'ok': bool(ok), 'detail': detail})
    if not ok:
        FAILED[0] += 1
    print(f"  [{'OK ' if ok else '✗✗✗'}] {name}: {detail}")


def box_metrics(page):
    # المربع المرئي = طرفاه المدوّران (الحاوية نفسها بعرض كامل دائماً —
    # التمدد على الطرفين بtranslate والوسط بscaleX)
    return page.evaluate("""() => {
      const capR = document.querySelector('.mds-page-search-cap--right');
      const capL = document.querySelector('.mds-page-search-cap--left');
      const opener = document.querySelector('.mds-page-search-opener');
      const bar = document.querySelector('.mds-page-search-bar');
      if (!capR || !capL || !opener || !bar) return null;
      const mid = document.querySelector('.mds-page-search-middle');
      const pieces = [capR, capL, ...(mid ? [mid] : [])].map((el) => el.getBoundingClientRect());
      const leftEdge = Math.min(...pieces.map((r) => r.left));
      const rightEdge = Math.max(...pieces.map((r) => r.right));
      return {
        boxW: Math.round(rightEdge - leftEdge), boxH: Math.round(pieces[0].height),
        boxX: Math.round(leftEdge), boxRight: Math.round(rightEdge),
        barW: Math.round(bar.getBoundingClientRect().width),
        open: opener.getAttribute('aria-expanded') === 'true',
        typed: document.querySelector('.mds-page-search')?.classList.contains('mds-page-search--open') ?? false,
      };
    }""")


def run_all_pages(browser, width):
    """عيوب 27/12 رقم 5: الصفحات الخمس — التمرير ثم الفتح ثم «إلغاء»
    يعيد الموضع نفسه ورأس الصفحة لا يقفز (ارتفاع الشريط ثابت)."""
    ctx = browser.new_context(viewport={'width': width, 'height': 844},
                              has_touch=True, is_mobile=True,
                              device_scale_factor=3, locale='ar')
    page = ctx.new_page()
    page.goto(sim_server.SIM_URL, wait_until='networkidle')
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
    page.wait_for_selector('.mds-page-search-opener', timeout=9000)
    page.wait_for_timeout(500)
    for tab in ['المالية', 'الطلبات', 'مشروعي الآن', 'التوصيل', 'السوق']:
        page.locator(f'[role="tab"]:has-text("{tab}")').first.tap()
        page.wait_for_selector('.mds-page-search-opener', timeout=9000)
        page.wait_for_timeout(450)
        bar_h = page.evaluate("() => document.querySelector('.mds-page-search-bar')?.getBoundingClientRect().height ?? 0")
        # تمرير القائمة
        scrolled = page.evaluate("""() => {
          const el = document.querySelector('.mds-page-search-page');
          if (el && el.scrollHeight > el.clientHeight + 40) { el.scrollTop = 200; return 'inner'; }
          window.scrollTo(0, 200); return 'window';
        }""")
        page.wait_for_timeout(300)
        opener = page.locator('.mds-page-search-opener')
        opener.scroll_into_view_if_needed()
        opener.tap()
        page.wait_for_timeout(400)
        cancel = page.locator('.mds-page-search-cancel')
        cancel.tap()
        page.wait_for_timeout(450)
        after = page.evaluate("""() => {
          const el = document.querySelector('.mds-page-search-page');
          return el ? el.scrollTop : window.scrollY;
        }""")
        bar_h2 = page.evaluate("() => document.querySelector('.mds-page-search-bar')?.getBoundingClientRect().height ?? 0")
        check(f'{width}-scroll-{tab}', abs(after - 200) <= 1 and abs(bar_h - bar_h2) <= 0.5,
              f'موضع {after} (فرق {abs(after - 200)}) ورأس {bar_h}→{bar_h2} [{scrolled}]')
    ctx.close()


def run_layout(browser, width):
    """عيوب 27/12 رقم 4: شكل النتائج مقابل نموذج 12-search — البطاقة
    والحدود والهوامش والرأس والإبهام والحالة الفارغة والأقسام."""
    ctx = browser.new_context(viewport={'width': width, 'height': 844},
                              has_touch=True, is_mobile=True,
                              device_scale_factor=3, locale='ar')
    page = ctx.new_page()
    page.goto(sim_server.SIM_URL, wait_until='networkidle')
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
    page.wait_for_selector('.mds-page-search-opener', timeout=9000)
    page.wait_for_timeout(500)
    page.locator('[role="tab"]:has-text("الطلبات")').first.tap()
    page.wait_for_selector('.mds-page-search-opener', timeout=9000)
    page.wait_for_timeout(400)
    page.locator('.mds-page-search-opener').tap()
    page.wait_for_timeout(400)
    page.locator('.mds-page-search-input').fill('عصارية')
    page.wait_for_timeout(600)
    m = page.evaluate("""() => {
      const scope = document.querySelector('.sim-searchnext-scope');
      const head = document.querySelector('.sim-searchnext-group__head');
      const title = document.querySelector('.sim-searchnext-group__title');
      const count = document.querySelector('.sim-searchnext-group__count');
      const card = document.querySelector('.sim-searchnext-group .mds-surface');
      const row = document.querySelector('.sim-searchnext-group .mds-object-row');
      const thumb = document.querySelector('.sim-searchnext-thumb');
      const cs = (el) => el ? getComputedStyle(el) : null;
      const cardS = cs(card), rowS = cs(row), thumbR = thumb?.getBoundingClientRect();
      const rr = row?.getBoundingClientRect();
      return {
        scope: scope?.textContent ?? null,
        headH: head ? Math.round(head.getBoundingClientRect().height) : null,
        titleSize: title ? cs(title).fontSize : null, titleWeight: title ? cs(title).fontWeight : null,
        count: count?.textContent ?? null,
        cardBorder: cardS ? `${cardS.borderTopWidth} ${cardS.borderTopColor}` : null,
        cardRadius: cardS ? cardS.borderRadius : null,
        rowH: rr ? Math.round(rr.height) : null,
        thumbW: thumbR ? Math.round(thumbR.width) : null, thumbH: thumbR ? Math.round(thumbR.height) : null,
        thumbRadius: thumb ? cs(thumb).borderRadius : null,
      };
    }""")
    check(f'{width}-layout', m and m['scope'] == 'في الطلبات فقط'
          and m['headH'] == 48 and m['titleSize'] == '16px' and m['titleWeight'] == '600'
          and m['cardRadius'] == '16px' and m['thumbW'] == 48 and m['thumbH'] == 48
          and m['thumbRadius'] == '10px',
          f'{m}')
    # الحالة الفارغة: لا نتائج — مركزية (نموذج nn)
    page.locator('.mds-page-search-input').fill('زربرشن')
    page.wait_for_timeout(600)
    empty = page.evaluate("""() => {
      const el = document.querySelector('.sim-searchnext-state');
      if (!el) return null;
      const s = getComputedStyle(el);
      return { align: s.textAlign, size: s.fontSize, weight: s.fontWeight, padTop: s.paddingTop };
    }""")
    check(f'{width}-empty', empty and empty['align'] == 'center' and empty['size'] == '17px' and empty['weight'] == '600',
          f'{empty}')
    # السوق: الأقسام ثلاثة أعمدة بارتفاع 88 (نموذج ga3)
    page.locator('.mds-page-search-cancel').tap()
    page.wait_for_timeout(400)
    page.locator('[role="tab"]:has-text("السوق")').first.tap()
    page.wait_for_selector('.mds-page-search-opener', timeout=9000)
    page.wait_for_timeout(400)
    page.locator('.mds-page-search-opener').tap()
    page.wait_for_timeout(400)
    cats = page.evaluate("""() => {
      const grid = document.querySelector('.sim-searchnext-cats');
      const cat = document.querySelector('.sim-searchnext-cat');
      if (!grid || !cat) return null;
      const g = getComputedStyle(grid);
      return { cols: g.gridTemplateColumns.split(' ').length, h: Math.round(cat.getBoundingClientRect().height) };
    }""")
    check(f'{width}-cats', cats and cats['cols'] == 3 and cats['h'] == 88, f'{cats}')
    ctx.close()


def run_guest_one_search(browser, width):
    """عيب 27/12 رقم 1: بحث الزائر واحد — لا حقل قديم تحت الجديد ولا
    عنوان مغطى (لا شيء فوق شيء)."""
    ctx = browser.new_context(viewport={'width': width, 'height': 844},
                              has_touch=True, is_mobile=True,
                              device_scale_factor=3, locale='ar')
    page = ctx.new_page()
    page.goto(sim_server.SIM_URL, wait_until='networkidle')
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("بلا حساب")').first.tap()
    page.wait_for_selector('.mds-page-search-opener', timeout=9000)
    page.wait_for_timeout(500)
    state = page.evaluate("""() => {
      /* المرئي لا الموجود: قواعد البحث الواحد تخفي بالعرض فلا تُعدّ */
      const vis = (sel) => [...document.querySelectorAll(sel)].filter((el) => el.checkVisibility?.() ?? true).length;
      const old = vis('.sim-searchnext-guest .sim-market-guest-search');
      const h1 = vis('.sim-searchnext-guest .sim-guest-h1');
      const fields = vis('.sim-searchnext-guest .mds-search-field');
      const box = document.querySelector('.mds-page-search-opener')?.getBoundingClientRect();
      const seg = document.querySelector('.sim-searchnext-guest .sim-guest-seg')?.getBoundingClientRect();
      return {
        old, h1, fields,
        boxTop: box ? Math.round(box.top) : null, boxBottom: box ? Math.round(box.bottom) : null,
        segTop: seg ? Math.round(seg.top) : null,
        overlapped: box && seg ? box.bottom > seg.top + 1 : null,
      };
    }""")
    check(f'{width}-guest-one-search',
          state['old'] == 0 and state['h1'] == 0 and state['fields'] == 0 and state['overlapped'] is False,
          f'قديم={state["old"]} h1={state["h1"]} حقول={state["fields"]} '
          f'مربع أسفل={state["boxBottom"]} وأول محتوى={state["segTop"]} فوقه={state["overlapped"]}')
    ctx.close()


def run_width(browser, width):
    ctx = browser.new_context(viewport={'width': width, 'height': 844},
                              has_touch=True, is_mobile=True,
                              device_scale_factor=3, locale='ar')
    page = ctx.new_page()
    page.goto(sim_server.SIM_URL, wait_until='networkidle')
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
    page.wait_for_selector('.mds-context-bar, .mds-page-search', timeout=8000)
    page.wait_for_timeout(600)
    # تبويب الطلبات
    page.locator(f'[role="tab"]:has-text("الطلبات")').first.tap()
    page.wait_for_selector('.mds-page-search-opener', timeout=8000)
    page.wait_for_timeout(500)

    # (1) مغلق: المربع اسم الصفحة بهامش 12 من كل جهة (§1)
    closed = box_metrics(page)
    check(f'{width}-closed', closed and closed['boxH'] == 40
          and closed['boxX'] >= 10 and closed['boxRight'] <= closed['barW'] - 10,
          f'المربع {closed}')

    # (2) الفتح: التركيز في الحقل، والمربع يتسع (أوسع من المغلق)
    page.locator('.mds-page-search-opener').tap()
    page.wait_for_timeout(450)
    open_m = box_metrics(page)
    check(f'{width}-open', open_m and open_m['open'] and open_m['boxW'] > closed['boxW'] + 80
          and open_m['boxH'] == 40,
          f'المفتوح {open_m} (المغلق {closed["boxW"]})')
    focused = page.evaluate("() => document.activeElement?.getAttribute('aria-label') ?? ''")
    check(f'{width}-focus', focused == 'ابحث في الطلبات', f'التركيز «{focused}»')

    # (3) الكتابة: النتائج بمجموعتها بعد المهلة، وبلا نتائج بجملتها
    page.locator('.mds-page-search-input').fill('عصارية')
    page.wait_for_timeout(600)
    group = page.locator('.sim-searchnext-group__title').first.text_content() if page.locator('.sim-searchnext-group__title').count() else None
    rows = page.locator('.sim-searchnext-group .mds-object-row').count()
    check(f'{width}-results', group == 'طلبات' and rows >= 1,
          f'المجموعة «{group}» و{rows} صفوف')
    page.locator('.mds-page-search-input').fill('زربرشن')
    page.wait_for_timeout(600)
    none = page.locator('.sim-searchnext-state').first.text_content() if page.locator('.sim-searchnext-state').count() else ''
    check(f'{width}-no-results', 'لا يوجد «زربرشن» في الطلبات' in (none or ''),
          f'«{none}»')

    # (4) «بحث» يعتمد الكلمة: المربع يرجع والكلمة شارة تحت الشريط
    page.locator('.mds-page-search-input').fill('عصارية')
    page.wait_for_timeout(600)
    page.keyboard.press('Enter')
    page.wait_for_timeout(500)
    chip = page.evaluate("""() => {
      const box = document.querySelector('.mds-page-search-opener');
      const chip = document.querySelector('.sim-searchnext-applied__chip');
      return {
        expanded: box?.getAttribute('aria-expanded'),
        chip: chip?.textContent ?? null,
        count: document.querySelector('.sim-searchnext-applied__count')?.textContent ?? null,
      };
    }""")
    check(f'{width}-applied', chip['expanded'] == 'false' and (chip['chip'] or '').find('عصارية') >= 0 and chip['count'],
          f'{chip}')

    # (5) «إلغاء» بعد الفتح يبقي الكلمة، ومسح الشارة يعيد الصفحة
    page.locator('.mds-page-search-opener').tap()
    page.wait_for_timeout(350)
    page.locator('.mds-page-search-cancel').tap()
    page.wait_for_timeout(400)
    still = page.evaluate("() => document.querySelector('.sim-searchnext-applied__chip')?.textContent ?? null")
    check(f'{width}-cancel-keeps', (still or '').find('عصارية') >= 0, f'بعد الإلغاء «{still}»')
    page.locator('.sim-searchnext-applied__chip').tap()
    page.wait_for_timeout(400)
    cleared = page.evaluate("() => !document.querySelector('.sim-searchnext-applied__chip')")
    check(f'{width}-chip-clear', cleared, 'الشارة مسحت والصفحة كاملة')

    # (6) موضع التمرير يعود بعد إلغاء البحث (§3): نمرر القائمة ثم نفتح ونلغي
    scroll = page.evaluate("""() => {
      const el = document.querySelector('.mds-page-search-page');
      if (el) { el.scrollTop = 220; return 220; }
      window.scrollTo(0, 220); return 220;
    }""")
    page.wait_for_timeout(250)
    page.locator('.mds-page-search-opener').tap()
    page.wait_for_timeout(400)
    page.locator('.mds-page-search-cancel').tap()
    page.wait_for_timeout(400)
    after = page.evaluate("() => { const el = document.querySelector('.mds-page-search-page'); return el ? el.scrollTop : window.scrollY; }")
    check(f'{width}-scroll-restore', abs(after - scroll) <= 1,
          f'الموضع قبل {scroll} بعد {after} (فرق {abs(after - scroll)})')

    ctx.close()


def run_market(browser, width):
    """السوق: الأقسام دائماً في الفارغ (§6)، ونتائج قسم وإعلانات،
    وزائره حقه تحت الشريط يصعد (§8 — below)."""
    ctx = browser.new_context(viewport={'width': width, 'height': 844},
                              has_touch=True, is_mobile=True,
                              device_scale_factor=3, locale='ar')
    page = ctx.new_page()
    page.goto(sim_server.SIM_URL, wait_until='networkidle')
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
    page.wait_for_selector('.mds-context-bar, .mds-page-search', timeout=8000)
    page.wait_for_timeout(600)
    page.locator(f'[role="tab"]:has-text("السوق")').first.tap()
    page.wait_for_selector('.mds-page-search-opener', timeout=9000)
    page.wait_for_timeout(500)
    page.locator('.mds-page-search-opener').tap()
    page.wait_for_timeout(450)
    cats = page.locator('.sim-searchnext-cats').count()
    check(f'{width}-market-cats', cats == 1, f'الأقسام في الفارغ={cats}')
    page.locator('.mds-page-search-input').fill('كراتين')
    page.wait_for_timeout(600)
    groups = page.locator('.sim-searchnext-group__title').all_text_contents()
    check(f'{width}-market-groups', 'إعلانات' in groups,
          f'المجموعات {groups}')
    page.locator('.mds-page-search-cancel').tap()
    page.wait_for_timeout(400)
    ctx.close()
    # الزائر: under-the-bar (below)
    ctx = browser.new_context(viewport={'width': width, 'height': 844},
                              has_touch=True, is_mobile=True,
                              device_scale_factor=3, locale='ar')
    page = ctx.new_page()
    page.goto(sim_server.SIM_URL, wait_until='networkidle')
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("بلا حساب")').first.tap()
    page.wait_for_selector('.mds-page-search-opener', timeout=9000)
    below = page.evaluate("() => document.querySelector('.mds-page-search')?.classList.contains('mds-page-search--below') ?? false")
    check(f'{width}-guest-below', below, f'بحث الزائر تحت الشريط (below)={below}')
    ctx.close()


def main() -> int:
    dist = os.environ.get('R4_SEARCH_DIST', '/tmp/sim-search-on')
    server = sim_server.serve(dist)
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(args=['--force-device-scale-factor=3'])
            for width in (390, 360):
                run_width(browser, width)
                run_market(browser, width)
            # جولة عيوب 27/12: الخمس صفحات والشكل والزائر
            run_all_pages(browser, 390)
            run_all_pages(browser, 360)
            run_layout(browser, 390)
            run_layout(browser, 360)
            run_guest_one_search(browser, 390)
            run_guest_one_search(browser, 360)
            browser.close()
    finally:
        server.shutdown()
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({'checks': RESULTS, 'failed': FAILED[0]},
                              ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'\nprobe-r4-search: {len(RESULTS) - FAILED[0]}/{len(RESULTS)} فحوص ناجحة، {FAILED[0]} فشلاً')
    return 1 if FAILED[0] else 0


if __name__ == '__main__':
    raise SystemExit(main())
