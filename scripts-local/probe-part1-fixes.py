#!/usr/bin/env python3
"""probe-part1-fixes.py — لقطات وقياسات بنود الجزء 1 (ع2/ع3/ع11 + عنوان
ورقة الحركة + زرّا المالية) على البناء، قبل الإصلاح وبعده بالسرد نفسه.

Usage: uv run python scripts-local/probe-part1-fixes.py before|after

- يخدم بناء المحاكاة (ds/sim/dist) عبر sim_server والمختبر عبر LocalServer.
- لكل بند: لقطة عنصر (webp) على 360 و320 + قياسات مطبوعة للتحقق بالقياس.
- الخرج: docs/design-system/reviews/fixes-0.20.0/<name>-<phase>-<width>.webp
"""
import json
import pathlib
import sys

REPO = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / 'ds' / 'sim' / 'tools'))
sys.path.insert(0, str(REPO / 'tools' / 'ds-gates'))
from common import browser_session, LocalServer  # noqa: E402
from sim_server import serve, SIM_URL  # noqa: E402

PHASE = sys.argv[1] if len(sys.argv) > 1 else 'before'
OUT = REPO / 'docs' / 'design-system' / 'reviews' / 'fixes-0.20.0'
OUT.mkdir(parents=True, exist_ok=True)

LAB_URL = None


def shot(page, locator, name, width):
    """Element screenshot as webp (Playwright webp; PIL fallback)."""
    path = OUT / f'{name}-{PHASE}-{width}.webp'
    try:
        locator.screenshot(path=str(path), type='webp', quality=88)
    except Exception:
        png = OUT / f'{name}-{PHASE}-{width}.png'
        locator.screenshot(path=str(png))
        from PIL import Image
        Image.open(png).convert('RGB').save(path, 'WEBP', quality=88)
        png.unlink()
    print(f'shot: {path.name}')


def enter_owner(page):
    page.goto(SIM_URL)
    page.wait_for_selector('[data-sim-role-screen]', timeout=15000)
    page.wait_for_selector('[data-sim-splash]', state='detached', timeout=15000)
    page.get_by_text('ورشة الياسمين للخياطة').click()
    page.wait_for_selector('[data-sim-screen-body="today"]', timeout=8000)
    page.wait_for_timeout(400)


def goto_finance(page):
    page.get_by_text('المالية', exact=True).first.click()
    page.wait_for_selector('[data-sim-screen-body="finance"]', timeout=8000)
    page.wait_for_timeout(400)


def goto_movements(page):
    goto_finance(page)
    page.locator('.mds-section-see-all').first.click()
    page.wait_for_selector('[data-sim-screen-body="movements"], [data-sim-screen="movements"]', timeout=8000)
    page.wait_for_timeout(400)


def open_transfer_form(page):
    """درج العمليات السريعة في «المالية» ← «تحويل» (نموذج TransferRow/FundPicker)."""
    goto_finance(page)
    page.get_by_role('button', name='تحويل بين الصناديق').first.click()
    page.wait_for_selector('[data-ds-check="fund-picker"]', timeout=8000)
    page.wait_for_timeout(400)


def run_width(width):
    print(f'\n===== {PHASE} @ {width} =====')
    with browser_session('chromium') as s:
        page = s.page()
        page.set_viewport_size({'width': width, 'height': 780})

        # ── ع2: صف التحويل في «الحركات» ─────────────────────────────
        enter_owner(page)
        goto_movements(page)
        row = page.locator('[data-ds-check="transfer-row"]').first
        row.scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        m = page.evaluate('''() => {
            const row = document.querySelector('[data-ds-check="transfer-row"]');
            const route = row?.querySelector('.mds-transfer-row-route');
            const text = row?.querySelector('.mds-object-row-text');
            const end = row?.querySelector('.mds-object-row-end');
            const kids = route ? [...route.childNodes].map(n => {
                const r = document.createRange();
                r.selectNode(n);
                const b = r.getBoundingClientRect();
                return {
                    text: (n.textContent || '').trim().slice(0, 22),
                    type: n.nodeType,
                    left: Math.round(b.left), right: Math.round(b.right), w: Math.round(b.width),
                };
            }) : [];
            const r = route?.getBoundingClientRect();
            const overflowRight = r ? (r.right - (row.getBoundingClientRect().right)) : 0;
            return {
                routeText: route?.textContent?.trim(),
                routeW: r?.width,
                routeScrollW: route?.scrollWidth,
                routeClientW: route?.clientWidth,
                textW: text?.getBoundingClientRect().width,
                endW: end?.getBoundingClientRect().width,
                kids,
                rowW: row.getBoundingClientRect().width,
                ellipsis: route ? getComputedStyle(route).textOverflow : null,
                overflowed: route ? route.scrollWidth > route.clientWidth + 1 : null,
            };
        }''')
        print('e2-measure:', json.dumps(m, ensure_ascii=False))
        shot(page, row, 'e2-transfer-row', width)

        # ── عنوان ورقة الحركة (البند 4) ─────────────────────────────
        row.click()
        page.wait_for_selector('[role="dialog"]', timeout=8000)
        page.wait_for_timeout(450)
        title = page.evaluate('''() => {
            const sheet = document.querySelector('[role="dialog"]');
            const h = sheet?.querySelector('h1,h2,h3,.mds-sheet-title,[class*="title"]');
            return { text: h?.textContent?.trim() ?? sheet?.getAttribute('aria-label') };
        }''')
        print('sheet-title:', json.dumps(title, ensure_ascii=False))
        sheet_el = page.locator('[role="dialog"]')
        shot(page, sheet_el, 'movement-sheet-title', width)
        # أغلق الورقة والرجوع إلى الحركات
        page.keyboard.press('Escape')
        page.wait_for_timeout(350)
        close = page.locator('[role="dialog"] [aria-label*="إغلاق"], [role="dialog"] button[aria-label*="close"]')
        if close.count() > 0:
            close.first.click()
            page.wait_for_timeout(350)

        # ── ع3: FundPicker بنموذج التحويل ────────────────────────────
        page.go_back() if page.url != SIM_URL else None
        enter_owner(page)
        open_transfer_form(page)
        fp = page.locator('[data-ds-check="fund-picker"]').first
        m3 = page.evaluate('''() => {
            const fp = document.querySelector('[data-ds-check="fund-picker"]');
            const chips = fp?.querySelectorAll('.mds-fund-chip');
            const row = fp?.querySelector('.mds-fund-chips');
            const icon = fp?.querySelector('.mds-fund-chip-icon');
            const label = fp?.querySelector('.mds-filter-chip-label');
            const balance = fp?.querySelector('.mds-fund-chip-balance');
            const cs = (el) => el ? { pos: getComputedStyle(el).position, z: getComputedStyle(el).zIndex } : null;
            const rects = [...(chips ?? [])].map(c => ({
                w: c.getBoundingClientRect().width,
                right: Math.round(c.getBoundingClientRect().right),
                clipped: c.getBoundingClientRect().right > row.getBoundingClientRect().right + 1,
            }));
            return {
                count: chips?.length,
                rowClientW: row?.clientWidth,
                rowScrollW: row?.scrollWidth,
                icon: cs(icon), label: cs(label), balance: cs(balance),
                chipRects: rects,
                rowRight: row?.getBoundingClientRect().right,
            };
        }''')
        print('e3-measure:', json.dumps(m3, ensure_ascii=False))
        shot(page, fp, 'e3-fund-picker', width)
        # أغلق النموذج
        page.keyboard.press('Escape')
        page.wait_for_timeout(300)

        # ── ع5: بطاقة المالية وزرّاها ────────────────────────────────
        enter_owner(page)
        goto_finance(page)
        hero = page.locator('.mds-hero-surface').first
        btns = page.evaluate('''() => ({
            payDates: [...document.querySelectorAll('button')].some(b => b.textContent.trim() === 'مواعيد الدفع'),
            review: [...document.querySelectorAll('button')].some(b => b.textContent.trim() === 'راجع فلوسك'),
        })''')
        print('e5-buttons:', json.dumps(btns))
        shot(page, hero, 'payments-review-buttons', width)

        # ── ع11: PeriodSwitcher card في المختبر ─────────────────────
        if LAB_URL:
            page.goto(LAB_URL)
            page.wait_for_timeout(600)
            # ── ع3 في المختبر: رقاقات FundPicker الثلاث بأيقوناتها ──
            fp_lab = page.locator('#fund-picker .mds-fund-chips').first
            fp_lab.scroll_into_view_if_needed()
            page.wait_for_timeout(250)
            m3lab = page.evaluate('''() => {
                const row = document.querySelector('#fund-picker .mds-fund-chips');
                const icon = row?.querySelector('.mds-fund-chip-icon');
                const bal = row?.querySelector('.mds-fund-chip-balance');
                const cs = (el) => el ? { pos: getComputedStyle(el).position, z: getComputedStyle(el).zIndex } : null;
                return { icon: cs(icon), balance: cs(bal) };
            }''')
            print('e3-lab-measure:', json.dumps(m3lab))
            shot(page, fp_lab, 'e3-fund-picker-lab', width)
            card = page.locator('[data-ds-check="period-card-current"]').first
            card.scroll_into_view_if_needed()
            page.wait_for_timeout(250)
            m11 = page.evaluate('''() => {
                const sec = document.querySelector('[data-ds-check="period-card-current"]');
                const sub = sec?.querySelector('.mds-period-card-sub');
                const title = sec?.querySelector('.mds-period-card-title');
                const bdi = sub?.querySelector('bdi');
                return {
                    subText: sub?.textContent?.trim(),
                    subDirection: sub ? getComputedStyle(sub).direction : null,
                    subTextAlign: sub ? getComputedStyle(sub).textAlign : null,
                    titleRight: title ? Math.round(title.getBoundingClientRect().right) : null,
                    subRight: sub ? Math.round(sub.getBoundingClientRect().right) : null,
                    bdiLeft: bdi ? Math.round(bdi.getBoundingClientRect().left) : null,
                    bdiText: bdi?.textContent,
                };
            }''')
            print('e11-measure:', json.dumps(m11, ensure_ascii=False))
            shot(page, card, 'e11-period-card', width)


def main():
    global LAB_URL
    srv = serve(str(REPO / 'ds' / 'sim' / 'dist'))
    lab = LocalServer(REPO / 'previews' / 'ds-lab')
    LAB_URL = lab.start() + '/standalone.html?view=catalog'
    try:
        for w in (360, 320):
            run_width(w)
    finally:
        print('done.')


if __name__ == '__main__':
    main()
