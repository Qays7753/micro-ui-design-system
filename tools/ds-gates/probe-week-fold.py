#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-week-fold — وضع الأسبوع في «الطلبات»: ما تحت حافة الطيّ لا يرسم
ولا يستقبل لمساً، في كل درجات الطيّ (الجزء 1 من جولة الوكيل الرابع).

الدليل الحي على متصفح حقيقي (chromium بلمس CDP؛ webkit بأدواته):
  - الطيّ بالمقبض يكتمل: القص = D وdata-fold-week حاضرة.
  - في الأسبوع وفي منتصف الطيّ (إصبع ممسوك): elementFromPoint عند مركز
    عنوان اليوم ومركز أول صف يعيد العنصر نفسه لا الشبكة — مع 0 و1 و2
    و20 طلباً، وشهر 4 (2/2026) و5 (11/2026) و6 (1/2027) أسابيع.
  - أول طلب في وضع الأسبوع يُضغط باللمس فتفتح صفحته («طلب N»).
  - طول الصفحة رقم واحد من الشهر إلى الأسبوع (ح6).
  - الشريط اللاصق حي: 56/56/92 (الجزء 0).

حالة الـ20 طلباً تُبنى بالنموذج الحقيقي (بيع أو طلب) على 10/02/2026.
"""
import argparse
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SIM = ROOT / 'ds' / 'sim'
PORT = 5180
OUT = ROOT / 'logs' / 'week-fold'


def start_dev():
    return subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=SIM, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )


def wait_ready():
    for _ in range(150):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


def cdp_session(page):
    """جلسة CDP واحدة للإيماءات كلها: حالة اللمس (الممسوك/المرفوع)
    تعيش في الجلسة نفسها فلا تُفقد بين الأحداث."""
    return page.context.new_cdp_session(page)


def cdp_touch_drag_hold(cdp, page, x, y, up_px, steps):
    """إصبع يهبط ثم يتحرك لأعلى ويبقى ممسوكاً (بلا touchEnd)."""
    cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
    for i in range(1, steps + 1):
        cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x, 'y': y - i * (up_px // steps)}]})
        page.wait_for_timeout(16)


MEASURE = r"""
() => {
  const grid = document.querySelector('.mds-month-grid--tile');
  const hd = document.querySelector('.mds-ordcal-hd');
  const firstRow = document.querySelector('.mds-ordcal-row');
  const empty = document.querySelector('.mds-ordcal-empty');
  const r = (el) => el ? el.getBoundingClientRect() : null;
  const hit = (el) => {
    if (!el) return null;
    const b = el.getBoundingClientRect();
    const h = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
    if (!h) return { name: 'none', inGrid: null };
    return {
      name: (typeof h.className === 'string' && h.className.split(' ')[0]) || h.tagName,
      inGrid: !!h.closest('.mds-month-grid, .mds-ordcal-cal'),
      inTitle: !!h.closest('.mds-ordcal-hd'),
      inRow: !!h.closest('.mds-ordcal-row'),
    };
  };
  const clipRaw = grid ? grid.style.getPropertyValue('--mds-month-clip') : null;
  return {
    scrollY: Math.round(window.scrollY),
    pageH: document.documentElement.scrollHeight,
    innerH: window.innerHeight,
    clip: clipRaw ? parseFloat(clipRaw) : 0,
    foldWeek: grid ? grid.hasAttribute('data-fold-week') : null,
    gridTop: grid ? Math.round(grid.getBoundingClientRect().top) : null,
    gridBottom: grid ? Math.round(grid.getBoundingClientRect().bottom) : null,
    handleBottom: (grid && grid.querySelector('.mds-month-collapse'))
      ? Math.round(grid.querySelector('.mds-month-collapse').getBoundingClientRect().bottom) : null,
    hdTop: hd ? Math.round(hd.getBoundingClientRect().top) : null,
    rows: document.querySelectorAll('.mds-ordcal-row').length,
    titleHit: hit(hd),
    rowHit: hit(firstRow),
    emptyHit: hit(empty),
    // الشريط اللاصق الحي (56/56/92)
    vars: (() => {
      const body = document.querySelector('.mds-ordcal');
      if (!body) return null;
      const cs = getComputedStyle(body);
      const px = (v) => { const m = /^([\d.]+)px$/.exec(v.trim()); return m ? parseFloat(m[1]) : null; };
      return {
        barH: px(cs.getPropertyValue('--mds-ordcal-bar-h')),
        toolsH: px(cs.getPropertyValue('--mds-ordcal-tools-h')),
        bandH: px(cs.getPropertyValue('--mds-ordcal-band-h')),
      };
    })(),
  };
}
"""

ARROW_PREV = 'button[aria-label="الشهر السابق"]'
ARROW_NEXT = 'button[aria-label="الشهر التالي"]'
HANDLE = '.mds-month-collapse'


class Sim:
    def __init__(self, page, engine):
        self.page = page
        self.engine = engine
        self.cdp = None

    def can_cdp(self):
        return self.engine == 'chromium'

    def ensure_cdp(self):
        if self.cdp is None:
            self.cdp = cdp_session(self.page)
        return self.cdp

    def enter_owner(self):
        self.page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
        self.page.wait_for_timeout(900)

    def open_orders(self):
        self.page.get_by_role('tab', name='الطلبات').click(timeout=10000)
        self.page.wait_for_timeout(900)

    def tap(self, el):
        """ضغطة حقيقية: لمس على chromium (CDP) ونقرة موجهة على webkit."""
        b = el.bounding_box()
        if not b:
            raise AssertionError('عنصر بلا هندسة')
        x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2
        if self.can_cdp():
            cdp = self.ensure_cdp()
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
        else:
            self.page.touchscreen.tap(x, y)
        self.page.wait_for_timeout(400)

    def step_month(self, delta, n=1):
        for _ in range(n):
            self.tap(self.page.locator(ARROW_NEXT if delta > 0 else ARROW_PREV).first)
        self.page.wait_for_timeout(350)

    def select_day(self, dmy):
        self.tap(self.page.locator(f'.mds-month-cell-button[data-day="{dmy}"]'))
        self.page.wait_for_timeout(350)

    def to_top(self):
        self.page.evaluate('() => window.scrollTo(0, 0)')
        self.page.wait_for_timeout(450)

    def fold_to_week(self):
        self.tap(self.page.locator(HANDLE).first)
        self.page.wait_for_timeout(760)  # اكتمال الحركة (duration.lg 360)

    def mid_hold(self, up_px, steps=10):
        """إصبع ممسوك في منتصف الطيّ (chromium فقط: CDP)."""
        if not self.can_cdp():
            return False
        cdp_touch_drag_hold(self.ensure_cdp(), self.page, 180, 600, up_px, steps)
        return True

    def release(self):
        if self.can_cdp() and self.cdp is not None:
            try:
                self.cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
            except Exception:  # noqa: BLE001
                pass
        self.page.wait_for_timeout(500)


def check(results, engine, cid, ok, detail=''):
    key = f'{cid}/{engine}'
    results[key] = {'ok': bool(ok), 'detail': str(detail)[:400]}
    print(('PASS ' if ok else 'FAIL ') + key + ((' | ' + str(detail)[:180]) if detail else ''), flush=True)


def expect_hits(m, want_row):
    """العنوان (وأول صف إن وُجد) يصيب نفسه لا الشبكة."""
    problems = []
    t = m['titleHit']
    if not t or t.get('inGrid') or not t.get('inTitle'):
        problems.append(f"العنوان: {t}")
    if want_row:
        r = m['rowHit']
        if not r or r.get('inGrid') or not r.get('inRow'):
            problems.append(f"الصف: {r}")
    return problems


def run_case(page, sim, engine, results, ctx, dmy, label, want_rows, shots=False):
    """حالة واحدة: الوصول لليوم، الطيّ، الفحوص في الأسبوع ومنتصفه، اللمس."""
    if ctx.get('navigate'):
        sim.to_top()
        for _ in range(ctx['navigate']):
            sim.tap(page.locator(ARROW_PREV if ctx['dir'] < 0 else ARROW_NEXT).first)
        page.wait_for_timeout(400)
    if ctx.get('day'):
        sim.select_day(dmy)

    base = page.evaluate(MEASURE)
    check(results, engine, f'strip/{label}',
          base['vars'] and base['vars']['barH'] == 56 and base['vars']['toolsH'] == 56 and base['vars']['bandH'] == 92,
          f"bar={base['vars'] and base['vars']['barH']} tools={base['vars'] and base['vars']['toolsH']} band={base['vars'] and base['vars']['bandH']}")

    # الطيّ بالمقبض (لمس حقيقي)
    sim.fold_to_week()
    m = page.evaluate(MEASURE)
    check(results, engine, f'fold-completes/{label}',
          m['foldWeek'] is True and m['clip'] > 0 and m['scrollY'] > 0,
          f"clip={m['clip']} scrollY={m['scrollY']} foldWeek={m['foldWeek']}")
    check(results, engine, f'page-length/{label}',
          m['pageH'] == base['pageH'],
          f"قبل={base['pageH']} بعد={m['pageH']}")
    problems = expect_hits(m, want_rows)
    check(results, engine, f'week-hits/{label}', not problems, '; '.join(problems) or
          f"العنوان→{m['titleHit']['name']} الصف→{m['rowHit']['name'] if want_rows else '—'}")
    if shots:
        page.screenshot(path=str(OUT / f'{engine}-{label}-week.png'))

    # منتصف الطيّ: إصبع ممسوك يرفع نصف D تقريباً — القياس تحت الإصبع
    if sim.can_cdp():
        sim.to_top()
        page.wait_for_timeout(300)
        d = base['clip'] if base['clip'] > 0 else m['clip']
        sim.mid_hold(max(60, int(d * 0.55)), steps=10)
        mid = page.evaluate(MEASURE)
        in_mid = 0 < mid['clip'] < d if d else False
        problems = expect_hits(mid, want_rows)
        check(results, engine, f'mid-hits/{label}',
              in_mid and not problems,
              f"c={mid['clip']}/D={d} {'; '.join(problems)}" or 'منتصف')
        sim.release()
        page.wait_for_timeout(600)

    # أول طلب في وضع الأسبوع يُضغط باللمس فتفتح صفحته
    if want_rows:
        sim.fold_to_week()
        row = page.locator('.mds-ordcal-row').first
        oid = row.get_attribute('data-flip-key')
        sim.tap(row)
        sheet_text = ''
        try:
            sheet = page.locator('.mds-sheet').first
            sheet.wait_for(state='visible', timeout=4000)
            sheet_text = sheet.inner_text(timeout=3000)[:400]
        except Exception as exc:  # noqa: BLE001
            sheet_text = f'لا ورقة: {type(exc).__name__}'
        opened = 'mds-sheet' in (sheet_text or '') or page.locator('.mds-sheet').count() > 0
        # الورقة نفسها تحمل عنوان «طلب N»
        title_ok = page.locator('.mds-sheet', has_text=f'طلب {oid}').count() > 0 if oid else False
        check(results, engine, f'first-order-tap/{label}',
              opened and title_ok,
              f"المطلوب طلب {oid}: {'فتحت صفحته' if title_ok else ('ورقة بلا رقمه: ' + sheet_text[:80])}")
        # أغلق الصفحة
        try:
            page.locator('button[aria-label^="رجوع إلى"]').first.click(timeout=3000)
            page.wait_for_timeout(500)
        except Exception:  # noqa: BLE001
            page.keyboard.press('Escape')
            page.wait_for_timeout(400)

    sim.to_top()


def add_orders(page, sim, n, start_index, date_dmy):
    """بناء n طلباً بالنموذج الحقيقي على اليوم المحدد (بيع أو طلب) —
    البيع المباشر للماضي: بلا حقل عميل (يُعبَّأ «عميل نقدي») والزر
    «حفظ وتم التسليم» وحده."""
    for i in range(start_index, start_index + n):
        sim.tap(page.locator('button[aria-label^="أضف طلباً"]').first)
        sim.tap(page.get_by_role('button', name='إضافة منتج', exact=True))
        desc = f'طلب مسبار {i}'
        page.get_by_label('البحث').fill(desc)
        page.wait_for_timeout(150)
        sim.tap(page.get_by_role('button', name=f'{desc} — وصف نصي', exact=True))
        page.get_by_label('سعر البيع للوحدة').fill('10')
        page.wait_for_timeout(120)
        sim.tap(page.get_by_role('button', name='حفظ', exact=True).first)
        page.wait_for_timeout(250)
        sim.tap(page.get_by_role('button', name='حفظ وتم التسليم', exact=True))
        page.wait_for_timeout(350)
        try:
            page.locator('.mds-sheet').first.wait_for(state='hidden', timeout=4000)
        except Exception:  # noqa: BLE001
            pass


def run_engine(engine, results, shots):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        browser = (pw.chromium if engine == 'chromium' else pw.webkit).launch()
        ctx = browser.new_context(viewport={'width': 360, 'height': 740},
                                  device_scale_factor=1, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
        sim = Sim(page, engine)
        sim.enter_owner()
        sim.open_orders()
        check(results, engine, 'screen', page.locator('.mds-month-grid--tile').count() == 1,
              'شاشة الطلبات بالتقويم tile')

        # 11/2026 — شهر 5 أسابيع: 0 (21/11) و1 (26/11) و2 (27/11 اليوم)
        run_case(page, sim, engine, results, {'day': True}, '21/11/2026', 'nov21-0', False, shots)
        run_case(page, sim, engine, results, {'day': True}, '26/11/2026', 'nov26-1', True, shots)
        run_case(page, sim, engine, results, {'day': True}, '27/11/2026', 'nov27-2', True, shots)

        # 2/2026 — شهر 4 أسابيع بالضبط: 0 ثم 20 طلباً بالنموذج
        sim.to_top()
        sim.step_month(-1, 9)
        run_case(page, sim, engine, results, {'day': True}, '10/02/2026', 'feb10-0', False, shots)
        add_orders(page, sim, 20, 1, '10/02/2026')
        m = page.evaluate(MEASURE)
        check(results, engine, 'twenty-added', m['rows'] == 20, f"صفوف اليوم={m['rows']}")
        run_case(page, sim, engine, results, {}, None, 'feb10-20', True, shots)

        # 1/2027 — شهر 6 أسابيع: 0 طلبات
        sim.to_top()
        sim.step_month(1, 11)
        run_case(page, sim, engine, results, {'day': True}, '15/01/2027', 'jan15-0', False, shots)

        if shots:
            page.screenshot(path=str(OUT / f'{engine}-final.png'))
        ctx.close()
        browser.close()


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument('--engine', default='chromium', choices=['chromium', 'webkit'])
    parser.add_argument('--shots', action='store_true')
    args = parser.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    dev = start_dev()
    results = {}
    try:
        if not wait_ready():
            print('dev server did not come up')
            return 1
        try:
            run_engine(args.engine, results, args.shots)
        except Exception as exc:  # noqa: BLE001
            results[f'{args.engine}/ERROR'] = {'ok': False, 'detail': f'{type(exc).__name__}: {exc}'}
            print(f"FAIL {args.engine}/ERROR: {type(exc).__name__}: {exc}", flush=True)
        (OUT / f'report-{args.engine}.json').write_text(
            json.dumps(results, ensure_ascii=False, indent=2), encoding='utf-8')
        bad = [k for k, v in results.items() if not v.get('ok')]
        print()
        print(f'الخلاصة: {len(results) - len(bad)}/{len(results)} سليم'
              + (f' — الفاشل: {bad}' if bad else ''))
        return 0 if not bad else 2
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:
            dev.kill()


if __name__ == '__main__':
    sys.exit(main())
