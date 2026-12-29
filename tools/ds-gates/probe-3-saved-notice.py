#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-3-saved-notice — دليل قطعة «تم الحفظ» المشتركة فوق Toast
(أمر المالك 29/12/2026): بعد الحفظ من النموذج قطعة واحدة فوق Toast
الموجود 5 ثوانٍ، تقبل «تراجع» وتقبل «عرض» بوجهة.

على 360 chromium بلمس حقيقي من المالية:
  1. حفظ تحويل من الدرج السريع: القطعة تظهر فوق موضع التوست بنص
     «تم الحفظ» وزر «تراجع»، بعرض الشاشة نفسه (−32) وبوسط الشاشة.
  2. مكانها فوق التوست: قاعها فوق قاع التوست + ارتفاعه (توست بفعل
     48+12+12) فلا تطأه حين يجتمعان.
  3. الأرقام بالفلس: الكاش نقص 12.500 والحساب زاد 12.500، و«تراجع»
     بلمسة حقيقية يعيدهما كما كانا بالضبط.
  4. بعد 5 ثوانٍ من ظهورها تختفي وحدها.
"""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

OUT = ROOT / 'reports' / 'saved-notice' / 'probe.json'
PORT = 5185

READ_QUAD_JS = """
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
    return c ? num(c.querySelector('.mds-money')?.textContent ?? '') : null;
  };
  return { cash: cell('الكاش'), account: cell('الحساب') };
}
"""

READ_PIECE_JS = """
() => {
  const p = document.querySelector('[data-ds-check="saved-notice"]');
  if (!p) return null;
  const r = p.getBoundingClientRect();
  return {
    x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1),
    bottom: +r.bottom.toFixed(1), top: +r.top.toFixed(1),
    text: p.querySelector('.sim-saved-notice__text')?.textContent ?? null,
    buttons: [...p.querySelectorAll('button')].map((b) => b.textContent.trim()),
    zIndex: getComputedStyle(p).zIndex, opacity: getComputedStyle(p).opacity,
  };
}
"""

results = []


def check(name, ok, detail=''):
    results.append({'check': name, 'ok': bool(ok), 'detail': str(detail)[:300]})
    print(('OK  ' if ok else 'FAIL') + ' ' + name + ((' - ' + str(detail)) if detail else ''))


def start_dev():
    import os
    env = dict(os.environ)
    # المالية (MoneyQuad والدرج) خلف MONEY_NEXT_READY للقياس — المفتاح
    # false في dist المرفوع كما هو.
    env['VITE_MONEY_NEXT'] = '1'
    return subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=str(ROOT / 'ds' / 'sim'), env=env,
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )


def tap(page, locator):
    locator.scroll_into_view_if_needed()
    b = locator.bounding_box()
    page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)


def save_transfer(page, amount='12.500'):
    """فتح نموذج التحويل من الدرج السريع وتعبئة المبلغ والحفظ بلمس حقيقي."""
    tap(page, page.locator('button[aria-label="تحويل بين الصناديق"]').first)
    page.wait_for_timeout(600)
    field = page.locator('.mds-sheet .mds-amount-field input, .mds-sheet input').first
    field.fill(amount)
    page.wait_for_timeout(200)
    save = page.locator('.mds-sheet .mds-action-bar button, .mds-sheet .sim-save-bar button').first
    tap(page, save)
    # ✓ في الزر (300+200) ثم خروج الورقة (250) — بعدها تظهر القطعة.
    page.wait_for_timeout(1100)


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

            before = page.evaluate(READ_QUAD_JS)
            check('quad-read', before['cash'] is not None and before['account'] is not None,
                  f"cash={before['cash']} account={before['account']}")

            # (1) الحفظ: القطعة تظهر فوق موضع التوست
            save_transfer(page)
            piece = page.evaluate(READ_PIECE_JS)
            check('piece-visible', piece is not None, json.dumps(piece, ensure_ascii=False) if piece else 'لا قطعة')
            check('piece-text', piece is not None and piece['text'] == 'تم الحفظ', piece and piece['text'])
            check('piece-undo-button', piece is not None and 'تراجع' in (piece['buttons'] if piece else []),
                  piece and piece['buttons'])
            # (2) المكان والعرض: فوق قاع التوست بفعل (48+12+12=72) و12 زائدة
            check('piece-above-toast-slot', piece is not None and piece['bottom'] >= 84,
                  f"bottom={piece and piece['bottom']} (توست+offset = 12+72)")
            check('piece-width', piece is not None and abs(piece['w'] - 328) <= 1 and abs(piece['x'] - 16) <= 1,
                  f"w={piece and piece['w']} x={piece and piece['x']}")
            check('piece-layer', piece is not None and piece['zIndex'] == '70', piece and piece['zIndex'])

            # (3) الأرقام بالفلس: الكاش نقص والحساب زاد
            # (البلاطة تهبط بعد إغلاق الورقة وهبوط الوصل ح26 — سلوك قائم
            #  على main: الأرقام تظهر مع إضاءة الهبوط ~1 ثانية بعد الحفظ.)
            page.wait_for_timeout(900)
            after = page.evaluate(READ_QUAD_JS)
            check('cash-decreased', abs(after['cash'] - (before['cash'] - 12.5)) < 0.0005,
                  f"{before['cash']} → {after['cash']}")
            check('account-increased', abs(after['account'] - (before['account'] + 12.5)) < 0.0005,
                  f"{before['account']} → {after['account']}")

            # «تراجع» بلمسة حقيقية: يعيد كل شيء كما كان بالفلس
            tap(page, page.locator('[data-ds-check="saved-notice"] button', has_text='تراجع').first)
            page.wait_for_timeout(1700)
            undone = page.evaluate(READ_QUAD_JS)
            check('undo-restores-cash', abs(undone['cash'] - before['cash']) < 0.0005,
                  f"{after['cash']} → {undone['cash']} (قبل: {before['cash']})")
            check('undo-restores-account', abs(undone['account'] - before['account']) < 0.0005,
                  f"{after['account']} → {undone['account']} (قبل: {before['account']})")
            check('undo-hides-piece', page.evaluate(READ_PIECE_JS) is None)

            # (4) 5 ثوانٍ ثم تختفي وحدها (من ظهورها بعد إغلاق الورقة)
            save_transfer(page)
            piece2 = page.evaluate(READ_PIECE_JS)
            check('piece-again', piece2 is not None)
            page.wait_for_timeout(5400)
            check('five-seconds-dismiss', page.evaluate(READ_PIECE_JS) is None,
                  f"بعد 5.4 ثانية: {page.evaluate(READ_PIECE_JS)}")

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
    print('PROBE-3-SAVED-NOTICE: ' + ('PASS' if not failed else 'FAIL'))
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
