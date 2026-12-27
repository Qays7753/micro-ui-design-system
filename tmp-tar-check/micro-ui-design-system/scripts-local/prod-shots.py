#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
prod-shots.py — الجزء 2 (إقفال «منتجاتي»): لقطات القائمة والإضافة
والأرشفة والحالة الفارغة عند 360 و320 وبخط 200%، من المدخل الحقيقي
(الطلبات ← «المنتجات»)، مع التحقق من أن «احسب التكلفة والسعر» يفتح
الأداة 1 والرجوع يعيد إلى «منتجاتي»، وقياس التمرير الأفقي والزر
الأساسي داخل الإطار. chromium، والخارج logs/prod-shots/.

الاستعمال: uv run python scripts-local/prod-shots.py
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / 'tools' / 'ds-gates'))
import importlib.util  # noqa: E402

spec = importlib.util.spec_from_file_location('probe_ghost', REPO / 'tools' / 'ds-gates' / 'probe-ghost-frames.py')
probe_ghost = importlib.util.module_from_spec(spec)
spec.loader.exec_module(probe_ghost)

from playwright.sync_api import sync_playwright  # noqa: E402

OUT = REPO / 'logs' / 'prod-shots'
OUT.mkdir(parents=True, exist_ok=True)
PORT = 4177

MEASURE = """
() => {
  const vw = window.innerWidth, vh = window.innerHeight;
  const wide = [...document.querySelectorAll('.sim-screen *')]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > vw + 1 || r.left < -1);
    })
    .slice(0, 4)
    .map((el) => String(el.className).split(' ')[0]);
  return {
    viewport: { w: vw, h: vh },
    horizontalScroll: document.documentElement.scrollWidth > vw + 1,
    wideElements: wide,
    screen: (document.querySelector('main.sim-shell-screen') || {}).getAttribute('data-sim-screen'),
  };
}
"""


def screen_now(page):
    return page.evaluate("() => (document.querySelector('main.sim-shell-screen') || {}).getAttribute('data-sim-screen')")


def close_editor(page):
    """إغلاق محرر المنتج بزر «أغلق» في رأس الورقة (Escape معطل في
    بناء التطوير بالبند 175، والسحب غير مستقر عبر المقاسات)."""
    page.get_by_role('button', name='رجوع', exact=True).last.click()
    page.wait_for_timeout(600)


def run_view(label, vw, font):
    page = PAGE
    result = {}
    page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
    page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
    page.wait_for_timeout(900)
    page.get_by_role('tab', name='الطلبات').click()
    page.wait_for_timeout(700)
    page.get_by_role('button', name='المنتجات').first.click()
    page.wait_for_timeout(700)
    assert screen_now(page) == 'products', f'لم تفتح منتجاتي ({screen_now(page)})'

    def shot(name):
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / f'{name}-{label}.png'))
        return page.evaluate(MEASURE)

    # 1) القائمة
    result['list'] = {'shot': f'list-{label}.png', **shot('list')}

    # 2) الإضافة — محرر فارغ
    page.get_by_role('button', name='إضافة منتج').first.click()
    page.wait_for_timeout(600)
    result['add'] = {'shot': f'add-{label}.png', **shot('add')}
    close_editor(page)

    # 3) الأرشفة — تأكيد P-24 على أول منتج نشط
    rows = page.locator('[data-sim-screen-body="products"] .mds-object-row')
    n_active = rows.count()
    rows.first.click()
    page.wait_for_timeout(600)
    page.get_by_role('button', name='أرشفة', exact=True).click()
    page.wait_for_timeout(600)
    result['archive'] = {'shot': f'archive-{label}.png', **shot('archive')}
    # تأكيد الأرشفة: «أرشفة» داخل ورقة التأكيد — والإقرار يغلق المحرر كله
    page.get_by_role('button', name='أرشفة', exact=True).last.click()
    page.wait_for_timeout(800)

    # 4) الحالة الفارغة — أرشفة كل منتج نشط متبقٍ
    while True:
        rows = page.locator('[data-sim-screen-body="products"] .mds-object-row').filter(has_not_text='مؤرشفة')
        if rows.count() == 0:
            break
        rows.first.click()
        page.wait_for_timeout(500)
        page.get_by_role('button', name='أرشفة', exact=True).first.click()
        page.wait_for_timeout(500)
        page.get_by_role('button', name='أرشفة', exact=True).last.click()
        page.wait_for_timeout(700)
    result['empty'] = {'shot': f'empty-{label}.png', **shot('empty')}

    # 5) الأداة 1 والرجوع إلى منتجاتي (المدخل الحقيقي)
    page.get_by_role('button', name='احسب التكلفة والسعر').click()
    page.wait_for_timeout(700)
    tool_screen = screen_now(page)
    result['tool'] = {'screen': tool_screen}
    # الحقول فارغة — لا نقل بيانات
    cost_val = page.evaluate("() => { const el = document.querySelector('[data-sim-screen-body] input'); return el ? el.value : null; }")
    result['tool']['firstInput'] = cost_val
    page.locator('button[aria-label^="رجوع إلى"]').first.click()
    page.wait_for_timeout(700)
    result['tool']['backTo'] = screen_now(page)
    return result


def main() -> int:
    global PAGE
    dev = probe_ghost.start_dev()
    try:
        if not probe_ghost.wait_ready():
            print('dev server did not come up')
            return 1
        probe_ghost.apply_webkit_env()
        out = {}
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            for label, vw, font in [('360', 360, 1.0), ('320', 320, 1.0), ('360-200', 360, 2.0)]:
                ctx = browser.new_context(viewport={'width': vw, 'height': 780}, device_scale_factor=1)
                if font > 1:
                    ctx.add_init_script("try { document.documentElement.style.fontSize = '200%'; } catch (e) {}")
                PAGE = ctx.new_page()
                try:
                    out[label] = run_view(label, vw, font)
                except Exception as e:  # noqa: BLE001
                    out[label] = {'error': f'{type(e).__name__}: {str(e)[:200]}'}
                ctx.close()
            browser.close()
        (OUT / 'report.json').write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
        ok = True
        for label, m in out.items():
            if 'error' in m:
                print(f'FAIL {label}: {m["error"]}')
                ok = False
                continue
            problems = []
            for state in ['list', 'add', 'archive', 'empty']:
                s = m.get(state, {})
                if s.get('horizontalScroll'):
                    problems.append(f'{state}: تمرير أفقي')
                if s.get('wideElements'):
                    problems.append(f'{state}: عناصر خارج الإطار {s["wideElements"]}')
            if m.get('tool', {}).get('screen') != 'pricingTool':
                problems.append(f"الأداة: {m.get('tool', {}).get('screen')}")
            if m.get('tool', {}).get('backTo') != 'products':
                problems.append(f"الرجوع: {m.get('tool', {}).get('backTo')}")
            print(('FAIL ' if problems else 'OK   ') + f'{label}: ' + ('؛ '.join(problems) if problems else 'سليم'))
            if problems:
                ok = False
        return 0 if ok else 2
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:
            dev.kill()


if __name__ == '__main__':
    sys.exit(main())
